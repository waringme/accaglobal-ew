/**
 * page-hero — knockout hero over a full-bleed photo (title with the pink full stop, intro, CTA,
 * bouncing scroll chevron). Template-slotted: authored nodes are moved into the source's slots.
 * Contract: design/components/page-hero.json
 */

const CHEVRON = '<path d="M23.2729 25.7001L0.272919 1.71208C-0.107081 1.31228 -0.0870804 0.6726 0.31292 0.292789C0.71292 -0.0870218 1.35292 -0.0670313 1.73292 0.332779L24.0029 23.5617L46.2729 0.312784C46.6529 -0.0870218 47.2929 -0.107012 47.6929 0.272793C48.0929 0.652605 48.1129 1.29229 47.7329 1.6921L24.7329 25.7001C24.3529 26.0999 23.6729 26.0999 23.2929 25.7001H23.2729Z" fill="currentColor"/>';

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

/** chevronBounce: 1 s ease every 2 s after a 400 ms delay (source timing, captureState restore) */
function bounce(chevron) {
  chevron.addEventListener('animationend', () => chevron.classList.remove('chevron-bounce'));
  const run = () => chevron.classList.add('chevron-bounce');
  setTimeout(() => {
    run();
    setInterval(run, 2000);
  }, 400);
}

export default function decorate(block) {
  const picture = block.querySelector('picture');
  const h1 = block.querySelector('h1, h2');
  const cta = [...block.querySelectorAll('p')].find((p) => p.querySelector('a') && !p.querySelector('picture'));
  const texts = [...block.querySelectorAll('p')]
    .filter((p) => p !== cta && !p.querySelector('picture') && p.textContent.trim());

  const content = slot('grid-container page-hero-content');
  const inner = slot('page-hero-inner');
  content.append(inner);
  if (h1) {
    const title = slot('page-hero-title');
    title.append(h1);
    inner.append(title);
  }
  if (texts.length) {
    const text = slot('page-hero-text');
    text.append(...texts);
    inner.append(text);
  }
  const ctas = slot('rf-btn-container page-hero-ctas');
  if (cta) {
    const a = cta.querySelector('a');
    const icon = slot('page-hero-cta-icon icon-glyph icon-glyph-right', 'span');
    icon.setAttribute('aria-hidden', 'true');
    a.append(icon);
    ctas.append(cta);
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'page-hero-chevron');
  svg.setAttribute('viewBox', '0 0 48 26');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = CHEVRON;
  ctas.append(svg);
  inner.append(ctas);

  const image = slot('page-hero-image');
  if (picture) {
    const img = picture.querySelector('img');
    img.loading = 'eager';
    img.fetchPriority = 'high';
    image.append(picture);
  }
  block.replaceChildren(content, image);
  bounce(svg);
}
