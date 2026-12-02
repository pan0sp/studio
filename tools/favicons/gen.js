const fs = require('fs');
const NAVY='#141b38', MIST='#c8cedf', SLATE='#5d6fa6', GOLD='#eeba2b', CREAM='#f5f4f0';
// each mark is drawn in a 32 x 32 box; the tile is navy
const tile = full => full ? `<rect width="32" height="32" fill="${NAVY}"/>` : `<rect width="32" height="32" rx="7" fill="${NAVY}"/>`;
// Close the Loop C mark, redrawn heavier for small sizes (same arcs, dash gaps and gold dot as the 800-unit mark)
const s = 11.2/297, X = v => (16 + (v-400)*s).toFixed(2), Y = v => (16 + (v-400)*s).toFixed(2);
const studio = `<circle cx="16" cy="16" r="11.2" fill="none" stroke="${CREAM}" stroke-width="2.9" stroke-linecap="round" pathLength="360" stroke-dasharray="318 42" transform="rotate(-36 16 16)"/>
<circle cx="${X(395)}" cy="${Y(399)}" r="3.4" fill="none" stroke="${CREAM}" stroke-width="2.6" stroke-linecap="round" pathLength="360" stroke-dasharray="290 70" transform="rotate(25.4 ${X(395)} ${Y(399)})"/>
<circle cx="${X(573)}" cy="${Y(168)}" r="2.1" fill="${GOLD}"/>`;
// Beer's column: the metasystem square over stacked operations, environments to the left, the management line on the right
const BLOB = 'M-1.8-6.4C.6-7.2 3.4-6.2 3.6-4.2 3.8-2.6 3-1.8 3.9-.6 4.9.8 4.8 3 4.1 4.6 3.2 6.6.8 6.9-1 6.3-2.4 5.8-2.6 4.6-3.8 4-5 3.4-4.9 1.4-4 .2-3.2-.8-4.3-1.8-4.4-3.2-4.6-4.9-3.4-5.9-1.8-6.4z';
const vsm = `<rect fill="${GOLD}" x="12.4" y="3.6" width="11.2" height="7.6" rx="1"/>
<path fill="${SLATE}" d="${BLOB}" transform="translate(8.6 17) scale(.78 .58)"/>
<path fill="${SLATE}" d="${BLOB}" transform="translate(8.6 25.6) scale(.78 .52)"/>
<circle fill="${MIST}" r="4" cx="18" cy="17"/><circle fill="${MIST}" r="4" cx="18" cy="25.6"/>
<rect fill="${MIST}" x="23.6" y="11" width="1.8" height="15" rx=".9"/>`;
// Canvas contexts: three nested frames, as in the Business Model header, in the studio's colours
const model = `<g transform="translate(16 16) scale(.8) translate(-15 -15)">
<rect x="1" y="1" width="28" height="28" rx="2" fill="${MIST}"/>
<rect x="7" y="6" width="20" height="23" fill="${SLATE}"/>
<rect x="12" y="11" width="12" height="18" fill="${GOLD}"/></g>`;
const svg = (m, full) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${tile(full)}${m}</svg>\n`;
for (const [k, m] of Object.entries({ studio, vsm, model })) {
  fs.writeFileSync(`${k}.svg`, svg(m, false));
  fs.writeFileSync(`${k}-touch.svg`, svg(`<g transform="translate(16 16) scale(.82) translate(-16 -16)">${m}</g>`, true));
}
