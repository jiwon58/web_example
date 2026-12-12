const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let lastBurst = -Infinity;

function scatterStars(event) {
  if (event.pointerType !== 'mouse' || reducedMotion.matches || event.timeStamp - lastBurst < 55) return;
  lastBurst = event.timeStamp;

  const rotation = Math.random() * Math.PI * 2;
  for (let i = 0; i < 4; i++) {
    const angle = rotation + i * Math.PI / 2 + Math.random() * .5;
    const radius = 18 + Math.random() * 32;
    const star = document.createElement('span');
    star.className = 'cursor-star';
    star.setAttribute('aria-hidden', 'true');
    star.style.left = event.clientX + 'px';
    star.style.top = event.clientY + 'px';
    star.style.width = 6 + Math.random() * 9 + 'px';
    star.style.backgroundColor = i % 2 ? '#c88025' : '#ffda81';
    document.body.append(star);

    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const burst = star.animate([
      { transform: 'scale(0)', opacity: 0 },
      { transform: `translate(${x * .45}px, ${y * .45}px) scale(1)`, opacity: 1, offset: .24 },
      { transform: `translate(${x}px, ${y + 8}px) rotate(65deg) scale(0)`, opacity: 0 }
    ], { duration: 420 + Math.random() * 200, easing: 'ease-out' });
    burst.onfinish = burst.oncancel = () => star.remove();
  }
}

window.addEventListener('pointermove', scatterStars, { passive: true });
