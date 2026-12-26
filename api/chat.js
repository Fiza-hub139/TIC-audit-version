/* global process */
// Serverless function (Vercel). Needs ANTHROPIC_API_KEY set on the host, never in VITE_ variables.
import { knowledge } from '../src/data/knowledgeBase.js';

const hits = new Map();

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).end();
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0];
  const recent = (hits.get(ip) || []).filter((t) => Date.now() - t < 60_000);
  if (recent.length >= 10) return res.status(429).end();
  hits.set(ip, [...recent, Date.now()]);
  const question = req.body?.question;
  if (typeof question !== 'string' || !question.trim() || question.length > 500) return res.status(400).end();
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: process.env.CHAT_MODEL || 'claude-haiku-5-5',
        max_tokens: 1000,
        system: `You are the friendly, professional assistant of TECH IT COMMUNITY. Answer only from these facts. If they do not cover the question, say you do not know and point to the Contact page.\n${knowledge.map((k) => `- ${k.answer}`).join('\n')}`,
        messages: [{ role: 'user', content: question }],
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!r.ok) throw new Error(String(r.status));
    const data = await r.json();
    const answer = data.content.filter((c) => c.type === 'text').map((c) => c.text).join('');
    return res.status(200).json({ answer });
  } catch {
    return res.status(502).end();
  }
}
