/* ============================================
   PIXELCRAFT — main.js
   ============================================ */

/* ─── SCROLL REVEAL ─── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('on');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.sr').forEach(el => revealObserver.observe(el));

/* ─── HAMBURGER MENU (mobile) ─── */
const hamburger = document.getElementById('hamburger');
const navList   = document.querySelector('nav ul');

if (hamburger && navList) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navList.classList.toggle('mobile-open');
  });

  /* Cierra el menú al hacer click en un link */
  navList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navList.classList.remove('mobile-open');
    });
  });
}

/* ─── NAV: agrega sombra al hacer scroll ─── */
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.3)';
  } else {
    nav.style.boxShadow = 'none';
  }
}, { passive: true });

/* ─── FORMULARIO → WHATSAPP ─── */
const submitBtn = document.getElementById('sbtn');

if (submitBtn) {
  submitBtn.addEventListener('click', () => {
    const nombre   = document.getElementById('f-nombre');
    const contacto = document.getElementById('f-contacto');
    const tipo     = document.getElementById('f-tipo');
    const mensaje  = document.getElementById('f-mensaje');

    // Validación básica
    if (!nombre.value.trim()) {
      nombre.focus();
      nombre.style.borderColor = '#e74c3c';
      setTimeout(() => nombre.style.borderColor = '', 1500);
      return;
    }

    if (!contacto.value.trim()) {
      contacto.focus();
      contacto.style.borderColor = '#e74c3c';
      setTimeout(() => contacto.style.borderColor = '', 1500);
      return;
    }

    // Armar mensaje para WhatsApp
    const tipoValor    = tipo.value || 'No especificado';
    const mensajeValor = mensaje.value.trim() || 'Sin descripción adicional.';

    const texto = `Hola, me contacto desde tu web PixelCraft.

*Nombre:* ${nombre.value.trim()}
*Contacto:* ${contacto.value.trim()}
*Tipo de web:* ${tipoValor}
*Proyecto:* ${mensajeValor}`;

    const url = `https://wa.me/595994260284?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');
  });
}

/* ─── SMOOTH SCROLL para links internos ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
