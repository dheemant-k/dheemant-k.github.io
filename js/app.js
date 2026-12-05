/* =====================================================================
   APP — renders the portfolio from js/data.js and adds the light
   game layer: XP from scrolling, toasts, terminal, Konami code.
   ===================================================================== */
(function () {
  'use strict';
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const has = v => Array.isArray(v) ? v.length > 0 : v != null && String(v).trim() !== '';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };
  // mailto: does nothing on machines without a default mail app, so open Gmail's web composer instead
  const mail = () => has(D.links.email) ? 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(D.links.email) : '';
  const ext = href => /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '';
  const stars = n => '<span class="stars" aria-label="Difficulty ' + n + ' of 5">' + '★'.repeat(n) + '<span class="dim">' + '★'.repeat(5 - n) + '</span></span>';
  const DIFF = ['', 'Small experiment', 'Small project', 'Serious project', 'Complex project', 'Major project'];
  const pills = (arr, cls) => arr.map(t => '<li class="pill ' + (cls || '') + '">' + esc(t) + '</li>').join('');

  /* ================= TOASTS ================= */
  function toast(title, text, icon) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = '<span class="toast-icon" aria-hidden="true">' + (icon || '🏆') + '</span><div><p class="toast-title">' + esc(title) + '</p>' + (text ? '<p class="toast-text">' + esc(text) + '</p>' : '') + '</div>';
    $('#toasts').appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
    setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.remove(), 300); }, 3200);
  }

  /* ================= HERO ================= */
  function renderHero() {
    const p = D.player;
    $('#char-scene').style.backgroundImage = 'url(' + Pixels.charScene() + ')';
    $('#hud-class').textContent = p.class;
    $('#brand-sprite').src = Pixels.heroURL(2);
    $('#hero-lv').textContent = p.level;
    $('#hero-class').textContent = p.levelTitle;
    $('#hero-title').innerHTML = esc(p.name).replace(' ', '<br>');
    $('#hero-sub').textContent = p.tagline;
    $('#hud-quest').textContent = p.mainQuest;
    const pct = Math.round(p.xp / p.xpNext * 100);
    $('#hud-xp i').style.width = pct + '%';
    $('#hud-xp').setAttribute('aria-valuenow', pct);
    $('#hud-xp-text').textContent = p.xp.toLocaleString() + ' / ' + p.xpNext.toLocaleString();
    $$('#nav-resume, #hero-resume').forEach(a => a.setAttribute('href', D.links.resume));
  }

  /* ================= START HERE ================= */
  function renderStart() {
    const p = D.player, edu = (D.education || [])[0];
    $('#start-lead').textContent = p.bio;
    const stats = D.stats || [];
    $('#player-card').innerHTML =
      '<div class="pc-top"><div class="pc-portrait"><img src="' + Pixels.heroURL(5) + '" alt="Pixel-art avatar of Dheemant" width="50" height="75"></div>' +
      '<div><p class="label">Class</p><h3 class="card-title">' + esc(p.class) + '</h3>' +
      (edu ? '<p class="muted small">' + esc(edu.degree) + ' · ' + esc(edu.school.split(',')[0]) + '</p>' : '') + '</div></div>' +
      (stats.length ? '<dl class="stat-grid">' + stats.map(s => '<div><dt>' + esc(s.k) + '</dt><dd' + (s.live ? ' data-live="' + esc(s.live) + '"' : '') + '>' + esc(s.v) + '</dd></div>').join('') + '</dl>' : '') +
      '<p class="label">Currently learning</p><ul class="pills">' + pills(p.currentlyLearning, 'blue') + '</ul>' +
      '<div class="pc-links">' +
      (has(D.links.github) ? '<a class="btn btn-ghost btn-sm" href="' + esc(D.links.github) + '"' + ext(D.links.github) + '>GitHub</a>' : '') +
      (has(D.links.linkedin) ? '<a class="btn btn-ghost btn-sm" href="' + esc(D.links.linkedin) + '"' + ext(D.links.linkedin) + '>LinkedIn</a>' : '') +
      (has(mail()) ? '<a class="btn btn-ghost btn-sm" href="' + esc(mail()) + '"' + ext(mail()) + '>Email</a>' : '') + '</div>';

    const paths = [
      { href: '#projects', icon: 'sword', label: 'Build', title: 'Projects I\'ve shipped', text: D.projects.map(x => x.name).join(' and ') + ' — on-device AI and adaptive learning.' },
      { href: '#skills', icon: 'gem', label: 'Practice', title: 'Skills & tech', text: 'Python, C++, JavaScript, React, FastAPI, TensorFlow, OpenCV and more.' },
      { href: '#trophies', icon: 'trophy', label: 'Compete', title: 'Hackathon trophies', text: D.achievements.slice(0, 2).map(a => a.title.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())).join(' · ') },
      { href: '#contact', icon: 'rocket', label: 'Connect', title: 'Hire or collaborate', text: p.lookingFor },
    ];
    $('#path-list').innerHTML = paths.map((x, i) =>
      '<a class="card path-card' + (i === 0 ? ' active' : '') + '" href="' + x.href + '"><img src="' + Pixels.iconURL(x.icon, 4) + '" alt="" width="32" height="32">' +
      '<div><p class="label">' + x.label + '</p><h3 class="card-title">' + esc(x.title) + '</h3><p class="path-text">' + esc(x.text) + '</p></div><span class="path-arrow" aria-hidden="true">→</span></a>').join('');
    $$('.path-card').forEach(c => c.addEventListener('mouseenter', () => { $$('.path-card').forEach(o => o.classList.toggle('active', o === c)); }));
  }

  /* ================= PROJECTS ================= */
  const BANNERS = { astra: ['night', 'shield'], neurolearn: ['dawn', 'brain'] };
  const bannerFor = (p, i) => { const b = BANNERS[p.id] || [['day', 'dawn', 'night'][i % 3], 'star']; return Pixels.banner(p.id, b[0], b[1], 11 + i * 7); };
  let projectFilter = 'All';
  function renderProjects() {
    const cats = ['All'].concat([...new Set(D.projects.map(p => p.category))]);
    $('#project-filters').innerHTML = cats.map(c => '<button type="button" class="filter' + (c === projectFilter ? ' on' : '') + '" aria-pressed="' + (c === projectFilter) + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>').join('');
    $$('#project-filters .filter').forEach(b => b.addEventListener('click', () => { projectFilter = b.dataset.cat; renderProjects(); }));
    const list = D.projects.filter(p => projectFilter === 'All' || p.category === projectFilter);
    $('#project-grid').innerHTML = list.map(p => {
      const i = D.projects.indexOf(p);
      return '<article class="card project-card">' +
        '<div class="banner" style="background-image:url(' + bannerFor(p, i) + ')"></div>' +
        '<div class="project-body"><p class="label">Project · ' + esc(p.category) + '</p>' +
        '<h3 class="card-title">' + esc(p.name) + '</h3><p class="project-tag">' + esc(p.tagline) + '</p>' +
        '<ul class="pills">' +
        (has(p.achievement) ? '<li class="pill gold">🏆 ' + esc(p.achievement) + '</li>' : '') +
        '<li class="pill">' + stars(p.difficulty) + ' ' + esc(DIFF[p.difficulty]) + '</li></ul>' +
        '<button type="button" class="btn btn-primary btn-sm stretch" data-project="' + esc(p.id) + '">View quest</button></div></article>';
    }).join('') + (projectFilter === 'All' ?
      '<article class="card project-card ghost"><div class="banner" style="background-image:url(' + Pixels.banner('next', 'fog', 'mystery', 3) + ')"></div>' +
      '<div class="project-body"><p class="label">Next quest</p><h3 class="card-title">In progress…</h3><p class="project-tag">Something new is being built. Check back soon.</p>' +
      '<ul class="pills"><li class="pill">🔒 Locked</li></ul></div></article>' : '');
    $$('[data-project]').forEach(b => b.addEventListener('click', () => openProject(b.dataset.project)));
  }
  function openProject(id) {
    const p = D.projects.find(x => x.id === id), i = D.projects.indexOf(p);
    const sec = (h, v) => has(v) ? '<section><h3 class="pm-h">' + h + '</h3><p>' + esc(v) + '</p></section>' : '';
    $('#pm-body').innerHTML =
      '<div class="pm-banner" style="background-image:url(' + bannerFor(p, i) + ')"><button class="icon-btn pm-close" data-close type="button" aria-label="Close">✕</button></div>' +
      '<div class="pm-content"><p class="label">Project · ' + esc(p.category) + ' · ' + esc(p.status) + '</p>' +
      '<h2 id="pm-title" class="pm-title">' + esc(p.name) + '</h2><p class="project-tag">' + esc(p.tagline) + '</p>' +
      '<ul class="pills">' + (has(p.achievement) ? '<li class="pill gold">🏆 ' + esc(p.achievement) + '</li>' : '') + '<li class="pill">' + stars(p.difficulty) + ' ' + esc(DIFF[p.difficulty]) + '</li></ul>' +
      sec('The problem', p.problem) + sec('What I built', p.solution) +
      (has(p.architecture) ? '<section><h3 class="pm-h">How it works</h3><ul class="arrow-list">' + p.architecture.map(a => '<li>' + esc(a) + '</li>').join('') + '</ul></section>' : '') +
      sec('My role', p.role) + sec('Hardest part', p.challenges) + sec('Result', p.result) +
      (has(p.tech) ? '<section><h3 class="pm-h">Tech stack</h3><ul class="pills">' + pills(p.tech, 'blue') + '</ul></section>' : '') +
      (has(p.screenshots) ? '<section><h3 class="pm-h">Screenshots</h3><div class="shots">' + p.screenshots.map((s, k) => '<img src="' + esc(s) + '" alt="' + esc(p.name) + ' screenshot ' + (k + 1) + '" loading="lazy">').join('') + '</div></section>' : '') +
      '<div class="pm-links">' +
      (p.links && has(p.links.github) ? '<a class="btn btn-ghost" href="' + esc(p.links.github) + '"' + ext(p.links.github) + '>GitHub</a>' : '') +
      (p.links && has(p.links.demo) ? '<a class="btn btn-primary" href="' + esc(p.links.demo) + '"' + ext(p.links.demo) + '>Live demo</a>' : '') +
      '</div></div>';
    $('#project-modal').showModal();
  }

  /* ================= SKILLS ================= */
  function renderSkills() {
    $('#inventory').innerHTML = D.inventory.map(it =>
      '<li><button type="button" class="slot" data-item="' + esc(it.id) + '" aria-describedby="item-info"><span class="slot-icon" aria-hidden="true">' + it.icon + '</span><span class="slot-name">' + esc(it.name) + '</span></button></li>').join('');
    const info = $('#item-info');
    const show = id => {
      const it = D.inventory.find(x => x.id === id);
      info.innerHTML = '<b>' + esc(it.name) + '</b> <span class="pill tiny">' + esc(it.type) + '</span> — ' + esc(it.usedFor);
      $$('.slot').forEach(s => s.classList.toggle('on', s.dataset.item === id));
    };
    $$('.slot').forEach(s => { s.addEventListener('mouseenter', () => show(s.dataset.item)); s.addEventListener('focus', () => show(s.dataset.item)); s.addEventListener('click', () => show(s.dataset.item)); });

    $('#core-cs').innerHTML = pills(D.coreCS || []);

    $('#skill-tree').innerHTML = D.skillTree.map(root =>
      '<div class="card tree-card"><p class="label">Skill tree</p><h3 class="card-title">' + esc(root.name.charAt(0) + root.name.slice(1).toLowerCase()).replace(/\b(ai|ml)\b/gi, m => m.toUpperCase()) + '</h3>' +
      '<ul class="branches">' + root.children.map(b =>
        '<li class="branch ' + (b.status || '') + '"><span class="node">' + (b.status === 'locked' ? '🔒 ' : '') + esc(b.name) + '</span>' +
        (b.req ? '<span class="muted small"> — ' + esc(b.req) + '</span>' : '') +
        (has(b.children) ? '<ul class="pills">' + b.children.map(c => '<li class="pill">' + esc(c.name) + '</li>').join('') + '</ul>' : '') + '</li>').join('') +
      '</ul></div>').join('');
  }


  /* ================= ACTIVITY · live heatmaps ================= */
  // Data: GitHub via github-contributions-api.jogruber.de, LeetCode via
  // leetcode-api-pied.vercel.app (both public + CORS-enabled). Cached 6h.
  // If a request fails, a static chart image is shown instead.
  const DAY = 864e5, MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const iso = d => d.toISOString().slice(0, 10);
  const fmtDate = s => { const d = new Date(s + 'T00:00:00Z'); return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear(); };
  async function getJSON(url, key) {
    const hit = store.get(key);
    if (hit && Date.now() - hit.t < 6 * 36e5) return hit.d;
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 15000);
    try {
      const r = await fetch(url, { signal: ctl.signal });
      if (!r.ok) throw new Error(r.status);
      const d = await r.json();
      store.set(key, { t: Date.now(), d });
      return d;
    } finally { clearTimeout(timer); }
  }
  // counts: { 'YYYY-MM-DD': n } → stats for the last 53 weeks
  function streaks(counts, days) {
    let cur = 0, best = 0, run = 0, active = 0, total = 0;
    days.forEach(d => { const n = counts[d] || 0; total += n; if (n) { active++; run++; best = Math.max(best, run); } else run = 0; });
    for (let i = days.length - 1; i >= 0; i--) {
      if (counts[days[i]]) cur++;
      else if (i === days.length - 1) continue; // today can still be empty
      else break;
    }
    return { cur, best, active, total };
  }
  function lastYearDays() {
    const today = new Date(); today.setUTCHours(0, 0, 0, 0);
    const start = new Date(today - 52 * 7 * DAY); start.setUTCDate(start.getUTCDate() - start.getUTCDay()); // back to Sunday
    const days = [];
    for (let t = start.getTime(); t <= today.getTime(); t += DAY) days.push(iso(new Date(t)));
    return days;
  }
  function heatmap(counts, days, levelOf, noun) {
    // label a column when a new month starts, but keep labels >= 3 weeks apart
    let months = '', lastM = -1, lastW = -9;
    for (let w = 0; w * 7 < days.length; w++) {
      const m = +days[w * 7].slice(5, 7) - 1;
      if (m !== lastM) {
        if (w - lastW >= 3 && w < Math.ceil(days.length / 7) - 2) { months += '<span style="grid-column:' + (w + 1) + '">' + MONTHS[m] + '</span>'; lastW = w; }
        lastM = m;
      }
    }
    const cells = days.map(d => {
      const n = counts[d] || 0;
      return '<i class="l' + levelOf(n) + '" title="' + n + ' ' + noun + (n === 1 ? '' : 's') + ' on ' + fmtDate(d) + '"></i>';
    }).join('');
    return '<div class="heat-wrap"><div class="heat-scroll"><div class="heat" role="img" aria-label="Heatmap of daily ' + noun + 's over the last year">' +
      '<div class="heat-months" aria-hidden="true">' + months + '</div>' +
      '<div class="heat-days" aria-hidden="true"><span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span></div>' +
      '<div class="heat-grid">' + cells + '</div></div></div>' +
      '<div class="heat-legend" aria-hidden="true">Less <i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i> More</div></div>';
  }
  const statBox = (v, k) => '<div class="hstat"><b>' + esc(v) + '</b><span>' + esc(k) + '</span></div>';
  const heatHead = (title, user, href, label) =>
    '<div class="heat-head"><div><p class="label">' + label + '</p><h3 class="card-title">' + title + '</h3></div>' +
    '<a class="btn btn-ghost btn-sm" href="' + esc(href) + '" target="_blank" rel="noopener">@' + esc(user) + ' ↗</a></div>';
  const scrollToEnd = el => $$('.heat-scroll', el).forEach(sc => { sc.scrollLeft = sc.scrollWidth; });
  function heatLoading(el, title, label) {
    el.innerHTML = '<div class="heat-head"><div><p class="label">' + label + '</p><h3 class="card-title">' + title + '</h3></div></div><p class="muted heat-loading">Loading save data<span class="dots">...</span></p>';
  }
  function heatFailed(el, html) { el.setAttribute('aria-busy', 'false'); el.insertAdjacentHTML('beforeend', html); }

  async function renderGitHub() {
    const user = D.coding.github, el = $('#gh-card'), href = 'https://github.com/' + user;
    heatLoading(el, 'GitHub contributions', 'GitHub');
    try {
      const d = await getJSON('https://github-contributions-api.jogruber.de/v4/' + encodeURIComponent(user) + '?y=last', 'dk.gh');
      const counts = {}, lv = {};
      d.contributions.forEach(c => { counts[c.date] = c.count; lv[c.date] = c.level; });
      const days = lastYearDays(), st = streaks(counts, days);
      el.innerHTML = heatHead('GitHub contributions', user, href, 'GitHub') +
        '<div class="heat-body"><div class="hstats">' +
        statBox(st.total, 'contributions') + statBox(st.active, 'active days') + statBox(st.cur + 'd', 'current streak') + statBox(st.best + 'd', 'best streak') +
        '</div>' + heatmap(counts, days, n => n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4, 'contribution') + '</div>';
      el.setAttribute('aria-busy', 'false');
      scrollToEnd(el);
    } catch (e) {
      el.innerHTML = heatHead('GitHub contributions', user, href, 'GitHub');
      heatFailed(el, '<img class="heat-fallback" src="https://ghchart.rshah.org/48f0a0/' + encodeURIComponent(user) + '" alt="GitHub contribution chart for ' + esc(user) + '" loading="lazy">');
    }
  }
  async function renderLeetCode() {
    const user = D.coding.leetcode, el = $('#lc-card'), href = 'https://leetcode.com/u/' + user + '/';
    heatLoading(el, 'LeetCode submissions', 'LeetCode');
    const base = 'https://leetcode-api-pied.vercel.app/user/' + encodeURIComponent(user);
    try {
      const [cal, prof] = await Promise.all([
        getJSON(base + '/calendar', 'dk.lc.cal'),
        getJSON(base, 'dk.lc.user').catch(() => null),
      ]);
      const raw = typeof cal.submissionCalendar === 'string' ? JSON.parse(cal.submissionCalendar) : cal.submissionCalendar;
      const counts = {};
      Object.keys(raw).forEach(ts => { const k = iso(new Date(+ts * 1000)); counts[k] = (counts[k] || 0) + raw[ts]; });
      const days = lastYearDays(), st = streaks(counts, days);
      let solved = '';
      if (prof && prof.submitStats) {
        const ac = {}; prof.submitStats.acSubmissionNum.forEach(x => { ac[x.difficulty] = x.count; });
        const bar = (k, cls) => '<li class="' + cls + '"><span>' + k + '</span><b>' + (ac[k] || 0) + '</b></li>';
        if (ac.All) $$('[data-live="lc-solved"]').forEach(dd => { dd.textContent = ac.All; });
        solved = statBox(ac.All || 0, 'problems solved') + '<ul class="lc-diff">' + bar('Easy', 'e') + bar('Medium', 'm') + bar('Hard', 'h') + '</ul>';
      }
      el.innerHTML = heatHead('LeetCode submissions', user, href, 'LeetCode') +
        '<div class="heat-body"><div class="hstats">' + solved +
        statBox(st.active, 'active days') + statBox(st.cur + 'd', 'current streak') + statBox(st.best + 'd', 'best streak') +
        '</div>' + heatmap(counts, days, n => n === 0 ? 0 : n < 2 ? 1 : n < 4 ? 2 : n < 7 ? 3 : 4, 'submission') + '</div>';
      el.setAttribute('aria-busy', 'false');
      scrollToEnd(el);
    } catch (e) {
      el.innerHTML = heatHead('LeetCode submissions', user, href, 'LeetCode');
      heatFailed(el, '<img class="heat-fallback" src="https://leetcard.jacoblin.cool/' + encodeURIComponent(user) + '?theme=dark&font=Space%20Grotesk&ext=heatmap" alt="LeetCode stats and heatmap for ' + esc(user) + '" loading="lazy">');
    }
  }
  function renderActivity() {
    if (!D.coding) { $('#activity').hidden = true; return; }
    renderGitHub();
    renderLeetCode();
  }

  /* ================= TROPHIES ================= */
  function renderTrophies() {
    $('#trophy-grid').innerHTML = D.achievements.map(a =>
      '<article class="trophy"><div class="trophy-icon" aria-hidden="true">' + a.icon + '</div>' +
      '<div><h3 class="trophy-title">' + esc(a.title.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()).replace(/\bSih\b/, 'SIH').replace(/\bTiet\b/, 'TIET')) + '</h3><p class="muted">' + esc(a.desc) + '</p></div></article>').join('');
  }

  /* ================= QUEST LOG ================= */
  function renderQuests() {
    const mq = D.mainQuest, done = mq.objectives.filter(o => o.done).length;
    const pct = Math.round(done / mq.objectives.length * 100);
    $('#main-quest').innerHTML =
      '<p class="label">Main quest</p><h3 class="card-title">' + esc(D.player.mainQuest) + '</h3>' +
      '<div class="mq-progress"><span class="bar big" role="progressbar" aria-label="Main quest progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="--w:' + pct + '%"></i></span><span class="mono">' + done + '/' + mq.objectives.length + '</span></div>' +
      '<ul class="objectives">' + mq.objectives.map(o => '<li class="' + (o.done ? 'done' : '') + '"><span class="check" aria-hidden="true">' + (o.done ? '✓' : '') + '</span>' + esc(o.text) + (o.done ? '<span class="sr-only"> (done)</span>' : '') + '</li>').join('') + '</ul>' +
      '<p class="label sub">Side quests</p><ul class="objectives">' + D.quests.filter(q => q.kind !== 'done').map(q => '<li class="' + q.kind + '"><span class="check" aria-hidden="true">' + (q.kind === 'current' ? '⚔' : '?') + '</span>' + esc(q.text) + '<span class="pill tiny">' + (q.kind === 'current' ? 'Active' : 'Optional') + '</span></li>').join('') + '</ul>';
    $('#experience').innerHTML = D.experience.map(x =>
      '<li><span class="dot" aria-hidden="true"></span><div class="card tl-card"><p class="label">' + esc(x.period || 'Guild') + '</p><h4 class="tl-title">' + esc(x.role) + '</h4><p class="muted">' + esc(x.org) + '</p>' +
      '<ul class="arrow-list">' + x.quests.map(q => '<li>' + esc(q) + '</li>').join('') + '</ul></div></li>').join('');
    $('#education').innerHTML = (D.education || []).map(e =>
      '<li><span class="dot" aria-hidden="true"></span><div class="card tl-card"><p class="label">' + esc(e.period) + '</p><h4 class="tl-title">' + esc(e.school) + '</h4><p class="muted">' + esc(e.degree) + ' · <span class="green">' + esc(e.score) + '</span></p></div></li>').join('');
  }

  /* ================= BEYOND ================= */
  function renderBeyond() {
    $('#shelf').innerHTML = D.books.map(b => '<button type="button" class="book" style="--book:' + esc(b.color) + '" data-book="' + esc(b.id) + '" aria-label="' + esc(b.title + ' by ' + b.author) + '"><span>' + esc(b.title) + '</span></button>').join('');
    $$('.book').forEach(btn => btn.addEventListener('click', () => {
      const b = D.books.find(x => x.id === btn.dataset.book);
      $$('.book').forEach(o => o.classList.toggle('on', o === btn));
      $('#book-note').innerHTML = '<p class="book-title">' + esc(b.title) + ' <span class="muted">— ' + esc(b.author) + '</span></p>' +
        (has(b.keyIdea) ? '<p>' + esc(b.keyIdea) + '</p>' : '') + (has(b.why) ? '<p><b>Why I read it:</b> ' + esc(b.why) + '</p>' : '') + (has(b.reflection) ? '<p>' + esc(b.reflection) + '</p>' : '');
    }));
    $('#hobbies').innerHTML = D.hobbies.map(h =>
      '<article class="card hobby"><span class="hobby-icon" aria-hidden="true">' + h.icon + '</span><h3 class="card-title">' + esc(h.name) + '</h3><p class="muted">' + esc(h.text) + '</p>' +
      (has(h.quest) ? '<p class="label sub">Current quest</p><p>' + esc(h.quest) + '</p>' : '') + '</article>').join('');
  }

  /* ================= CONTACT ================= */
  function renderContact() {
    $('#contact').style.backgroundImage = 'linear-gradient(180deg, rgba(12,10,18,1) 0%, rgba(12,10,18,0.3) 35%, rgba(12,10,18,0.55) 100%), url(' + Pixels.ctaScene() + ')';
    $('#cta-sub').textContent = D.player.lookingFor;
    $('#cta-links').innerHTML =
      (has(mail()) ? '<a class="btn btn-primary" href="' + esc(mail()) + '"' + ext(mail()) + '>Send me an email</a>' : '') +
      (has(D.links.linkedin) ? '<a class="btn btn-ghost" href="' + esc(D.links.linkedin) + '"' + ext(D.links.linkedin) + '>LinkedIn</a>' : '') +
      (has(D.links.github) ? '<a class="btn btn-ghost" href="' + esc(D.links.github) + '"' + ext(D.links.github) + '>GitHub</a>' : '') +
      '<a class="btn btn-ghost" href="' + esc(D.links.resume) + '" download>Resume</a>';
    if (has(D.links.email)) {
      $('#cta-email').innerHTML = '<button type="button" class="copy-email" title="Copy email address">' + esc(D.links.email) + ' <span aria-hidden="true">⧉</span><span class="sr-only"> — copy</span></button>';
      $('#cta-email button').addEventListener('click', () => {
        const done = () => toast('Email copied', D.links.email, '📋');
        if (navigator.clipboard) navigator.clipboard.writeText(D.links.email).then(done, () => prompt('Copy my email:', D.links.email));
        else prompt('Copy my email:', D.links.email);
      });
    }
    $('#year').textContent = new Date().getFullYear();
  }

  /* ================= GAME LAYER ================= */
  function initXP() {
    const fill = $('#xp-fill'), num = $('#xp-num');
    let done = !!store.get('dk.readAll');
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const pct = max > 0 ? Math.min(100, Math.round(scrollY / max * 100)) : 100;
      fill.style.width = pct + '%';
      num.textContent = pct;
      if (pct >= 99 && !done) { done = true; store.set('dk.readAll', true); toast('Quest complete!', 'You explored the whole page. +100 XP', '🏁'); }
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();

    // highlight current section in nav
    const links = $$('.nav-links a');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['projects', 'skills', 'activity', 'trophies', 'quest-log', 'beyond'].forEach(id => io.observe(document.getElementById(id)));

    // reveal-on-scroll + one-time "achievement" when the trophy case appears
    if (!reduced && 'IntersectionObserver' in window) {
      const rv = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('shown'); rv.unobserve(e.target); }
      }), { rootMargin: '0px 0px -10% 0px' });
      $$('.card, .trophy, .section-title').forEach(el => { el.classList.add('reveal'); rv.observe(el); });
    }
    let trophySeen = false;
    new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !trophySeen) { trophySeen = true; const a = D.achievements[0]; toast('Achievement unlocked', a.title, a.icon); }
    }), { threshold: 0.4 }).observe($('#trophy-grid'));
  }

  function initNav() {
    const t = $('.nav-toggle'), links = $('#nav-links');
    t.addEventListener('click', () => { const open = t.getAttribute('aria-expanded') !== 'true'; t.setAttribute('aria-expanded', open); links.classList.toggle('open', open); });
    links.addEventListener('click', e => { if (e.target.closest('a')) { t.setAttribute('aria-expanded', 'false'); links.classList.remove('open'); } });
  }

  /* ---------- dialogs ---------- */
  function initDialogs() {
    $$('dialog').forEach(d => {
      d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
    });
  }

  /* ---------- terminal ---------- */
  const CD = { projects: '#projects', skills: '#skills', activity: '#activity', github: '#activity', leetcode: '#activity', trophies: '#trophies', achievements: '#trophies', quests: '#quest-log', experience: '#quest-log', education: '#quest-log', hobbies: '#beyond', books: '#beyond', contact: '#contact', about: '#start' };
  const CMDS = {
    help: () => ['commands:', '  about  education  projects  skills  achievements', '  experience  contact  github  linkedin  resume', '  leetcode  ls  cd &lt;section&gt;  whoami  clear  exit'],
    about: () => ['&gt; ' + esc(D.player.name), '&gt; ' + esc(D.player.title), '&gt; ' + esc(D.player.tagline)],
    whoami: () => ['guest — but you\'re welcome here.'],
    education: () => (D.education || []).map(e => esc(e.school) + ' <span class="dim">— ' + esc(e.degree) + ', ' + esc(e.score) + '</span>'),
    projects: () => D.projects.map((p, i) => '#' + (i + 1) + ' ' + esc(p.name) + ' <span class="dim">— ' + esc(p.tagline) + '</span>'),
    skills: () => [D.inventory.map(i => esc(i.name)).join(', ')],
    achievements: () => D.achievements.map(a => a.icon + ' ' + esc(a.title)),
    experience: () => D.experience.map(x => esc(x.role) + ' — ' + esc(x.org)),
    contact: () => [esc(D.links.email), esc(D.links.linkedin), esc(D.links.github)],
    github: () => { open(D.links.github, '_blank', 'noopener'); return ['opening ' + esc(D.links.githubLabel || D.links.github) + '…']; },
    linkedin: () => { open(D.links.linkedin, '_blank', 'noopener'); return ['opening LinkedIn…']; },
    leetcode: () => { open('https://leetcode.com/u/' + D.coding.leetcode + '/', '_blank', 'noopener'); return ['opening leetcode.com/u/' + esc(D.coding.leetcode) + '…']; },
    resume: () => { open(D.links.resume, '_blank', 'noopener'); return ['opening resume…']; },
    ls: () => ['about/  projects/  skills/  activity/  achievements/  quests/  education/  hobbies/  contact/'],
    clear: () => { $('#term-out').innerHTML = ''; return []; },
    exit: () => { $('#terminal').close(); return []; },
  };
  function termPrint(lines) {
    const out = $('#term-out');
    out.insertAdjacentHTML('beforeend', lines.map(l => '<div>' + (l === '' ? '&nbsp;' : l) + '</div>').join(''));
    out.scrollTop = out.scrollHeight;
  }
  function runCmd(raw) {
    const cmd = raw.trim();
    termPrint(['<span class="prompt">guest@dheemant:~$</span> ' + esc(cmd)]);
    if (!cmd) return;
    const [name, ...args] = cmd.split(/\s+/), n = name.toLowerCase();
    let out;
    if (n === 'sudo') {
      const w = args.join(' ');
      if (w === 'hire_dheemant') { out = ['<span class="ok">ACCESS GRANTED</span>', 'But first: check the resume → type <b>resume</b>']; setTimeout(() => toast('Achievement unlocked', 'Root access', '🔑'), 300); }
      else if (w === 'become_better') out = ['Permission denied.', 'Reason: you have to do the work yourself.'];
      else out = ['guest is not in the sudoers file. This incident will be reported. (to nobody)'];
    } else if (n === 'cd' || n === 'open') {
      const t = CD[(args[0] || '').replace(/\/$/, '').toLowerCase()];
      if (t) { $('#terminal').close(); document.querySelector(t).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); return; }
      out = ['cd: no such section: ' + esc(args[0] || '') + ' — try <b>ls</b>'];
    } else if (CMDS[n]) out = CMDS[n](args);
    else out = ['command not found: ' + esc(name) + ' — type <b>help</b>'];
    if (out.length) termPrint(out.concat(['']));
  }
  function openTerminal() {
    const d = $('#terminal');
    if (d.open) return;
    if (!$('#term-out').childElementCount) termPrint(['DHEEMANT OS v2 — type <b>help</b> for commands.', '']);
    d.showModal();
    $('#term-in').focus();
  }
  function initTerminal() {
    $('#term-form').addEventListener('submit', e => { e.preventDefault(); runCmd($('#term-in').value); $('#term-in').value = ''; });
    $('#open-terminal').addEventListener('click', openTerminal);
  }

  /* ---------- keyboard: terminal + Konami ---------- */
  const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
  let k = 0;
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea')) return;
    if (e.key === '`') { e.preventDefault(); openTerminal(); return; }
    const key = e.key.toLowerCase();
    k = key === KONAMI[k] ? k + 1 : (key === KONAMI[0] ? 1 : 0);
    if (k === KONAMI.length) { k = 0; toast('Cheat code activated', '+1000 XP · rainbow mode on', '🎮'); document.body.classList.toggle('rainbow'); }
  });

  /* ================= INIT ================= */
  renderHero();
  renderStart();
  renderProjects();
  renderSkills();
  renderActivity();
  renderTrophies();
  renderQuests();
  renderBeyond();
  renderContact();
  initNav();
  initDialogs();
  initTerminal();
  initXP();
  console.log('%c DHEEMANT ', 'background:#48f0a0;color:#0c0a12;font:bold 14px monospace;padding:4px', '— press ` for a terminal, or try the Konami code.');
})();
