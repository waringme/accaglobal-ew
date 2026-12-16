/**
 * candidate-hero-banner — article page banner: a darkened full-bleed photo behind a centred title
 * with the brand's pink full stop. Template-slotted: row 1 image, row 2 title (+ optional text).
 * Contract: design/components/candidate-hero-banner.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .hero-banner-inner')) return;
  const picture = block.querySelector('picture') || block.querySelector('img');
  const texts = [...block.querySelectorAll(':scope > div > div > *')]
    .filter((node) => !node.matches('picture, img') && !node.querySelector('picture, img'));

  const media = slot('hero-banner-media');
  if (picture) {
    const img = picture.querySelector('img') || picture;
    img.loading = 'eager';
    img.fetchPriority = 'high';
    media.append(picture);
  }
  const inner = slot('hero-banner-inner');
  texts.forEach((node) => {
    const heading = /^H[1-6]$/.test(node.tagName);
    // the pink full stop is part of the title's text on the source (a span), not a pseudo-element
    if (heading && !node.querySelector('.hero-banner-title-stop')) {
      const stop = slot('hero-banner-title-stop', 'span');
      stop.textContent = '.';
      node.append(stop);
    }
    const wrap = slot(heading ? 'hero-banner-title' : 'hero-banner-text');
    wrap.append(node);
    inner.append(wrap);
  });
  block.replaceChildren(media, inner);
}
