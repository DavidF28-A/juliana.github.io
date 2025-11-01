// Mantener solo utilidades mínimas. Sin animaciones extra ni botones.
// Fix de viewport en móviles (100vh real)
function setVhUnit() {
  const vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
}
setVhUnit();
window.addEventListener('resize', setVhUnit);
