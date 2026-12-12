// Interactive particle network that reacts to the pointer.
export function initNetwork(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
  const mouse = { x: -9999, y: -9999 };
  type P = { x: number; y: number; vx: number; vy: number; r: number };
  let pts: P[] = [];

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const b = canvas.getBoundingClientRect();
    w = b.width; h = b.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(110, Math.floor((w * h) / 14000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.6 + 0.6,
    }));
  };

  const dark = () => document.documentElement.dataset.theme === 'dark';
  const link = 130;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 160) { const f = (160 - d) / 160; p.vx += (dx / d) * f * 0.06; p.vy += (dy / d) * f * 0.06; }
      p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx + (Math.random() - 0.5) * 0.02; p.y += p.vy + (Math.random() - 0.5) * 0.02;
      if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < link) { ctx.strokeStyle = dark() ? `rgba(43,170,225,${(1 - d / link) * 0.28})` : `rgba(10,108,158,${(1 - d / link) * 0.32})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 190) { ctx.strokeStyle = dark() ? `rgba(124,107,255,${(1 - dm / 190) * 0.55})` : `rgba(90,73,224,${(1 - dm / 190) * 0.6})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      ctx.fillStyle = dark() ? 'rgba(180,225,255,.85)' : 'rgba(10,108,158,.7)'; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
    }
  };

  resize();
  addEventListener('resize', resize);
  const host = canvas.parentElement!;
  host.addEventListener('pointermove', (e) => { const b = canvas.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
  host.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  if (reduce) { visible = true; frame(); cancelAnimationFrame(raf); } else frame();
}
