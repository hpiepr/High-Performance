/* Fond unique : un seul motif de lignes, fixe derrière toute la page */
(function () {
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'fond'); svg.setAttribute('viewBox', '0 0 1000 800');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice'); svg.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 18; i++) {
    const y = 100 + i * 48, amp = 40 + i * 9, p = document.createElementNS(NS, 'path');
    p.setAttribute('d', `M-120,${y} Q250,${y - amp} 500,${y} T1120,${y}`);
    p.setAttribute('stroke-width', (0.8 + i * 0.06).toFixed(2));
    p.setAttribute('pathLength', '1');
    p.style.setProperty('--i', i);
    svg.append(p);
  }
  document.body.prepend(svg);
})();
