// seasons.js — shared season navigation for every page

// ── Edit these when you add a season ──────────────────────────────────────
const SEASON_FIRST  = 4;    // oldest season in the nav
const SEASON_LATEST = 10;   // newest season in the nav

// Only list exceptions to the default filename "season<N>.html"
// const SEASON_FILES = {
//   9: 'index.html',          // season 9 currently lives at index.html
// };

// ── Helpers ────────────────────────────────────────────────────────────────
function seasonHref(n) {
  return SEASON_FILES[n] || `season${n}.html`;
}

function buildNavLinks(current) {
  let html = '';
  for (let i = SEASON_LATEST; i >= SEASON_FIRST; i--) {   // newest first
    const active = (i === current) ? ' class="active"' : '';
    html += `<a href="${seasonHref(i)}"${active}>Season ${i}</a>`;
  }
  return html;
}

// Fill the page's <nav> element. Each page sets CURRENT_SEASON before this runs.
document.addEventListener('DOMContentLoaded', () => {
  const navEl = document.querySelector('nav');
  if (navEl && typeof CURRENT_SEASON !== 'undefined') {
    navEl.innerHTML = buildNavLinks(CURRENT_SEASON);
  }
});
