/**
 * candidate-related-panel — bordered aside panel: icon + title heading, then a bullet link list
 * or a list of downloadable documents. Row 1: the title. Next rows: a list of links (one cell
 * holding a <ul>), or one document per row (its link, then an optional stamp line such as
 * "Download PDF 122KB"). An image-only block renders the bare image (a sidebar promo).
 * Variants: `links` (default icon), `documents`, `info` pick the heading icon (`info` also
 * takes a description paragraph and a lone-link paragraph, rendered as the full-width red
 * button); `sidebar` moves the
 * panel into the article layout's sidebar column, above the advert (candidate-section-menu.css).
 * Contract: design/components/candidate-related-panel.json
 */

const ICONS = { documents: 'icon-related-document', info: 'icon-info' };

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function glyph(className) {
  const icon = slot(`related-panel-icon ${className}`, 'span');
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

function buildDocument(cell) {
  const link = cell.querySelector('a');
  if (!link) return null;
  link.classList.remove('button');
  link.classList.add('related-panel-item-link');
  const item = slot('related-panel-item', 'li');
  const linkP = link.closest('p');
  // the source link wraps the whole document: stamp line(s) first, then the name and icon
  const stamps = [...cell.querySelectorAll(':scope > p')].filter((p) => p !== linkP);
  stamps.forEach((p) => {
    p.classList.add('related-panel-item-stamp');
    const first = p.firstChild;
    const match = first && first.nodeType === Node.TEXT_NODE && first.textContent.match(/^(\s*\S+)([\s\S]*)$/);
    if (match) {
      const name = slot('related-panel-item-stamp-name', 'span');
      const [, word, rest] = match;
      name.textContent = word;
      first.textContent = rest;
      p.insertBefore(name, first);
    }
  });
  const text = slot('related-panel-item-name-text', 'span');
  text.append(...link.childNodes);
  const label = slot('related-panel-item-name', 'p');
  label.append(text, glyph('icon-download'));
  link.replaceChildren(...stamps, label);
  item.append(link);
  return item;
}

function keepHeight(section, side) {
  // the sidebar is absolutely positioned from 1000px: keep the section at least as tall
  const fit = () => {
    section.style.minHeight = '';
    if (getComputedStyle(side).position !== 'absolute') return;
    section.style.minHeight = `${side.offsetTop + side.offsetHeight + 40}px`;
  };
  if (window.ResizeObserver) new ResizeObserver(fit).observe(side);
  window.addEventListener('resize', fit);
  fit();
}

function toSidebar(block) {
  const wrapper = block.parentElement;
  const section = wrapper && wrapper.parentElement;
  const side = section && section.querySelector(':scope > .candidate-advert-wrapper');
  if (!side) return;
  const advert = side.querySelector(':scope > .candidate-advert');
  side.insertBefore(block, advert);
  if (!wrapper.children.length) wrapper.remove();
  side.classList.add('related-panel-sidebar');
  if (!side.dataset.relatedPanelFit) {
    side.dataset.relatedPanelFit = 'true';
    keepHeight(section, side);
  }
}

export default function decorate(block) {
  if (block.querySelector(':scope > .related-panel, :scope > .related-panel-image')) return;
  const rows = [...block.children];
  const hasText = block.textContent.trim().length > 0;
  const picture = block.querySelector('picture, img');

  if (picture && !hasText) {
    const image = slot('related-panel-image');
    image.append(picture);
    block.replaceChildren(image);
  } else {
    const panel = slot('related-panel');
    const variant = Object.keys(ICONS).find((v) => block.classList.contains(v));
    const heading = slot('related-panel-heading');
    heading.append(glyph(ICONS[variant] || 'icon-related-link'));
    const titleRow = rows.shift();
    let title = titleRow && titleRow.querySelector('h1, h2, h3, h4, h5, h6, p');
    if (!title) {
      // a bare-text cell: wrap its nodes (an authored heading or paragraph is moved as is)
      title = slot('', 'h3');
      if (titleRow) title.append(...(titleRow.querySelector(':scope > div') || titleRow).childNodes);
    }
    title.classList.add('related-panel-title');
    heading.append(title);
    panel.append(heading);

    if (variant === 'info') {
      // additional info: description paragraph(s), then a lone-link paragraph as the button
      rows.filter((row) => !row.querySelector('ul, ol')).forEach((row) => {
        const cell = row.querySelector(':scope > div') || row;
        const link = cell.querySelector('a');
        if (link && link.textContent.trim() === cell.textContent.trim()) {
          link.className = 'related-panel-button';
          const box = slot('related-panel-button-container');
          box.append(link);
          panel.append(box);
        } else if (cell.textContent.trim()) {
          [...cell.querySelectorAll(':scope > p')].forEach((p) => p.classList.add('related-panel-description'));
          const desc = slot('related-panel-description-container');
          desc.append(...cell.childNodes);
          panel.append(desc);
        }
        row.remove();
      });
      rows.splice(0, rows.length, ...[...block.children].filter((r) => r.querySelector('ul, ol')));
      if (!rows.length) {
        block.replaceChildren(panel);
        if (block.classList.contains('sidebar')) toSidebar(block);
        return;
      }
    }
    const lists = rows.flatMap((row) => [...row.querySelectorAll('ul, ol')]);
    if (lists.length) {
      const content = slot('related-panel-content');
      lists.forEach((list) => {
        list.querySelectorAll('a').forEach((a) => a.classList.remove('button'));
        content.append(list);
      });
      panel.append(content);
    } else {
      const docs = rows
        .map((row) => buildDocument(row.querySelector(':scope > div') || row))
        .filter(Boolean);
      if (docs.length) {
        const list = slot('related-panel-items', 'ul');
        list.append(...docs);
        panel.append(list);
      } else {
        panel.append(slot('related-panel-content related-panel-empty'));
      }
    }
    block.replaceChildren(panel);
  }
  if (block.classList.contains('sidebar')) toSidebar(block);
}
