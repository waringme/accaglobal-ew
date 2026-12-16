/**
 * candidate-page-intro — the article's lead paragraph(s), large bold standfirst above the body.
 * Contract: design/components/candidate-page-intro.json
 */

export default function decorate(block) {
  if (block.querySelector(':scope > .page-intro')) return;
  const intro = document.createElement('div');
  intro.className = 'page-intro';
  // a single-paragraph cell is delivered unwrapped (bare text): move every node, not just elements
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => intro.append(...cell.childNodes));
  block.replaceChildren(intro);
}
