// HTML for every page, built from the deal data. Every value is escaped
// before it goes into the page.

import { percentOff, saved, usd, verdict, checkedLabel } from './verdict.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function dealCard(d) {
  const v = verdict(d);
  return `<article class="card">
  <div class="card-top"><span class="tag">${escape(d.category)}</span><span class="verdict verdict-${v.level}">${escape(v.label)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="meta">Checked ${checkedLabel(d.checked)}</p>
  <p class="actions"><a class="btn" href="${escape(d.url)}" rel="noopener" target="_blank">View at ${escape(d.store)} &rarr;</a>
  <a class="btn ghost" href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

export function dealRows(deals) {
  if (deals.length === 0) {
    return '<p class="empty">No deal matches those filters. Clear the search or lower the minimum discount.</p>';
  }
  return `<div class="grid">${deals.map(dealCard).join('')}</div>`;
}

export function filterBar(deals, state) {
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  const opt = (value, label, current) =>
    `<option value="${escape(value)}"${value === current ? ' selected' : ''}>${escape(label)}</option>`;
  return `<section class="filters" aria-label="Search and filters">
  <label class="search">Search <input id="q" type="search" placeholder="Try &quot;AirPods&quot;, &quot;TV&quot;, &quot;Dyson&quot;&hellip;" value="${escape(state.q)}"></label>
  <label>Category <select id="cat"><option value="">All categories</option>${cats.map((c) => opt(c, c, state.cat)).join('')}</select></label>
  <label>Store <select id="store"><option value="">All stores</option>${stores.map((s) => opt(s, s, state.store)).join('')}</select></label>
  <label>Min. discount <select id="minoff">
    ${opt('', 'Any discount', state.minoff)}
    ${opt('25', '25% off or more', state.minoff)}
    ${opt('40', '40% off or more', state.minoff)}
    ${opt('50', '50% off or more', state.minoff)}
  </select></label>
  <label>Sort <select id="sort">
    ${opt('off', 'Biggest discount', state.sort)}
    ${opt('save', 'Biggest saving ($)', state.sort)}
    ${opt('low', 'Lowest price', state.sort)}
    ${opt('az', 'Name A–Z', state.sort)}
  </select></label>
</section>`;
}

export function listPage(deals, state, total) {
  const top = total.length > 0 ? Math.max(...total.map((d) => percentOff(d))) : 0;
  const best = total.length > 0 ? total.reduce((a, b) => (percentOff(a) >= percentOff(b) ? a : b)) : null;
  const totalSaved = total.reduce((sum, d) => sum + saved(d), 0);
  return `<section class="hero">
  <h1>Black Friday 2026, checked deal by deal</h1>
  <p class="lede">Every price below was read at its store — or in a deals roundup that names the store — on Black Friday itself, 27 November 2026. Each deal carries its store link, its usual price, when it was checked, and an honest verdict on whether it is really a deal.</p>
  <ul class="stats">
    <li><strong>${total.length}</strong> verified deals</li>
    <li><strong>up to ${top}% off</strong> biggest cut</li>
    <li><strong>${usd(totalSaved)}</strong> total savings</li>
    <li><strong>${[...new Set(total.map((d) => d.store))].length} stores</strong> compared</li>
  </ul>
</section>
${filterBar(total, state)}
<p class="count" role="status">Showing <strong>${deals.length}</strong> of ${total.length} deals${best ? ` — best cut: ${escape(best.title)} at ${percentOff(best)}% off` : ''}.</p>
${dealRows(deals)}`;
}

export function dealPage(d, siblings) {
  const v = verdict(d);
  const same = siblings.filter((s) => s.category === d.category && s.id !== d.id).slice(0, 3);
  return `<p class="crumb"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="tag">${escape(d.category)}</span><span class="verdict verdict-${v.level}">${escape(v.label)}</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="price big">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))} off the usual price of ${usd(d.was)}.</p>
  <h2>Is it really a deal?</h2>
  <p><strong>${escape(v.label)}.</strong> ${escape(v.why)} ${escape(d.note)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Price checked</dt><dd>${checkedLabel(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="btn" href="${escape(d.url)}" rel="noopener" target="_blank">View it at ${escape(d.store)} &rarr;</a></p>
  <p class="fine">Prices can change or sell out. Confirm the price at the store before you buy.</p>
</article>
${same.length > 0 ? `<section class="more"><h2>More in ${escape(d.category)}</h2><div class="grid">${same.map(dealCard).join('')}</div></section>` : ''}`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}

export function aboutPage(total) {
  return `<h1>How these deals were checked</h1>
<p>On Black Friday, 27 November 2026, the agent behind this site read each price in the store's own listing or in a deals roundup that names the store and the price — Tom's Guide and TechRadar live blogs, Best Buy's Black Friday release, Walmart's verified 23–29 November list, and Target's Black Friday ad. Every deal shows when its price was checked and where it was read.</p>
<p>The verdict on each deal comes from its two prices alone: 50% off or more is a <strong>True deal</strong>, 40–49% a <strong>Strong deal</strong>, 25–39% a <strong>Good deal</strong>, anything less a <strong>Modest saving</strong>. A deal's note carries the evidence behind the verdict — a record low, a bundle's real math, or a warning that the cut is small.</p>
<p>${total.length} deals, ${[...new Set(total.map((d) => d.store))].length} stores, ${[...new Set(total.map((d) => d.category))].length} categories. Prices can change or sell out; always confirm at the store before you buy.</p>
<p><a href="#/">&larr; Back to the deals</a></p>`;
}
