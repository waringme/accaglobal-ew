/**
 * candidate-quote — pull quote (source blockquote.quote): the message in large bold type over a
 * pale opening quote mark, then the author line (bold name + organisation).
 * Reconstructive: the first paragraph is the message; a later paragraph is the author line, whose
 * <strong> part is the name and the rest the organisation.
 * Contract: design/components/candidate-quote.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .quote')) return;
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const paras = cells.flatMap((cell) => {
    const ps = [...cell.querySelectorAll(':scope > p')];
    if (ps.length) return ps;
    if (!cell.textContent.trim()) return [];
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    return [p];
  });
  const quote = slot('quote', 'blockquote');
  const content = slot('quote-content');
  const [message, ...rest] = paras;
  if (message) {
    message.className = 'quote-message';
    content.append(message);
  }
  rest.forEach((p) => {
    p.className = 'quote-author';
    const name = p.querySelector('strong');
    if (name) {
      const nameSpan = slot('quote-author-name', 'span');
      nameSpan.append(...name.childNodes);
      name.replaceWith(nameSpan);
      const org = slot('quote-author-organisation', 'span');
      [...p.childNodes].filter((n) => n !== nameSpan).forEach((n) => org.append(n));
      if (org.textContent.trim()) {
        p.append(' ', org);
        org.firstChild.textContent = org.firstChild.textContent.replace(/^\s+/, '');
      }
    }
    content.append(p);
  });
  quote.append(content);
  block.replaceChildren(quote);
}
