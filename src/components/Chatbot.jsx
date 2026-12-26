import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { localAnswer } from '../data/knowledgeBase';

const useApi = import.meta.env.VITE_CHAT_API === 'true';
const starters = ['What is this community?', 'Which courses are there?', 'Tell me about internships', 'How do I join?'];

async function ask(question) {
  if (useApi) {
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question }), signal: AbortSignal.timeout(20_000) });
      const { answer } = await r.json();
      if (answer) return answer;
    } catch {
      // Fall back to the built-in answers.
    }
  }
  return localAnswer(question);
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState('');
  const [log, setLog] = useState([{ bot: true, text: 'Hi, welcome to TECH IT COMMUNITY. Ask me about the community, courses, internships or how to join.' }]);
  const end = useRef(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest' });
  }, [log, open]);

  const send = async (value) => {
    const q = value.trim();
    if (!q || busy) return;
    setText('');
    setBusy(true);
    setLog((l) => [...l, { text: q }]);
    const answer = await ask(q);
    setLog((l) => [...l, { bot: true, text: answer }]);
    setBusy(false);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {open && (
        <section aria-label="Community assistant" className="mb-3 flex h-[min(32rem,70vh)] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border bg-white shadow-2xl">
          <header className="bg-[#12658F] p-4 font-bold text-white">Community assistant</header>
          <div role="log" aria-live="polite" className="flex-1 space-y-2 overflow-y-auto p-4 text-sm">
            {log.map((m, i) => (
              <p key={i} className={`w-fit max-w-[85%] rounded-2xl px-3 py-2 ${m.bot ? 'bg-[#F5F9F8]' : 'ml-auto bg-[#12658F] text-white'}`}>{m.text}</p>
            ))}
            {busy && <p className="animate-pulse">Typing…</p>}
            {log.length === 1 && starters.map((s) => (
              <button key={s} type="button" onClick={() => send(s)} className="mr-2 rounded-full border border-[#12658F]/30 px-3 py-1 text-[#12658F] hover:bg-[#159879] hover:text-white">{s}</button>
            ))}
            <div ref={end} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex gap-2 border-t p-3">
            <input aria-label="Your question" value={text} maxLength={500} onChange={(e) => setText(e.target.value)} placeholder="Ask a question" className="min-w-0 flex-1 rounded-full border px-4 text-sm" />
            <button type="submit" aria-label="Send" disabled={busy} className="rounded-full bg-[#159879] p-2.5 text-white"><Send className="h-4 w-4" /></button>
          </form>
        </section>
      )}
      <button type="button" aria-expanded={open} aria-label={open ? 'Close chat' : 'Open chat'} onClick={() => setOpen(!open)}
        className="lift ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#12658F] hover:bg-[#159879] text-white shadow-xl">
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}
