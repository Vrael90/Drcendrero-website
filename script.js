// ============================================
// AÑO DINÁMICO EN EL FOOTER
// ============================================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ============================================
// MENÚ MÓVIL
// ============================================
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');

if (navToggle && mainNav) {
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
}

// ============================================
// REVELADO SUAVE AL HACER SCROLL
// ============================================
const revealTargets = document.querySelectorAll(
  '.specialty-card, .timeline-step, .about-inner, .locations-grid, .contact-inner'
);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  revealTargets.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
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
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => observer.observe(el));
}

// ============================================
// FORMULARIO DE CONTACTO
// ============================================
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const privacyConsent = document.getElementById('privacy-consent');
const submitBtn = document.getElementById('submit-btn');

if (privacyConsent && submitBtn) {
  privacyConsent.addEventListener('change', () => {
    submitBtn.disabled = !privacyConsent.checked;
  });
}

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    formStatus.classList.remove('ok', 'error');

    if (privacyConsent && !privacyConsent.checked) {
      formStatus.textContent = 'Debe aceptar la política de privacidad antes de enviar el formulario.';
      formStatus.classList.add('error');
      return;
    }

    if (!contactForm.checkValidity()) {
      formStatus.textContent = 'Revise los campos obligatorios antes de enviar.';
      formStatus.classList.add('error');
      return;
    }

    // PENDIENTE: conectar aquí el envío real (Formspree, función serverless en Vercel, etc.)
    // Por ahora solo se confirma al paciente que los datos son correctos.
    formStatus.textContent = 'Solicitud enviada. Le responderé personalmente en 24–48 h laborables.';
    formStatus.classList.add('ok');
    contactForm.reset();
    if (submitBtn) submitBtn.disabled = true;
  });
}
