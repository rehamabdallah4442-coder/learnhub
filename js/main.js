// ============ MAIN.JS — Shared across all pages ============
// Demonstrates: DOM manipulation, addEventListener, setInterval (live clock), forms

// 1) MOBILE NAV TOGGLE
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  // 2) LIVE CLOCK (Date object + setInterval)
  const clockEl = document.getElementById('liveClock');
  const dateEl = document.getElementById('liveDate');
  if (clockEl) {
    const updateClock = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      clockEl.textContent = `${h}:${m}:${s}`;
      if (dateEl) {
        dateEl.textContent = now.toLocaleDateString(undefined, {
          weekday: 'short', month: 'short', day: 'numeric'
        });
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  // 3) FOOTER YEAR
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 4) ANIMATED STAT COUNTERS (IntersectionObserver + DOM)
  const stats = document.querySelectorAll('.stat h2[data-count]');
  if (stats.length) {
    const animate = (el) => {
      const target = +el.dataset.count;
      const dur = 1600;
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        const val = Math.floor(p * target);
        el.textContent = val.toLocaleString() + (target === 98 ? '%' : '+');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { animate(e.target); obs.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    stats.forEach(s => obs.observe(s));
  }

  // 5) NEWSLETTER FORM
  const newsForm = document.getElementById('newsForm');
  if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsEmail').value.trim();
      const msg = document.getElementById('newsMsg');
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(email)) {
        msg.style.color = '#ffe2dc';
        msg.textContent = '❌ Please enter a valid email.';
        return;
      }
      msg.style.color = '#fff';
      msg.textContent = '✅ Thanks for subscribing!';
      newsForm.reset();
    });
  }
});
