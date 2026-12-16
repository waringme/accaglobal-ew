/**
 * back-to-top — fixed pink pill that appears past two viewports of scroll (source: `is-visible`
 * at scrollY > 2 x innerHeight; opacity/transform 200 ms) and returns the page to the top.
 * Authored as one line of text ("Back to top"); the authored paragraph is moved into a
 * role=button control (no <button> hosts authored text).
 * Contract: design/components/back-to-top.json
 */
export default function decorate(block) {
  if (block.querySelector('.back-to-top-button')) return; // re-entrant
  const text = block.querySelector('p') || block.querySelector(':scope > div > div');
  const control = document.createElement('div');
  control.className = 'back-to-top-button';
  control.setAttribute('role', 'button');
  control.tabIndex = 0;
  const label = document.createElement('div');
  label.className = 'back-to-top-text';
  if (text) label.append(text);
  const icon = document.createElement('span');
  icon.className = 'back-to-top-icon';
  icon.setAttribute('aria-hidden', 'true');
  control.append(label, icon);
  block.replaceChildren(control);
  const toTop = () => window.scrollTo({ top: 0 });
  control.addEventListener('click', toTop);
  control.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toTop();
    }
  });
  const update = () => {
    block.classList.toggle('is-visible', window.scrollY > 2 * window.innerHeight);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}
