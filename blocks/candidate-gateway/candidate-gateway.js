/**
 * candidate-gateway — hub gateway cards (source .gateway-sub-section): square image, bold title
 * with an arrow, description; the whole card is the title's link. Three a row from 768px; below,
 * a list with a 60px thumbnail on the left.
 * Reconstructive: one card per row — the cell holding a picture is the image, the other cell the
 * text (the heading's link is the card link).
 * Contract: design/components/candidate-gateway.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .gateway-grid')) return;
  const grid = slot('gateway-grid', 'ul');
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const cells = [...row.querySelectorAll(':scope > div')];
    const imageCell = cells.find((c) => c.querySelector('picture, img') && !c.querySelector('h1, h2, h3, h4, h5, h6'));
    const textCell = cells.find((c) => c !== imageCell);
    const item = slot('gateway-item', 'li');
    const link = textCell && textCell.querySelector('a');
    const card = link || slot('gateway-card');
    if (link) {
      link.className = 'gateway-card';
      // the title keeps its text; its link becomes the card (the whole card is the hit area)
      let heading = link.closest('h1, h2, h3, h4, h5, h6');
      if (!heading) {
        heading = document.createElement('h4');
        (link.closest('p') || link).replaceWith(heading);
      }
      heading.classList.add('gateway-title');
      heading.append(...link.childNodes);
      link.remove();
    }
    const image = slot('gateway-image');
    if (imageCell) image.append(imageCell.querySelector('picture') || imageCell.querySelector('img'));
    const content = slot('gateway-content');
    if (textCell) content.append(...textCell.childNodes);
    content.querySelectorAll('p').forEach((p) => p.classList.add('gateway-description'));
    const arrow = slot('icon-glyph icon-glyph-right gateway-arrow', 'span');
    arrow.setAttribute('aria-hidden', 'true');
    content.append(arrow);
    card.replaceChildren(image, content);
    item.append(card);
    grid.append(item);
  });
  block.replaceChildren(grid);
}
