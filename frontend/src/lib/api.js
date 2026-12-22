const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function parseJsonSafe(res) {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

export async function submitLead(payload) {
  const res = await fetch(`${API_BASE}/api/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data?.error || 'Could not submit your request. Please try again.');
  }
  return data;
}

export async function subscribeNewsletter(email, website = '') {
  const res = await fetch(`${API_BASE}/api/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, website }),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data?.error || 'Could not subscribe right now. Please try again.');
  }
  return data;
}

export async function fetchAvailability() {
  const res = await fetch(`${API_BASE}/api/studio/availability`);
  if (!res.ok) throw new Error('Availability fetch failed');
  return res.json();
}
