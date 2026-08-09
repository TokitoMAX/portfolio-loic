/* =========================================================
   LOÏC VILLERONCE | PORTFOLIO
   Interactive Script — Multilingual (FR/EN) & Smooth Navigation
   ========================================================= */

// ─── NAVBAR SCROLL ───────────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ─── HAMBURGER MENU ──────────────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  const spans = hamburger.querySelectorAll('span');
  const isActive = navLinks.classList.contains('active');
  spans[0].style.transform = isActive ? 'translateY(7px) rotate(45deg)' : '';
  spans[1].style.opacity = isActive ? '0' : '1';
  spans[2].style.transform = isActive ? 'translateY(-7px) rotate(-45deg)' : '';
});

// Close menu on nav link click
navLinks?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '1';
    });
  });
});

// ─── LANGUAGE TOGGLE (FR / EN) ───────────────────────────────────────────────
let currentLang = 'fr';
const langBtn = document.getElementById('lang-btn');
const langLabel = document.getElementById('lang-label');

langBtn?.addEventListener('click', () => {
  currentLang = currentLang === 'fr' ? 'en' : 'fr';
  if (langLabel) langLabel.textContent = currentLang === 'fr' ? 'EN' : 'FR';
  
  // Toggle all elements with data-fr and data-en
  document.querySelectorAll('[data-fr][data-en]').forEach(el => {
    const text = el.getAttribute(`data-${currentLang}`);
    if (text) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else {
        el.innerHTML = text;
      }
    }
  });
});

// ─── CANVAS PARTICLE ANIMATION (GREEN BRANDING) ──────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.size = Math.random() * 2 + 0.4;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.5 + 0.2;
      const colors = ['#10b981', '#00e676', '#6ee7b7', '#059669', '#ffffff'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.life = 0;
      this.maxLife = Math.random() * 300 + 200;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      if (this.life > this.maxLife || this.x < 0 || this.x > w || this.y < 0 || this.y > h) {
        this.reset();
      }
    }
    draw() {
      const progress = this.life / this.maxLife;
      const fade = progress < 0.1 ? progress / 0.1 : progress > 0.9 ? (1 - progress) / 0.1 : 1;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity * fade;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function init() {
    resize();
    particles = Array.from({ length: 80 }, () => new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => { p.update(); p.draw(); });

    // Draw green connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#10b981';
          ctx.globalAlpha = (1 - dist / 110) * 0.15;
          ctx.lineWidth = 0.6;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize, { passive: true });
  init();
  animate();
})();

// ─── ANIMATED COUNTER ────────────────────────────────────────────────────────
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(start).toLocaleString();
  }, 16);
}

// ─── INTERSECTION OBSERVER ───────────────────────────────────────────────────
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
};

// Reveal on scroll
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.section-title, .section-desc, .about-grid, .project-hero-card, .service-card, .eco-card, .why-card, .contact-wrapper, .pillar').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Counter observer
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numEls = entry.target.querySelectorAll('.stat-num');
      numEls.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        animateCounter(el, target);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) counterObserver.observe(heroStats);

// ─── STAGGER CARDS ───────────────────────────────────────────────────────────
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.service-card, .eco-card, .pillar');
      cards.forEach((card, i) => {
        setTimeout(() => {
          card.classList.add('visible');
        }, i * 100);
      });
      staggerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.services-grid, .ecosystem-grid, .project-pillars').forEach(el => {
  staggerObserver.observe(el);
});

// ─── SMOOTH SCROLL ───────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── ACTIVE NAV LINK ─────────────────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => {
        item.classList.remove('active-nav');
        if (item.getAttribute('href') === `#${entry.target.id}`) {
          item.classList.add('active-nav');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ─── FORMSPREE ASYNC SUBMISSION HANDLER ────────────────────────────────────────
function setupFormspreeHandler(formId, successId, submitBtnId) {
  const form = document.getElementById(formId);
  const successMsg = document.getElementById(successId);
  const submitBtn = document.getElementById(submitBtnId);
  if (!form || !submitBtn) return;

  const originalBtnHTML = submitBtn.innerHTML;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Envoi en cours...';
    submitBtn.disabled = true;

    try {
      const formData = new FormData(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Envoyé avec succès !';
        if (successMsg) {
          successMsg.style.display = 'flex';
        }
        form.reset();
        setTimeout(() => {
          submitBtn.innerHTML = originalBtnHTML;
          submitBtn.disabled = false;
          if (successMsg) successMsg.style.display = 'none';
        }, 5000);
      } else {
        throw new Error('Server returned an error');
      }
    } catch (err) {
      console.error('Form submission error:', err);
      alert('Une erreur est survenue lors de l\'envoi. Veuillez réessayer ou contacter directement Loïc sur LinkedIn.');
      submitBtn.innerHTML = originalBtnHTML;
      submitBtn.disabled = false;
    }
  });
}

// Bind Formspree handlers to main contact form & landing page forms
setupFormspreeHandler('contact-form', 'form-success', 'submit-btn');
setupFormspreeHandler('tremplin-form', 'tremplin-success', 'tremplin-submit');
setupFormspreeHandler('oneonone-form', 'one-success', 'one-submit');
setupFormspreeHandler('copilotage-form', 'co-success', 'co-submit');

// ─── CURSOR GLOW (GREEN) ─────────────────────────────────────────────────────
(function initCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 320px;
    height: 320px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%);
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: all 0.12s ease;
    will-change: transform;
  `;
  document.body.appendChild(glow);

  window.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });
})();

// ─── TILT EFFECT ─────────────────────────────────────────────────────────────
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});

const style = document.createElement('style');
style.textContent = `
  .nav-links a.active-nav {
    color: var(--text-primary) !important;
    background: rgba(16, 185, 129, 0.15) !important;
  }
`;
document.head.appendChild(style);

// ─── IMAGE LIGHTBOX MODAL (DAYCOLIS POSTER) ──────────────────────────────────
function openImageModal(imgSrc, titleText) {
  let modal = document.getElementById('lightbox-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'lightbox-modal';
    modal.innerHTML = `
      <div class="lightbox-overlay" id="lightbox-overlay">
        <div class="lightbox-content">
          <div class="lightbox-header">
            <h4 id="lightbox-title">${titleText || 'Affiche Officielle DayColis'}</h4>
            <button class="lightbox-close" id="lightbox-close" aria-label="Fermer">&times;</button>
          </div>
          <div class="lightbox-body">
            <img id="lightbox-img" src="${imgSrc}" alt="Affiche DayColis HD">
          </div>
          <div class="lightbox-footer">
            <a href="${imgSrc}" download="DayColis-Affiche.png" class="btn btn-primary btn-sm">
              <i class="fa-solid fa-download"></i> Télécharger l'Affiche HD
            </a>
            <a href="${imgSrc}" target="_blank" class="btn btn-ghost btn-sm">
              <i class="fa-solid fa-up-right-from-square"></i> Ouvrir plein écran
            </a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('#lightbox-close');
    const overlay = modal.querySelector('#lightbox-overlay');
    closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) modal.style.display = 'none';
    });
  } else {
    document.getElementById('lightbox-img').src = imgSrc;
    document.getElementById('lightbox-title').textContent = titleText || 'Affiche Officielle DayColis';
  }
  modal.style.display = 'flex';
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('.poster-trigger') || e.target.closest('[data-poster]');
  if (trigger) {
    e.preventDefault();
    const imgSrc = trigger.getAttribute('href') || 'assets/daycolis-flyer.png';
    const title = trigger.getAttribute('title') || 'Affiche Officielle DayColis | Package Concierge';
    openImageModal(imgSrc, title);
  }
});

console.log('%c DomTom Connect Portfolio | Vert, Noir, Blanc ', 'background: #10b981; color: #04080f; padding: 8px 16px; border-radius: 6px; font-weight: bold;');
