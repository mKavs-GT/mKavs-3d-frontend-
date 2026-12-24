/**
 * Wires the 3D website's #contactForm modal to the backend POST /api/leads endpoint.
 */
export function initContactForm({ formSelector = '#contactForm', statusSelector = '#formStatus' } = {}) {
  const form = document.querySelector(formSelector);
  const statusEl = document.querySelector(statusSelector);
  if (!form || !statusEl) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const isLocalHost = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  const configuredBase = String(window.MKAVS_API_BASE || '').trim();
  const apiBase = (configuredBase || (isLocalHost ? 'http://localhost:4000' : '')).replace(/\/+$/, '');

  if (!apiBase && !isLocalHost) {
    console.warn('[contact-form] window.MKAVS_API_BASE is empty — set your deployed backend URL in api-config.js.');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);

    const firstName = String(fd.get('firstName') || '').trim();
    const lastName = String(fd.get('lastName') || '').trim();
    const name = [firstName, lastName].filter(Boolean).join(' ').trim();
    const email = String(fd.get('email') || '').trim();
    const service = String(fd.get('service') || '').trim();
    const message = String(fd.get('message') || '').trim();
    const website = String(fd.get('website') || '').trim();
    const updatesEl = form.querySelector('input[name="updates"]');

    const payload = {
      mode: service || message ? 'project' : 'enquiry',
      name,
      email,
      projectType: service,
      description: message,
      subscribeUpdates: Boolean(updatesEl?.checked),
      website,
    };

    if (submitBtn) submitBtn.disabled = true;
    statusEl.textContent = 'Sending…';

    try {
      const res = await fetch(`${apiBase}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        statusEl.textContent = data.error || 'Could not send right now. Please email support@mkavs.com.';
        return;
      }

      statusEl.textContent = `Received! Reference: ${data.id} — we’ll reply shortly.`;
      form.reset();
    } catch {
      statusEl.textContent = 'Unable to reach the server. Please email support@mkavs.com.';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
