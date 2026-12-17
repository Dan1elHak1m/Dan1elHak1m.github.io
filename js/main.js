(function () {
  'use strict';
  var C = window.PORTFOLIO, USER = C.github;
  var $ = function (s) { return document.querySelector(s); };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(msg) { var t = el('div', 'toast', esc(msg)); t.setAttribute('role', 'status'); document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2200); }

  /* theme */
  $('#theme').addEventListener('click', function () {
    var n = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', n);
    try { localStorage.setItem('dh-theme', n); } catch (e) {}
  });
  /* mobile menu */
  var menu = $('#menu'), links = $('#links');
  menu.addEventListener('click', function () { var o = links.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  links.addEventListener('click', function (e) { if (e.target.tagName === 'A') { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } });
  $('#year').textContent = new Date().getFullYear();

  /* contact */
  $('#copy-mail').addEventListener('click', function () {
    if (navigator.clipboard) navigator.clipboard.writeText(C.email).then(function () { toast('Email copied'); }, function () { toast(C.email); });
    else toast(C.email);
  });

  /* GitHub data (cached for 10 minutes to stay under the API rate limit) */
  function getRepos() {
    var key = 'dh-repos-v1';
    try {
      var c = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (c && Date.now() - c.t < 600000) return Promise.resolve(c.d);
    } catch (e) {}
    return fetch('https://api.github.com/users/' + USER + '/repos?per_page=100&sort=updated', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { if (!r.ok) throw new Error('GitHub API ' + r.status); return r.json(); })
      .then(function (d) { try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} return d; });
  }

  function findRepo(repos, p) {
    var names = [p.repo].concat(p.aliases || []).map(function (s) { return s.toLowerCase(); });
    for (var i = 0; i < repos.length; i++) if (names.indexOf(repos[i].name.toLowerCase()) > -1) return repos[i];
    return null;
  }
  function liveUrl(p, r) {
    if (p.live) return p.live;
    if (r && r.homepage) return /^https?:/i.test(r.homepage) ? r.homepage : 'https://' + r.homepage;
    if (r && r.has_pages) return 'https://' + USER.toLowerCase() + '.github.io/' + r.name + '/';
    return null;
  }
  function codeUrl(p, r, apiOk) { if (r) return r.html_url; return apiOk ? 'https://github.com/' + USER + '?tab=repositories' : 'https://github.com/' + USER + '/' + p.repo; }

  function check(url, cb) {
    var done = false, ctl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (!done) { done = true; if (ctl) ctl.abort(); cb(false); } }, 8000);
    fetch(url, { mode: 'no-cors', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function () { if (!done) { done = true; clearTimeout(t); cb(true); } })
      .catch(function () { if (!done) { done = true; clearTimeout(t); cb(false); } });
  }

  var ART = {
    hr: '<svg viewBox="0 0 320 200" role="img" aria-label="HR dashboard illustration"><rect x="8" y="8" width="304" height="184" rx="12" fill="var(--card)" stroke="var(--line)"/><rect x="8" y="8" width="62" height="184" rx="12" fill="var(--brand)" opacity=".15"/><g fill="var(--brand)"><rect x="20" y="24" width="38" height="7" rx="3"/><rect x="20" y="42" width="38" height="5" rx="2" opacity=".5"/><rect x="20" y="56" width="38" height="5" rx="2" opacity=".5"/><rect x="20" y="70" width="38" height="5" rx="2" opacity=".5"/></g><g stroke="var(--line)" fill="var(--bg2)"><rect x="84" y="24" width="68" height="40" rx="8"/><rect x="160" y="24" width="68" height="40" rx="8"/><rect x="236" y="24" width="64" height="40" rx="8"/></g><g fill="var(--brand)"><rect x="94" y="34" width="26" height="6" rx="3"/><rect x="94" y="46" width="40" height="10" rx="3"/><rect x="170" y="34" width="26" height="6" rx="3" opacity=".6"/><rect x="170" y="46" width="30" height="10" rx="3"/><rect x="246" y="34" width="26" height="6" rx="3" opacity=".6"/><rect x="246" y="46" width="36" height="10" rx="3"/></g><g fill="var(--bg2)" stroke="var(--line)"><rect x="84" y="76" width="216" height="104" rx="8"/></g><g fill="var(--brand)" opacity=".75"><rect x="98" y="150" width="16" height="20" rx="3"/><rect x="124" y="132" width="16" height="38" rx="3"/><rect x="150" y="116" width="16" height="54" rx="3"/><rect x="176" y="140" width="16" height="30" rx="3"/><rect x="202" y="104" width="16" height="66" rx="3"/><rect x="228" y="124" width="16" height="46" rx="3"/><rect x="254" y="110" width="16" height="60" rx="3"/></g></svg>',
    masjid: '<svg viewBox="0 0 320 200" role="img" aria-label="Mosque illustration"><rect x="8" y="8" width="304" height="184" rx="12" fill="var(--card)" stroke="var(--line)"/><g fill="var(--brand)"><path d="M110 150V112a50 50 0 0 1 100 0v38z" opacity=".85"/><rect x="156" y="52" width="8" height="14" rx="3"/><rect x="62" y="82" width="20" height="68" rx="3" opacity=".6"/><path d="M62 82l10-22 10 22z" opacity=".6"/><rect x="238" y="82" width="20" height="68" rx="3" opacity=".6"/><path d="M238 82l10-22 10 22z" opacity=".6"/></g><path d="M146 150v-24a14 14 0 0 1 28 0v24z" fill="var(--card)"/><rect x="30" y="150" width="260" height="10" rx="4" fill="var(--brand)" opacity=".3"/></svg>',
    data: '<svg viewBox="0 0 320 200" role="img" aria-label="Chart illustration"><rect x="8" y="8" width="304" height="184" rx="12" fill="var(--card)" stroke="var(--line)"/><g stroke="var(--line)"><path d="M30 150H296M30 115H296M30 80H296M30 45H296"/></g><polyline points="34,140 80,128 126,132 172,98 218,86 264,52 292,48" fill="none" stroke="var(--brand)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="34,146 80,142 126,136 172,126 218,120 264,108 292,104" fill="none" stroke="var(--ok)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/><g fill="var(--brand)"><circle cx="292" cy="48" r="5"/></g></svg>'
  };

  function projectCard(p, repo, apiOk) {
    var live = liveUrl(p, repo), code = codeUrl(p, repo, apiOk);
    var c = el('article', 'proj');
    var thumb = p.image ? '<img src="' + esc(p.image) + '" alt="Screenshot of ' + esc(p.title) + '" loading="lazy">' : '<div class="art">' + (ART[p.art] || '') + '</div>';
    c.innerHTML =
      '<div class="thumb">' + thumb + '</div><div class="pbody"><div class="ptop"><h3>' + esc(p.title) + '</h3>' +
      (live ? '<span class="status wait" data-s><i></i><em>checking…</em></span>' : '') + '</div>' +
      '<p>' + esc(p.blurb) + '</p><div class="tags">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="pactions">' +
      (live ? '<a class="btn primary sm" href="' + esc(live) + '" target="_blank" rel="noopener">Live demo ↗</a>' : '') +
      '<a class="btn sm" href="' + esc(code) + '" target="_blank" rel="noopener">' + (repo || !apiOk ? 'Source code' : 'GitHub profile') + '</a></div></div>';
    if (live) {
      var s = c.querySelector('[data-s]');
      check(live, function (ok) {
        s.className = 'status ' + (ok ? 'up' : 'down');
        s.querySelector('em').textContent = ok ? 'online' : 'could not reach';
      });
    }
    return { card: c, live: !!live };
  }

  function renderProjects(repos) {
    var grid = $('#project-grid'); grid.innerHTML = ''; var n = 0;
    C.featured.forEach(function (p) {
      var r = repos ? findRepo(repos, p) : null;
      var res = projectCard(p, r, !!repos);
      if (res.live) n++;
      grid.appendChild(res.card);
    });
    $('#stat-live').textContent = n;
  }

  function renderRepos(repos) {
    var grid = $('#repo-grid'); grid.innerHTML = '';
    var feat = [];
    C.featured.forEach(function (p) { var r = findRepo(repos, p); if (r) feat.push(r.name); });
    var list = repos.filter(function (r) { return !r.fork && r.name.toLowerCase() !== USER.toLowerCase() + '.github.io'; })
      .sort(function (a, b) { return new Date(b.pushed_at) - new Date(a.pushed_at); }).slice(0, 9);
    $('#stat-repos').textContent = repos.filter(function (r) { return !r.fork; }).length;
    $('#gh-sub').textContent = 'My latest public repositories, loaded live from the GitHub API. Repositories with a website link show a Live badge.';
    if (!list.length) { grid.appendChild(el('div', 'notice', 'No public repositories yet.')); return; }
    list.forEach(function (r) {
      var live = r.homepage || r.has_pages;
      var a = el('a', 'repo');
      a.href = r.html_url; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = '<b>' + esc(r.name) + '</b><p>' + esc(r.description || 'No description yet.') + '</p><div class="rmeta">' +
        (r.language ? '<span>● ' + esc(r.language) + '</span>' : '') + '<span>★ ' + r.stargazers_count + '</span>' +
        '<span>Updated ' + new Date(r.pushed_at).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) + '</span>' +
        (live ? '<span class="live-tag">● Live</span>' : '') + '</div>';
      grid.appendChild(a);
    });
  }

  renderProjects(null); // instant first paint from config
  getRepos().then(function (repos) {
    renderProjects(repos); renderRepos(repos);
  }).catch(function () {
    $('#gh-sub').textContent = 'GitHub could not be reached right now (rate limit or offline), so the live list is hidden. The projects above still work.';
    $('#repo-grid').innerHTML = '<div class="notice">Open <a href="https://github.com/' + USER + '?tab=repositories" target="_blank" rel="noopener">github.com/' + USER + '</a> to see everything.</div>';
    $('#stat-repos').textContent = '–';
  });
})();
