(() => {
  const hero = document.querySelector('.hero');

  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  document.addEventListener('pointermove', (event) => {
    const xOffset = (event.clientX / window.innerWidth - 0.5) * 10;
    const yOffset = (event.clientY / window.innerHeight - 0.5) * -10;
    hero.style.transform = `rotateX(${yOffset}deg) rotateY(${xOffset}deg)`;
  });
})();
