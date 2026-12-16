/**
 * candidate-tabs — vertical tabs (AEM tabs component): an optional headline, then one tab per row
 * (cell 1 = tab label, cell 2 = panel content: heading, copy, CTA). Click / arrow keys swap the
 * active tab and panel with no transition (source state classes, motion parity).
 * Reconstructive: rows classified by content (a one-cell row before the first tab = headline).
 * Card panels: a panel holding images becomes a card list — each image starts a card, the next
 * heading or lone-link paragraph is its title (its link becomes the card's stretched arrow
 * link), the rest is the description. Variant `grey`: light band, gradient active tab
 * (campaign course cards). Variant `bios` (people panels): each heading starts a bio — an
 * image authored before the heading sits left of the copy, one authored after it sits right;
 * `white` keeps the gradient active tab on a white band.
 * Contract: design/components/candidate-tabs.json
 */

let instance = 0;

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function cellsOf(row) {
  return [...row.querySelectorAll(':scope > div')];
}

function activate(tabs, panels, index, focus = false) {
  tabs.forEach((tab, i) => {
    const on = i === index;
    tab.classList.toggle('tabs-tab-active', on);
    tab.setAttribute('aria-selected', on ? 'true' : 'false');
    tab.tabIndex = on ? 0 : -1;
    panels[i].classList.toggle('tabs-panel-active', on);
    panels[i].hidden = !on;
  });
  if (focus) tabs[index].focus();
}

function bind(tabs, panels) {
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activate(tabs, panels, i));
    tab.addEventListener('keydown', (e) => {
      const last = tabs.length - 1;
      const keys = {
        ArrowDown: i === last ? 0 : i + 1,
        ArrowRight: i === last ? 0 : i + 1,
        ArrowUp: i === 0 ? last : i - 1,
        ArrowLeft: i === 0 ? last : i - 1,
        Home: 0,
        End: last,
      };
      if (e.key in keys) {
        e.preventDefault();
        activate(tabs, panels, keys[e.key], true);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(tabs, panels, i);
      }
    });
  });
}

function isImage(node) {
  if (node.matches('picture, img')) return true;
  return node.tagName === 'P' && !!node.querySelector('picture, img') && !node.textContent.trim();
}

function loneLink(node) {
  const links = node.querySelectorAll('a');
  if (links.length !== 1 || node.textContent.trim() !== links[0].textContent.trim()) return null;
  return links[0];
}

function buildCard(nodes) {
  const card = slot('tabs-card', 'li');
  const media = nodes.filter(isImage);
  const text = nodes.filter((n) => !isImage(n));
  const title = text.find((n) => /^H[1-6]$/.test(n.tagName) || (n.tagName === 'P' && loneLink(n)));
  const rest = text.filter((n) => n !== title);
  const link = title && title.querySelector('a');
  const href = link ? link.href : null;
  // card-as-link: read the href, then unwrap the authored anchor (its text stays in place)
  if (link) link.replaceWith(...link.childNodes);
  const content = slot('tabs-card-content');
  if (title) {
    content.append(slot('tabs-card-title'));
    content.lastChild.append(title);
  }
  if (rest.length) {
    content.append(slot('tabs-card-description'));
    content.lastChild.append(...rest);
  }
  const container = slot('tabs-card-container');
  container.append(content);
  if (href) {
    // stretched arrow link (source: an arrow anchor whose ::after covers the card)
    const anchor = slot('tabs-card-anchor', 'a');
    anchor.href = href;
    const arrow = slot('tabs-card-arrow', 'span');
    arrow.setAttribute('aria-hidden', 'true');
    // @ew-exempt screen-reader name of the arrow link = the card title (source a11y text)
    const name = slot('tabs-cta-sr', 'span');
    name.textContent = title.textContent.trim();
    anchor.append(arrow, name);
    container.append(anchor);
  }
  if (media.length) {
    card.append(slot('tabs-card-image'));
    card.lastChild.append(...media);
  }
  card.append(container);
  return card;
}

/** Card panels: each image opens a card; nodes before the first image stay as panel copy. */
function decorateCards(panel) {
  const nodes = [...panel.children];
  const first = nodes.findIndex(isImage);
  if (first < 0) return;
  const list = slot('tabs-cards', 'ul');
  let group = [];
  nodes.slice(first).forEach((node) => {
    if (isImage(node) && group.some((n) => !isImage(n))) {
      list.append(buildCard(group));
      group = [];
    }
    group.push(node);
  });
  if (group.length) list.append(buildCard(group));
  panel.append(list);
  panel.classList.add('tabs-panel-cards');
}

/** Bio panels: each heading opens a bio (title over image | copy; image side as authored). */
function decorateBios(panel) {
  const nodes = [...panel.children];
  const groups = [];
  let pending = [];
  nodes.forEach((node) => {
    if (/^H[1-6]$/.test(node.tagName)) {
      const lead = pending.filter(isImage);
      const rest = pending.filter((n) => !isImage(n));
      if (groups.length) groups[groups.length - 1].push(...rest);
      groups.push([...lead, node]);
      pending = [];
      return;
    }
    const current = groups[groups.length - 1];
    // an image after a bio's copy belongs to that bio (right) unless it already has one
    if (current && (!isImage(node) || !current.some(isImage))) current.push(node);
    else pending.push(node);
  });
  if (groups.length) groups[groups.length - 1].push(...pending);
  if (!groups.length) return;
  const list = slot('tabs-bios');
  groups.forEach((group) => {
    const title = group.find((n) => /^H[1-6]$/.test(n.tagName));
    const at = group.indexOf(title);
    const before = group.slice(0, at).filter(isImage);
    const after = group.slice(at + 1);
    const media = [...before, ...after.filter(isImage)];
    const bio = slot(`tabs-bio${before.length ? '' : ' tabs-bio-right'}`);
    const head = slot('tabs-bio-title');
    head.append(title);
    const row = slot('tabs-bio-row');
    if (media.length) {
      const image = slot('tabs-bio-image');
      image.append(...media);
      row.append(image);
    }
    const text = slot('tabs-bio-text');
    text.append(...after.filter((n) => !isImage(n)));
    row.append(text);
    bio.append(head, row);
    list.append(bio);
  });
  panel.append(list);
  panel.classList.add('tabs-panel-bios');
}

/** Panel CTAs: a paragraph holding one link only becomes an outline CTA with an arrow. */
function decorateCtas(panel) {
  panel.querySelectorAll('p').forEach((p) => {
    if (p.closest('.tabs-card')) return;
    const links = p.querySelectorAll('a');
    if (links.length !== 1 || p.textContent.trim() !== links[0].textContent.trim()) return;
    const a = links[0];
    const actions = slot('tabs-actions');
    p.replaceWith(actions);
    actions.append(p);
    a.classList.remove('button');
    a.classList.add('tabs-cta');
    if (!a.querySelector('.tabs-cta-icon')) {
      const icon = slot('tabs-cta-icon', 'span');
      icon.setAttribute('aria-hidden', 'true');
      a.append(icon);
    }
    const external = /^https?:/.test(a.getAttribute('href') || '')
      && new URL(a.href).host !== window.location.host;
    if (external) {
      a.target = '_blank';
      a.rel = 'noopener';
      if (!a.querySelector('.tabs-cta-sr')) {
        // @ew-exempt screen-reader hint for a new-tab link (source a11y text, presentational)
        const hint = slot('tabs-cta-sr', 'span');
        hint.textContent = 'opens in a new tab';
        a.append(hint);
      }
    }
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .tabs-inner')) return; // re-entrant
  instance += 1;
  const id = `tabs-${instance}`;
  const rows = [...block.querySelectorAll(':scope > div')];
  const inner = slot('tabs-inner');
  const headline = slot('tabs-headline');
  const tablist = slot('tabs-tablist', 'ol');
  tablist.setAttribute('role', 'tablist');
  const body = slot('tabs-body');
  body.append(tablist);
  const tabs = [];
  const panels = [];

  rows.forEach((row) => {
    const cells = cellsOf(row).filter((c) => c.childNodes.length);
    if (cells.length < 2 && !tabs.length) {
      cells.forEach((c) => headline.append(...c.childNodes));
      return;
    }
    const [labelCell, ...panelCells] = cells.length > 1 ? cells : [null, ...cells];
    const n = tabs.length;
    const tab = slot('tabs-tab', 'li');
    tab.id = `${id}-tab-${n}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', `${id}-panel-${n}`);
    const panel = slot('tabs-panel');
    panel.id = `${id}-panel-${n}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panelCells.forEach((c) => panel.append(...c.childNodes));
    if (labelCell) tab.append(...labelCell.childNodes);
    else {
      // @ew-exempt label falls back to the panel heading when the author leaves cell 1 out
      tab.textContent = (panel.querySelector('h1, h2, h3, h4, h5, h6') || panel).textContent;
    }
    if (block.classList.contains('bios')) decorateBios(panel);
    else decorateCards(panel);
    decorateCtas(panel);
    tablist.append(tab);
    body.append(panel);
    tabs.push(tab);
    panels.push(panel);
  });

  if (headline.childNodes.length) inner.append(headline);
  inner.append(body);
  block.replaceChildren(inner);
  if (!tabs.length) return;
  activate(tabs, panels, 0);
  bind(tabs, panels);
}
