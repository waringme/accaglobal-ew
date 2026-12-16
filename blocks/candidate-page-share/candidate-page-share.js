/**
 * candidate-page-share — vertical share rail (desktop only). Authored: a list whose items name
 * the share targets ("Share on Twitter", "Share on Facebook", "Share on LinkedIn",
 * "Share by email", "Copy link to clipboard"); each item becomes an icon link for the current
 * page. The item text is kept as the link's (visually hidden) label.
 * Contract: design/components/candidate-page-share.json
 */

const TARGETS = [
  {
    re: /twitter|\bx\b/i,
    icon: 'icon-social-twitter',
    href: (u, t) => `https://twitter.com/intent/tweet?url=${u}&text=${t}`,
  },
  {
    re: /facebook/i,
    icon: 'icon-social-facebook',
    href: (u) => `https://www.facebook.com/sharer/sharer.php?u=${u}`,
  },
  {
    re: /linkedin/i,
    icon: 'icon-social-linkedin-inverted',
    href: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
  },
  { re: /mail/i, icon: 'icon-email', href: (u, t) => `mailto:?subject=${t}&body=${u}` },
  { re: /copy|clipboard|link/i, icon: 'icon-copy-to-clipboard', copy: true },
];

function slot(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function shareLink(item) {
  const target = TARGETS.find((t) => t.re.test(item.textContent));
  if (!target) return;
  const url = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(document.title);
  const link = slot('page-share-item', 'a');
  link.setAttribute('aria-label', item.textContent.trim());
  const label = slot('page-share-label', 'span');
  label.append(...item.childNodes);
  const icon = slot(`page-share-icon ${target.icon}`, 'span');
  icon.setAttribute('aria-hidden', 'true');
  link.append(icon, label);
  if (target.copy) {
    link.href = window.location.href;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => {});
    });
  } else {
    link.href = target.href(url, title);
    if (!link.href.startsWith('mailto:')) {
      link.target = '_blank';
      link.rel = 'noopener';
    }
  }
  item.append(link);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .page-share')) return;
  const rail = slot('page-share', 'aside');
  rail.setAttribute('aria-label', 'Share this page');
  const lists = [...block.querySelectorAll('ul, ol')];
  lists.forEach((list) => {
    [...list.children].forEach((item) => {
      // an authored link (custom target) is kept as is
      if (!item.querySelector('a')) shareLink(item);
    });
    rail.append(list);
  });
  block.replaceChildren(rail);
}
