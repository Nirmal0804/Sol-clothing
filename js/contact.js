/**
 * SÖL / SAGE STUDIO - CONTACT & FAQ LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {
  // Contact Form Validation
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Validate Name
      const nameInput = document.getElementById('contact-name');
      const nameGroup = nameInput.closest('.form-group');
      if (!nameInput.value.trim()) {
        nameGroup.classList.add('has-error');
        nameInput.classList.add('error');
        isValid = false;
      } else {
        nameGroup.classList.remove('has-error');
        nameInput.classList.remove('error');
      }

      // Validate Email
      const emailInput = document.getElementById('contact-email');
      const emailGroup = emailInput.closest('.form-group');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        emailGroup.classList.add('has-error');
        emailInput.classList.add('error');
        isValid = false;
      } else {
        emailGroup.classList.remove('has-error');
        emailInput.classList.remove('error');
      }

      // Validate Subject
      const subjectSelect = document.getElementById('contact-subject');
      const subjectGroup = subjectSelect.closest('.form-group');
      if (!subjectSelect.value) {
        subjectGroup.classList.add('has-error');
        subjectSelect.classList.add('error');
        isValid = false;
      } else {
        subjectGroup.classList.remove('has-error');
        subjectSelect.classList.remove('error');
      }

      // Validate Message
      const messageInput = document.getElementById('contact-message');
      const messageGroup = messageInput.closest('.form-group');
      if (messageInput.value.trim().length < 10) {
        messageGroup.classList.add('has-error');
        messageInput.classList.add('error');
        isValid = false;
      } else {
        messageGroup.classList.remove('has-error');
        messageInput.classList.remove('error');
      }

      if (isValid) {
        showToast('Message dispatched. Our concierge team will respond within 24 hours.');
        contactForm.reset();
      }
    });

    // Clear error on input
    contactForm.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('input', () => {
        field.classList.remove('error');
        field.closest('.form-group')?.classList.remove('has-error');
      });
    });
  }

  // FAQ Accordion Controls
  document.querySelectorAll('.faq-accordion-wrap .accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion-item');
      const content = item.querySelector('.accordion-content');
      const isOpen = item.classList.contains('active');

      // Accordion toggle
      if (isOpen) {
        item.classList.remove('active');
        content.style.maxHeight = null;
      } else {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  // Expand first FAQ item initially
  const firstFaq = document.querySelector('.faq-accordion-wrap .accordion-item');
  if (firstFaq) {
    firstFaq.classList.add('active');
    const content = firstFaq.querySelector('.accordion-content');
    if (content) content.style.maxHeight = content.scrollHeight + 'px';
  }
});
