/**
 * candidate-breadcrumb — black breadcrumb bar under the article banner. One cell holding a list:
 * linked items are ancestors, the item without a link is the current page.
 * Program / campaign pages (body.program, body.campaign): the bar runs in the campaign page
 * padding with chevron separators, and the template's chrome overrides (shipped with
 * candidate-teaser.css) are loaded here too, for pages whose only block is the breadcrumb.
 * Contract: design/components/candidate-breadcrumb.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > nav')) return;
  const nav = slot('breadcrumb-inner', 'nav');
  nav.setAttribute('aria-label', 'Breadcrumb');
  const list = slot('breadcrumb-list');
  const lists = [...block.querySelectorAll('ul, ol')];
  if (lists.length) {
    list.append(...lists);
  } else {
    // defensive: authors may write one paragraph per crumb instead of a list
    list.append(...block.querySelectorAll(':scope > div > div > *'));
  }
  nav.append(list);
  block.replaceChildren(nav);
  const teaserCss = '/blocks/candidate-teaser/candidate-teaser.css';
  if (document.body.matches('.program, .campaign')
    && !document.querySelector(`link[href$="${teaserCss}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${(window.hlx && window.hlx.codeBasePath) || ''}${teaserCss}`;
    document.head.append(link);
  }
}
