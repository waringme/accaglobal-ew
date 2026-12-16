/**
 * candidate-section-menu — article sibling navigation in the left rail. Authored: a paragraph
 * with the "Back to <strong>parent</strong>" link, then a list of the section's pages; the
 * list item without a link is the current page. The section holding this block takes the article
 * layout (rail | article | sidebar), see candidate-section-menu.css.
 * Contract: design/components/candidate-section-menu.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > nav')) return;
  const nav = slot('section-menu', 'nav');
  nav.setAttribute('aria-label', 'Section menu');
  // top-level lists only: the current item may hold its own pages as a nested list
  const lists = [...block.querySelectorAll('ul, ol')].filter((l) => !l.parentElement.closest('ul, ol'));
  // an expanded current item (no link of its own, a nested list): its label set off in a span
  block.querySelectorAll('li').forEach((li) => {
    const sub = li.querySelector(':scope > ul, :scope > ol');
    if (!sub || li.querySelector(':scope > a')) return;
    const label = document.createElement('span');
    label.className = 'section-menu-current';
    [...li.childNodes].filter((n) => n !== sub && !(n.nodeType === Node.ELEMENT_NODE && n.matches('ul, ol')))
      .forEach((n) => label.append(n));
    label.textContent = label.textContent.trim();
    li.prepend(label);
  });
  // the back link: a link outside the list, as its <p> (unwrapped to a bare <a> when it is the
  // cell's only paragraph)
  const backs = [...block.querySelectorAll('a')]
    .filter((a) => !a.closest('li'))
    .map((a) => a.closest('p') || a);

  if (backs.length) {
    const back = slot('section-menu-back');
    backs.forEach((p) => {
      const icon = slot('fa-icon-container', 'span');
      const glyph = slot('icon-left', 'span');
      glyph.setAttribute('aria-hidden', 'true');
      icon.append(glyph);
      (p.matches('a') ? p : p.querySelector('a')).prepend(icon);
      back.append(p);
    });
    nav.append(back);
  }
  if (lists.length) {
    const items = slot('section-menu-items');
    items.append(...lists);
    nav.append(items);
  }
  // leftovers (headings, stray paragraphs) stay visible above the list
  const rest = [...block.querySelectorAll(':scope > div > div > *')];
  if (rest.length) nav.prepend(...rest);
  block.replaceChildren(nav);
}
