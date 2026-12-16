/**
 * candidate-text-image — hub rows of copy beside a picture (source .grid-container > .row >
 * .col-sm-6: body copy + link list | figure). Two columns from 768px, stacked below, in authored
 * order. Reconstructive: one row per authored row; a cell holding a picture is the figure, any
 * other cell is copy (heading, paragraphs; a list of links becomes the bordered arrow link list).
 * Contract: design/components/candidate-text-image.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function copyColumn(cell) {
  const col = slot('text-image-col text-image-copy');
  const copy = slot('text-image-body');
  [...cell.childNodes].forEach((node) => {
    if (node.nodeType === 1 && /^(UL|OL)$/.test(node.tagName) && node.querySelector('a')) {
      const list = slot('text-image-links');
      node.querySelectorAll('a').forEach((a) => {
        a.classList.remove('button');
        const icon = slot('icon-glyph icon-glyph-right text-image-link-icon', 'span');
        icon.setAttribute('aria-hidden', 'true');
        a.append(icon);
      });
      list.append(node);
      col.append(copy, list);
    } else {
      copy.append(node);
    }
  });
  if (!copy.parentElement) col.prepend(copy);
  return col;
}

function figureColumn(cell) {
  const col = slot('text-image-col text-image-figure');
  const figure = slot('text-image-picture', 'figure');
  figure.append(cell.querySelector('picture') || cell.querySelector('img'));
  col.append(figure);
  return col;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .text-image-row')) return;
  const rows = [...block.querySelectorAll(':scope > div')].map((row) => {
    const out = slot('text-image-row');
    [...row.querySelectorAll(':scope > div')].forEach((cell) => {
      const hasPicture = cell.querySelector('picture, img') && !cell.querySelector('h1, h2, h3, h4, h5, h6, ul, ol');
      out.append(hasPicture ? figureColumn(cell) : copyColumn(cell));
    });
    return out;
  });
  block.replaceChildren(...rows);
}
