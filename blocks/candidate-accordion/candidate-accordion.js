/**
 * candidate-accordion — campaign accordion (AEM accordion component), closed panels with a
 * chevron, one bordered group per run of items. Reconstructive, rows classified by content:
 *   two cells           an item: label | panel content (copy, lists, links)
 *   one cell, heading   a sub-heading above the next group (h3)
 *   one cell, copy      a note between groups
 * A label authored as a heading (h3) stays a heading around the control (source header level).
 * The section style `split` lays the section out as copy (left) | accordion (right) from 1024.
 * Contract: design/components/candidate-accordion.json
 */

const BLOCK_TAGS = /^(P|H[1-6]|UL|OL|DIV|TABLE|BLOCKQUOTE|PICTURE)$/;
let instance = 0;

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

function toggle(button, panel, open) {
  button.setAttribute('aria-expanded', open ? 'true' : 'false');
  button.closest('.accordion-item').classList.toggle('accordion-item-open', open);
  panel.hidden = !open;
}

function buildItem(labelCell, panelCell) {
  instance += 1;
  const id = `accordion-${instance}`;
  const item = slot('accordion-item');
  // a role=button control, never a <button>: the label is authored text (layout-view editable)
  const button = slot('accordion-button');
  button.setAttribute('role', 'button');
  button.tabIndex = 0;
  button.id = `${id}-button`;
  button.setAttribute('aria-controls', `${id}-panel`);
  const title = slot('accordion-title', 'span');
  // the label cell's text moves into the button (a bare-text cell or its single paragraph)
  const labelNodes = nodesOf(labelCell);
  // a label authored as a heading keeps its heading level around the control (source h3 header)
  const heading = labelNodes.find((n) => n.nodeType === 1 && /^H[1-6]$/.test(n.tagName));
  labelNodes.forEach((n) => title.append(...(n.nodeType === 1 && /^(P|H[1-6])$/.test(n.tagName)
    ? [...n.childNodes] : [n])));
  const icon = slot('accordion-icon', 'span');
  icon.setAttribute('aria-hidden', 'true');
  button.append(title, icon);
  const panel = slot('accordion-panel');
  panel.id = `${id}-panel`;
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-labelledby', button.id);
  panel.append(...nodesOf(panelCell));
  if (heading) {
    const header = document.createElement(heading.tagName);
    header.className = 'accordion-header';
    header.append(button);
    item.append(header, panel);
  } else item.append(button, panel);
  toggle(button, panel, false);
  const flip = () => toggle(button, panel, button.getAttribute('aria-expanded') !== 'true');
  button.addEventListener('click', flip);
  button.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flip();
    }
  });
  return item;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .accordion-inner')) return; // re-entrant
  const inner = slot('accordion-inner');
  let group = null;
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const cells = [...row.querySelectorAll(':scope > div')];
    if (cells.length >= 2) {
      if (!group) {
        group = slot('accordion-group');
        inner.append(group);
      }
      group.append(buildItem(cells[0], cells[1]));
      return;
    }
    group = null;
    const nodes = cells.length ? nodesOf(cells[0]) : [];
    if (!nodes.some((n) => n.textContent.trim())) return;
    const isHeading = nodes.some((n) => n.nodeType === 1 && /^H[1-6]$/.test(n.tagName));
    const note = slot(isHeading ? 'accordion-heading' : 'accordion-note');
    note.append(...nodes);
    inner.append(note);
  });
  block.replaceChildren(inner);
}
