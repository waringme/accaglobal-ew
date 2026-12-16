/**
 * candidate-advert — sidebar advertisement (legend + 225x225 creative). The authored creative and
 * its link are the fallback; AdButler rotates a creative per page load (dynamic feature F-10).
 * Variant `leaderboard`: the 728x90 placement at the foot of a hub column (scales down to fit).
 * Contract: design/components/candidate-advert.json
 */
function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export default function decorate(block) {
  const paragraphs = [...block.querySelectorAll(':scope > div > div > p')];
  const picture = block.querySelector('picture') || block.querySelector('img');
  const link = block.querySelector('a');
  // the legend: a text-only paragraph, or a text-only cell (a single-paragraph cell is delivered
  // unwrapped, as bare text)
  const legend = paragraphs.find((p) => !p.querySelector('picture, img, a'))
    || [...block.querySelectorAll(':scope > div > div')].find((cell) => !cell.children.length
      && cell.textContent.trim());

  const container = slot('grid-container');
  const row = slot('grid-row');
  const leaderboard = block.classList.contains('leaderboard');
  const ad = slot(`advert-container-x ${leaderboard ? 'candidate-advert-leaderboard' : 'candidate-advert-side-bar'}`);
  const inner = slot('advert-container-frame-inner');
  if (legend) {
    const wrap = slot('advert-legend');
    wrap.append(...(legend.matches('p') ? [legend] : legend.childNodes));
    inner.append(wrap);
  }
  const advert = slot('advert advert-secondary');
  if (link) {
    // the creative sits inside its link; the link text stays (hidden by the ad's font-size: 0)
    link.classList.remove('button');
    const linkP = link.closest('p') || link;
    const pictureP = picture && picture.closest('p');
    if (picture) link.prepend(picture);
    if (pictureP && pictureP !== linkP && !pictureP.children.length) pictureP.remove();
    advert.append(linkP);
    import('../../scripts/adbutler.js')
      .then(({ loadPlacement }) => loadPlacement(link, leaderboard ? '728x90' : '225x225'))
      .catch(() => {});
  } else if (picture) {
    advert.append(picture);
  }
  inner.append(advert);
  ad.append(inner);
  row.append(ad);
  container.append(row);
  block.replaceChildren(container);
}
