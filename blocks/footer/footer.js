/**
 * footer — the ACCA global footer (link columns with a mobile accordion, logo + social row,
 * utility links), template-slotted from the /footer document.
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const SOCIAL = ['linkedin', 'twitter', 'youtube', 'tiktok', 'facebook'];

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function footerSections(fragment) {
  const map = {};
  fragment.querySelectorAll(':scope > .section').forEach((section) => {
    const style = ['links', 'social', 'legal'].find((s) => section.classList.contains(s));
    if (style) map[style] = section.querySelector('.default-content-wrapper') || section;
  });
  return map;
}

function buildTop(section) {
  const top = el('div', 'cmp-footer-top');
  if (!section) return top;
  let item = null;
  [...section.children].forEach((child) => {
    if (child.tagName === 'P' || /^H[1-6]$/.test(child.tagName)) {
      const n = top.children.length;
      item = el('div', 'cmp-footer-top-item');
      child.classList.add('cmp-footer-top-item-text');
      // @ew-exempt the mobile accordion toggle repeats the column title (presentational)
      const toggle = el('button', 'cmp-footer-top-item-toggle', {
        type: 'button', 'aria-expanded': 'false', 'aria-controls': `footer-links-${n}`,
      });
      toggle.textContent = child.textContent;
      toggle.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
      });
      item.append(child, toggle);
      top.append(item);
    } else if (child.tagName === 'UL' && item) {
      child.className = 'cmp-footer-top-links';
      child.id = `footer-links-${top.children.length - 1}`;
      child.querySelectorAll('a').forEach((a) => {
        a.removeAttribute('title');
        a.append(el('span', 'cmp-footer-link-icon icon-glyph icon-glyph-right', { 'aria-hidden': 'true' }));
      });
      item.append(child);
    }
  });
  return top;
}

function buildMiddle(section) {
  const middle = el('div', 'cmp-footer-middle');
  const content = el('div', 'cmp-footer-middle-content');
  middle.append(content);
  if (!section) return middle;
  const logo = el('div', 'cmp-footer-middle-logo');
  const logoLink = section.querySelector(':scope > p a');
  if (logoLink) {
    logoLink.querySelectorAll('img').forEach((img) => {
      img.alt = 'ACCA Global - Logo';
      img.width = 96;
      img.height = 10;
    });
    logo.append(logoLink);
  }
  const ul = section.querySelector(':scope > ul');
  content.append(logo);
  if (ul) {
    ul.className = 'cmp-footer-social';
    [...ul.children].forEach((li) => {
      li.className = 'cmp-footer-social-item';
      const a = li.querySelector('a');
      if (!a) return;
      a.removeAttribute('title');
      const key = `${a.hostname} ${a.textContent}`.toLowerCase();
      const network = SOCIAL.find((s) => key.includes(s)) || 'linkedin';
      const text = el('span', 'cmp-footer-social-text');
      text.append(...a.childNodes);
      a.append(el('span', `cmp-footer-social-icon cmp-footer-social-icon-${network}`, { 'aria-hidden': 'true' }), text);
    });
    content.append(ul);
  }
  return middle;
}

function buildBottom(section) {
  const bottom = el('div', 'cmp-footer-bottom');
  const ul = section && section.querySelector(':scope > ul');
  if (ul) {
    ul.className = 'cmp-footer-utility-links';
    ul.querySelectorAll('a').forEach((a) => a.removeAttribute('title'));
    bottom.append(ul);
  }
  return bottom;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;
  const s = footerSections(fragment);

  block.textContent = '';
  const footer = el('div', 'cmp-footer');
  if (!s.links) footer.classList.add('cmp-footer-simplified');
  const container = el('div', 'grid-container');
  if (s.links) container.append(buildTop(s.links));
  container.append(buildMiddle(s.social), buildBottom(s.legal));
  footer.append(container);
  block.append(footer);
}
