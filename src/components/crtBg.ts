/**
 * Subtle 60fps Cathode-Ray Electron Beam & Phosphor Scanline Canvas for Hero
 */
export function mountCrtHeroCanvas(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0;
  let w = 0;
  let h = 0;
  let pointerX = 0.65;
  let pointerY = 0.42;
  let targetX = 0.65;
  let targetY = 0.42;
  let scanY = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.floor(rect.width * dpr));
    h = Math.max(1, Math.floor(rect.height * dpr));
    canvas.width = w;
    canvas.height = h;
  };

  const onMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  };

  const getAccentRgb = (): [number, number, number] => {
    const theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'phosphor') return [30, 232, 104];
    if (theme === 'print') return [232, 75, 16];
    return [255, 87, 25];
  };

  const draw = () => {
    pointerX += (targetX - pointerX) * 0.06;
    pointerY += (targetY - pointerY) * 0.06;

    ctx.clearRect(0, 0, w, h);
    const [r, g, b] = getAccentRgb();

    // Soft phosphor cursor bloom
    const cx = pointerX * w;
    const cy = pointerY * h;
    const rad = Math.max(w, h) * 0.44;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.14)`);
    grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, 0.04)`);
    grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Slow horizontal cathode beam sweep
    if (!reduced) {
      scanY = (scanY + h * 0.0016) % (h + 140);
      const beam = ctx.createLinearGradient(0, scanY - 70, 0, scanY + 20);
      beam.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
      beam.addColorStop(0.75, `rgba(${r}, ${g}, ${b}, 0.045)`);
      beam.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.fillStyle = beam;
      ctx.fillRect(0, scanY - 70, w, 90);
    }

    // Subtle cathode scanline weave
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.025)`;
    for (let y = 0; y < h; y += 6) {
      ctx.fillRect(0, y, w, 1);
    }

    if (!reduced) {
      raf = requestAnimationFrame(draw);
    }
  };

  resize();
  draw();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', onMove, { passive: true });

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onMove);
  };
}
