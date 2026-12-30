/* Bandeau du haut de page : au premier plan à l'arrivée, il passe derrière la photo
   quand on descend, puis suit le mouvement plus lentement que la page. */
(function () {
  const hero = document.querySelector('.hero'), devant = document.querySelector('.bandeau.devant');
  if (!hero || !devant) return;
  const piste = devant.querySelector('.bandeau-piste'), mots = piste.innerHTML;
  piste.innerHTML = mots.repeat(12);
  const derriere = devant.cloneNode(true);
  derriere.className = 'bandeau derriere';
  derriere.removeAttribute('aria-label');
  derriere.setAttribute('aria-hidden', 'true');
  devant.after(derriere);
  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  let attente = false;
  function placer() {
    attente = false;
    const y = Math.max(0, Math.min(scrollY, hero.offsetHeight + 200));
    devant.style.opacity = Math.max(0, 1 - y / 140);
    hero.style.setProperty('--suivi', calme.matches ? '0px' : (innerWidth > 1180 ? Math.min(y * 0.25, 70) : Math.min(y * 0.16, 40)).toFixed(1) + 'px');
  }
  addEventListener('scroll', () => { if (!attente) { attente = true; requestAnimationFrame(placer); } }, { passive: true });
  addEventListener('resize', placer);
  placer();
})();
