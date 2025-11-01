// Current year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12, rootMargin: '0px 0px -10% 0px'});
  revealEls.forEach(el => obs.observe(el));
} else {
  // Fallback
  revealEls.forEach(el => el.classList.add('visible'));
}

// Lazy-load images with data-src (beyond native loading)
const lazyImgs = document.querySelectorAll('img[data-src]');
const loadImg = img => {
  const src = img.getAttribute('data-src');
  if (!src) return;
  img.src = src;
  img.removeAttribute('data-src');
};
if ('IntersectionObserver' in window) {
  const imgObs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        loadImg(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, {rootMargin: '200px 0px'});
  lazyImgs.forEach(img => imgObs.observe(img));
} else {
  lazyImgs.forEach(loadImg);
}
