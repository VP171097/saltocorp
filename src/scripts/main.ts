import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initNetwork } from './network';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

/* ---------- smooth scroll ---------- */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollTo = (t: string | number | HTMLElement) =>
  lenis ? lenis.scrollTo(t as any, { offset: -80 }) : typeof t === 'string' ? document.querySelector(t)?.scrollIntoView({ behavior: 'smooth' }) : window.scrollTo({ top: Number(t), behavior: 'smooth' });

$<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href')!;
    if (id === '#top') { e.preventDefault(); scrollTo(0); }
    else if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); scrollTo(id); }
  }),
);

/* ---------- progress bar + nav state ---------- */
const bar = document.querySelector<HTMLElement>('.progress span');
const nav = document.querySelector<HTMLElement>('[data-nav]');
let lastY = 0;
const onScroll = () => {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  nav?.classList.toggle('scrolled', y > 30);
  nav?.classList.toggle('hide', y > lastY && y > 600 && !document.querySelector('[data-mobile].open'));
  lastY = y;
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- menus ---------- */
const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
const mobile = document.querySelector<HTMLElement>('[data-mobile]');
burger?.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', String(open));
  mobile?.classList.toggle('open', open);
  open ? lenis?.stop() : lenis?.start();
});
$('[data-dd]').forEach((dd) => {
  const btn = dd.querySelector('button')!;
  btn.addEventListener('click', () => { const o = dd.classList.toggle('open'); btn.setAttribute('aria-expanded', String(o)); });
  document.addEventListener('click', (e) => { if (!dd.contains(e.target as Node)) { dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') dd.classList.remove('open'); });
});

/* ---------- hero network canvases ---------- */
$<HTMLCanvasElement>('[data-net]').forEach(initNetwork);

/* ---------- split headings ---------- */
function splitWords(el: HTMLElement) {
  const walk = (node: Node): Node => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment();
      (node.textContent || '').split(/(\s+)/).forEach((t) => {
        if (!t) return;
        if (/^\s+$/.test(t)) { frag.append(' '); return; }
        const w = document.createElement('span'); w.className = 'w';
        const i = document.createElement('span'); i.textContent = t; w.append(i); frag.append(w);
      });
      return frag;
    }
    if (node instanceof HTMLElement && !node.hasAttribute('data-rotate')) { Array.from(node.childNodes).forEach((c) => node.replaceChild(walk(c), c)); }
    return node;
  };
  Array.from(el.childNodes).forEach((c) => el.replaceChild(walk(c), c));
}
$('.split').forEach((el) => {
  splitWords(el);
  const inner = $('.w > span', el);
  if (reduce) return;
  gsap.set(inner, { yPercent: 115, rotate: 4 });
  const play = () => gsap.to(inner, { yPercent: 0, rotate: 0, duration: 1, ease: 'expo.out', stagger: 0.04 });
  const first = el.closest('.hero');
  first ? gsap.delayedCall(0.15, play) : ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: play });
});

/* ---------- reveal ---------- */
if (!reduce) {
  $('[data-reveal]').forEach((el) => {
    const d = parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0;
    const inHero = !!el.closest('.hero');
    gsap.to(el, { opacity: 1, y: 0, duration: 1, delay: (inHero ? 0.35 : 0) + d / 1000, ease: 'power3.out',
      scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 90%', once: true } });
  });
}

/* ---------- counters ---------- */
$('[data-count]').forEach((el) => {
  const to = Number(el.dataset.count);
  if (reduce) { el.textContent = String(to); return; }
  const o = { v: 0 };
  ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 2, ease: 'power2.out', onUpdate: () => (el.textContent = String(Math.round(o.v))) }) });
});

/* ---------- rotating words ---------- */
$('[data-rotate]').forEach((el) => {
  const words: string[] = JSON.parse(el.dataset.rotate || '[]');
  if (words.length < 2 || reduce) return;
  let i = 0;
  setInterval(() => {
    i = (i + 1) % words.length;
    gsap.to(el, { yPercent: -60, opacity: 0, duration: 0.35, ease: 'power2.in', onComplete: () => { el.textContent = words[i]; gsap.fromTo(el, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.55, ease: 'expo.out' }); } });
  }, 2600);
});

/* ---------- parallax ---------- */
$('[data-parallax]').forEach((el) => {
  if (reduce) return;
  gsap.to(el, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
});
if (fine && !reduce) {
  const v = document.querySelector<HTMLElement>('.hero__visual img');
  addEventListener('pointermove', (e) => {
    if (!v) return;
    const x = (e.clientX / innerWidth - 0.5) * 2, y = (e.clientY / innerHeight - 0.5) * 2;
    gsap.to('.float', { x: x * 16, y: y * 10, duration: 1, ease: 'power3.out' });
  }, { passive: true });
}

/* ---------- cursor glow, spotlight, tilt, magnetic ---------- */
if (fine) {
  const glow = document.querySelector<HTMLElement>('.cursor-glow');
  if (glow) {
    const mx = gsap.quickTo(glow, 'x', { duration: 0.6, ease: 'power3' }), my = gsap.quickTo(glow, 'y', { duration: 0.6, ease: 'power3' });
    addEventListener('pointermove', (e) => { glow.classList.add('on'); mx(e.clientX); my(e.clientY); }, { passive: true });
  }
  $('.spot').forEach((c) => c.addEventListener('pointermove', (e: Event) => {
    const ev = e as PointerEvent, r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${ev.clientX - r.left}px`); c.style.setProperty('--my', `${ev.clientY - r.top}px`);
  }));
  if (!reduce) {
    $('.tilt').forEach((c) => {
      const rx = gsap.quickTo(c, 'rotationX', { duration: 0.5, ease: 'power3' }), ry = gsap.quickTo(c, 'rotationY', { duration: 0.5, ease: 'power3' });
      gsap.set(c, { transformPerspective: 900 });
      c.addEventListener('pointermove', (e: Event) => {
        const ev = e as PointerEvent, r = c.getBoundingClientRect();
        ry(((ev.clientX - r.left) / r.width - 0.5) * 8); rx(-((ev.clientY - r.top) / r.height - 0.5) * 8);
      });
      c.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
    $('.magnetic').forEach((b) => {
      const x = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'elastic.out(1,.5)' }), y = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'elastic.out(1,.5)' });
      b.addEventListener('pointermove', (e: Event) => {
        const ev = e as PointerEvent, r = b.getBoundingClientRect();
        x((ev.clientX - (r.left + r.width / 2)) * 0.28); y((ev.clientY - (r.top + r.height / 2)) * 0.28);
      });
      b.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  }
}

/* ---------- tabs ---------- */
$('[data-tabs]').forEach((root) => {
  const btns = $<HTMLButtonElement>('[role=tab]', root), panes = $('.tabs__pane', root);
  const set = (i: number) => { btns.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', String(k === i)); }); panes.forEach((p, k) => p.classList.toggle('on', k === i)); };
  btns.forEach((b, i) => { b.addEventListener('click', () => set(i)); b.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { set((i + 1) % btns.length); btns[(i + 1) % btns.length].focus(); } if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { const n = (i - 1 + btns.length) % btns.length; set(n); btns[n].focus(); } }); });
});

/* ---------- stepper (auto-advancing, pauses on hover) ---------- */
$('[data-stepper]').forEach((root) => {
  const btns = $<HTMLButtonElement>('[role=tab]', root), panes = $('.stepper__pane', root), fill = root.querySelector<HTMLElement>('.stepper__bar i')!;
  let cur = 0, tween: gsap.core.Tween | null = null, inView = false, hover = false;
  const set = (i: number, auto = false) => {
    cur = i;
    btns.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', String(k === i)); });
    panes.forEach((p, k) => p.classList.toggle('on', k === i));
    tween?.kill(); gsap.set(fill, { width: 0 });
    if (!reduce) tween = gsap.to(fill, { width: '100%', duration: 6, ease: 'none', onComplete: () => set((cur + 1) % btns.length, true), paused: !inView || hover });
    void auto;
  };
  btns.forEach((b, i) => b.addEventListener('click', () => set(i)));
  root.addEventListener('pointerenter', () => { hover = true; tween?.pause(); });
  root.addEventListener('pointerleave', () => { hover = false; if (inView) tween?.play(); });
  ScrollTrigger.create({ trigger: root, start: 'top 80%', end: 'bottom 10%', onToggle: (s) => { inView = s.isActive; inView && !hover ? tween?.play() : tween?.pause(); } });
  set(0);
});

/* ---------- legal TOC highlight ---------- */
const toc = $<HTMLAnchorElement>('[data-toc] a');
if (toc.length) {
  toc.forEach((a) => { const t = document.querySelector(a.getAttribute('href')!); if (t) ScrollTrigger.create({ trigger: t, start: 'top 40%', end: 'bottom 40%', onToggle: (s) => s.isActive && toc.forEach((x) => x.classList.toggle('on', x === a)) }); });
}

/* ---------- forms ---------- */
$<HTMLFormElement>('[data-form]').forEach((form) => {
  const msg = form.querySelector<HTMLElement>('.form__msg')!;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let ok = true;
    $<HTMLInputElement>('input,textarea,select', form).forEach((f) => { const bad = !f.checkValidity(); f.closest('.field')?.classList.toggle('bad', bad); if (bad) ok = false; });
    msg.className = 'form__msg';
    if (!ok) { msg.textContent = 'Please fill in all required fields correctly.'; msg.classList.add('err'); return; }
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const endpoint = form.dataset.endpoint;
    const btn = form.querySelector('button')!; btn.disabled = true;
    try {
      if (endpoint) {
        const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error('bad');
        form.reset(); msg.textContent = 'Thank you! Your message has been sent — we’ll respond within 24 hours.'; msg.classList.add('ok');
      } else {
        const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
        location.href = `mailto:mail@saltocorp.com?subject=${encodeURIComponent((form.dataset.kind || 'Contact') + (data.subject ? ' — ' + data.subject : ''))}&body=${encodeURIComponent(body)}`;
        msg.textContent = 'Opening your email app with your message ready to send…'; msg.classList.add('ok');
      }
    } catch { msg.textContent = 'Something went wrong. Please email mail@saltocorp.com directly.'; msg.classList.add('err'); }
    btn.disabled = false;
  });
});

/* ---------- refresh after fonts/images ---------- */
addEventListener('load', () => ScrollTrigger.refresh());
