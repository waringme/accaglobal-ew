/**
 * candidate-body-copy — body copy (eyebrow, heading, paragraphs, stacked arrow links) with an
 * optional second column holding a bordered link list. One row: copy cell | optional list cell.
 * Variant `article`: long-form article body — every authored node (paragraphs, lists, headings,
 * tables, images) is moved as is into one content slot, nothing is promoted to eyebrow/title/CTA.
 * Variant `article links`: one bulleted list of links rendered as the article's bordered link list.
 * Contract: design/components/candidate-body-copy.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function arrowLink(p) {
  const a = p.querySelector('a');
  a.classList.remove('button');
  const text = slot('rf-btn-text', 'span');
  text.append(...a.childNodes);
  const icon = slot('rf-btn-icon icon-glyph icon-glyph-right', 'span');
  icon.setAttribute('aria-hidden', 'true');
  a.append(text, icon);
  return p;
}

function buildCopy(cell) {
  const copy = slot('body-copy');
  const nodes = [...cell.children];
  const headingIndex = nodes.findIndex((n) => /^H[1-6]$/.test(n.tagName));
  const isCta = (n) => n.tagName === 'P' && n.querySelector('a') && n.textContent.trim() === n.querySelector('a').textContent.trim();
  const before = headingIndex > 0 ? nodes.slice(0, headingIndex) : [];
  if (before.length) {
    const eyebrow = slot('t-heading-5');
    eyebrow.append(...before);
    copy.append(eyebrow);
  }
  if (headingIndex >= 0) {
    const title = slot('body-copy-title');
    title.append(nodes[headingIndex]);
    copy.append(title);
  }
  const rest = nodes.slice(headingIndex + 1);
  const ctas = rest.filter(isCta);
  const body = rest.filter((n) => !ctas.includes(n));
  if (body.length) {
    const content = slot('body-copy-content');
    content.append(...body);
    copy.append(content);
  }
  if (ctas.length) {
    const container = slot('rf-btn-container rf-btn-container-stacked');
    ctas.forEach((p) => container.append(arrowLink(p)));
    copy.append(container);
  }
  return copy;
}

function buildList(cell) {
  const list = slot('link-list');
  const ul = cell.querySelector('ul');
  if (!ul) return null;
  ul.querySelectorAll('a').forEach((a) => {
    const icon = slot('link-list-icon icon-glyph icon-glyph-right', 'span');
    icon.setAttribute('aria-hidden', 'true');
    a.append(icon);
  });
  list.append(ul);
  return list;
}

function decorateArticle(block) {
  // a body copy right after another one: the source's .body-copy + .body-copy gap
  const prev = block.parentElement && block.parentElement.previousElementSibling;
  if (prev && prev.querySelector(':scope > .candidate-body-copy')) block.classList.add('body-copy-follows');
  // variant links: the article's bordered link list (source .link-list-container)
  if (block.classList.contains('links')) {
    const list = buildList(block);
    if (list) {
      block.replaceChildren(list);
      return;
    }
  }
  const copy = slot('body-copy');
  const content = slot('body-copy-content');
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => content.append(...cell.childNodes));
  copy.append(content);
  block.replaceChildren(copy);
}

export default function decorate(block) {
  if (block.classList.contains('article')) {
    if (!block.querySelector(':scope > .body-copy, :scope > .link-list')) decorateArticle(block);
    return;
  }
  const container = slot('grid-container');
  const row = slot('grid-row');
  container.append(row);
  const cells = [...block.querySelectorAll(':scope > div > div')];
  cells.forEach((cell) => {
    const col = slot(cells.length > 1 ? 'grid-col grid-col-half-at-1000' : 'grid-col');
    const onlyList = cell.children.length === 1 && cell.firstElementChild.tagName === 'UL';
    const content = onlyList ? buildList(cell) : buildCopy(cell);
    if (content) col.append(content);
    row.append(col);
  });
  block.replaceChildren(container);
}
