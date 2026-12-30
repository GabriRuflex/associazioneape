// Freccia "Torna in cima": compare appena si scorre la pagina, uguale ovunque.
(() => {
  const freccia = document.querySelector('.torna-su');
  if (!freccia) return;
  let inAttesa = false;
  const aggiorna = () => {
    const visibile = window.scrollY > 100;
    // Se la freccia sparisce mentre è selezionata, la tastiera riparte dal titolo
    if (!visibile && document.activeElement === freccia) document.getElementById('contenuto')?.focus({ preventScroll: true });
    freccia.classList.toggle('visibile', visibile);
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
