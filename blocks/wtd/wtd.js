/**
 * wtd — "What do you want to do today?": an audience filter (listbox; a dropdown below 1024px)
 * that swaps the list of iconed task links. One authored row per audience: label | list.
 * Contract: design/components/wtd.json
 */

const CHEVRON = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="9" viewBox="0 0 16 9" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M15.842 0.135233C16.0434 0.324098 16.0536 0.640516 15.8648 0.841972L8.36477 8.84197C8.27024 8.9428 8.1382 9 8 9C7.86179 9 7.72975 8.9428 7.63523 8.84197L0.135229 0.841972C-0.0536346 0.640516 -0.0434284 0.324098 0.158028 0.135233C0.359484 -0.0536321 0.675901 -0.0434251 0.864767 0.158031L8 7.76894L15.1352 0.158031C15.3241 -0.0434251 15.6405 -0.0536321 15.842 0.135233Z" fill="white"></path></svg>';

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

/** Moves an authored item (<li>:icon: <a>title</a> text</li>) into the source's item shape. */
function decorateItem(li) {
  const a = li.querySelector('a');
  if (!a) return;
  let icon = li.querySelector('.icon');
  if (!icon) {
    // an undecorated :name: token (decorateIcons not run) becomes the icon span
    const token = [...li.childNodes].find((n) => n.nodeType === 3 && /:[a-z0-9-]+:/.test(n.textContent));
    if (token) {
      const [, name] = token.textContent.match(/:([a-z0-9-]+):/);
      token.textContent = token.textContent.replace(`:${name}:`, '');
      icon = slot(`icon icon-${name}`, 'span');
      const img = document.createElement('img');
      img.src = `${window.hlx?.codeBasePath || ''}/icons/${name}.svg`;
      img.alt = '';
      img.loading = 'lazy';
      icon.append(img);
    }
  }
  a.classList.add('wtd-item');
  const iconSlot = slot('wtd-item-icon', 'span');
  iconSlot.setAttribute('aria-hidden', 'true');
  if (icon) iconSlot.append(icon);
  const body = slot('wtd-item-body', 'span');
  const title = slot('wtd-item-title', 'span');
  title.append(...a.childNodes);
  const desc = slot('wtd-item-desc', 'span');
  desc.append(...[...li.childNodes].filter((n) => n !== a));
  body.append(title, desc);
  a.append(iconSlot, body);
}

export default function decorate(block) {
  const rows = [...block.children];
  const heading = block.querySelector('h1, h2, h3, h4, h5, h6');
  const inner = slot('wtd-inner');
  if (heading) {
    const wrap = slot('wtd-heading');
    wrap.append(heading);
    inner.append(wrap);
  }

  const panel = slot('wtd-filterpanel');
  const filter = slot('wtd-filter');
  const toggle = slot('wtd-filter-toggle', 'button');
  Object.entries({
    type: 'button', 'aria-expanded': 'false', 'aria-haspopup': 'listbox', 'aria-controls': 'wtd-filter-list',
  }).forEach(([k, v]) => toggle.setAttribute(k, v));
  const label = slot('wtd-filter-label', 'span');
  const chevron = slot('wtd-filter-chevron', 'span');
  chevron.setAttribute('aria-hidden', 'true');
  chevron.innerHTML = CHEVRON;
  toggle.append(label, chevron);
  const options = slot('wtd-filter-list', 'ul');
  options.id = 'wtd-filter-list';
  options.setAttribute('role', 'listbox');
  options.tabIndex = -1;
  filter.append(toggle, options);
  panel.append(filter);
  const items = slot('wtd-items');

  const audiences = [];
  rows.forEach((row) => {
    const list = row.querySelector('ul');
    const name = row.querySelector(':scope > div > p');
    if (!list || !name) return;
    const option = slot('wtd-filter-item', 'li');
    option.setAttribute('role', 'option');
    option.tabIndex = -1;
    option.append(name);
    options.append(option);
    list.className = 'wtd-list';
    [...list.children].forEach(decorateItem);
    items.append(list);
    audiences.push({ option, list });
  });

  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    options.classList.remove('wtd-filter-list-open');
  };
  const select = (index) => {
    audiences.forEach(({ option, list }, i) => {
      option.setAttribute('aria-selected', String(i === index));
      option.classList.toggle('wtd-filter-item-selected', i === index);
      list.hidden = i !== index;
    });
    // @ew-exempt the dropdown label repeats the selected audience's authored label
    label.textContent = audiences[index] ? audiences[index].option.textContent.trim() : '';
    block.dataset.selectedAudience = String(index);
  };
  audiences.forEach(({ option }, i) => option.addEventListener('click', () => {
    select(i);
    close();
  }));
  select(0);

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    options.classList.toggle('wtd-filter-list-open', open);
  });
  document.addEventListener('click', (e) => {
    if (!block.contains(e.target)) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      close();
      toggle.focus();
    }
  });

  inner.append(panel, items);
  block.replaceChildren(inner);
}
