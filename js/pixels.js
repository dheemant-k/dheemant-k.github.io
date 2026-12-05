/* =====================================================================
   PIXELS — original pixel art drawn in code: landscapes, banners,
   sprites and icons. Everything returns data URLs for CSS / <img>.
   ===================================================================== */
(function () {
  'use strict';

  const px = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
  function sprite(g, rows, pal, x, y, s) {
    s = s || 1;
    for (let r = 0; r < rows.length; r++)
      for (let c = 0; c < rows[r].length; c++) {
        const col = pal[rows[r][c]];
        if (col) px(g, x + c * s, y + r * s, s, s, col);
      }
  }
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  /* ---------------- sprites ---------------- */
  const ICON_PAL = {
    R: '#ef5b5b', W: '#f4ecd8', D: '#3b2a20', C: '#3cb4ff', Y: '#ffcc33', B: '#8a5a2b',
    T: '#2aa198', O: '#f08c3c', G: '#5ee38a', P: '#a78bfa', p: '#6d4fd1', K: '#11152a', S: '#9aa3c7',
  };
  const ICONS = {
    shield:  ['.WWWWWW.', 'WCCCCCCW', 'WCCWWCCW', 'WCWWWWCW', 'WCCWWCCW', '.WCCCCW.', '..WCCW..', '...WW...'],
    brain:   ['..PPPP..', '.PPpPPP.', 'PPpPPpPP', 'PpPPPPpP', 'PPPpPPPP', '.PPPPpP.', '..P..PP.', '.....P..'],
    mystery: ['..YYYY..', '.YY..YY.', '.....YY.', '....YY..', '...YY...', '...YY...', '........', '...YY...'],
    trophy:  ['YYYYYYYY', 'Y.YYYY.Y', 'Y.YYYY.Y', '.YYYYYY.', '..YYYY..', '...YY...', '..YYYY..', '.BBBBBB.'],
    sword:   ['.......W', '......WW', '.....WW.', '....WW..', '.Y.WW...', '..YW....', '.BYY....', 'B..Y....'],
    book:    ['.TTTTTT.', 'TTYYYYTT', 'TTTTTTTT', 'TTYYYYTT', 'TTTTTTTT', 'TTTTTTTT', 'TWWWWWWT', '.TTTTTT.'],
    scroll:  ['.WWWWWWB', 'W.WWWWW.', '.WDDDDW.', '.WWWWWW.', '.WDDDDW.', '.WWWWWW.', '.WDDDW.W', 'BWWWWWW.'],
    rocket:  ['...WW...', '..WWWW..', '..WCCW..', '..WWWW..', '..WWWW..', '.RWWWWR.', 'RR.WW.RR', '...YY...'],
    star:    ['...YY...', '...YY...', 'YYYYYYYY', '.YYYYYY.', '..YYYY..', '.YY..YY.', 'YY....YY', '........'],
    gem:     ['..GG..', '.GWGG.', 'GWGGGG', 'GWGGGG', 'GGGGTG', 'GGGGTG', '.GGTT.', '..GG..'],
    terminal:['KKKKKKKK', 'KGKKKKKK', 'KKGKKKKK', 'KKKGKKKK', 'KKGKKKKK', 'KGKKGGGK', 'KKKKKKKK', 'SSSSSSSS'],
  };
  const HERO_PAL = { H: '#2b1d16', S: '#e7b48a', E: '#11152a', T: '#3fbf6e', t: '#2a8a4e', P: '#2d3a6b', B: '#3b2a20', W: '#f4ecd8' };
  const HERO = [
    '...HHHH...', '..HHHHHH..', '.HHHHHHHH.', '.HSSSSSSH.', '.SSESSESS.', '.SSSSSSSS.', '..SSSSSS..',
    '..TTWWTT..', '.TTTTTTTT.', 'STTTTTTTTS', 'S.tTTTTt.S', '..PPPPPP..', '..PP..PP..', '..PP..PP..', '.BBB..BBB.',
  ];
  const CHEST = ['.BBBBBBBB.', 'BOOOOOOOOB', 'BOOOOOOOOB', 'BBBBYYBBBB', 'BOOOYYOOOB', 'BOOOOOOOOB', 'BBBBBBBBBB'];
  const PINE = [
    '....d....', '...dGd...', '..dGgGd..', '...dGd...', '..dGGGd..', '.dGgGGGd.',
    '..dGGGd..', '.dGGGgGd.', 'dGGgGGGGd', '.ddGGGdd.', '....B....', '....B....',
  ];

  /* ---------------- landscape scene ---------------- */
  const PRESETS = {
    day: {
      sky: ['#2f8fdc', '#3a9ae2', '#48a7e8', '#58b3ec', '#6ac0f0', '#80cdf3', '#9bdaf6', '#b8e6f9'],
      far: ['#5c8fb0', '#6f9fbe'], snow: '#eef6ff', near: ['#2f6b62', '#3b7b6f'],
      hill: ['#3f8f4a', '#4fa257'], meadow: ['#5aa64a', '#4c9640', '#69b657'], pine: ['#1f5e3a', '#2f7d4a', '#4fa86a'],
      flowers: ['#e879c6', '#f5a3dc', '#ffe066', '#ffffff'], clouds: true,
    },
    night: {
      sky: ['#0d1030', '#121640', '#181c4e', '#1f235c', '#262a69', '#2e3176', '#373882', '#40408d'],
      far: ['#262a5e', '#2c316b'], snow: '#8f95d6', near: ['#1a2a4a', '#203356'],
      hill: ['#18324a', '#1e3c56'], meadow: ['#1f4a4a', '#1a4040', '#275656'], pine: ['#0f2a33', '#163a40', '#22524f'],
      flowers: ['#a78bfa', '#3cb4ff', '#ffffff'], stars: true, moon: true,
    },
    dawn: {
      sky: ['#3b2a6b', '#5a3478', '#7d3f80', '#a44d82', '#c95f7e', '#e77c78', '#f59e74', '#fbc17a'],
      far: ['#6b4c8a', '#7b5a96'], snow: '#ffd9e8', near: ['#4a3a6e', '#57457a'],
      hill: ['#3d6b5a', '#4a7c66'], meadow: ['#4f8a5a', '#447a50', '#5e9a66'], pine: ['#24443e', '#2f5a4c', '#457a5e'],
      flowers: ['#ffcc33', '#ffffff', '#f472b6'], clouds: true,
    },
    fog: {
      sky: ['#2a3050', '#313858', '#394062', '#42496b', '#4b5275', '#555c7e', '#5f6688', '#6a7192'],
      far: ['#454c6c', '#4e5576'], snow: '#9aa3c7', near: ['#383f5c', '#404766'],
      hill: ['#33405a', '#3a4762'], meadow: ['#38465e', '#323f56', '#405068'], pine: ['#222a40', '#2a334c', '#36405a'],
      flowers: ['#9aa3c7'], clouds: false,
    },
  };

  function landscape(w, h, presetName, seed, fade) {
    const P = PRESETS[presetName] || PRESETS.day;
    const R = rng(seed || 1);
    const cv = canvas(w, h), g = cv.getContext('2d');
    const horizon = Math.round(h * 0.66);

    // sky
    const band = Math.ceil(horizon / P.sky.length) + 1;
    P.sky.forEach((c, i) => px(g, 0, i * band, w, band + 1, c));
    px(g, 0, P.sky.length * band, w, h, P.sky[P.sky.length - 1]);
    if (P.stars) for (let i = 0; i < w * 0.35; i++) px(g, R() * w, R() * horizon * 0.8, 1, 1, R() < 0.8 ? '#cfd4ff' : '#ffffff');
    if (P.moon) {
      const mx = w * 0.8, my = h * 0.18, r = Math.max(5, h * 0.07);
      for (let y = -r; y <= r; y++) { const hw = Math.sqrt(r * r - y * y); px(g, mx - hw, my + y, hw * 2, 1, '#f4ecd8'); }
      px(g, mx - r * 0.3, my - r * 0.2, 2, 2, '#d9cfb3'); px(g, mx + r * 0.2, my + r * 0.3, 3, 2, '#d9cfb3');
    }
    if (P.clouds) for (let i = 0; i < Math.max(3, w / 55); i++) {
      const cx = R() * w, cy = 6 + R() * horizon * 0.45, cw = 18 + R() * 26;
      px(g, cx + 5, cy, cw - 10, 3, '#ffffff'); px(g, cx, cy + 3, cw, 5, '#ffffff'); px(g, cx + 2, cy + 8, cw - 4, 2, 'rgba(180,210,240,0.9)');
    }
    // mountains
    const range = (base, colors, minH, maxH, step, snow) => {
      for (let x = -30; x < w + 30; x += step * (0.6 + R() * 0.8)) {
        const mh = minH + R() * (maxH - minH), mw = mh * (1.4 + R() * 0.6);
        for (let i = 0; i < mh; i++) {
          const rw = (i / mh) * mw;
          px(g, x - rw / 2, base - mh + i, rw, 1, snow && i < mh * 0.18 ? P.snow : (Math.floor(i / 3) % 3 === 0 ? colors[0] : colors[1]));
        }
      }
    };
    range(horizon - 2, P.far, h * 0.22, h * 0.42, w * 0.18, true);
    range(horizon + 2, P.near, h * 0.12, h * 0.26, w * 0.14, false);
    // hills
    for (let x = -20; x < w + 20; x += 30 + R() * 40) {
      const r = h * (0.08 + R() * 0.08);
      for (let yy = -r; yy < 0; yy++) { const hw = Math.sqrt(r * r - yy * yy); px(g, x - hw, horizon + 4 + yy, hw * 2, 1, yy > -r + 2 ? P.hill[0] : P.hill[1]); }
    }
    // pines (back row)
    const pinePal = { d: P.pine[0], G: P.pine[1], g: P.pine[2], B: '#4a3322' };
    for (let x = -4; x < w; x += 6 + R() * 18) {
      if (R() < 0.45) continue;
      sprite(g, PINE, pinePal, Math.round(x), horizon - 8 - Math.round(R() * 4), 1);
    }
    // meadow
    px(g, 0, horizon + 4, w, h - horizon - 4, P.meadow[0]);
    for (let i = 0; i < w * 2.2; i++) {
      const x = R() * w, y = horizon + 5 + R() * (h - horizon - 5);
      px(g, x, y, 1 + (R() < 0.3), 1, R() < 0.5 ? P.meadow[1] : P.meadow[2]);
    }
    for (let i = 0; i < w * 0.5; i++) {
      const x = R() * w, y = horizon + 6 + R() * (h - horizon - 8);
      px(g, x, y, 1, 2, P.meadow[2]); px(g, x + 1, y - 1, 1, 1, P.meadow[2]);
    }
    // flowers
    for (let i = 0; i < w * 0.22; i++) {
      const x = R() * w, y = horizon + 8 + R() * (h - horizon - 12), c = P.flowers[(R() * P.flowers.length) | 0];
      px(g, x, y - 1, 1, 1, c); px(g, x - 1, y, 3, 1, c); px(g, x, y + 1, 1, 1, c); px(g, x, y, 1, 1, '#ffe066');
    }
    // foreground pines (a few, bigger)
    for (let i = 0; i < 3; i++) {
      const x = R() < 0.5 ? R() * w * 0.18 : w - R() * w * 0.18 - 18;
      sprite(g, PINE, pinePal, Math.round(x), Math.round(horizon - 6 + R() * 6), 2);
    }
    // fade into the page background through grass blades
    if (fade) {
      const f = 16;
      for (let x = 0; x < w; x++) {
        const bh = 4 + Math.round(R() * 10) + (x % 7 === 0 ? 4 : 0);
        px(g, x, h - bh, 1, bh, fade);
      }
      px(g, 0, h - 4, w, 4, fade);
      void f;
    }
    return cv;
  }

  /* ---------------- public helpers ---------------- */
  const cache = {};
  function sceneURL(key, w, h, preset, seed, fade, extra) {
    if (cache[key]) return cache[key];
    const cv = landscape(w, h, preset, seed, fade);
    if (extra) extra(cv.getContext('2d'), cv);
    return (cache[key] = cv.toDataURL());
  }
  function heroScene(fade) {
    return sceneURL('hero', 320, 180, 'day', 2026, fade, g => {
      px(g, 48, 150, 12, 2, 'rgba(0,0,0,0.25)');
      sprite(g, HERO, HERO_PAL, 49, 136, 1);
      sprite(g, CHEST, ICON_PAL, 64, 143, 1);
      sprite(g, ICONS.gem, ICON_PAL, 66, 134, 1);
    });
  }
  function banner(id, preset, icon, seed) {
    return sceneURL('b' + id, 160, 72, preset, seed, null, g => {
      const s = 3, size = 8 * s, x = 80 - size / 2, y = 14;
      px(g, x - 4, y - 4, size + 8, size + 8, 'rgba(17,21,42,0.55)');
      px(g, x - 5, y - 3, 1, size + 6, 'rgba(17,21,42,0.55)'); px(g, x + size + 4, y - 3, 1, size + 6, 'rgba(17,21,42,0.55)');
      sprite(g, ICONS[icon] || ICONS.star, ICON_PAL, x, y, s);
    });
  }
  // dusk scene for the hero character card: hero at 3x in the middle
  function charScene() {
    return sceneURL('char', 160, 110, 'dawn', 9, null, g => {
      px(g, 66, 101, 30, 3, 'rgba(0,0,0,0.3)');
      sprite(g, HERO, HERO_PAL, 66, 58, 3);
      sprite(g, CHEST, ICON_PAL, 104, 86, 2);
    });
  }
  function ctaScene(fade) { return sceneURL('cta', 320, 140, 'night', 77, null, null); }
  function spriteURL(key, rows, pal, scale) {
    const k = key + scale;
    if (cache[k]) return cache[k];
    const cv = canvas(rows[0].length * scale, rows.length * scale);
    sprite(cv.getContext('2d'), rows, pal, 0, 0, scale);
    return (cache[k] = cv.toDataURL());
  }
  const iconURL = (name, scale) => spriteURL('i' + name, ICONS[name] || ICONS.star, ICON_PAL, scale || 3);
  const heroURL = scale => spriteURL('hero', HERO, HERO_PAL, scale || 4);

  window.Pixels = { heroScene, charScene, banner, ctaScene, iconURL, heroURL };
})();
