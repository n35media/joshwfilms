// ── Active nav link ──
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // ── Carousels ──
  document.querySelectorAll('.carousel-wrap').forEach(wrap => {
    const track = wrap.querySelector('.carousel-track');
    const items = track.querySelectorAll('.carousel-item');
    const visibleCount = () => window.innerWidth <= 768 ? 2 : 5;
    let current = 0;
    const max = () => Math.max(0, items.length - visibleCount());

    const prev = wrap.closest('.carousel-section')?.querySelector('.prev-btn');
    const next = wrap.closest('.carousel-section')?.querySelector('.next-btn');

    const update = () => {
      const itemW = items[0].offsetWidth + 12;
      track.style.transform = `translateX(-${current * itemW}px)`;
    };

    prev?.addEventListener('click', () => { if (current > 0) { current--; update(); } });
    next?.addEventListener('click', () => { if (current < max()) { current++; update(); } });
    window.addEventListener('resize', update);
  });

  // ── Lightbox ──
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');

  document.querySelectorAll('.thumb[data-img]').forEach(t => {
    t.addEventListener('click', () => {
      lbImg.src = t.dataset.img;
      lb.classList.add('open');
    });
  });

  lb?.querySelector('.lightbox-close')?.addEventListener('click', () => lb.classList.remove('open'));
  lb?.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });
});
