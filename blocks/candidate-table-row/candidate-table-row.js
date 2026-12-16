/**
 * candidate-table-row — key facts table (AEM table-row rows in a grey box): each row is a red
 * heading beside its content (copy, lists), split by a rule from 1024px, stacked below.
 * Reconstructive: every row with two cells is a fact (heading | content); a one-cell row before
 * the first fact holding a heading is the block title.
 * Contract: design/components/candidate-table-row.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function nodesOf(cell) {
  const blocky = [...cell.children].some((c) => /^(P|H[1-6]|UL|OL|DIV)$/.test(c.tagName));
  if (!blocky && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    return [p];
  }
  return [...cell.children];
}

export default function decorate(block) {
  if (block.querySelector(':scope > .key-info-inner')) return; // re-entrant
  const inner = slot('key-info-inner');
  const box = slot('key-info-rows');
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const cells = [...row.querySelectorAll(':scope > div')].filter((c) => c.textContent.trim());
    if (cells.length === 1 && !box.children.length) {
      const head = slot('key-info-head');
      head.append(...nodesOf(cells[0]));
      inner.append(head);
      return;
    }
    if (cells.length < 2) return;
    const fact = slot('key-info-row');
    const heading = slot('key-info-heading');
    heading.append(...nodesOf(cells[0]));
    const content = slot('key-info-content');
    cells.slice(1).forEach((c) => content.append(...nodesOf(c)));
    fact.append(heading, content);
    box.append(fact);
  });
  inner.append(box);
  block.replaceChildren(inner);
}
