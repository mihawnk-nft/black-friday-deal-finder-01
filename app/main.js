// Deal Scout: the deal finder itself. The deals live in data.js, so the site
// needs no network to show them; each deal links out to its store.
//
//   #/            the board: search, filters, sort
//   #/deal/<id>   one deal, with its verdict and evidence
//   #/how         how the deals were checked
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { percentOff, saved } from './verdict.js';
import { listPage, dealPage, missingPage, aboutPage } from './views.js';

const app = document.getElementById('app');

const state = { q: '', cat: '', store: '', minoff: '', sort: 'off' };

function applyFilters() {
  const shown = deals.filter((d) => {
    const q = state.q.trim().toLowerCase();
    if (q !== '' && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.cat !== '' && d.category !== state.cat) return false;
    if (state.store !== '' && d.store !== state.store) return false;
    if (state.minoff !== '' && percentOff(d) < Number(state.minoff)) return false;
    return true;
  });
  const by = {
    off: (a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a),
    save: (a, b) => saved(b) - saved(a),
    low: (a, b) => a.price - b.price,
    az: (a, b) => a.title.localeCompare(b.title),
  };
  return shown.sort(by[state.sort] ?? by.off);
}

function wireFilters(refocus) {
  const q = document.getElementById('q');
  if (!q) return;
  const rerender = () => {
    render();
    if (refocus) {
      const box = document.getElementById('q');
      box.focus();
      box.setSelectionRange(box.value.length, box.value.length);
    }
  };
  q.addEventListener('input', () => {
    state.q = q.value;
    rerender();
  });
  document.getElementById('cat').addEventListener('change', (e) => {
    state.cat = e.target.value;
    render();
  });
  document.getElementById('store').addEventListener('change', (e) => {
    state.store = e.target.value;
    render();
  });
  document.getElementById('minoff').addEventListener('change', (e) => {
    state.minoff = e.target.value;
    render();
  });
  document.getElementById('sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    render();
  });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Deal Scout`;
    app.innerHTML = found ? dealPage(found, deals) : missingPage();
  } else if (location.hash === '#/how') {
    document.title = 'How deals were checked | Deal Scout';
    app.innerHTML = aboutPage(deals);
  } else {
    // The list route may carry filters in its hash query, e.g. #/?minoff=50,
    // so a filtered view is a link you can share.
    const qi = location.hash.indexOf('?');
    if (qi !== -1) {
      const params = new URLSearchParams(location.hash.slice(qi + 1));
      for (const key of ['q', 'cat', 'store', 'minoff', 'sort']) {
        const value = params.get(key);
        if (value !== null) state[key] = value;
      }
    }
    document.title = 'Deal Scout — Black Friday 2026 deal finder';
    app.innerHTML = listPage(applyFilters(), state, deals);
    wireFilters(true);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
