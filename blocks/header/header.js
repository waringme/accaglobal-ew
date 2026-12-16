/**
 * header — the ACCA global header (leaderboard advert, utility bar, logo, search, actions,
 * country selector, mega-menu navigation, mobile drawer), template-slotted from the /nav document.
 * Contract: design/components/header.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';
import { loadPlacement } from '../../scripts/adbutler.js';

const LARGE = window.matchMedia('(width >= 1320px)');
const SEARCH_SVG = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10.5 0C16.299 0 21 4.701 21 10.5S16.299 21 10.5 21 0 16.299 0 10.5 4.701 0 10.5 0zm0 2a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM17 18.265 18.265 17 24 22.736 22.735 24 17 18.265z" fill="currentColor"></path></svg>';

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

/** Moves an authored link's text into a span (the source's label hook) and adds the class. */
function styleLink(a, className, wrap = false) {
  a.className = className;
  a.removeAttribute('title');
  if (wrap && !a.querySelector(':scope > span')) {
    const label = document.createElement('span');
    label.append(...a.childNodes);
    a.append(label);
  }
  return a;
}

/** The /nav sections, keyed by their section-metadata style. */
function navSections(fragment) {
  const map = {};
  fragment.querySelectorAll(':scope > .section').forEach((section) => {
    const style = ['leaderboard', 'utility', 'brand', 'navigation', 'tools', 'country']
      .find((s) => section.classList.contains(s));
    if (style) map[style] = section.querySelector('.default-content-wrapper') || section;
  });
  return map;
}

function buildLeaderboard(section) {
  const a = section && section.querySelector('a');
  if (!a) return null;
  const container = el('div', 'advert-container advert-container-top-page');
  const inner = el('div', 'advert-container-frame-inner');
  const advert = el('div', 'advert advert-top-page');
  advert.append(a);
  inner.append(advert);
  container.append(inner);
  loadPlacement(a, '728x90');
  return container;
}

function buildUtility(section) {
  if (!section) return null;
  const bar = el('div', 'cmp-header-utilitybar');
  const inner = el('div', 'cmp-header-utilitybar-inner');
  const headline = el('div', 'cmp-header-headline');
  const p = section.querySelector(':scope > p');
  if (p) headline.append(p);
  const nav = el('nav', 'cmp-header-mininavigation', { 'aria-label': 'Utility' });
  const ul = section.querySelector(':scope > ul');
  if (ul) {
    ul.className = 'cmp-header-mininav-list';
    ul.querySelectorAll('a').forEach((a) => styleLink(a, 'cmp-header-mininav-link', true));
    nav.append(ul);
  }
  inner.append(headline, nav);
  bar.append(inner);
  return bar;
}

function buildLogo(section) {
  const logo = el('div', 'cmp-header-logo');
  const a = section && section.querySelector('a');
  if (!a) return logo;
  const icons = [...a.querySelectorAll('.icon')];
  ['default', 'inverted'].forEach((variant, i) => {
    const item = el('div', `cmp-header-logo-item cmp-header-logo-item-${variant}`);
    // presentational clone of the logo link: one per logo colour (the source pair)
    const link = i === 0 ? a : a.cloneNode(false);
    if (i > 0) link.append(icons[i]);
    else icons.slice(1).forEach((ic) => ic.remove());
    link.querySelectorAll('img').forEach((img) => {
      img.alt = 'ACCA Global - Logo';
      img.width = 64;
      img.height = 64;
    });
    item.append(link);
    logo.append(item);
  });
  return logo;
}

function buildSearch(link) {
  const search = el('div', 'cmp-header-search', { id: 'header-search' });
  const form = el('form', 'cmp-header-search-form', { role: 'search', action: link ? new URL(link.href).pathname : '/search' });
  const input = el('input', 'cmp-header-search-input', { type: 'search', name: 'q' });
  // @ew-exempt placeholder = the authored search link's text (an input hosts no nodes)
  input.placeholder = link ? link.textContent : '';
  const icon = el('span', 'cmp-header-search-icon');
  icon.innerHTML = SEARCH_SVG;
  form.append(input, icon);
  search.append(form);
  return search;
}

function buildCountry(section) {
  const wrap = el('div', 'cmp-header-country-selector');
  if (!section) return wrap;
  const label = section.querySelector(':scope > p');
  const trigger = el('a', 'rf-country-selector-trigger', {
    href: '#', role: 'button', 'aria-expanded': 'false', 'aria-controls': 'country-selector',
  });
  const text = el('span', 'rf-country-selector-trigger-text');
  if (label) text.append(...label.childNodes);
  trigger.append(text, el('span', 'rf-country-selector-trigger-icon'));
  label?.remove();

  const panel = el('div', 'rf-country-selector', { id: 'country-selector', 'aria-hidden': 'true' });
  const inner = el('div', 'rf-country-selector-inner');
  const tabs = el('ul', 'rf-country-selector-regions-nav', { role: 'tablist' });
  inner.append(tabs);
  let region = null;
  [...section.children].forEach((child) => {
    if (/^H[1-6]$/.test(child.tagName)) {
      const id = `region-${child.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
      const li = el('li');
      const tab = el('button', 'rf-country-selector-regions-nav-item-link', {
        type: 'button', role: 'tab', 'aria-selected': String(!region), 'aria-controls': id,
      });
      tab.append(...child.childNodes);
      li.append(tab);
      tabs.append(li);
      region = el('div', 'rf-country-selector-region', { id, role: 'tabpanel' });
      inner.append(region);
      child.remove();
    } else if (child.tagName === 'UL' && region) {
      child.className = 'rf-country-selector-region-list';
      child.querySelectorAll('a').forEach((a) => styleLink(a, 'rf-country-selector-region-item-link'));
      region.append(child);
    } else if (child.tagName === 'P') {
      const msg = el('div', 'rf-country-selector-global-message');
      child.className = 'rf-country-selector-global-message-text';
      msg.append(child);
      inner.append(msg);
    }
  });
  panel.append(inner);
  wrap.append(trigger, panel);
  return wrap;
}

function buildTools(section, countrySection) {
  const links = section ? [...section.querySelectorAll('a')] : [];
  const searchLink = links.find((a) => !a.closest('strong') && /search/i.test(a.pathname));
  const apply = links.find((a) => a.closest('strong') || a.classList.contains('button'));
  const others = links.filter((a) => a !== searchLink && a !== apply);
  const right = el('div', 'cmp-header-controls-right');
  if (searchLink) right.append(buildSearch(searchLink));
  const actions = el('div', 'cmp-header-actions');
  if (apply) {
    styleLink(apply, 'cmp-header-apply', true);
    actions.append(apply);
  }
  const extra = el('div', 'cmp-header-actions-extra');
  others.forEach((a) => extra.append(styleLink(a, 'cmp-header-myacca', true)));
  if (countrySection) extra.append(buildCountry(countrySection));
  actions.append(extra);
  right.append(actions);
  return { right, hasSearch: !!searchLink };
}

function buildMobileButtons(hasSearch) {
  const mobile = el('div', 'cmp-header-controls-mobile');
  const btn = (cls, label, icon, attrs = {}) => {
    const b = el('button', `cmp-header-mobile-button ${cls}`, { type: 'button', 'aria-label': label, ...attrs });
    b.append(el('i', `cmp-header-mobile-icon cmp-header-mobile-icon-${icon}`));
    return b;
  };
  if (hasSearch) {
    mobile.append(btn('cmp-header-mobile-button-search-open', 'Search Bar Open', 'search', { 'aria-controls': 'header-search' }));
    mobile.append(btn('cmp-header-mobile-button-close cmp-header-mobile-button-search-close', 'Search Bar Close', 'close'));
  }
  mobile.append(btn('cmp-header-mobile-button-menu-open', 'Menu Open', 'menu', { 'aria-expanded': 'false', 'aria-controls': 'header-navigation' }));
  mobile.append(btn('cmp-header-mobile-button-close cmp-header-mobile-button-menu-close', 'Menu Close', 'close'));
  return mobile;
}

/** Normalises the delivered <li><p><a></p><ul> shape to <li><a><ul> (#98). */
function unwrapTriggers(ul) {
  ul.querySelectorAll('li > p').forEach((p) => {
    if (p.querySelector('a')) p.replaceWith(...p.childNodes);
  });
}

function buildNavigation(section) {
  const navigation = el('div', 'cmp-header-navigation', { id: 'header-navigation' });
  navigation.append(el('div', 'cmp-header-navigation-separator'));
  const nav = el('nav', 'cmp-navigation', { 'aria-label': 'Main' });
  const ul = section && section.querySelector(':scope > ul');
  if (ul) {
    unwrapTriggers(ul);
    ul.className = 'cmp-navigation-group-level-0';
    [...ul.children].forEach((li0, i) => {
      li0.className = 'cmp-navigation-item cmp-navigation-item-level-0';
      if (i === 0) li0.classList.add('is-mega-menu');
      li0.querySelector(':scope > a')?.classList.add('cmp-navigation-link-level-0');
      const ul1 = li0.querySelector(':scope > ul');
      if (!ul1) return;
      const wrap = el('div', 'cmp-navigation-group-wrap');
      ul1.className = 'cmp-navigation-group';
      li0.append(wrap);
      wrap.append(ul1);
      [...ul1.children].forEach((li1) => {
        li1.className = 'cmp-navigation-item cmp-navigation-item-level-1';
        li1.querySelector(':scope > a')?.classList.add('cmp-navigation-link-level-1');
        const ul2 = li1.querySelector(':scope > ul');
        if (!ul2) return;
        ul2.className = 'cmp-navigation-group-level-2';
        [...ul2.children].forEach((li2) => {
          li2.className = 'cmp-navigation-item-level-2';
          li2.querySelector(':scope > a')?.classList.add('cmp-navigation-link-level-2');
        });
      });
    });
    nav.append(ul);
  }
  navigation.append(nav, el('div', 'cmp-header-toolbar-mobile'));
  return navigation;
}

/** Scroll state machine lifted from the source header module (toggleNavOnScroll). */
function bindScroll(header, leaderboard) {
  const root = document.documentElement.style;
  let lastScroll = 0;
  const reset = () => {
    root.removeProperty('--main-header-placeholder-knockout');
    root.removeProperty('--leaderboard-ad-height');
    header.classList.remove('cmp-header-scrolled-up', 'cmp-header-fixed', 'cmp-header-hidden');
    header.classList.add('cmp-header-relative');
    if (!header.querySelector('.rf-country-selector-trigger-active')) header.classList.remove('cmp-header-inverted');
  };
  const hide = () => {
    root.setProperty('--main-header-placeholder-knockout', '0px');
    root.setProperty('--leaderboard-ad-height', '0px');
    header.classList.remove('cmp-header-search-open');
    header.dispatchEvent(new CustomEvent('acca:header-hide'));
    if (!header.classList.contains('cmp-header-fixed')) {
      header.classList.add('cmp-header-fixed', 'cmp-header-hidden');
    } else {
      header.classList.remove('cmp-header-scrolled-up', 'cmp-header-relative');
      header.classList.add('cmp-header-scrolled-down');
      const onEnd = (e) => {
        if (e.propertyName !== 'transform') return;
        header.removeEventListener('transitionend', onEnd);
        header.classList.remove('cmp-header-hidden');
      };
      header.addEventListener('transitionend', onEnd);
    }
  };
  const show = () => {
    header.classList.remove('cmp-header-hidden', 'cmp-header-scrolled-down');
    header.classList.add('cmp-header-scrolled-up', 'cmp-header-inverted', 'cmp-header-fixed');
  };
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const headerHeight = header.offsetHeight;
    const leaderboardHeight = leaderboard ? leaderboard.offsetHeight : 0;
    root.setProperty('--header-min-height', `${headerHeight}px`);
    if (y <= leaderboardHeight) {
      reset();
      lastScroll = y;
      return;
    }
    if (y > lastScroll) {
      if (y >= headerHeight + leaderboardHeight && !header.classList.contains('cmp-header-scrolled-down')) hide();
    } else if (y < lastScroll && header.classList.contains('cmp-header-scrolled-down')) {
      show();
    }
    lastScroll = y;
  }, { passive: true });
}

function bindMenus(header, overlay) {
  const q = (sel) => header.querySelector(sel);
  const toolbar = q('.cmp-header-toolbar-mobile');
  const actions = q('.cmp-header-actions');
  const utility = q('.cmp-header-utilitybar');
  const actionsHome = actions && actions.parentNode;
  const utilityHome = utility && utility.parentNode;

  // < 1320: actions + utility links live in the drawer's black toolbar (source behaviour)
  const placeToolbar = () => {
    if (!toolbar || !actions) return;
    if (!LARGE.matches) {
      toolbar.append(actions);
      if (utility) toolbar.append(utility);
    } else {
      if (actions.parentNode !== actionsHome) actionsHome.append(actions);
      if (utility && utility.parentNode !== utilityHome) utilityHome.prepend(utility);
    }
  };
  placeToolbar();
  LARGE.addEventListener('change', placeToolbar);

  // country selector (click) — classes as on the source
  const trigger = q('.rf-country-selector-trigger');
  const panel = q('.rf-country-selector');
  const setCountry = (open) => {
    if (!trigger || !panel) return;
    trigger.setAttribute('aria-expanded', String(open));
    trigger.classList.toggle('rf-country-selector-trigger-active', open);
    panel.classList.toggle('rf-country-selector-active', open);
    panel.setAttribute('aria-hidden', String(!open));
    if (open && LARGE.matches) header.classList.add('cmp-header-inverted');
    if (open) {
      const sel = panel.querySelector('.rf-country-selector-regions-nav-item-link[aria-selected="true"]');
      const region = sel && panel.querySelector(`#${sel.getAttribute('aria-controls')}`);
      if (region) region.classList.add('rf-country-selector-region-open');
    }
  };
  header.addEventListener('acca:header-hide', () => setCountry(false));
  if (trigger && panel) {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      setCountry(trigger.getAttribute('aria-expanded') !== 'true');
    });
    const tabs = panel.querySelectorAll('.rf-country-selector-regions-nav-item-link');
    tabs.forEach((tab) => tab.addEventListener('click', () => {
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      panel.querySelectorAll('.rf-country-selector-region').forEach((r) => {
        r.classList.toggle('rf-country-selector-region-open', r.id === tab.getAttribute('aria-controls'));
      });
    }));
    document.addEventListener('click', (e) => {
      if (!trigger.parentNode.contains(e.target)) setCountry(false);
    });
  }

  // >= 1320: header inverts on hover; menus open after 500 ms hover, close 500 ms after leave
  let openTimer;
  let closeTimer;
  let hovering = false;
  let current = null;
  const uninvert = () => {
    if (!header.matches(':hover') && !header.classList.contains('cmp-header-scrolled-up')) {
      header.classList.remove('cmp-header-inverted');
    }
  };
  const openMenu = (li) => {
    if (current && current !== li) current.classList.remove('mega-menu-show');
    li.classList.add('mega-menu-show');
    overlay.classList.add('show');
    current = li;
  };
  const closeMenu = (li) => {
    li.classList.remove('mega-menu-show');
    overlay.classList.remove('show');
    if (current === li) current = null;
  };
  header.addEventListener('acca:header-hide', () => {
    if (current) closeMenu(current);
  });
  header.querySelectorAll('.cmp-navigation-item-level-0').forEach((li) => {
    if (!li.querySelector(':scope > .cmp-navigation-group-wrap')) return;
    li.addEventListener('mouseenter', () => {
      if (!LARGE.matches) return;
      hovering = true;
      clearTimeout(closeTimer);
      if (current && current !== li) {
        clearTimeout(openTimer);
        closeMenu(current);
        openMenu(li);
        return;
      }
      openTimer = setTimeout(() => {
        if (!hovering) return;
        header.classList.add('cmp-header-inverted');
        openMenu(li);
      }, 500);
    });
    li.addEventListener('mouseleave', () => {
      if (!LARGE.matches) return;
      hovering = false;
      clearTimeout(openTimer);
      closeTimer = setTimeout(() => {
        if (hovering) return;
        closeMenu(li);
        uninvert();
      }, 500);
    });
  });
  document.addEventListener('click', (e) => {
    if (current && !current.contains(e.target)) {
      closeMenu(current);
      uninvert();
    }
  });
  header.addEventListener('mouseenter', () => {
    if (LARGE.matches) header.classList.add('cmp-header-inverted');
  });
  header.addEventListener('mouseleave', () => {
    if (!LARGE.matches || current || header.classList.contains('cmp-header-scrolled-up')) return;
    if (trigger && trigger.classList.contains('rf-country-selector-trigger-active')) return;
    header.classList.remove('cmp-header-inverted');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (current) closeMenu(current);
    setCountry(false);
  });

  // < 1320: drawer (scroll-locked) and search panel
  const menuOpen = q('.cmp-header-mobile-button-menu-open');
  const menuClose = q('.cmp-header-mobile-button-menu-close');
  const searchOpen = q('.cmp-header-mobile-button-search-open');
  const searchClose = q('.cmp-header-mobile-button-search-close');
  const closeSearch = () => header.classList.remove('cmp-header-search-open');
  const closeDrawer = () => {
    header.classList.remove(
      'cmp-header-open-mobile',
      'cmp-header-open-mobile-grow',
      'cmp-header-open-mobile-show-nav',
      'cmp-header-menu-open',
      'cmp-header-inverted',
    );
    document.documentElement.style.removeProperty('--main-header-placeholder-knockout');
    document.body.style.removeProperty('overflow');
    if (menuOpen) menuOpen.setAttribute('aria-expanded', 'false');
  };
  if (menuOpen) {
    menuOpen.addEventListener('click', () => {
      document.documentElement.style.setProperty('--main-header-placeholder-knockout', '0px');
      document.body.style.overflow = 'hidden';
      closeSearch();
      header.classList.add('cmp-header-open-mobile-grow');
      setTimeout(() => header.classList.add('cmp-header-open-mobile-show-nav'), 100);
      if (header.classList.contains('cmp-header-relative')) window.scrollTo({ top: 0 });
      header.classList.add('cmp-header-open-mobile', 'cmp-header-menu-open', 'cmp-header-inverted');
      menuOpen.setAttribute('aria-expanded', 'true');
    });
  }
  if (menuClose) menuClose.addEventListener('click', closeDrawer);
  if (searchOpen) {
    searchOpen.addEventListener('click', () => {
      closeDrawer();
      header.classList.add('cmp-header-search-open');
    });
  }
  if (searchClose) searchClose.addEventListener('click', closeSearch);
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;
  const s = navSections(fragment);

  block.textContent = '';
  const leaderboard = buildLeaderboard(s.leaderboard);
  if (leaderboard) block.append(leaderboard);

  const header = el('div', 'cmp-header cmp-header-relative');
  if (!s.navigation) header.classList.add('cmp-header-simplified');
  const content = el('div', 'cmp-header-content');
  const utility = buildUtility(s.utility);
  if (utility) content.append(utility);

  const controls = el('div', 'cmp-header-controls');
  const left = el('div', 'cmp-header-controls-left');
  left.append(buildLogo(s.brand));
  const { right, hasSearch } = buildTools(s.tools, s.country);
  controls.append(left, right);
  if (s.navigation) controls.append(buildMobileButtons(hasSearch));
  content.append(controls);
  if (s.navigation) content.append(buildNavigation(s.navigation));
  header.append(content);

  const overlay = el('div', 'main-navigation-overlay');
  block.append(header, overlay);

  bindScroll(header, leaderboard);
  bindMenus(header, overlay);
}
