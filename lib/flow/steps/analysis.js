// The image analysis is optional. The existing upload and result panels stay in the markup (with
// their listeners in app.js); this module only renders the heading and the buttons around them.
import { h, icon, replace } from '../dom.js';
import { glossary } from './common.js';
import { ANALYSIS_ENABLED } from '../../siteConfig.js';

export function render(root, ctx) {
  const c = ctx.t.analysis;
  const hooks = ctx.hooks || {};
  const hasResult = hooks.hasResult ? hooks.hasResult() : false;

  // Paused: no upload zone, only a clear message and the way forward.
  root.toggleAttribute('data-paused', !ANALYSIS_ENABLED);
  if (!ANALYSIS_ENABLED) {
    replace(root.querySelector('#analysis-head'),
      h('h2', { class: 'section-heading', tabindex: '-1', 'data-step-heading': '' }, c.title, ' ', h('span', { class: 'tag' }, c.pausedTag)),
      h('p', { class: 'info-panel', role: 'note' }, c.paused),
      glossary(ctx.t));
    replace(root.querySelector('#analysis-actions'),
      h('button', { type: 'button', class: 'secondary-btn', on: { click: () => ctx.back() } }, icon('back', 16), ' ', ctx.t.chrome.back),
      h('button', { type: 'button', class: 'primary-btn', id: 'analysis-skip', on: { click: () => ctx.next() } }, c.continueAfter, ' ', icon('arrow', 16)));
    return;
  }

  replace(root.querySelector('#analysis-head'), 
    h('h2', { class: 'section-heading', tabindex: '-1', 'data-step-heading': '' }, c.title, ' ', h('span', { class: 'tag' }, c.optional)),
    h('p', { class: 'step-lead' }, c.lead),
    h('p', { class: 'step-lead muted' }, c.how),
    h('div', { class: 'info-panel upload-notice', role: 'note' },
      h('p', { class: 'info-card-title' }, c.uploadNoticeTitle),
      h('ul', { class: 'plain-list' }, c.uploadNotice.map((x) => h('li', {}, x)))),
    h('p', { class: 'info-panel accuracy-note', role: 'note' }, c.accuracyNote),
    glossary(ctx.t),
  );

  replace(root.querySelector('#analysis-actions'), 
    h('button', { type: 'button', class: 'secondary-btn', on: { click: () => ctx.back() } }, icon('back', 16), ' ', ctx.t.chrome.back),
    h('button', { type: 'button', class: hasResult ? 'primary-btn' : 'secondary-btn', id: 'analysis-skip', on: { click: () => ctx.next() } },
      hasResult ? c.continueAfter : c.skip, ' ', icon('arrow', 16)),
  );
}
