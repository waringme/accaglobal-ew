/**
 * cta-band — brand-gradient band: one heading and outlined arrow buttons.
 * Template-slotted: the authored heading and CTA paragraphs are moved into the source's slots.
 * Contract: design/components/cta-band.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export default function decorate(block) {
  const heading = block.querySelector('h1, h2, h3, h4, h5, h6');
  const ctas = [...block.querySelectorAll('p')].filter((p) => p.querySelector('a'));
  const container = slot('grid-container');
  const inner = slot('cta-band-inner');
  container.append(inner);
  if (heading) {
    const wrap = slot('cta-band-heading');
    wrap.append(heading);
    inner.append(wrap);
  }
  const buttons = slot('cta-band-buttons');
  ctas.forEach((p) => {
    const a = p.querySelector('a');
    a.classList.remove('button');
    const text = slot('cta-band-button-text', 'span');
    text.append(...a.childNodes);
    const icon = slot('cta-band-button-icon', 'span');
    icon.setAttribute('aria-hidden', 'true');
    a.append(text, icon);
    buttons.append(p);
  });
  inner.append(buttons);
  block.replaceChildren(container);
}
