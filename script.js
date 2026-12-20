// script.js
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const icon = hamburger.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });
  }

  // 2. Highlight Active Page Link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  // 3. Dynamic Copyright Year
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 4. Pre-filled WhatsApp & Email Contact Form
  const whatsappBtn = document.getElementById('send-whatsapp');
  const emailBtn = document.getElementById('send-email');
  const feedback = document.getElementById('form-feedback');

  function getFormData() {
    const name = document.getElementById('sender-name').value.trim();
    const topic = document.getElementById('inquiry-topic').value;
    const message = document.getElementById('sender-message').value.trim();

    if (!name || !message) {
      feedback.textContent = 'Please enter both your name and message before sending.';
      return null;
    }

    feedback.textContent = '';
    return { name, topic, message };
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const data = getFormData();
      if (!data) return;

      const text = `Hello Joshua Albert,\n\n*Name:* ${data.name}\n*Inquiry:* ${data.topic}\n*Message:* ${data.message}`;
      const whatsappUrl = `https://wa.me{encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      const data = getFormData();
      if (!data) return;

      const subject = `[Portfolio Inquiry] ${data.topic} — from ${data.name}`;
      const body = `Hello Joshua Albert,\n\nName: ${data.name}\nInquiry Type: ${data.topic}\n\nMessage:\n${data.message}`;
      const mailtoUrl = `mailto:albertjoshua249@gmail.comhttps://gmail.com{encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
    });
  }
});
