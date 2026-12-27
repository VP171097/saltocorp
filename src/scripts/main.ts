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
if (!reduce && fine) {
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
  document.documentElement.classList.toggle('menu-open', open);
  open ? lenis?.stop() : lenis?.start();
});
$('[data-mpanel]').forEach((a) => {
  const show = () => {
    const k = a.getAttribute('data-mpanel');
    $('[data-mpanel]').forEach((x) => x.classList.toggle('on', x === a));
    $('[data-panel]').forEach((x) => x.classList.toggle('on', x.getAttribute('data-panel') === k));
  };
  a.addEventListener('mouseenter', show);
  a.addEventListener('focus', show);
  a.addEventListener('click', (e) => { e.preventDefault(); show(); });
});
$('[data-dd]').forEach((dd) => {
  const btn = dd.querySelector('button')!;
  btn.addEventListener('click', () => { const o = dd.classList.toggle('open'); btn.setAttribute('aria-expanded', String(o)); });
  document.addEventListener('click', (e) => { if (!dd.contains(e.target as Node)) { dd.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') dd.classList.remove('open'); });
});

/* ---------- hero device screens ---------- */
const dev = Array.from(document.querySelectorAll<HTMLImageElement>('.laptop__screen img'));
if (dev.length > 1 && !reduce) { let k = 0; setInterval(() => { dev[k].classList.remove('on'); k = (k + 1) % dev.length; dev[k].classList.add('on'); }, 3200); }

/* ---------- hero network canvases ---------- */
if (fine) $<HTMLCanvasElement>('[data-net]').forEach(initNetwork); // decorative; skipped on touch devices for speed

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
    if (el.closest('.hero')) return; // hero reveals are CSS-driven (see global.css)
    const d = parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0;
    gsap.to(el, { opacity: 1, y: 0, duration: 1, delay: d / 1000, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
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
  const themes: string[] = JSON.parse((el as HTMLElement).dataset.themes || '[]');
  let i = 0;
  setInterval(() => {
    i = (i + 1) % words.length;
    if (themes[i]) document.dispatchEvent(new CustomEvent('hero-theme', { detail: themes[i] }));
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

/* ---------- analytics events ---------- */
const track = (name: string, props: Record<string, string> = {}) => {
  const w = window as any;
  try { (w.dataLayer = w.dataLayer || []).push({ event: name, ...props }); w.gtag?.('event', name, props); w.plausible?.(name, { props }); } catch { /* ignore */ }
};
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
  if (el) track(el.dataset.track!, { page: location.pathname });
});

/* ---------- forms (endpoint if configured, otherwise prefilled email) ---------- */
const cfg = (document.querySelector('[data-form]') as HTMLElement | null)?.dataset;
$<HTMLFormElement>('[data-form]').forEach((form) => {
  const msg = form.querySelector<HTMLElement>('.form__msg')!;
  const validate = (scope: ParentNode = form) => {
    let ok = true;
    const seenRadio = new Set<string>();
    $<HTMLInputElement>('input,textarea,select', scope).forEach((f) => {
      if (f.type === 'radio') {
        if (seenRadio.has(f.name)) return; seenRadio.add(f.name);
        const grp = $<HTMLInputElement>(`input[name="${f.name}"]`, form);
        const bad = grp.some((r) => r.required) && !grp.some((r) => r.checked);
        grp[0].closest('.chips')?.classList.toggle('bad', bad); if (bad) ok = false; return;
      }
      const bad = !f.checkValidity(); f.closest('.field')?.classList.toggle('bad', bad); if (bad) ok = false;
    });
    return ok;
  };

  // multi-step quote wizard
  if (form.hasAttribute('data-wizard')) {
    const panes = $('.wizard__pane', form), next = form.querySelector<HTMLButtonElement>('[data-next]')!, prev = form.querySelector<HTMLButtonElement>('[data-prev]')!, submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
    const label = form.querySelector('[data-step-label]')!, fill = form.querySelector<HTMLElement>('.wizard__bar i')!;
    let i = 0;
    const show = (n: number) => {
      i = n; panes.forEach((p, k) => p.classList.toggle('on', k === n));
      prev.hidden = n === 0; next.hidden = n === panes.length - 1; submit.hidden = n !== panes.length - 1;
      label.textContent = `Step ${n + 1} of ${panes.length}`; fill.style.width = `${((n + 1) / panes.length) * 100}%`; msg.textContent = '';
    };
    next.addEventListener('click', () => { if (validate(panes[i])) { track('quote_step', { step: String(i + 1) }); show(i + 1); } else { msg.className = 'form__msg err'; msg.textContent = 'Please choose an option to continue.'; } });
    prev.addEventListener('click', () => show(i - 1));
    const pre = new URLSearchParams(location.search).get('type');
    if (pre) { const pk = form.querySelector<HTMLInputElement>('input[name=package]'); if (pk) pk.value = pre; }
    show(0);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.className = 'form__msg';
    if (!validate()) { msg.textContent = 'Please fill in all required fields correctly.'; msg.classList.add('err'); return; }
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (data.botcheck) return; // honeypot
    delete data.botcheck;
    const endpoint = form.dataset.endpoint || cfg?.endpoint;
    const key = (document.documentElement.dataset.formKey || '');
    const btn = form.querySelector<HTMLButtonElement>('button[type=submit]')!; btn.disabled = true;
    const kind = form.dataset.kind || 'Contact';
    try {
      if (endpoint) {
        const payload: Record<string, string> = { ...data, form: kind, page: location.href, subject: `${kind} — SaltoCorp website${data.name ? ' (' + data.name + ')' : ''}` };
        if (key) payload.access_key = key;
        const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
        if (!r.ok) throw new Error('bad');
        form.reset(); track('form_submit', { form: kind });
        if (form.hasAttribute('data-wizard')) for (let n = 0; n < 3; n++) form.querySelector<HTMLButtonElement>('[data-prev]')?.click();
        msg.className = 'form__msg ok'; msg.textContent = 'Thank you! Your request has been sent — we’ll respond within 24 hours.';
      } else {
        const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
        track('form_submit', { form: kind, mode: 'mailto' });
        location.href = `mailto:mail@saltocorp.com?subject=${encodeURIComponent(kind + (data.subject ? ' — ' + data.subject : data.name ? ' — ' + data.name : ''))}&body=${encodeURIComponent(body)}`;
        msg.textContent = 'Opening your email app with your message ready to send. Prefer WhatsApp? Use the green button.'; msg.classList.add('ok');
      }
    } catch { msg.textContent = 'Something went wrong. Please email mail@saltocorp.com or message us on WhatsApp.'; msg.classList.add('err'); }
    btn.disabled = false;
  });
});

/* ---------- floating action buttons: appear after first scroll ---------- */
const fab = document.querySelector<HTMLElement>('[data-fab]');
if (fab) fab.classList.add('show'); // always visible, floating at the right corner

/* ---------- refresh after fonts/images ---------- */
addEventListener('load', () => ScrollTrigger.refresh());


/* ---------- theme toggle (dark default) ---------- */
{
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const btn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const apply = (t: 'light' | 'dark') => {
    root.dataset.theme = t;
    meta?.setAttribute('content', t === 'dark' ? '#05070d' : '#ffffff');
    btn?.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  };
  apply(root.dataset.theme === 'light' ? 'light' : 'dark');
  btn?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('theme', next); } catch {}
  });
}

/* ---------- carousels (home: latest insights) ---------- */
$('[data-car]').forEach((car) => {
  const sec = car.closest('section');
  const step = () => (car.querySelector('.car__card') as HTMLElement | null)?.getBoundingClientRect().width ?? 320;
  sec?.querySelector('[data-car-prev]')?.addEventListener('click', () => car.scrollBy({ left: -(step() + 24), behavior: 'smooth' }));
  sec?.querySelector('[data-car-next]')?.addEventListener('click', () => car.scrollBy({ left: step() + 24, behavior: 'smooth' }));
});
