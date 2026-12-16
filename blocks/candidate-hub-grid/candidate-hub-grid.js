/**
 * candidate-hub-grid — hub tile grid (source .rf-hub-trio-container .block): photo tiles with an
 * optional tag and a white title box, a red text tile, a video tile. Two tiles a row from 768px,
 * wide | narrow then narrow | wide (the source's alternating trio rhythm); stacked below.
 * Reconstructive, one tile per row, classified by content (never by index):
 *   image cell + text cell   photo tile: a text-only paragraph is the tag, the link is the title
 *                            (the whole tile is its hit area); a link to a video player makes the
 *                            tile a video tile (click swaps the photo for the embedded player)
 *   one cell, heading        red tile: the heading, then the link as the tile's call to action
 * Contract: design/components/candidate-hub-grid.json
 */

const PLAYER = /(?:webvideocore\.net|streamingvideoprovider\.com|youtube\.com\/embed)\//i;

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function glyph(className) {
  const icon = slot(`icon-glyph ${className}`, 'span');
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

function playVideo(tile, link) {
  const frame = document.createElement('iframe');
  frame.src = link.href;
  frame.title = link.textContent.trim();
  frame.allow = 'autoplay; fullscreen';
  frame.setAttribute('allowfullscreen', '');
  const player = slot('hub-grid-player');
  player.append(frame);
  tile.append(player);
  tile.classList.add('hub-grid-playing');
}

function buildRed(cell) {
  const tile = slot('hub-grid-tile hub-grid-red');
  const link = cell.querySelector('a');
  const heading = cell.querySelector('h1, h2, h3, h4, h5, h6');
  if (!link) {
    tile.append(...cell.childNodes);
    return tile;
  }
  const linkP = link.closest('p');
  link.className = 'hub-grid-link';
  const cta = slot('hub-grid-cta', 'p');
  cta.append(...link.childNodes, glyph('icon-glyph-right'));
  if (heading) link.append(heading);
  link.append(cta);
  if (linkP) linkP.remove();
  tile.append(link);
  return tile;
}

function buildPhoto(imageCell, textCell) {
  const tile = slot('hub-grid-tile hub-grid-photo');
  const picture = imageCell.querySelector('picture, img');
  const media = slot('hub-grid-image');
  if (picture) media.append(picture);
  tile.append(media);
  const link = textCell.querySelector('a');
  const tagP = [...textCell.querySelectorAll('p')].find((p) => !p.querySelector('a') && p.textContent.trim());
  const inner = slot('hub-grid-inner');
  if (tagP) {
    const tag = slot('hub-grid-tag', 'span');
    tag.append(...tagP.childNodes);
    inner.append(tag);
  }
  const title = slot('hub-grid-title');
  const titleText = slot('hub-grid-title-text', 'p');
  if (link) titleText.append(...link.childNodes);
  title.append(titleText);
  inner.append(title);
  if (link && PLAYER.test(link.href)) {
    tile.classList.add('hub-grid-video');
    const play = slot('hub-grid-play', 'span');
    play.setAttribute('aria-hidden', 'true');
    // the authored link stays the control: it opens the player in place
    link.className = 'hub-grid-link';
    link.setAttribute('aria-label', titleText.textContent.trim());
    link.append(play, inner);
    link.addEventListener('click', (e) => {
      e.preventDefault();
      playVideo(tile, link);
    });
    tile.append(link);
  } else if (link) {
    if (tagP) titleText.append(glyph('icon-glyph-right'));
    link.className = 'hub-grid-link';
    link.append(inner);
    tile.append(link);
  } else {
    tile.append(inner);
  }
  return tile;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .hub-grid')) return;
  const grid = slot('hub-grid');
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const cells = [...row.querySelectorAll(':scope > div')];
    const imageCell = cells.find((c) => c.querySelector('picture, img'));
    let tile;
    if (imageCell) {
      tile = buildPhoto(imageCell, cells.find((c) => c !== imageCell) || slot(''));
    } else if (cells.length) {
      tile = buildRed(cells[0]);
    }
    if (!tile) return;
    // the trio rhythm: wide | narrow, then narrow | wide
    const i = grid.children.length;
    if ((Math.floor(i / 2) % 2 === 0) === (i % 2 === 0)) tile.classList.add('hub-grid-wide');
    grid.append(tile);
  });
  block.replaceChildren(grid);
}
