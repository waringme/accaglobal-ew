/**
 * candidate-list-cards — campaign band of text cards (AEM list-cards component): a headline, then
 * cards of title, description and a dotted text link, and an optional outline "more" button.
 * Reconstructive, rows classified by content (never by index):
 *   heading, no link      the band headline (h2, accent bar)
 *   one lone link only    the "more" button under the cards
 *   anything else         one card: title (h3), description, link
 * Variants: `grey` (grey band, two to a row), `black` (black band, four to a row; the cards
 * scroll sideways below 1024).
 * Contract: design/components/candidate-list-cards.json
 */

const BLOCK_TAGS = /^(P|H[1-6]|UL|OL|DIV|TABLE|BLOCKQUOTE|PICTURE)$/;

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function wrap(className, nodes, tag = 'div') {
  const node = slot(className, tag);
  node.append(...nodes);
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
  return [...cell.childNodes].filter((n) => n.nodeType === 1 || n.textContent.trim());
}

function loneLink(node) {
  if (node.nodeType !== 1 || node.tagName !== 'P') return null;
  const links = node.querySelectorAll('a');
  if (links.length !== 1) return null;
  return node.textContent.trim() === links[0].textContent.trim() ? links[0] : null;
}

const isHeading = (n) => n.nodeType === 1 && /^H[1-6]$/.test(n.tagName);

function buildCard(nodes) {
  const title = nodes.find(isHeading);
  const links = nodes.filter((n) => n !== title && loneLink(n));
  const rest = nodes.filter((n) => n !== title && !links.includes(n));
  links.forEach((p) => {
    const a = loneLink(p);
    a.classList.remove('button');
    a.classList.add('cards-link');
  });
  const card = slot('cards-item', 'li');
  if (title) card.append(wrap('cards-title', [title]));
  if (rest.length) card.append(wrap('cards-description', rest));
  if (links.length) card.append(wrap('cards-actions', links));
  return card;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .cards-inner')) return; // re-entrant
  const inner = slot('cards-inner');
  const list = slot('cards-list', 'ul');
  let more = null;
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const nodes = [...row.querySelectorAll(':scope > div')].flatMap(nodesOf);
    if (!nodes.length) return;
    const hasLink = nodes.some((n) => n.nodeType === 1 && n.querySelector('a'));
    if (!hasLink && nodes.some(isHeading)) {
      inner.append(wrap('cards-head', nodes));
    } else if (nodes.length === 1 && loneLink(nodes[0])) {
      const a = loneLink(nodes[0]);
      a.classList.remove('button');
      a.classList.add('cards-more-button');
      more = wrap('cards-more', nodes);
    } else {
      list.append(buildCard(nodes));
    }
  });
  if (list.children.length) inner.append(list);
  if (more) inner.append(more);
  block.replaceChildren(inner);
}
