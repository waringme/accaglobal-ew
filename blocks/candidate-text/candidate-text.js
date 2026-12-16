/**
 * candidate-text — campaign rich text (AEM text + title + button components) in the page padding.
 * Authored as one cell of default-style content: an h2 is the section title (accent bar), an h3 a
 * sub-heading, paragraphs and lists flow as written, and a paragraph holding one link only becomes
 * the primary (red) button. Variant `intro`: the large standfirst paragraph (32/48 from 1320).
 * Content flows as authored (no slotting); nodes are moved, never cloned.
 * Contract: design/components/candidate-text.json
 */

const BLOCK_TAGS = /^(P|H[1-6]|UL|OL|DIV|TABLE|BLOCKQUOTE|PICTURE)$/;

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

/** A single-paragraph cell is delivered unwrapped (bare text): give it its paragraph back. */
function nodesOf(cell) {
  const hasBlock = [...cell.children].some((c) => BLOCK_TAGS.test(c.tagName));
  if (!hasBlock && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    return [p];
  }
  return [...cell.childNodes];
}

function loneLink(p) {
  const links = p.querySelectorAll('a');
  if (links.length !== 1 || p.querySelector('picture, img')) return null;
  return p.textContent.trim() === links[0].textContent.trim() ? links[0] : null;
}

function decorateCta(p, a) {
  p.classList.add('text-actions');
  a.classList.remove('button');
  a.classList.add('text-cta');
  if (!a.querySelector('.text-cta-icon')) {
    const icon = slot('text-cta-icon', 'span');
    icon.setAttribute('aria-hidden', 'true');
    a.append(icon);
  }
  const href = a.getAttribute('href') || '';
  if (/^https?:/.test(href) && new URL(a.href).host !== window.location.host) {
    a.target = '_blank';
    a.rel = 'noopener';
  }
}

export default function decorate(block) {
  if (block.querySelector(':scope > .text-inner')) return; // re-entrant
  const inner = slot('text-inner');
  const cells = [...block.querySelectorAll(':scope > div > div')];
  cells.forEach((cell) => inner.append(...nodesOf(cell)));
  inner.querySelectorAll(':scope > p').forEach((p) => {
    const a = loneLink(p);
    if (a) decorateCta(p, a);
  });
  block.replaceChildren(inner);
}
