/* Mode jour / nuit : suit le réglage de l'appareil, puis retient le choix du visiteur.
   Chargé dans <head> pour éviter un changement de couleur à l'ouverture. */
(function () {
  const root = document.documentElement, nuit = matchMedia('(prefers-color-scheme: dark)');
  let choix = null;
  try { choix = localStorage.getItem('hp-mode'); } catch (e) {}
  if (choix !== 'jour' && choix !== 'nuit') choix = null;
  function appliquer() {
    root.dataset.mode = choix || (nuit.matches ? 'nuit' : 'jour');
    const b = document.querySelector('.mode');
    if (b) b.setAttribute('aria-label', root.dataset.mode === 'nuit' ? 'Passer en mode jour' : 'Passer en mode nuit');
  }
  appliquer();
  nuit.addEventListener('change', appliquer);
  document.addEventListener('DOMContentLoaded', function () {
    appliquer();
    document.querySelector('.mode').addEventListener('click', function () {
      choix = root.dataset.mode === 'nuit' ? 'jour' : 'nuit';
      try { localStorage.setItem('hp-mode', choix); } catch (e) {}
      appliquer();
    });
  });
})();
