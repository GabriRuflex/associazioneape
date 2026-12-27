// Freccia "Torna in cima": compare appena si scorre la pagina, uguale ovunque.
(() => {
  const freccia = document.querySelector('.torna-su');
  if (!freccia) return;
  let inAttesa = false;
  const aggiorna = () => {
    freccia.classList.toggle('visibile', window.scrollY > 100);
    inAttesa = false;
  };
  window.addEventListener('scroll', () => {
    if (!inAttesa) { inAttesa = true; requestAnimationFrame(aggiorna); }
  }, { passive: true });
  freccia.addEventListener('click', () => {
    window.scrollTo({ top: 0 });
    // La freccia sparisce: chi usa la tastiera riparte dal titolo
    document.getElementById('contenuto')?.focus({ preventScroll: true });
  });
  aggiorna();
})();
