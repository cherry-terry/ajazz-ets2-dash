// White 64x64 line glyphs for ETS2 Dash: action list icons and the touch strip.
'use strict';
const s = (d, w = 5) => `<path d="${d}" fill="none" stroke="C" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const f = (d) => `<path d="${d}" fill="C"/>`;
const c = (x, y, r, w = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="C" stroke-width="${w}"/>`;
const dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="C"/>`;
const gauge = s('M10 50A26 26 0 1 1 54 50') + s('M32 38L44 24') + dot(32, 38, 5);
const susp = s('M8 54H56') + s('M22 46L42 40L22 34L42 28', 4);
const arrowsV = (x) => s(`M${x} 6V22M${x - 6} 12L${x} 6L${x + 6} 12`, 4);
const shade = s('M8 10H56V34H8Z') + s('M8 20H56', 4) + s('M32 34V46', 4) + dot(32, 52, 4);
const win = s('M10 54V30L26 10H54V54Z') + s('M10 34H54', 4);
module.exports = {
    speedlimit: c(32, 32, 25, 6) + s('M22 26V24A5 5 0 0 1 32 24V26C32 32 22 34 22 41H32', 4) + s('M39 19H45V41H39Z', 4),
    fuel: s('M12 56V12A4 4 0 0 1 16 8H34A4 4 0 0 1 38 12V56M8 56H42') + s('M18 16H32V26H18Z', 4) + s('M38 30H44V44A5 5 0 0 0 54 44V24L46 16', 4),
    cruise: gauge,
    gear: s('M12 12V52M32 12V52M52 12V32H12') + dot(12, 10, 5) + dot(32, 10, 5) + dot(52, 10, 5) + dot(12, 54, 5) + dot(32, 54, 5),
    distance: s('M32 58C20 44 14 34 14 25A18 18 0 0 1 50 25C50 34 44 44 32 58Z') + dot(32, 25, 6),
    airpressure: c(32, 32, 24) + s('M32 32L42 20') + dot(32, 32, 4) + s('M18 44H46', 4),
    parkingbrake: c(32, 32, 17) + s('M11 16A27 27 0 0 0 11 48M53 16A27 27 0 0 1 53 48', 4) + s('M28 41V23H33A5 5 0 0 1 33 33H28', 4),
    motorbrake: s('M8 18H56V46H8Z') + s('M26 25H18V39H26M18 32H25', 4) + s('M38 25V39H43A3.6 3.6 0 0 0 43 32H38H42A3.5 3.5 0 0 0 42 25H38', 4),
    retarder: c(32, 32, 17) + s('M11 16A27 27 0 0 0 11 48M53 16A27 27 0 0 1 53 48', 4) + s('M27 41V23H33A5 5 0 0 1 33 33H27M33 33L38 41', 4),
    difflock: s('M8 14V50M56 14V50', 7) + s('M8 32H20M44 32H56') + c(32, 32, 12) + s('M27 27L37 37M37 27L27 37', 4),
    beacon: f('M12 54V46H17A15 15 0 0 1 47 46H52V54Z') + s('M32 10V20M12 18L18 25M52 18L46 25M4 38H11M53 38H60', 4),
    lights: f('M32 12Q60 12 60 32Q60 52 32 52Z') + s('M6 17L24 21M6 30L24 34M6 43L24 47'),
    delivery: s('M8 18L32 8L56 18V46L32 56L8 46Z') + s('M8 18L32 28L56 18M32 28V56', 4),
    gametime: c(32, 32, 25) + s('M32 17V32L42 38'),
    trailerdamage: s('M6 12H58V42H6Z') + dot(20, 52, 6) + dot(38, 52, 6) + s('M35 12L27 24L37 30L30 42', 4),
    consumption: s('M32 8C42 22 48 30 48 39A16 16 0 0 1 16 39C16 30 22 22 32 8Z') + s('M24 40A8 8 0 0 0 32 47', 4),
    watertemp: s('M26 36V12A6 6 0 0 1 38 12V36A11 11 0 1 1 26 36Z') + dot(32, 45, 6) + s('M48 14H56M48 24H54', 4) + s('M32 45V24', 4),
    oilpressure: s('M8 28H40L56 20L44 48H14V28') + s('M20 28V20H32', 4) + dot(56, 34, 4),
    attach: s('M20 12H58V42H20Z') + dot(44, 52, 6) + s('M20 36H6V46'),
    liftaxle: c(18, 46, 11) + c(46, 38, 11) + s('M46 20V6M38 13L46 6L54 13', 4),
    trailerliftaxle: s('M6 8H36V22H6Z', 4) + c(18, 46, 11) + c(46, 40, 11) + s('M50 22V6M43 13L50 6L57 13', 4),
    slideaxle: c(20, 44, 10) + c(44, 44, 10) + s('M8 16H56M16 8L8 16L16 24M48 8L56 16L48 24', 4),
    trailerbrake: c(32, 32, 17) + s('M11 16A27 27 0 0 0 11 48M53 16A27 27 0 0 1 53 48', 4) + s('M25 25H39M32 25V41', 4),
    suspreset: s('M32 6V58M21 16L32 6L43 16M21 48L32 58L43 48') + s('M6 25H18M6 39H18M46 25H58M46 39H58', 4),
    doors: s('M12 6H52V58H12Z') + s('M32 6V58', 4) + s('M25 33V37M39 33V37', 4),
    parkingcam: s('M6 16H42V48H6Z') + f('M42 28L58 18V46L42 36Z') + dot(20, 32, 6),
    cabinlight: c(32, 28, 15) + s('M25 50H39M27 58H37') + s('M6 12L12 17M58 12L52 17', 4),
    hazard: s('M32 8L58 54H6Z') + s('M32 26L43 46H21Z', 4),
    horn: s('M6 24H18L42 10V54L18 40H6Z') + s('M52 20Q60 32 52 44'),
    k_cruise: gauge,
    k_retarder: c(32, 32, 17) + s('M11 16A27 27 0 0 0 11 48M53 16A27 27 0 0 1 53 48', 4) + s('M27 41V23H33A5 5 0 0 1 33 33H27M33 33L38 41', 4),
    k_wipers: s('M6 30Q32 2 58 30L46 48Q32 36 18 48Z') + s('M30 56L42 24', 4) + dot(30, 56, 4),
    k_frontsusp: susp + arrowsV(54).replace('M54 6V22', 'M54 6V24') + dot(10, 40, 5),
    k_rearsusp: susp + arrowsV(10) + dot(54, 40, 5),
    k_trailersusp: s('M6 8H58V30H6Z') + s('M26 52L38 47L26 42L38 37', 4) + s('M18 58H46') + s('M54 56V40M49 45L54 40L59 45', 4),
    k_slideaxle: c(20, 44, 10) + c(44, 44, 10) + s('M8 16H56M16 8L8 16L16 24M48 8L56 16L48 24', 4),
    k_lshade: shade, k_rshade: shade,
    k_lwindow: win, k_rwindow: `<g transform="translate(64 0) scale(-1 1)">${win}</g>`,
};
module.exports.svg = (name, color) => (module.exports[name] || '').replace(/"C"/g, `"${color}"`);
