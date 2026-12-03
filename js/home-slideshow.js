(() => {
  const carousel = document.querySelector('[data-home-slideshow]');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('.story-photo')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeIndex = 0;
  slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== 0)));
  if (reducedMotion.matches || slides.length < 2) return;
  window.setInterval(() => {
    slides[activeIndex].classList.remove('is-active');
    slides[activeIndex].setAttribute('aria-hidden', 'true');
    activeIndex = (activeIndex + 1) % slides.length;
    slides[activeIndex].classList.add('is-active');
    slides[activeIndex].setAttribute('aria-hidden', 'false');
  }, 5000);
})();
