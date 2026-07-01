// ============================================
// AÑO DINÁMICO EN EL FOOTER
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// MENÚ MÓVIL
// ============================================
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

// Cierra el menú al pulsar un enlace (útil en móvil)
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ============================================
// REVELADO SUAVE AL HACER SCROLL
// ============================================
const revealTargets = document.querySelectorAll(
  '.specialty-card, .timeline-step, .about-inner, .contact-inner'
);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  revealTargets.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));
}

// ============================================
// FORMULARIO DE CONTACTO
// ============================================
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    formStatus.textContent = 'Revisa los campos obligatorios antes de enviar.';
    formStatus.style.color = '#E2A0A0';
    return;
  }

  // Aquí se conectará más adelante el envío real (email, API, etc.)
  // Por ahora, solo confirmamos al usuario que hemos recibido los datos.
  formStatus.textContent = 'Solicitud enviada. Te responderé en 24–48h laborables.';
  formStatus.style.color = '';
  contactForm.reset();
});
