/**
 * candidate-bio — people bios (AEM teaser-bio): a small square portrait beside the name, role and
 * organisation; several bios sit in a row from 768px, stacked below.
 * Reconstructive, rows classified by content (never by index):
 *   one cell with a heading and no image   the section title (accent bar)
 *   anything else                          one bio: image (any cell) + name (heading) + lines
 * Contract: design/components/candidate-bio.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .bio-inner')) return; // re-entrant
  const inner = slot('bio-inner');
  const list = slot('bio-list', 'ul');
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const nodes = [...row.querySelectorAll(':scope > div')].flatMap((c) => [...c.children]);
    const hasImage = !!row.querySelector('picture, img');
    if (!hasImage && !list.children.length && nodes.some((n) => /^H[1-6]$/.test(n.tagName))) {
      const head = slot('bio-head');
      head.append(...nodes);
      inner.append(head);
      return;
    }
    if (!nodes.length) return;
    const item = slot('bio-item', 'li');
    const media = slot('bio-image');
    const text = slot('bio-text');
    nodes.forEach((n) => {
      if (n.querySelector('picture, img') && !n.textContent.trim()) media.append(n);
      else text.append(n);
    });
    const name = text.querySelector('h1, h2, h3, h4, h5, h6');
    if (name) name.classList.add('bio-name');
    if (media.children.length) item.append(media);
    item.append(text);
    list.append(item);
  });
  inner.append(list);
  block.replaceChildren(inner);
}
