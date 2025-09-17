// script.js — interactions, form handling, reveal on scroll, theme toggle
document.addEventListener('DOMContentLoaded', () => {
  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  // IntersectionObserver reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, {threshold: 0.12});

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Form handling
  const form = document.getElementById('helpForm');
  const modal = document.getElementById('confirmation');
  const closeModal = document.getElementById('closeModal');
  const modalOk = document.getElementById('modalOk');

  function openModal() {
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModalFn() {
    modal.setAttribute('aria-hidden', 'true');
  }
  closeModal.addEventListener('click', closeModalFn);
  modalOk.addEventListener('click', closeModalFn);

  // Save requests to localStorage (simulates a simple backend). Replace with real API in production.
  const STORAGE_KEY = 'covid_help_requests_v1';
  function loadRequests() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error('Could not parse requests', e);
      return [];
    }
  }
  function saveRequest(req) {
    const list = loadRequests();
    list.unshift(req);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  // Basic validation and submission
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const data = new FormData(form);
    const payload = {
      name: (data.get('name') || '').trim(),
      phone: (data.get('phone') || '').trim(),
      email: (data.get('email') || '').trim(),
      location: (data.get('location') || '').trim(),
      message: (data.get('message') || '').trim(),
      ts: new Date().toISOString()
    };
    // Simple client-side checks
    if (payload.name.length < 2) return showFormError('Please enter your name (min 2 characters).');
    if (!/^[0-9+().\-\s]{7,}$/.test(payload.phone)) return showFormError('Please enter a valid phone number.');
    if (payload.message.length < 8) return showFormError('Please describe your issue in more detail.');

    // Save locally (simulate sending to server)
    saveRequest(payload);

    // Clear the form and show confirmation modal
    form.reset();
    openModal();
  });

  function showFormError(msg) {
    // Minimal inline error UX — will create a temporary toast
    const toast = document.createElement('div');
    toast.textContent = msg;
    toast.style.cssText = 'position:fixed;right:18px;bottom:18px;background:#111;padding:12px 16px;border-radius:10px;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,0.5);z-index:9999';
    document.body.appendChild(toast);
    setTimeout(()=> toast.remove(), 4500);
  }

  // Accessibility: close modal on Escape
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeModalFn();
    }
  });

  // Optional: for debugging — show saved requests in console (remove in prod)
  // console.log('Saved requests:', loadRequests());
});
