/**
 * panel-list — a row of black tiles (title, text, arrow link), three across from 1000px.
 * Reconstructive: one tile per authored row.
 * Contract: design/components/panel-list.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export default function decorate(block) {
  const container = slot('grid-container');
  const outer = slot('grid-row grid-row-inside');
  const wrap = slot('panel-list-wrap');
  const inner = slot('grid-row panel-list-inner');
  outer.append(slot('section-heading'), wrap);
  wrap.append(inner);
  container.append(outer);

  [...block.children].forEach((row) => {
    const nodes = [...row.querySelectorAll(':scope > div > *')];
    if (!nodes.length) return;
    const col = slot('grid-col grid-col-third-at-600 panel-list-panel');
    const tile = slot('panel-tile scheme-black');
    const heading = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
    const cta = nodes.filter((n) => n.tagName === 'P' && n.querySelector('a')).pop();
    const text = nodes.filter((n) => n !== heading && n !== cta);
    if (heading) {
      const title = slot('panel-tile-title');
      title.append(heading);
      tile.append(title);
    }
    const content = slot('panel-tile-content');
    content.append(...text);
    tile.append(content);
    if (cta) {
      const a = cta.querySelector('a');
      a.classList.remove('button');
      const label = slot('rf-btn-text', 'span');
      label.append(...a.childNodes);
      const icon = slot('rf-btn-icon icon-glyph icon-glyph-right', 'span');
      icon.setAttribute('aria-hidden', 'true');
      a.append(label, icon);
      const btns = slot('rf-btn-container');
      btns.append(cta);
      tile.append(btns);
    }
    col.append(tile);
    inner.append(col);
  });
  block.replaceChildren(container);
}
