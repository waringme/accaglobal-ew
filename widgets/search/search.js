/**
 * search widget — results page over /query-index.json (the migrated pages).
 * Title matches rank first; description, then body-text matches only when no title
 * matches (the source's results lead with title hits); deduped by title + description.
 */
const PAGE_SIZE = 10;
const VISIBLE = 1;
const PARAMS = ['q', 'query', 'searchTerm', 'term'];

async function loadIndex(index = '/query-index.json') {
  const rows = [];
  for (let off = 0; ; off += 500) {
    // eslint-disable-next-line no-await-in-loop
    const resp = await fetch(`${index}?offset=${off}&limit=500`);
    if (!resp.ok) break;
    // eslint-disable-next-line no-await-in-loop
    const json = await resp.json();
    rows.push(...(json.data || []));
    if (off + 500 >= json.total) break;
  }
  return rows.filter((r) => !/noindex/i.test(r.robots || ''));
}

function cleanTitle(title) {
  return String(title || '').split(' | ')[0].trim();
}

export function rank(rows, q) {
  const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return [];
  const hasAll = (s) => terms.every((t) => String(s || '').toLowerCase().includes(t));
  const titleHits = rows.filter((r) => hasAll(r.title));
  const descHits = titleHits.length < VISIBLE
    ? rows.filter((r) => !hasAll(r.title) && hasAll(r.description)) : [];
  const textHits = titleHits.length + descHits.length < VISIBLE
    ? rows.filter((r) => !hasAll(r.title) && !hasAll(r.description) && hasAll(r.text)) : [];
  const seen = new Set();
  return [...titleHits, ...descHits, ...textHits].filter((r) => {
    const key = `${r.title}|${r.description}`.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function excerpt(row, q) {
  if (row.description) return row.description;
  const text = String(row.text || '').replace(/\s+/g, ' ');
  const at = text.toLowerCase().indexOf(q.toLowerCase().split(/\s+/)[0]);
  const start = Math.max(0, at - 80);
  return `${start ? '…' : ''}${text.slice(start, start + 220)}…`;
}

function render(block, hits, q, page) {
  const list = block.querySelector('.search-results');
  const summary = block.querySelector('.search-summary');
  const pager = block.querySelector('.search-pagination');
  list.textContent = '';
  pager.textContent = '';
  if (!q) {
    summary.textContent = '';
    return;
  }
  summary.textContent = hits.length
    ? `${hits.length} result${hits.length === 1 ? '' : 's'} for "${q}"`
    : `No results for "${q}"`;
  hits.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).forEach((row) => {
    const li = document.createElement('li');
    li.className = 'search-result';
    const h = document.createElement('h3');
    const a = document.createElement('a');
    a.href = row.path;
    a.textContent = cleanTitle(row.title);
    h.append(a);
    const p = document.createElement('p');
    p.textContent = excerpt(row, q);
    li.append(h, p);
    list.append(li);
  });
  const pages = Math.ceil(hits.length / PAGE_SIZE);
  for (let i = 1; pages > 1 && i <= pages; i += 1) {
    const a = document.createElement('a');
    const url = new URL(window.location.href);
    url.searchParams.set('q', q);
    url.searchParams.set('page', i);
    a.href = url.pathname + url.search;
    a.textContent = i;
    if (i === page) a.setAttribute('aria-current', 'page');
    pager.append(a);
  }
}

export default async function decorate(block) {
  const params = new URLSearchParams(window.location.search);
  const q = (PARAMS.map((k) => params.get(k)).find(Boolean) || '').trim();
  const page = Math.max(1, parseInt(params.get('page'), 10) || 1);
  const input = block.querySelector('.search-input');
  const form = block.querySelector('.search-form');
  form.action = window.location.pathname;
  input.value = q;
  document.querySelectorAll('.cmp-header-search-input').forEach((i) => { i.value = q; });
  const rows = q ? await loadIndex() : [];
  render(block, rank(rows, q), q, page);
}
