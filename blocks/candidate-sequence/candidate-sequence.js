/**
 * candidate-sequence — numbered step sequence (AEM teaser-sequence): a large title, then outlined
 * step boxes joined by chevrons, each with its number and title sitting on the top border.
 * Reconstructive, rows classified by content (never by index):
 *   one cell with a heading   the sequence title
 *   two cells                 a step: number | step title (heading) + description
 *   one cell, other content   a step without an authored number (numbered automatically)
 * Variant `grey`: full-bleed light band with its own vertical padding.
 * Contract: design/components/candidate-sequence.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

/** A single-paragraph cell is delivered unwrapped (bare text): give it its paragraph back. */
function nodesOf(cell) {
  if (!cell) return [];
  const blocky = [...cell.children].some((c) => /^(P|H[1-6]|UL|OL|DIV)$/.test(c.tagName));
  if (!blocky && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    return [p];
  }
  return [...cell.children];
}

export default function decorate(block) {
  if (block.querySelector(':scope > .sequence-inner')) return; // re-entrant
  const inner = slot('sequence-inner');
  const list = slot('sequence-items', 'ol');
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const cells = [...row.querySelectorAll(':scope > div')].filter((c) => c.textContent.trim());
    const isTitle = cells.length === 1 && cells[0].querySelector('h1, h2, h3, h4')
      && !list.children.length && !inner.children.length;
    if (isTitle) {
      const title = slot('sequence-title');
      title.append(...nodesOf(cells[0]));
      inner.append(title);
      return;
    }
    if (!cells.length) return;
    const [indexCell, bodyCell] = cells.length > 1 ? cells : [null, cells[0]];
    const item = slot('sequence-item', 'li');
    const heading = slot('sequence-heading');
    const index = slot('sequence-index', 'span');
    index.textContent = indexCell ? indexCell.textContent.trim()
      : String(list.children.length + 1).padStart(2, '0');
    heading.append(index);
    const nodes = nodesOf(bodyCell);
    const title = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
    if (title) {
      title.classList.add('sequence-item-title');
      heading.append(title);
    }
    const desc = slot('sequence-desc');
    desc.append(...nodes.filter((n) => n !== title));
    item.append(heading, desc);
    list.append(item);
  });
  inner.append(list);
  block.replaceChildren(inner);
}
