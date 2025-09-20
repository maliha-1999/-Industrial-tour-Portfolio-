/* script.js - interactivity for portfolio
   Features:
   - mobile menu toggle
   - auth modal (mock localStorage)
   - reveal on scroll (intersection observer)
   - smooth scroll with active link highlighting
   - simple form submit handlers (mock)
*/

// Helpers
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

// Mobile menu toggle
const hamburger = $('#hamburger');
const mobileMenu = $('#mobile-menu');
hamburger && hamburger.addEventListener('click', () => {
  const expanded = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', String(!expanded));
  if (!expanded) {
    mobileMenu.setAttribute('aria-hidden', 'false');
    mobileMenu.style.display = 'block';
  } else {
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenu.style.display = 'none';
  }
});

// Auto close mobile menu when clicking a mobile link
$$('[data-link-mobile]').forEach(a => a.addEventListener('click', () => {
  mobileMenu.setAttribute('aria-hidden', 'true');
  mobileMenu.style.display = 'none';
  hamburger.setAttribute('aria-expanded', 'false');
}));

// Smooth scroll + active link highlighting
const links = $$('a[data-link]');
const header = $('#site-header');
const observerOptions = { root: null, rootMargin: '0px 0px -40% 0px', threshold: 0 };

const sections = $$('main section');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.id;
    const link = document.querySelector(`a[data-link][href="#${id}"]`);
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.remove('active'));
      link && link.classList.add('active');
    }
  });
}, observerOptions);

sections.forEach(s => sectionObserver.observe(s));

links.forEach(l => l.addEventListener('click', (e) => {
  // default behavior handles anchor scrolling - ensure smooth
  e.preventDefault();
  const href = l.getAttribute('href');
  const target = document.querySelector(href);
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}));

// Reveal on scroll for elements with .reveal
const reveals = $$('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(r => revealObserver.observe(r));

// AUTH MODAL: open/close, tabs, form handling
const authModalBackdrop = $('#auth-modal');
const openAuthBtn = $('#open-auth');
const closeAuthBtn = $('#close-auth');
const authTabs = $$('.tab');
const panels = $$('.auth-form');

function openAuth() {
  authModalBackdrop.style.display = 'flex';
  authModalBackdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeAuth() {
  authModalBackdrop.style.display = 'none';
  authModalBackdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

openAuthBtn && openAuthBtn.addEventListener('click', openAuth);
closeAuthBtn && closeAuthBtn.addEventListener('click', closeAuth);

// mobile auth entry
const mobileAuth = $('#mobile-auth');
if (mobileAuth) mobileAuth.addEventListener('click', (e) => { e.preventDefault(); openAuth(); });

// tab switching (login / signup)
authTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    authTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const want = tab.dataset.tab;
    panels.forEach(p => {
      if (p.getAttribute('data-panel') === want) p.hidden = false;
      else p.hidden = true;
    });
  });
});

// Mock auth: store user to localStorage
const loginForm = $('#login-form');
const signupForm = $('#signup-form');

function setUser(user) {
  localStorage.setItem('pf_user', JSON.stringify(user));
  // small toast / feedback: for now use alert (or you can build a nicer toast)
  alert(`Welcome, ${user.name || user.email}! (saved locally)`);
  closeAuth();
}

// handle login
loginForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const email = form.email.value.trim();
  const password = form.password.value;
  if (!email || !password) return alert('Please enter email and password.');
  setUser({ email });
});

// handle signup
signupForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value;
  if (!name || !email || !password) return alert('Please fill all fields.');
  setUser({ name, email });
});

// message form (contact)
const messageForm = $('#message-form');
messageForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  // This is a mock — replace with fetch to backend / email service
  alert(`Thanks, ${fd.get('name')}! Message received (mock).`);
  e.target.reset();
});

// Set current year in footer
document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());

// Close modal on backdrop click
authModalBackdrop?.addEventListener('click', (ev) => {
  if (ev.target === authModalBackdrop) closeAuth();
});

/* OPTIONAL: keyboard close for accessibility */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // close mobile menu if open
    if (hamburger && hamburger.getAttribute('aria-expanded') === 'true') {
      mobileMenu.setAttribute('aria-hidden', 'true');
      mobileMenu.style.display = 'none';
      hamburger.setAttribute('aria-expanded', 'false');
    }
    // close modal
    if (authModalBackdrop && authModalBackdrop.style.display === 'flex') closeAuth();
  }
});
