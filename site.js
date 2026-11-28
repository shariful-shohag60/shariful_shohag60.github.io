(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  header.appendChild(progress);
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true }); updateProgress();
  const nav = header.querySelector('.main-nav');
  if (nav) {
    const toggle = document.createElement('button');
    toggle.className = 'menu-toggle'; toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Open navigation'); toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<span></span><span></span><span></span>';
    nav.parentNode.insertBefore(toggle, nav);
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', open);
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Open navigation'); } });
  }
  const reveal = document.querySelectorAll('.section, .project-card, .interest-card, .skill-card, .award-card, .academic-item');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveal.forEach(el => el.classList.add('will-reveal'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    reveal.forEach(el => observer.observe(el));
  }
  const top = document.createElement('button'); top.className = 'back-to-top'; top.type = 'button';
  top.setAttribute('aria-label','Back to top'); top.textContent = '↑'; document.body.appendChild(top);
  const updateTop = () => top.classList.toggle('visible', window.scrollY > 450);
  window.addEventListener('scroll', updateTop, { passive: true }); updateTop();
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
