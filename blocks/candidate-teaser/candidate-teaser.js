/**
 * candidate-teaser — the campaign teaser family (AEM teaser component). One block, variants:
 *   hero          full-bleed image under a 66 % black overlay, h1 with the pink full stop, CTA;
 *                 `red` (no image: gradient band, dark full stop, white solid CTA with an arrow)
 *   promo         image + pretitle / title / description / CTA; `red` (gradient band), `dark`
 *                 (boxed black card), `full` (escapes the page padding)
 *   video         section title, embedded player (authored as a link to the player URL), copy, CTA
 *   outline       section title + outline cards (card = heading link + description), red on hover
 *   outline white  the same cards on white, three to a row in the page padding (no grey band)
 *   quote         quote mark, quotation, person (first line = name, rest = role); `black` band
 *   mega          mega CTA: square image beside a large headline and description (no CTA)
 * Campaign-sibling modifier `rich` (media): copy with sub-headings, lists and inline link
 *   paragraphs kept in place; the CTA is authored in its own cell of links.
 * Program-sibling modifiers (CSS-led): hero `no-stop`, hero `text-box` (image over a black
 *   text box, `full-stop`), `media` (image beside copy; `right`, `small`, `grey`, `rule`),
 *   quote `red` (a lone link after the person = CTA), mega `primary` (red CTA), promo dark `full`,
 *   outline white `cols-1` / `cols-2` / `cols-4`; `spaced` keeps the medium bottom margin.
 * Template-slotted (hero, promo, video, quote) and reconstructive (outline: one card per row).
 * Authored nodes are MOVED into slots; links become CTAs where they sit alone in a paragraph.
 * Contract: design/components/candidate-teaser.json
 */

const VIDEO_HOSTS = /(webvideocore\.net|youtube\.com|youtube-nocookie\.com|youtu\.be|vimeo\.com)/i;

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function wrap(className, nodes) {
  const node = slot(className);
  node.append(...nodes.filter(Boolean));
  return node;
}

/** A paragraph holding exactly one link and nothing else. */
function linkOnly(p) {
  if (p.tagName !== 'P') return null;
  const links = p.querySelectorAll('a');
  if (links.length !== 1 || p.querySelector('picture, img')) return null;
  return p.textContent.trim() === links[0].textContent.trim() ? links[0] : null;
}

function isVideoLink(a) {
  return a && VIDEO_HOSTS.test(a.href);
}

function arrow() {
  const icon = slot('teaser-cta-icon', 'span');
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

/** Turns a lone-link paragraph into a CTA (outline / solid button, or a text link). */
function decorateCta(p, kind) {
  const a = p.querySelector('a');
  a.classList.remove('button');
  const kinds = { link: 'teaser-cta-link', solid: 'teaser-cta-solid' };
  a.classList.add(kinds[kind] || 'teaser-cta-outline');
  if (kind === 'link' && !a.querySelector('.teaser-cta-text')) {
    // the dotted underline sits on the label only (moved into a span), not on the arrow
    const label = slot('teaser-cta-text', 'span');
    label.append(...a.childNodes);
    a.append(label);
  }
  if (kind !== 'plain' && !a.querySelector('.teaser-cta-icon')) a.append(arrow());
  const external = /^https?:/.test(a.getAttribute('href') || '')
    && new URL(a.href).host !== window.location.host;
  if (external) {
    a.target = '_blank';
    a.rel = 'noopener';
    if (!a.querySelector('.teaser-cta-sr')) {
      // @ew-exempt screen-reader hint for a new-tab link (source a11y text, presentational)
      const hint = slot('teaser-cta-sr', 'span');
      hint.textContent = 'opens in a new tab';
      a.append(hint);
    }
  }
  return p;
}

function embed(link) {
  const frame = document.createElement('iframe');
  frame.className = 'teaser-video-frame';
  frame.src = link.href;
  frame.title = 'Video player';
  frame.loading = 'lazy';
  frame.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
  frame.setAttribute('allowfullscreen', '');
  return frame;
}

/** Classifies the authored nodes of the cells by content (never by row index). */
function classify(block) {
  const parts = {
    media: [], video: null, pretitle: [], title: null, description: [], actions: [],
  };
  const cells = [...block.querySelectorAll(':scope > div > div')];
  // `rich` copy keeps its inline link paragraphs; only a cell of links alone holds the CTAs
  const rich = block.classList.contains('rich');
  cells.forEach((cell) => {
    const linksCell = [...cell.children].every((n) => linkOnly(n));
    [...cell.children].forEach((node) => {
      const link = rich && !linksCell ? null : linkOnly(node);
      const imageOnly = node.tagName === 'P' && node.querySelector('picture, img')
        && !node.textContent.trim();
      if (node.matches('picture, img') || imageOnly) {
        parts.media.push(node);
      } else if (link && isVideoLink(link) && !parts.video) {
        parts.video = node;
      } else if (/^H[1-6]$/.test(node.tagName) && !parts.title) {
        parts.title = node;
      } else if (link) {
        parts.actions.push(node);
      } else if (!parts.title && node.tagName === 'P') {
        parts.pretitle.push(node);
      } else {
        parts.description.push(node);
      }
    });
  });
  return parts;
}

function decorateHero(block, parts) {
  const content = slot('teaser-content');
  if (parts.pretitle.length) content.append(wrap('teaser-pretitle', parts.pretitle));
  if (parts.title) content.append(wrap('teaser-title', [parts.title]));
  if (parts.description.length) content.append(wrap('teaser-description', parts.description));
  if (parts.actions.length) {
    const kind = block.classList.contains('red') ? 'solid' : 'plain';
    content.append(wrap('teaser-actions', parts.actions.map((p) => decorateCta(p, kind))));
  }
  const media = wrap('teaser-media', parts.media);
  const img = media.querySelector('img');
  if (img) {
    img.loading = 'eager';
    img.fetchPriority = 'high';
  }
  block.replaceChildren(wrap('teaser-inner', [content, parts.media.length ? media : null]));
}

function decoratePromo(block, parts) {
  const content = slot('teaser-content');
  if (parts.pretitle.length) content.append(wrap('teaser-pretitle', parts.pretitle));
  if (parts.title) content.append(wrap('teaser-title', [parts.title]));
  if (parts.description.length) content.append(wrap('teaser-description', parts.description));
  if (parts.actions.length) {
    content.append(wrap('teaser-actions', parts.actions.map((p) => decorateCta(p, 'outline'))));
  }
  const media = parts.media.length ? wrap('teaser-media', parts.media) : null;
  block.replaceChildren(wrap('teaser-inner', [content, media]));
}

/** A player link authored as default content in the teaser's section (davids-model D1). */
function sectionVideoLink(block) {
  const section = block.closest('.section');
  if (!section) return null;
  return [...section.querySelectorAll('.default-content-wrapper > p')]
    .find((n) => isVideoLink(linkOnly(n))) || null;
}

function decorateVideo(block, parts) {
  const title = parts.title ? wrap('teaser-title', [parts.title]) : null;
  const media = slot('teaser-media');
  if (parts.video) {
    // the authored player link stays in the DOM (editable) next to the embed it drives
    parts.video.classList.add('teaser-video-source');
    media.append(embed(parts.video.querySelector('a')), parts.video);
  } else {
    media.append(...parts.media);
  }
  const content = slot('teaser-content');
  const desc = [...parts.pretitle, ...parts.description];
  if (desc.length) content.append(wrap('teaser-description', desc));
  if (parts.actions.length) {
    content.append(wrap('teaser-actions', parts.actions.map((p) => decorateCta(p, 'link'))));
  }
  block.replaceChildren(...[title, wrap('teaser-inner', [media, content])].filter(Boolean));
}

function decorateQuote(block) {
  const rows = [...block.querySelectorAll(':scope > div')];
  const nodesOf = (row) => [...row.querySelectorAll(':scope > div')]
    .flatMap((c) => [...c.children]);
  const quoteRows = rows.length > 1 ? rows.slice(0, -1) : rows;
  const personNodes = rows.length > 1 ? nodesOf(rows[rows.length - 1]) : [];
  const quote = slot('teaser-quote-text', 'blockquote');
  quote.append(...quoteRows.flatMap(nodesOf));
  const text = wrap('teaser-text', [quote]);
  if (personNodes.length) {
    // a lone-link paragraph after the person is the quote's CTA (outline button)
    const ctas = personNodes.filter((n) => n !== personNodes[0] && linkOnly(n));
    const [name, ...role] = personNodes.filter((n) => !ctas.includes(n));
    const person = slot('teaser-person', 'figcaption');
    person.append(wrap('teaser-person-name', [name]));
    if (role.length) person.append(wrap('teaser-person-role', role));
    text.append(person);
    if (ctas.length) {
      text.append(wrap('teaser-actions', ctas.map((p) => decorateCta(p, 'outline'))));
    }
  }
  const figure = slot('teaser-inner', 'figure');
  figure.append(text);
  block.replaceChildren(figure);
}

function buildCard(row) {
  const nodes = [...row.querySelectorAll(':scope > div')].flatMap((c) => [...c.children]);
  const heading = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
  const loneLinkP = nodes.find((n) => n !== heading && linkOnly(n));
  const link = (heading && heading.querySelector('a'))
    || (loneLinkP && loneLinkP.querySelector('a'));
  const href = link ? link.href : null;
  // card-as-link: read the href, then unwrap the authored anchor (its text stays in place)
  if (heading && link && heading.contains(link)) link.replaceWith(...link.childNodes);
  const rest = nodes.filter((n) => n !== heading && n !== loneLinkP);
  const content = slot('teaser-card-content');
  if (heading) content.append(wrap('teaser-card-title', [heading]));
  if (rest.length) content.append(wrap('teaser-card-description', rest));
  const body = wrap('teaser-card-body', [content]);
  if (href) {
    const stretched = slot('teaser-card-link', 'a');
    stretched.href = href;
    stretched.setAttribute('aria-label', heading ? heading.textContent : link.textContent);
    const linkWrap = wrap('teaser-card-link-wrap', [stretched]);
    if (loneLinkP) linkWrap.append(loneLinkP);
    body.append(linkWrap);
  }
  return wrap('teaser-card', [wrap('teaser-card-box', [body])]);
}

function decorateOutline(block) {
  const rows = [...block.querySelectorAll(':scope > div')];
  // the head row is the one without a link (section title, optional intro)
  const isHead = (row) => !row.querySelector('a') && !!row.textContent.trim();
  const head = rows.length > 1 && isHead(rows[0]) ? rows[0] : null;
  const inner = slot('teaser-inner');
  if (head) {
    const nodes = [...head.querySelectorAll(':scope > div')].flatMap((c) => [...c.children]);
    inner.append(wrap('teaser-head', nodes));
  }
  rows.filter((r) => r !== head).forEach((row) => inner.append(buildCard(row)));
  block.replaceChildren(inner);
}

/** A single-paragraph cell is delivered unwrapped (bare text): give it its paragraph back. */
function rewrapBareCells(block) {
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    const bare = [...cell.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!bare || cell.querySelector('p, h1, h2, h3, h4, h5, h6, ul, ol, div')) return;
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    cell.append(p);
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .teaser-inner, :scope > .teaser-title')) return; // re-entrant
  const has = (c) => block.classList.contains(c);
  rewrapBareCells(block);
  if (has('outline')) {
    decorateOutline(block);
    return;
  }
  if (has('quote')) {
    decorateQuote(block);
    return;
  }
  const parts = classify(block);
  if (has('hero')) decorateHero(block, parts);
  else if (has('mega') || has('media')) decoratePromo(block, parts);
  else if (has('video') || parts.video) {
    if (!parts.video) parts.video = sectionVideoLink(block);
    block.classList.add('video');
    decorateVideo(block, parts);
  } else {
    if (!has('promo')) block.classList.add('promo');
    decoratePromo(block, parts);
  }
}
