const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '';
const COOLDOWN_MS = 30_000;
let lastSent = 0;

const fail = (title, message) => ({ ok: false, title, message });

// Client checks reduce accidents only. The server must validate and rate-limit too.
export async function sendInquiry(values) {
  if (!endpoint.startsWith('https://') && !endpoint.startsWith('/')) {
    return fail('Message not sent', 'Online sending is not set up yet. Please try another contact channel.');
  }
  if (Date.now() - lastSent < COOLDOWN_MS) {
    return fail('Please wait', 'You just sent a message. Try again in 30 seconds.');
  }
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]))),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    lastSent = Date.now();
    return { ok: true, title: 'Message sent', message: 'Thank you. The team has received your inquiry.' };
  } catch {
    return fail('Message not sent', 'We could not reach the server. Check your connection and try again.');
  }
}
