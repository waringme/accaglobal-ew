/**
 * candidate-date-promo — grey promo band (source .rf-date-promo, e.g. "Learn more about ways
 * to partner with us"): heading, copy, an outlined arrow button and a large webchat glyph.
 * Reconstructive: one cell; a heading is the title, a paragraph holding one link only is the
 * button, any other paragraph is copy. Nodes are moved, never cloned.
 * Contract: design/components/candidate-date-promo.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function glyph(className) {
  const icon = slot(`icon-glyph ${className}`, 'span');
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .date-promo')) return;
  const promo = slot('date-promo');
  const content = slot('date-promo-content');
  const nodes = [...block.querySelectorAll(':scope > div > div')].flatMap((cell) => [...cell.children]);
  nodes.forEach((node) => {
    const link = node.querySelector('a');
    if (/^H[1-6]$/.test(node.tagName)) {
      node.classList.add('date-promo-title');
      content.append(node);
    } else if (link && link.textContent.trim() === node.textContent.trim()) {
      link.className = 'date-promo-button';
      const text = slot('date-promo-button-text', 'span');
      text.append(...link.childNodes);
      const icon = slot('date-promo-button-icon', 'span');
      icon.append(glyph('icon-glyph-right'));
      link.append(text, icon);
      const box = slot('date-promo-links');
      box.append(link);
      content.append(box);
    } else {
      content.append(node);
    }
  });
  const chat = glyph('date-promo-icon');
  promo.append(content, chat);
  block.replaceChildren(promo);
}
