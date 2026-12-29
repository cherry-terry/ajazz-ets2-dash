// Touch strip of Stream Deck +: 200x100 SVG for the ETS2 Dash dials.
'use strict';
const G = require('./glyphs');
const SANS = "'Segoe UI', Arial, sans-serif", MONO = "Consolas, 'Lucida Console', 'Courier New', monospace";
const GREEN = '#39ff88', AMBER = '#ffb020', LABEL = '#8a949e', DIM = '#3c444c', IDLE = '#c8d0d8';
const NAMES = { k_cruise: 'CRUISE', k_retarder: 'RETARDER', k_wipers: 'WIPERS', k_frontsusp: 'FRONT SUSP', k_rearsusp: 'REAR SUSP', k_trailersusp: 'TRAILER SUSP',
    k_slideaxle: 'AXLE SLIDE', k_lshade: 'LEFT SHADE', k_rshade: 'RIGHT SHADE', k_lwindow: 'DRIVER WIN', k_rwindow: 'PASS. WIN' };
const text = (y, s, size, fill, font = SANS) => `<text x="80" y="${y}" font-family="${font}" font-size="${size}" font-weight="700" fill="${fill}" text-anchor="start">${s}</text>`;
module.exports = (key, t, turned) => {
    let value = 'TURN', color = LABEL, size = 17, extra = '';
    if (!t) { value = 'no game'; color = DIM; }
    else if (key === 'k_cruise') { const v = Math.round((t.cruise || 0) * 3.6); value = v > 0 ? v + ' km/h' : 'OFF'; color = v > 0 ? GREEN : LABEL; size = 22; }
    else if (key === 'k_retarder') {
        const n = t.retarderSteps || 0, lvl = Math.min(t.retarder || 0, n);
        value = n ? `${lvl}/${n}` : 'none'; color = lvl ? AMBER : LABEL; size = 24;
        const w = n ? Math.min(20, (108 - 4 * (n - 1)) / n) : 0;
        for (let i = 0; i < n; i++) extra += `<rect x="${(80 + i * (w + 4)).toFixed(1)}" y="74" width="${w.toFixed(1)}" height="10" rx="2" fill="${i < lvl ? AMBER : '#3a2a0c'}"/>`;
    } else if (turned) { value = turned > 0 ? '+' : '−'; color = GREEN; size = 28; }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100" viewBox="0 0 200 100"><rect width="200" height="100" fill="#0b0d0f"/>` +
        `<g transform="translate(14 22) scale(0.875)">${G.svg(key, !t ? DIM : turned || color === GREEN || color === AMBER ? (color === LABEL ? IDLE : color) : IDLE)}</g>` +
        text(36, NAMES[key], 14, LABEL) + text(62, value, size, color, MONO) + extra + '</svg>';
};
