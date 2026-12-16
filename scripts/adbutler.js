/*
 * AdButler placements (dynamic feature F-10): one creative per page load, as on the source.
 * The authored link is the placement redirect URL (it carries MID + setID); the creative comes
 * from the AdButler JSON endpoint. On any failure the authored link stays as it is.
 */

const ENDPOINT = 'https://servedbyadbutler.com/adserve/';

/**
 * Reads the placement ids from an authored AdButler redirect link.
 * @param {string} href redirect.spark URL
 * @returns {{mid: string, setId: string}|null}
 */
export function placementFromHref(href) {
  try {
    const url = new URL(href);
    if (!url.hostname.endsWith('servedbyadbutler.com')) return null;
    const mid = url.searchParams.get('MID');
    const setId = url.searchParams.get('setID');
    return mid && setId ? { mid, setId } : null;
  } catch (e) {
    return null;
  }
}

/**
 * Fetches a creative for the placement and renders it into the anchor.
 * @param {HTMLAnchorElement} a the placement link (its href is the fallback click-through)
 * @param {string} size e.g. 728x90
 * @returns {Promise<boolean>} true when a creative was rendered
 */
export async function loadPlacement(a, size) {
  const placement = placementFromHref(a.href);
  if (!placement) return false;
  const params = [`ID=${placement.mid}`, `size=${size}`, `setID=${placement.setId}`, 'type=json'];
  params.push(`rnd=${Math.floor(Math.random() * 1e7)}`);
  try {
    const resp = await fetch(`${ENDPOINT};${params.join(';')}`, { credentials: 'include' });
    if (!resp.ok) return false;
    const json = await resp.json();
    const ad = json && json.status === 'SUCCESS' && json.placements && json.placements.placement_1;
    if (!ad || !ad.image_url) return false;
    const img = document.createElement('img');
    img.src = ad.image_url;
    img.width = Number(ad.width) || undefined;
    img.height = Number(ad.height) || undefined;
    img.alt = ad.alt_text || '';
    img.loading = 'lazy';
    if (ad.redirect_url) a.href = ad.redirect_url;
    if (ad.target) a.target = ad.target;
    a.querySelectorAll('picture, img').forEach((n) => n.remove());
    a.prepend(img);
    if (ad.accupixel_url) new Image().src = ad.accupixel_url;
    return true;
  } catch (e) {
    return false;
  }
}
