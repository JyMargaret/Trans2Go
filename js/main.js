document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');

  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  // Contact form
  const contactForm = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (contactForm && feedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameInput = document.getElementById('sender-name');
      const orgInput = document.getElementById('sender-org');
      const senderName = nameInput ? nameInput.value.trim() : 'Sender';
      const senderOrg = orgInput ? orgInput.value.trim() : 'your organization';

      feedback.textContent = `Inquiry recorded for ${senderName} (${senderOrg}). Thank you for reaching out to Trans2Go PH.`;
      contactForm.reset();
    });
  }
});
