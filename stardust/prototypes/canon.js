/* ACCA replica canon behaviours: header scroll state, header menus, footer accordions.
   Mechanism mirrors the live single-header state machine (classes cmp-header--relative /
   cmp-header--fixed / cmp-header__scrolled--down / cmp-header__scrolled--up). */
(function () {
  const header = document.querySelector('.cmp-header');
  if (header) {
    /* Scroll state machine lifted from the source header module (toggleNavOnScroll):
       reset at/above the leaderboard, hide past header+leaderboard while scrolling down
       (first event: fixed+hidden, next: scrolled--down), show (fixed, scrolled--up, inverted) on scroll up. */
    const root = document.documentElement.style;
    const leaderboard = document.querySelector('.advert-container--top-page');
    let lastScroll = 0;
    const reset = () => {
      root.removeProperty('--main-header-placeholder-knockout');
      root.removeProperty('--leaderboard-ad-height');
      header.classList.remove('cmp-header__scrolled--up', 'cmp-header--fixed', 'cmp-header--hidden');
      header.classList.add('cmp-header--relative');
      const countryOpen = header.querySelector('.rf-country-selector-trigger--active');
      if (!countryOpen) header.classList.remove('cmp-header--inverted');
    };
    const hide = () => {
      root.setProperty('--main-header-placeholder-knockout', '0px');
      root.setProperty('--leaderboard-ad-height', '0px');
      header.classList.remove('cmp-header--search-open');
      header.dispatchEvent(new CustomEvent('acca:header-hide'));
      if (!header.classList.contains('cmp-header--fixed')) {
        header.classList.add('cmp-header--fixed', 'cmp-header--hidden');
      } else {
        header.classList.remove('cmp-header__scrolled--up', 'cmp-header--relative');
        header.classList.add('cmp-header__scrolled--down');
        const onEnd = (e) => {
          if (e.propertyName === 'transform') { header.removeEventListener('transitionend', onEnd); header.classList.remove('cmp-header--hidden'); }
        };
        header.addEventListener('transitionend', onEnd);
      }
    };
    const show = () => {
      header.classList.remove('cmp-header--hidden', 'cmp-header__scrolled--down');
      header.classList.add('cmp-header__scrolled--up', 'cmp-header--inverted', 'cmp-header--fixed');
    };
    const onScroll = () => {
      const y = window.scrollY;
      const headerHeight = header.offsetHeight;
      const leaderboardHeight = leaderboard ? leaderboard.offsetHeight : 0;
      document.documentElement.style.setProperty('--header-min-height', `${headerHeight}px`);
      if (y <= leaderboardHeight) { reset(); lastScroll = y; return; }
      if (y > lastScroll) {
        if (y >= headerHeight + leaderboardHeight && !header.classList.contains('cmp-header__scrolled--down')) hide();
      } else if (y < lastScroll && header.classList.contains('cmp-header__scrolled--down')) {
        show();
      }
      lastScroll = y;
    };
    window.addEventListener('scroll', onScroll);

    const q = (sel) => header.querySelector(sel);
    const large = window.matchMedia('(min-width: 1320px)');
    const overlay = document.querySelector('.main-navigation-overlay');
    const navigation = q('.cmp-header__navigation');
    const toolbar = q('.cmp-header__toolbar--mobile');
    const actions = q('.cmp-header__actions');
    const utility = q('.cmp-header__utilitybar');
    const actionsHome = actions && actions.parentNode;
    const utilityHome = utility && utility.parentNode;

    // < 1320: actions + utility links live in the drawer's black toolbar (source appendNavFooterMobile)
    const placeToolbar = () => {
      if (!toolbar || !actions || !utility) return;
      if (!large.matches) {
        toolbar.append(actions, utility);
      } else {
        if (actions.parentNode !== actionsHome) actionsHome.appendChild(actions);
        if (utility.parentNode !== utilityHome) utilityHome.insertBefore(utility, utilityHome.firstChild);
      }
    };
    placeToolbar();
    large.addEventListener('change', placeToolbar);

    // country selector (click) — classes as on the source
    const trigger = q('.rf-country-selector-trigger');
    const panel = q('.rf-country-selector');
    const setCountry = (open) => {
      if (!trigger || !panel) return;
      trigger.setAttribute('aria-expanded', String(open));
      trigger.classList.toggle('rf-country-selector-trigger--active', open);
      panel.classList.toggle('rf-country-selector--active', open);
      panel.setAttribute('aria-hidden', String(!open));
      if (open && large.matches) header.classList.add('cmp-header--inverted');
      if (open) {
        const sel = panel.querySelector('.rf-country-selector-regions-nav__item-link[aria-selected="true"]');
        const region = sel && panel.querySelector(`#${sel.getAttribute('aria-controls')}`);
        if (region) region.classList.add('rf-country-selector-region--open');
      }
    };
    header.addEventListener('acca:header-hide', () => setCountry(false));
    if (trigger && panel) {
      trigger.addEventListener('click', (e) => { e.preventDefault(); setCountry(trigger.getAttribute('aria-expanded') !== 'true'); });
      const tabs = panel.querySelectorAll('.rf-country-selector-regions-nav__item-link');
      tabs.forEach((tab) => tab.addEventListener('click', () => {
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        panel.querySelectorAll('.rf-country-selector-region').forEach((r) => r.classList.toggle('rf-country-selector-region--open', r.id === tab.getAttribute('aria-controls')));
      }));
      document.addEventListener('click', (e) => { if (!trigger.parentNode.contains(e.target)) setCountry(false); });
    }

    // >= 1320: header inverts on hover; level-0 menus open after 500 ms hover, close 500 ms after leave
    let openTimer; let closeTimer; let hovering = false; let current = null;
    const openMenu = (li) => {
      if (current && current !== li) current.classList.remove('mega-menu-show');
      li.classList.add('mega-menu-show');
      if (overlay) overlay.classList.add('show');
      current = li;
    };
    const closeMenu = (li) => {
      li.classList.remove('mega-menu-show');
      if (overlay) overlay.classList.remove('show');
      if (current === li) current = null;
    };
    header.addEventListener('acca:header-hide', () => { if (current) closeMenu(current); });
    header.querySelectorAll('.cmp-navigation__item--level-0').forEach((li) => {
      if (!li.querySelector(':scope > .cmp-navigation__group-wrap')) return;
      li.addEventListener('mouseenter', () => {
        if (!large.matches) return;
        hovering = true;
        clearTimeout(closeTimer);
        if (current && current !== li) { clearTimeout(openTimer); closeMenu(current); openMenu(li); return; }
        openTimer = setTimeout(() => { if (hovering) { header.classList.add('cmp-header--inverted'); openMenu(li); } }, 500);
      });
      li.addEventListener('mouseleave', () => {
        if (!large.matches) return;
        hovering = false;
        clearTimeout(openTimer);
        closeTimer = setTimeout(() => {
          if (!hovering) {
            closeMenu(li);
            if (!header.matches(':hover') && !header.classList.contains('cmp-header__scrolled--up')) header.classList.remove('cmp-header--inverted');
          }
        }, 500);
      });
    });
    document.addEventListener('click', (e) => {
      if (current && !current.contains(e.target)) {
        closeMenu(current);
        if (!header.matches(':hover') && !header.classList.contains('cmp-header__scrolled--up')) header.classList.remove('cmp-header--inverted');
      }
    });
    header.addEventListener('mouseenter', () => { if (large.matches) header.classList.add('cmp-header--inverted'); });
    header.addEventListener('mouseleave', () => {
      if (!large.matches || current || header.classList.contains('cmp-header__scrolled--up')
        || (trigger && trigger.classList.contains('rf-country-selector-trigger--active'))) return;
      header.classList.remove('cmp-header--inverted');
    });

    // < 1320: drawer (scroll-locked) and search panel
    const menuOpen = q('.cmp-header__mobile-button--menu-open');
    const menuClose = q('.cmp-header__mobile-button--menu-close');
    const searchOpen = q('.cmp-header__mobile-button--search-open');
    const searchClose = q('.cmp-header__mobile-button--search-close');
    const closeSearch = () => header.classList.remove('cmp-header--search-open');
    const closeDrawer = () => {
      header.classList.remove('cmp-header--open-mobile', 'cmp-header--open-mobile-grow', 'cmp-header--open-mobile-show-nav', 'cmp-header--menu-open', 'cmp-header--inverted');
      document.documentElement.style.removeProperty('--main-header-placeholder-knockout');
      document.body.style.removeProperty('overflow');
      if (menuOpen) menuOpen.setAttribute('aria-expanded', 'false');
    };
    if (menuOpen) menuOpen.addEventListener('click', () => {
      document.documentElement.style.setProperty('--main-header-placeholder-knockout', '0px');
      document.body.style.overflow = 'hidden';
      closeSearch();
      header.classList.add('cmp-header--open-mobile-grow');
      setTimeout(() => header.classList.add('cmp-header--open-mobile-show-nav'), 100);
      if (header.classList.contains('cmp-header--relative')) window.scrollTo({ top: 0 });
      header.classList.add('cmp-header--open-mobile', 'cmp-header--menu-open', 'cmp-header--inverted');
      menuOpen.setAttribute('aria-expanded', 'true');
    });
    if (menuClose) menuClose.addEventListener('click', closeDrawer);
    if (searchOpen) searchOpen.addEventListener('click', () => { closeDrawer(); header.classList.add('cmp-header--search-open'); });
    if (searchClose) searchClose.addEventListener('click', closeSearch);
    if (navigation) navigation.setAttribute('data-ready', '');
  }

  // footer accordions (mobile)
  document.querySelectorAll('.cmp-footer__top-item-toggle').forEach((btn) => {
    btn.addEventListener('click', () => btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true')));
  });
}());
