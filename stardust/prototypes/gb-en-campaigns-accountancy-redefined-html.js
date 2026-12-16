/* Program page behaviours: vertical tabs (click / arrow keys switch the panel); below 1320px the
   campaign header's drawer repeats each mega-menu parent link at the top of its sub-list (live behaviour). */
(function () {
  if (!window.matchMedia('(min-width: 1320px)').matches) {
    const trigger = document.querySelector('.rf-country-selector-trigger--chevron');
    if (trigger) trigger.title = trigger.textContent.trim();
    document.querySelectorAll('.is-mega-menu .cmp-navigation__item--level-1').forEach((li) => {
      const link = li.querySelector(':scope > a');
      const group = li.querySelector(':scope > .cmp-navigation__group--level-2');
      if (!link || !group) return;
      const item = document.createElement('li');
      item.className = 'cmp-navigation__item--level-2 cmp-navigation__item--overview';
      const a = document.createElement('a');
      a.className = 'cmp-navigation__link--level-2';
      a.href = link.getAttribute('href');
      a.textContent = link.textContent;
      item.append(a);
      group.prepend(item);
    });
  }

  document.querySelectorAll('.v-tabs').forEach((root) => {
    const tabs = [...root.querySelectorAll('.v-tabs__tab')];
    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('cmp-tabs__tab--active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = root.querySelector(`#${t.getAttribute('aria-controls')}`);
        if (panel) {
          panel.hidden = !on;
          panel.classList.toggle('cmp-tabs__tabpanel--active', on);
        }
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        const next = tabs[(i + d + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });
  });

  /* back to top: visible once scrolled past two viewports (live: hidden at y 1200, shown at y 2000) */
  const btt = document.querySelector('.back-to-top');
  if (btt) {
    const sync = () => btt.classList.toggle('is-visible', window.scrollY > window.innerHeight * 2);
    window.addEventListener('scroll', sync, { passive: true });
    sync();
    btt.querySelector('button').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
}());
