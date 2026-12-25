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

  const modal = form.closest('#contactModal');
  const modalCard = form.closest('.modal-card');
  let successEl = null;
  let warmedUp = false;

  function warmBackend() {
    if (warmedUp || (!apiBase && !isLocalHost)) return;
    warmedUp = true;
    fetch(`${apiBase}/api/health`, { method: 'GET', mode: 'cors' }).catch(() => {});
  }

  form.addEventListener('focusin', warmBackend, { once: true });
  if (modal) {
    new MutationObserver(() => {
      if (modal.classList.contains('open')) warmBackend();
      if (!modal.classList.contains('open') && successEl) {
        resetSuccessView();
      }
    }).observe(modal, { attributes: true, attributeFilter: ['class'] });
  }

  function resetSuccessView() {
    if (successEl) {
      successEl.remove();
      successEl = null;
    }
    modalCard?.classList.remove('is-submitted');
    form.hidden = false;
    statusEl.className = 'modal-status';
    statusEl.replaceChildren();
  }

  function showSuccessView(refCode) {
    resetSuccessView();
    form.hidden = true;
    modalCard?.classList.add('is-submitted');

    const wrap = document.createElement('div');
    wrap.className = 'mf-success';
    wrap.setAttribute('role', 'status');
    wrap.setAttribute('aria-live', 'polite');

    const svgNS = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(svgNS, 'svg');
    icon.setAttribute('viewBox', '0 0 64 64');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('class', 'mf-success-icon');
    const circle = document.createElementNS(svgNS, 'circle');
    circle.setAttribute('cx', '32');
    circle.setAttribute('cy', '32');
    circle.setAttribute('r', '30');
    circle.setAttribute('fill', '#16A34A');
    const check = document.createElementNS(svgNS, 'path');
    check.setAttribute('d', 'M20 33.2l8.2 8.2L44.5 23.8');
    check.setAttribute('stroke', '#FFFFFF');
    check.setAttribute('stroke-width', '4.8');
    check.setAttribute('stroke-linecap', 'round');
    check.setAttribute('stroke-linejoin', 'round');
    icon.append(circle, check);

    const heading = document.createElement('h3');
    heading.textContent = 'Request sent!';

    const body = document.createElement('p');
    body.textContent = "You've successfully sent a request and we'll get back to you soon.";

    const ref = document.createElement('span');
    ref.className = 'mf-success-ref';
    ref.textContent = `Reference: ${refCode}`;

    const againBtn = document.createElement('button');
    againBtn.type = 'button';
    againBtn.className = 'mf-success-btn';
    againBtn.textContent = 'Send another request';
    againBtn.addEventListener('click', () => {
      resetSuccessView();
      form.querySelector('input:not([type="hidden"])')?.focus();
    });

    wrap.append(icon, heading, body, ref, againBtn);
    (modalCard || form.parentElement).appendChild(wrap);
    successEl = wrap;
  }

  async function postWithRetry(payload, maxRetries = 2) {
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const res = await fetch(`${apiBase}/api/leads`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.status >= 502 && res.status <= 504 && attempt < maxRetries) {
          statusEl.textContent = 'Waking up server, please wait…';
          await new Promise((r) => setTimeout(r, 3500));
          continue;
        }
        return res;
      } catch (err) {
        if (attempt < maxRetries) {
          statusEl.textContent = 'Waking up server, please wait…';
          await new Promise((r) => setTimeout(r, 3500));
          continue;
        }
        throw err;
      }
    }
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
    statusEl.className = 'modal-status';
    statusEl.textContent = 'Sending…';

    try {
      const res = await postWithRetry(payload);
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        statusEl.className = 'modal-status is-error';
        statusEl.textContent = data.error || 'Could not send right now. Please email support@mkavs.com.';
        return;
      }

      form.reset();
      showSuccessView(data.id);
    } catch {
      statusEl.className = 'modal-status is-error';
      statusEl.textContent = 'Unable to reach the server. Please email support@mkavs.com.';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}
