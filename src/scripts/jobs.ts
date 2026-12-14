export type Job = { title: string; type: string; location: string; experience: string; summary: string; details: string; ref?: string; posted?: string; department?: string; slug?: string };

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function csv(t: string) {
  const rows: string[][] = []; let r: string[] = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { r.push(c); c = ''; }
    else if (ch === '\n') { r.push(c); rows.push(r); r = []; c = ''; }
    else if (ch !== '\r') c += ch;
  }
  if (c || r.length) { r.push(c); rows.push(r); }
  const head = rows.shift()!.map((h) => h.trim().toLowerCase());
  return rows.map((x) => Object.fromEntries(head.map((h, i) => [h, (x[i] || '').trim()])));
}

export async function loadJobs(url: string | undefined, fallbackJson: string | undefined): Promise<Job[]> {
  let list: Job[] | null = null;
  if (url) {
    try {
      const rows = csv(await (await fetch(url)).text());
      list = rows.filter((x) => x.title && (x.status || 'open').toLowerCase() !== 'closed').map((x) => ({
        title: x.title, type: x.type || '', location: x.location || '', experience: x.experience || '', summary: x.summary || '', details: x.details || '',
        ref: x.ref || '', posted: x.posted || '', department: x.department || '', slug: x.slug || '',
      }));
    } catch { /* fall back */ }
  }
  list = list ?? JSON.parse(fallbackJson || '[]');
  return list!.map((j) => ({ ...j, slug: j.slug || slugify(j.title) }));
}

export function el(tag: string, cls?: string, text?: string) { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

/** details text: "## Heading" starts a section, "- " lines are bullets, other lines are paragraphs. */
export function renderDetails(into: HTMLElement, text: string) {
  let sec: HTMLElement | null = null, ul: HTMLElement | null = null;
  const section = (h: string) => { sec = el('section', 'jd__sec'); sec.append(el('h2', '', h)); into.append(sec); ul = null; };
  text.split('\n').forEach((line) => {
    const l = line.trim(); if (!l) return;
    if (l.startsWith('##')) { section(l.replace(/^#+\s*/, '')); return; }
    if (!sec) section('Role overview');
    if (l.startsWith('-')) { if (!ul) { ul = el('ul'); sec!.append(ul); } ul.append(el('li', '', l.replace(/^-\s*/, ''))); }
    else { ul = null; sec!.append(el('p', '', l)); }
  });
}
