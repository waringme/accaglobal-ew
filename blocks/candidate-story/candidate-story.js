/**
 * candidate-story — "The big stories": a heading, one feature story (image, tag, headline,
 * description, CTA) and a list of image stories (tag + headline link; a landscape image runs wide).
 * Reconstructive: rows classified by content (heading row, then one story per row).
 * Contract: design/components/candidate-story.json
 */

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function wrap(className, ...nodes) {
  const node = slot(className);
  node.append(...nodes.filter(Boolean));
  return node;
}

function isWide(picture) {
  const img = picture && (picture.tagName === 'IMG' ? picture : picture.querySelector('img'));
  if (!img) return false;
  const w = Number(img.getAttribute('width'));
  const h = Number(img.getAttribute('height'));
  return w > 0 && h > 0 && w / h > 1.5;
}

function buildFeature(picture, nodes) {
  const [tag, heading, ...rest] = nodes;
  const cta = rest.find((n) => n.querySelector && n.querySelector('a'));
  const desc = rest.filter((n) => n !== cta);
  const feature = slot('story-feature');
  feature.append(wrap('story-feature-image', picture));
  const content = slot('story-feature-content');
  content.append(wrap('story-tag', tag), wrap('story-feature-headline', heading));
  if (desc.length) content.append(wrap('story-feature-desc', ...desc));
  if (cta) {
    const icon = slot('icon-glyph icon-glyph-right', 'span');
    icon.setAttribute('aria-hidden', 'true');
    cta.querySelector('a').append(icon);
    content.append(wrap('story-feature-cta', cta));
  }
  feature.append(content);
  return feature;
}

function buildStory(picture, nodes) {
  const [tag, ...rest] = nodes;
  const story = slot(isWide(picture) ? 'story story-wide' : 'story');
  story.append(wrap('story-image', picture));
  story.append(wrap('story-content', wrap('story-tag', tag), wrap('story-headline', ...rest)));
  return story;
}

export default function decorate(block) {
  const container = slot('grid-container');
  const inner = slot('candidate-story-inner');
  container.append(inner);
  const stories = slot('candidate-story-stories');
  const featureCol = slot('candidate-story-feature-col');
  const list = slot('candidate-story-list');

  [...block.children].forEach((row) => {
    const picture = row.querySelector('picture') || row.querySelector('img');
    const cells = [...row.children];
    const textCell = cells.find((c) => !c.querySelector('picture, img') && c.children.length);
    const nodes = textCell ? [...textCell.children] : [];
    if (!picture) {
      const heading = row.querySelector('h1, h2, h3, h4, h5, h6');
      if (heading) inner.append(wrap('candidate-story-title', heading));
      return;
    }
    const pictureP = picture.closest('p');
    if (pictureP) {
      pictureP.replaceWith(picture);
    }
    if (!featureCol.children.length && nodes.some((n) => /^H[1-6]$/.test(n.tagName))) {
      featureCol.append(buildFeature(picture, nodes));
    } else {
      list.append(buildStory(picture, nodes));
    }
  });
  stories.append(featureCol, list);
  inner.append(stories);
  block.replaceChildren(container);
}
