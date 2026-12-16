/* gb-en-html: "What do you want to do today?" audience filter (s10-wtd).
   Same state machine as the live widget: toggle opens the listbox (mobile), an option
   swaps the label + item list, closes on outside click / Escape. Data: gb-en-html-wtd.json. */
(function () {
  const section = document.querySelector('.s10-wtd');
  if (!section) return;
  const toggleEl = section.querySelector('.s10-wtd__filter-toggle');
  const listEl = section.querySelector('.s10-wtd__filter-list');
  const labelEl = section.querySelector('.s10-wtd__filter-label');
  const itemsEl = section.querySelector('.s10-wtd__items');
  const options = listEl.querySelectorAll('.s10-wtd__filter-item');
  let data = null;
  const load = () => (data ? Promise.resolve(data)
    : fetch('gb-en-html-wtd.json').then((r) => r.json()).then((d) => { data = d; return d; }));
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const render = (items) => items.map((it) => `<a class="s10-wtd__item" href="${it.href}"><span class="s10-wtd__item-icon" aria-hidden="true">${it.svg}</span><span class="s10-wtd__item-body"><span class="s10-wtd__item-title">${esc(it.title)}</span><span class="s10-wtd__item-desc">${esc(it.desc)}</span></span></a>`).join('');
  const close = () => { toggleEl.setAttribute('aria-expanded', 'false'); listEl.classList.remove('s10-wtd__filter-list--open'); };
  const open = () => { toggleEl.setAttribute('aria-expanded', 'true'); listEl.classList.add('s10-wtd__filter-list--open'); };
  toggleEl.addEventListener('click', (e) => {
    e.stopPropagation();
    if (toggleEl.getAttribute('aria-expanded') === 'true') close(); else open();
  });
  options.forEach((opt) => {
    opt.addEventListener('click', () => {
      const value = opt.getAttribute('data-value');
      labelEl.textContent = opt.textContent;
      options.forEach((o) => { o.setAttribute('aria-selected', 'false'); o.classList.remove('s10-wtd__filter-item--selected'); });
      opt.setAttribute('aria-selected', 'true');
      opt.classList.add('s10-wtd__filter-item--selected');
      section.setAttribute('data-selected-audience', value);
      close();
      load().then((d) => { itemsEl.innerHTML = render(d[value] && d[value].length ? d[value] : d['']); });
    });
  });
  document.addEventListener('click', (e) => { if (!section.contains(e.target)) close(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggleEl.getAttribute('aria-expanded') === 'true') { close(); toggleEl.focus(); }
  });
}());

/* Hero scroll chevron bounce — source timing: 400 ms initial delay, then every 2 s;
   class removed on animationend so it re-triggers cleanly (observed: chevronBounce). */
(function () {
  const chevron = document.querySelector('.page-hero__chevron');
  if (!chevron) return;
  chevron.addEventListener('animationend', () => chevron.classList.remove('chevron-bounce'));
  const bounce = () => chevron.classList.add('chevron-bounce');
  setTimeout(() => { bounce(); setInterval(bounce, 2000); }, 400);
}());
