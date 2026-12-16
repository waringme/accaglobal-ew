/**
 * candidate-list-default — campaign list of page teasers (AEM list-default component).
 * Reconstructive, rows classified by content (never by index):
 *   heading, no link      the list headline (h2, accent bar)
 *   one lone link only    the "more" link under the list
 *   anything else         one item: optional image cell | text cell (h3 title link + description)
 * The whole item is its title link's hit area (stretched link with the arrow icon).
 * Variants: `grid` (image cards, four to a row), `split` (image beside text, two to a row),
 * `featured` (first item large on the left, the rest a ruled list on the right), `grey` (grey
 * band), `inset` (grey box inside the page padding), `rule` (closing rule under the list).
 * Contract: design/components/candidate-list-default.json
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
  if (!hasBlock && cell.textContent.trim() && !cell.querySelector('picture, img')) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    return [p];
  }
  return [...cell.childNodes].filter((n) => n.nodeType === 1 || n.textContent.trim());
}

function loneLink(node) {
  if (node.nodeType !== 1 || node.tagName !== 'P') return null;
  const links = node.querySelectorAll('a');
  if (links.length !== 1 || node.querySelector('picture, img')) return null;
  return node.textContent.trim() === links[0].textContent.trim() ? links[0] : null;
}

const isHeading = (n) => n.nodeType === 1 && /^H[1-6]$/.test(n.tagName);
const isImage = (n) => n.nodeType === 1 && (n.matches('picture, img')
  || (n.tagName === 'P' && !!n.querySelector('picture, img') && !n.textContent.trim()));

function buildItem(nodes) {
  const item = slot('list-item', 'li');
  const media = nodes.filter(isImage);
  const text = nodes.filter((n) => !isImage(n));
  const title = text.find(isHeading) || text.find((n) => loneLink(n));
  const rest = text.filter((n) => n !== title);
  const link = title && title.querySelector('a');
  const wrap = (className, kids) => {
    const node = slot(className);
    node.append(...kids);
    return node;
  };
  if (media.length) item.append(wrap('list-item-image', media));
  const content = slot('list-item-content');
  if (title) content.append(wrap('list-item-title', [title]));
  if (rest.length) content.append(wrap('list-item-description', rest));
  item.append(content);
  if (link) {
    // card-as-link: the arrow anchor stretches over the item; the authored link stays in place
    link.classList.remove('button');
    link.classList.add('list-item-anchor');
    const arrow = slot('list-item-arrow', 'span');
    arrow.setAttribute('aria-hidden', 'true');
    item.append(arrow);
  }
  return item;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .list-inner')) return; // re-entrant
  const inner = slot('list-inner');
  const list = slot('list-items', 'ul');
  let more = null;
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const nodes = [...row.querySelectorAll(':scope > div')].flatMap(nodesOf);
    if (!nodes.length) return;
    const hasLink = nodes.some((n) => n.nodeType === 1 && n.querySelector('a'));
    if (!hasLink && nodes.some(isHeading) && !nodes.some(isImage)) {
      const head = slot('list-head');
      head.append(...nodes);
      inner.append(head);
    } else if (nodes.length === 1 && loneLink(nodes[0])) {
      more = slot('list-more');
      loneLink(nodes[0]).classList.remove('button');
      more.append(nodes[0]);
    } else {
      list.append(buildItem(nodes));
    }
  });
  if (list.children.length) {
    list.firstElementChild.classList.add('list-item-first');
    if (block.classList.contains('featured') && list.children.length > 1) {
      // featured: the first item beside the rest, which scroll sideways below 1024
      const rest = slot('list-items list-rest', 'ul');
      rest.append(...[...list.children].slice(1));
      const body = slot('list-body');
      body.append(list, rest);
      inner.append(body);
    } else {
      inner.append(list);
    }
  }
  if (more) inner.append(more);
  block.replaceChildren(inner);
}
