/**
 * split-row — campaign text row (AEM grid: 6 | offset 1 + 5 from 1024, stacked below): cell 1 =
 * main copy, cell 2 = side copy (heading, text) and an optional video. A paragraph holding only
 * a link to a video host becomes the embedded player; the link text is the player's title and
 * the authored link stays in the DOM (visually hidden) so authors can edit it.
 * Template-slotted: cells map to columns in order; a missing cell leaves its column out.
 * Contract: design/components/split-row.json
 */

const VIDEO_HOSTS = /(youtube\.com|youtube-nocookie\.com|youtu\.be|vimeo\.com|webvideocore\.net)/i;

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function videoLink(node) {
  if (node.tagName !== 'P') return null;
  const links = node.querySelectorAll('a');
  if (links.length !== 1 || node.textContent.trim() !== links[0].textContent.trim()) return null;
  return VIDEO_HOSTS.test(links[0].href) ? links[0] : null;
}

function embed(p, link) {
  const wrap = slot('split-row-video');
  const frame = document.createElement('iframe');
  frame.className = 'split-row-video-frame';
  frame.src = link.href;
  frame.title = link.textContent.trim() || 'Video player';
  frame.loading = 'lazy';
  frame.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
  frame.setAttribute('allowfullscreen', '');
  link.classList.remove('button');
  p.classList.add('split-row-video-source');
  wrap.append(frame, p);
  return wrap;
}

function column(cell, className) {
  const col = slot(`split-row-col ${className}`);
  let text = null;
  [...cell.children].forEach((node) => {
    const link = videoLink(node);
    if (link) {
      col.append(embed(node, link));
      text = null;
      return;
    }
    if (!text) {
      text = slot('split-row-text');
      col.append(text);
    }
    text.append(node);
  });
  return col;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .split-row-col')) return; // re-entrant
  const cells = [...block.querySelectorAll(':scope > div > div')].filter((c) => c.children.length);
  const names = ['split-row-col-main', 'split-row-col-side'];
  const cols = cells.map((cell, i) => column(cell, names[Math.min(i, names.length - 1)]));
  block.replaceChildren(...cols);
}
