// Site footer shared by the app and the standalone pages (/privacy, /adultos). Built with h(): text
// only. Links to the privacy page open in a new tab, so the in-memory flow of the app is not lost.
import { h } from './dom.js';
import { getContent } from '../content/index.js';
import { CONTACT_EMAIL } from '../siteConfig.js';

// current: 'app' | 'privacy' | 'adultos'
export function renderFooter(host, { lang, current = 'app' }) {
  if (!host) return;
  const f = getContent(lang).chrome.footer;
  const links = [];
  if (current !== 'privacy') {
    links.push(h('a', { href: '/privacy?lang=' + lang, target: '_blank', rel: 'noopener noreferrer' }, f.privacy));
  }
  if (current !== 'app') links.push(h('a', { href: '/' }, f.home));
  links.push(h('a', { href: 'mailto:' + CONTACT_EMAIL }, f.contact + ': ' + CONTACT_EMAIL));
  host.setAttribute('aria-label', f.label);
  host.replaceChildren(h('div', { class: 'site-footer-inner' },
    h('nav', { class: 'site-footer-links', 'aria-label': f.label }, links),
    h('p', { class: 'site-footer-note' }, f.note)));
}
