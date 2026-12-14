// Interactive particle network that reacts to the pointer.
export function initNetwork(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
  const mouse = { x: -9999, y: -9999 };
  type P = { x: number; y: number; vx: number; vy: number; r: number };
  let pts: P[] = [];
  let theme = canvas.dataset.net || 'home';
  let fade = 1;
  type Sp = { g: string; x: number; y: number; z: number; vx: number; vy: number; r: number; ph: number };
  let sp: Sp[] = [];
  let pk: { a: P; b: P; u: number; s: number }[] = [];
  let t = 0;
  const GL: Record<string, string[]> = {
    web: ['</>', '{ }', '#', '( )', '=>', '/>', '[ ]', '<div>'],
    vr: ['ring', 'vr', 'ring', 'vr', 'ring', 'ring'],
    ux: ['box', 'box', 'btn', 'box', 'cur', 'btn', 'box', 'box'],
    d3: ['cube', 'cube', 'sph', 'cube', 'sph', 'cube'],
    home: ['</>', 'ring', 'box', 'cube', 'vr', '{ }', 'sph', 'btn', 'cur', '=>'],
    data: [],
  };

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
    build();
  };

  const build = () => {
    const g = GL[theme] || [];
    const per = theme === 'home' ? 1 : 2;
    sp = []; packets = []; pk = [];
    for (let i = 0; i < g.length * per && g.length; i++) sp.push({ g: g[i % g.length], x: Math.random() * w, y: Math.random() * h, z: 0.5 + Math.random(), vx: (Math.random() - 0.5) * 0.3, vy: -0.15 - Math.random() * 0.3, r: Math.random() * 6, ph: Math.random() * 6 });
  };
  if (canvas.dataset.net === 'home') document.addEventListener('hero-theme', (e) => { theme = (e as CustomEvent<string>).detail; fade = 0; build(); });
  const dark = () => document.documentElement.dataset.theme === 'dark';

  const c1 = (a: number) => (dark() ? `rgba(43,170,225,${a})` : `rgba(10,108,158,${a + 0.1})`);
  const c2 = (a: number) => (dark() ? `rgba(124,107,255,${a})` : `rgba(90,73,224,${a + 0.1})`);
  const cube = (x: number, y: number, s: number, a: number, b: number, al: number) => {
    const v: number[][] = [];
    for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) {
      let X = i, Y = j, Z = k, c = Math.cos(a), n = Math.sin(a);
      [X, Z] = [X * c - Z * n, X * n + Z * c]; c = Math.cos(b); n = Math.sin(b); [Y, Z] = [Y * c - Z * n, Y * n + Z * c];
      v.push([x + X * s, y + Y * s]);
    }
    ctx.strokeStyle = c2(al); ctx.lineWidth = 1.2; ctx.beginPath();
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const d = i ^ j; if (d === 1 || d === 2 || d === 4) { ctx.moveTo(v[i][0], v[i][1]); ctx.lineTo(v[j][0], v[j][1]); } }
    ctx.stroke();
  };
  const drawSprite = (s: Sp) => {
    const al = 0.28 + 0.2 * Math.sin(t / 60 + s.ph), z = s.z, x = s.x + (mouse.x > 0 ? (mouse.x - w / 2) * 0.02 * z : 0), y = s.y;
    ctx.save(); ctx.lineWidth = 1.3;
    if (s.g === 'ring' || s.g === 'vr') {
      ctx.strokeStyle = c1(al + 0.1); ctx.translate(x, y); ctx.rotate(t / 300 + s.r); ctx.scale(1, 0.45 + 0.35 * Math.sin(t / 120 + s.ph));
      for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(0, 0, (20 + i * 14) * z * 1.3, 0, 6.283); ctx.stroke(); }
      if (s.g === 'vr') { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.strokeStyle = c2(al + 0.15); const a = 34 * z; ctx.beginPath(); ctx.roundRect(x - a, y - a * 0.5, a * 2, a, a * 0.3); ctx.stroke(); ctx.beginPath(); ctx.arc(x - a * 0.45, y, a * 0.22, 0, 6.283); ctx.arc(x + a * 0.45, y, a * 0.22, 0, 6.283); ctx.stroke(); }
    } else if (s.g === 'box' || s.g === 'btn') {
      ctx.strokeStyle = c1(al + 0.05); const a = (s.g === 'btn' ? 46 : 70) * z, b = (s.g === 'btn' ? 18 : 48) * z;
      ctx.beginPath(); ctx.roundRect(x, y, a, b, s.g === 'btn' ? b / 2 : 8); ctx.stroke();
      if (s.g === 'box') { ctx.beginPath(); ctx.moveTo(x + 8, y + b * 0.3); ctx.lineTo(x + a * 0.6, y + b * 0.3); ctx.moveTo(x + 8, y + b * 0.55); ctx.lineTo(x + a * 0.4, y + b * 0.55); ctx.stroke(); }
    } else if (s.g === 'cur') {
      ctx.fillStyle = c2(al + 0.3); ctx.translate(x, y); ctx.rotate(-0.3); ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(0, 22 * z); ctx.lineTo(6 * z, 17 * z); ctx.lineTo(12 * z, 26 * z); ctx.lineTo(15 * z, 24 * z); ctx.lineTo(10 * z, 15 * z); ctx.lineTo(17 * z, 14 * z); ctx.closePath(); ctx.fill();
    } else if (s.g === 'cube') { cube(x, y, 22 * z, t / 90 + s.r, t / 130 + s.ph, al + 0.1); }
    else if (s.g === 'sph') {
      ctx.strokeStyle = c1(al + 0.1); const r = 22 * z; ctx.translate(x, y); ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.stroke();
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(0, 0, r * Math.abs(Math.cos(t / 100 + i + s.ph)), r, 0, 0, 6.283); ctx.stroke(); }
      ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.3, 0, 0, 6.283); ctx.stroke();
    } else { ctx.font = `${22 * z}px ui-monospace,monospace`; ctx.fillStyle = c1(al + 0.1); ctx.fillText(s.g, x, y); }
    ctx.restore();
  };
  // data theme: a lane of pipeline stages (sources > Kafka > Bronze > Silver > Gold > reports) with packets travelling along it
  const stages = ['Sources', 'Kafka', 'Bronze', 'Silver', 'Gold', 'Reports'];
  const lane: { x: number; y: number }[] = [];
  let packets: { u: number; s: number; off: number }[] = [];
  const drawPipeline = () => {
    const y = h - 62, x0 = w * 0.08, x1 = w * 0.92; lane.length = 0;
    const n = stages.length;
    ctx.save(); ctx.lineWidth = 1.4;
    ctx.strokeStyle = c1(0.3); ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 0.6; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < n; i++) {
      const x = x0 + ((x1 - x0) * i) / (n - 1); lane.push({ x, y });
      const pulse = 0.5 + 0.5 * Math.sin(t / 40 - i * 0.9);
      ctx.fillStyle = dark() ? 'rgba(5,7,13,.9)' : 'rgba(255,255,255,.9)'; ctx.strokeStyle = i % 2 ? c2(0.45 + pulse * 0.4) : c1(0.45 + pulse * 0.4);
      ctx.beginPath(); ctx.roundRect(x - 18, y - 14, 36, 28, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = c1(0.55 + pulse * 0.3); ctx.font = '600 11px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillText(stages[i], x, y + 34);
      if (i === 2 || i === 3 || i === 4) { ctx.strokeStyle = i === 2 ? 'rgba(205,127,50,.8)' : i === 3 ? 'rgba(190,200,215,.85)' : 'rgba(255,200,60,.9)'; ctx.beginPath(); ctx.moveTo(x - 8, y - 4); ctx.lineTo(x + 8, y - 4); ctx.moveTo(x - 8, y + 2); ctx.lineTo(x + 8, y + 2); ctx.moveTo(x - 8, y + 8); ctx.lineTo(x + 8, y + 8); ctx.stroke(); }
      else { ctx.strokeStyle = c2(0.8); ctx.beginPath(); ctx.arc(x, y - 3, 5, 0, 6.283); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 5, y + 3); ctx.lineTo(x + 5, y + 3); ctx.stroke(); }
    }
    if (t % 28 === 0 && packets.length < 14) packets.push({ u: 0, s: 0.0025 + Math.random() * 0.002, off: (Math.random() - 0.5) * 8 });
    packets = packets.filter((q) => q.u < 1);
    for (const q of packets) {
      q.u += q.s; const x = x0 + (x1 - x0) * q.u, yy = y + q.off * (1 - Math.abs(q.u * 2 - 1) * 0.0);
      ctx.fillStyle = dark() ? 'rgba(196,107,255,.95)' : 'rgba(124,58,237,.95)'; ctx.shadowColor = '#c46bff'; ctx.shadowBlur = 10; ctx.fillRect(x - 3, yy - 3, 6, 6); ctx.shadowBlur = 0;
    }
    ctx.restore();
  };
  const link = 130;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    t++; ctx.clearRect(0, 0, w, h);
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
        if (d < link) { if (theme === 'home' && t % 30 === 0 && pk.length < 6 && Math.random() < 0.05) pk.push({ a, b, u: 0, s: 0.01 + Math.random() * 0.02 }); ctx.strokeStyle = dark() ? `rgba(43,170,225,${(1 - d / link) * 0.28})` : `rgba(10,108,158,${(1 - d / link) * 0.32})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 190) { ctx.strokeStyle = dark() ? `rgba(124,107,255,${(1 - dm / 190) * 0.55})` : `rgba(90,73,224,${(1 - dm / 190) * 0.6})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      ctx.fillStyle = dark() ? 'rgba(180,225,255,.85)' : 'rgba(10,108,158,.7)'; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
    }
    if (pk.length) { pk = pk.filter((q) => q.u < 1); for (const q of pk) { q.u += q.s; ctx.fillStyle = 'rgba(196,107,255,.95)'; ctx.fillRect(q.a.x + (q.b.x - q.a.x) * q.u - 2, q.a.y + (q.b.y - q.a.y) * q.u - 2, 4, 4); } }
    fade = Math.min(1, fade + 0.03); ctx.globalAlpha = fade;
    for (const q of sp) { q.x += q.vx * q.z; q.y += q.vy * q.z; if (q.y < -80) q.y = h + 60; if (q.x < -100) q.x = w + 60; if (q.x > w + 100) q.x = -60; drawSprite(q); }
    if (theme === 'data') drawPipeline();
    ctx.globalAlpha = 1;
  };

  resize();
  addEventListener('resize', resize);
  const host = canvas.parentElement!;
  host.addEventListener('pointermove', (e) => { const b = canvas.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
  host.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  if (reduce) { visible = true; frame(); cancelAnimationFrame(raf); } else frame();
}
