/* =========================================
   NEXUS — script.js
   ========================================= */

'use strict';

// ── Custom Cursor ──────────────────────────
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
let mx = -100, my = -100;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  setTimeout(() => {
    cursorTrail.style.left = mx + 'px';
    cursorTrail.style.top  = my + 'px';
  }, 60);
});

document.querySelectorAll('a, button, input, textarea, select, .service-card, .portfolio-card, .testimonial-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%,-50%) scale(2.5)'; });
  el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; });
});

// ── Navbar scroll ──────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Mobile Menu ──────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('show');
  hamburger.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('show');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── Reveal on Scroll ──────────────────────
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

reveals.forEach(el => revealObserver.observe(el));

// ── Animated Counters ────────────────────
function animateCounter(el, target, duration = 1800) {
  const isDecimal = target % 1 !== 0;
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const value = target * ease;
    el.textContent = isDecimal
      ? value.toFixed(1)
      : Math.floor(value).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statNums = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseFloat(entry.target.dataset.target);
      animateCounter(entry.target, target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => counterObserver.observe(el));

// ── Terminal Typewriter ──────────────────
const terminalBody = document.getElementById('terminalBody');
const lines = [
  { text: '$ nexus init --project my-ai-app', type: 'cmd', delay: 400 },
  { text: 'Initializing NEXUS workspace...', type: 'out', delay: 800 },
  { text: '✓ API credentials configured', type: 'success', delay: 1100 },
  { text: '✓ Region set: us-east-1', type: 'success', delay: 1350 },
  { text: '✓ Model router online', type: 'success', delay: 1600 },
  { text: '', type: 'out', delay: 1850 },
  { text: '$ nexus deploy --model gpt-4o --scale auto', type: 'cmd', delay: 2000 },
  { text: 'Deploying inference endpoint...', type: 'out', delay: 2500 },
  { text: '⚡ Auto-scaling: enabled', type: 'warning', delay: 2750 },
  { text: '✓ Endpoint live → api.nexus.io/v1', type: 'success', delay: 3100 },
  { text: '✓ Latency: 11ms (p99)', type: 'success', delay: 3400 },
  { text: '', type: 'out', delay: 3650 },
  { text: '$ nexus status', type: 'cmd', delay: 3800 },
  { text: 'STATUS  ██████████  100%  OPERATIONAL', type: 'success', delay: 4300 },
];

function typewriterLine(lineObj, callback) {
  const span = document.createElement('span');
  span.className = 't-line ' + lineObj.type;
  terminalBody.appendChild(span);
  let i = 0;
  const speed = 28;
  const type = () => {
    if (i < lineObj.text.length) {
      span.textContent += lineObj.text[i++];
      setTimeout(type, speed + Math.random() * 20);
    } else {
      span.innerHTML += '<br>';
      terminalBody.scrollTop = terminalBody.scrollHeight;
      if (callback) callback();
    }
  };
  if (lineObj.text === '') {
    span.innerHTML = '<br>';
    terminalBody.scrollTop = terminalBody.scrollHeight;
    if (callback) setTimeout(callback, 50);
  } else {
    type();
  }
}

function runTerminal(index = 0) {
  if (index >= lines.length) {
    // Add blinking cursor at end
    const cursor = document.createElement('span');
    cursor.className = 't-cursor';
    terminalBody.appendChild(cursor);
    return;
  }
  const line = lines[index];
  const delay = index === 0 ? line.delay : line.delay - lines[index - 1].delay;
  setTimeout(() => {
    typewriterLine(line, () => runTerminal(index + 1));
  }, delay);
}

// Start terminal after a short pause
setTimeout(runTerminal, 600);

// ── Contact Form ─────────────────────────
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const btnText     = document.getElementById('btnText');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  btnText.textContent = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    btnText.textContent = '✓ Message Sent!';
    submitBtn.style.background = '#28c840';
    contactForm.reset();

    setTimeout(() => {
      btnText.textContent = 'Send Message';
      submitBtn.disabled = false;
      submitBtn.style.background = '';
    }, 3500);
  }, 1400);
});

// ── Smooth anchor scroll ──────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── Active nav link highlight ─────────────
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + entry.target.id
          ? 'var(--cyan)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── Parallax subtle on hero orbs ─────────
window.addEventListener('mousemove', e => {
  const cx = (e.clientX / window.innerWidth  - 0.5) * 20;
  const cy = (e.clientY / window.innerHeight - 0.5) * 20;
  document.querySelectorAll('.hero-orb').forEach((orb, i) => {
    const factor = (i + 1) * 0.4;
    orb.style.transform = `translate(${cx * factor}px, ${cy * factor}px)`;
  });
}, { passive: true });
