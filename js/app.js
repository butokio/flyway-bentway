/* =============================================================================
   FLYWAY: app
   Plain JavaScript, no libraries, no cookies, no trackers, nothing is uploaded.
   All words and data come from data/content.js. You should not need to edit
   this file to change content.
   ============================================================================= */
(function () {
  'use strict';

  var FW = window.FLYWAY;
  var main = document.getElementById('main');
  if (!FW) {
    main.innerHTML = '<p class="page">Sorry, the content file did not load. Please reload the page.</p>';
    return;
  }
  var CONFIG = FW.CONFIG;
  var D = FW.DATA;
  var C = D.copy;

  /* ---- helpers ------------------------------------------------------------ */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isPhone = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  /* The QR sign the visitor came from, e.g. ?src=sign-strachan. Kept in memory only. */
  var SRC = (function () {
    try {
      var v = new URLSearchParams(window.location.search).get('src') || '';
      return /^[A-Za-z0-9_-]{1,40}$/.test(v) ? v : '';
    } catch (e) { return ''; }
  })();

  /* ---- line icons --------------------------------------------------------- */
  var SVG_ATTR = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';
  var ICON = {
    menu: '<svg viewBox="0 0 22 22" ' + SVG_ATTR + '><path d="M2 5.5h18M2 11h18M2 16.5h18"/></svg>',
    close: '<svg viewBox="0 0 22 22" ' + SVG_ATTR + '><path d="M5 5l12 12M17 5L5 17"/></svg>',
    right: '<svg class="arrow" viewBox="0 0 28 14" ' + SVG_ATTR + '><path d="M1.5 7h24.5M20 1.8L26.2 7 20 12.2"/></svg>',
    down: '<svg viewBox="0 0 14 20" ' + SVG_ATTR + '><path d="M7 1.5v17M1.8 13L7 18.5 12.2 13"/></svg>',
    tray: '<svg viewBox="0 0 52 74" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" focusable="false"><path d="M23.6 1.5v45M28.4 1.5v45"/><path d="M15.5 37.5L26 48.5 36.5 37.5"/><path d="M1.5 54v18.5h49V54"/></svg>',
    reply: '<svg viewBox="0 0 16 14" ' + SVG_ATTR + '><path d="M2 1v8h11M9.4 5.6L13.2 9l-3.8 3.4"/></svg>',
    ext: '<svg class="ext" viewBox="0 0 16 16" ' + SVG_ATTR + '><path d="M6.5 3H3v10h10V9.5M9.5 2.5H14V7M14 2.5L7.5 9"/></svg>'
  };

  /* ---- shared pieces ------------------------------------------------------ */
  function secFoot(num, name) {
    return '<div class="sec-foot" aria-hidden="true">' + ICON.down +
      '<span class="foot-label">' + esc(name) + '</span><span class="foot-num">' + num + '</span></div>';
  }
  function extLink(url, label, extraClass) {
    return '<a' + (extraClass ? ' class="' + extraClass + '"' : '') + ' href="' + esc(url) +
      '" target="_blank" rel="noopener noreferrer">' + label +
      '<span class="sr-only"> ' + esc(C.walks.newTab) + '</span></a>';
  }
  function chips(items, groupName) {
    return '<div class="chips" data-chips="' + esc(groupName) + '">' + items.map(function (t) {
      return '<button type="button" class="chip" aria-pressed="false">' + esc(t) + '</button>';
    }).join('') + '</div>';
  }
  function tile(s) {
    return '<img src="' + esc(s.photo) + '" alt="' + esc(s.alt) + '" width="' + s.width + '" height="' + s.height +
      '" loading="lazy" decoding="async" style="object-position:' + esc(s.focus || '50% 50%') + '">';
  }

  /* ---- pages -------------------------------------------------------------- */
  var PAGES = {};

  /* ------ Home (three numbered sections) ------ */
  PAGES['/'] = {
    title: C.homeTitle,
    render: function () {
      var U = C.upload, W = C.watchers, J = C.community;
      var tiles = D.sightings.slice(0, 9).map(function (s) { return '<li>' + tile(s) + '</li>'; }).join('');
      var posts = D.posts.map(function (p) {
        var replies = (p.replies || []).map(function (r) {
          return '<div class="reply"><p class="post-name display d-sm">' + ICON.reply + '<span>' + esc(r.name) + '</span></p>' +
            '<p class="post-text">' + esc(r.text) + '</p></div>';
        }).join('');
        return '<div class="post"><p class="post-name display d-sm">' + esc(p.name) + '</p>' +
          '<p class="post-text">' + esc(p.text) + '</p>' + replies + '</div>';
      }).join('');

      return '' +
        '<h1 class="sr-only" id="page-title" tabindex="-1">' + esc(C.homeTitle) + '</h1>' +

        /* 01 Upload a find */
        '<section class="sec" id="sec-upload" aria-labelledby="h-upload">' +
          '<form id="sighting-form" novalidate>' +
            '<input class="upload-input" type="file" id="photo" name="photo" accept="image/*"' +
              (isPhone ? ' capture="environment"' : '') + ' aria-describedby="photo-error">' +
            '<label class="drop" id="drop" for="photo">' +
              '<svg class="drop-border" aria-hidden="true" focusable="false"><rect rx="8" ry="8"></rect></svg>' +
              '<img class="drop-preview" id="drop-preview" alt="">' +
              '<span class="drop-icon" aria-hidden="true">' + ICON.tray + '</span>' +
              '<span class="display d-lg" id="drop-title">' + esc(isPhone ? U.boxPhone : U.boxDesktop) + '</span>' +
              '<span class="drop-caption">' + esc(U.caption) + '</span>' +
            '</label>' +
            '<p class="err" id="photo-error" role="alert" hidden></p>' +
            '<p class="sr-only" id="photo-status" role="status"></p>' +
            '<h2 class="display d-xl headline" id="h-upload" tabindex="-1">' + esc(U.headline) + '</h2>' +
            '<p class="lede"><span>' + esc(U.lineA) + '</span><span>' + esc(U.lineB) + '</span></p>' +
            '<div class="sighting" id="sighting-fields">' +
              '<div class="field"><label class="label" for="what">' + esc(U.whatLabel) + ' ' + esc(U.whatOptional) + '</label>' +
                '<span class="hint" id="what-hint">' + esc(U.whatHint) + '</span>' +
                '<input type="text" id="what" name="what" maxlength="80" autocomplete="off" aria-describedby="what-hint"></div>' +
              '<fieldset class="field"><legend class="label">' + esc(U.spotsLabel) + '</legend>' +
                chips(D.spots, 'spot') + '</fieldset>' +
              '<p class="note" id="privacy">' + esc(U.privacy) + '</p>' +
              '<div class="btn-row"><button class="btn" type="submit">' + esc(U.post) + '</button></div>' +
            '</div>' +
          '</form>' +
          '<div class="thanks" id="sighting-thanks" role="status" tabindex="-1" hidden>' +
            '<p>' + esc(U.thanks) + '</p><p class="muted">' + esc(U.prototypeNote) + '</p>' +
            '<button class="btn btn-quiet" type="button" id="another">' + esc(U.another) + '</button>' +
          '</div>' +
          '<a class="row-link" href="#sec-community"><span class="display d-lg">' + esc(U.joinLink) + '</span>' + ICON.right +
            '<span class="sr-only">, go to section 3</span></a>' +
          secFoot('01', U.sectionName) +
        '</section>' +

        /* 02 View gallery */
        '<section class="sec" id="sec-watchers" aria-labelledby="h-watchers">' +
          '<h2 class="display d-xl" id="h-watchers" tabindex="-1">' + esc(W.title) + '</h2>' +
          '<ul class="grid3" aria-label="' + esc(W.title) + '">' + tiles + '</ul>' +
          '<a class="view-link" href="#/gallery"><span class="display d-md">' + esc(W.link) + '</span></a>' +
          '<p class="sec-line">' + esc(W.line) + '</p>' +
          secFoot('02', W.sectionName) +
        '</section>' +

        /* 03 Join the community */
        '<section class="sec" id="sec-community" aria-labelledby="h-community">' +
          '<h2 class="display d-xl" id="h-community" tabindex="-1">' + esc(J.title) + '</h2>' +
          '<div class="card">' +
            '<h3 class="display d-lg">' + esc(J.outingsTitle) + '</h3>' +
            '<p class="label">' + esc(J.locationLabel) + '</p>' +
            '<p class="card-body">' + esc(J.location) + '</p>' +
            '<a class="script-link" href="#/walks"><span class="script">' + esc(J.outingsLink) + '</span>' + ICON.right + '</a>' +
          '</div>' +
          '<h3 class="display d-md h-sub">' + esc(J.chatTitle) + '</h3>' +
          '<div class="card card-plain" id="chat">' + posts + '</div>' +
          '<button class="script-link join-btn" type="button" id="join-btn" aria-expanded="false" aria-controls="join-form">' +
            '<span class="script script-sm">' + esc(J.join) + '</span>' + ICON.right + '</button>' +
          '<form class="join-form" id="join-form" novalidate hidden>' +
            '<div class="field"><label class="label" for="j-first">' + esc(J.formFirst) + '</label>' +
              '<input type="text" id="j-first" name="first" maxlength="30" autocomplete="given-name"></div>' +
            '<div class="field"><label class="label" for="j-initial">' + esc(J.formInitial) + '</label>' +
              '<input type="text" id="j-initial" name="initial" maxlength="1" autocomplete="off" style="max-width:96px"></div>' +
            '<div class="field"><label class="label" for="j-msg">' + esc(J.formMessage) + '</label>' +
              '<textarea id="j-msg" name="message" maxlength="280" rows="4"></textarea></div>' +
            '<p class="muted" style="margin:0">' + esc(J.formHint) + '</p>' +
            '<p class="err" id="join-error" role="alert" hidden></p>' +
            '<div class="btn-row"><button class="btn" type="submit">' + esc(J.formSend) + '</button>' +
              '<button class="btn btn-quiet" type="button" id="join-cancel">' + esc(J.formCancel) + '</button></div>' +
          '</form>' +
          '<div class="thanks" id="join-thanks" role="status" tabindex="-1" hidden><p>' + esc(J.thanks) + '</p></div>' +
          secFoot('03', J.sectionName) +
        '</section>';
    },
    init: function () { initHome(); }
  };

  /* ------ Gallery ------ */
  PAGES['/gallery'] = {
    title: C.gallery.title,
    render: function () {
      var G = C.gallery;
      var items = D.sightings.map(function (s) {
        return '<li><figure class="gcard">' +
          '<img src="' + esc(s.photo) + '" alt="' + esc(s.alt) + '" width="' + s.width + '" height="' + s.height +
            '" loading="lazy" decoding="async" style="object-position:' + esc(s.focus || '50% 50%') + '">' +
          '<figcaption class="gcap">' +
            '<h2 class="display">' + esc(s.species) + '</h2>' +
            '<p class="spot"><span class="sr-only">' + esc(G.spotLabel) + ': </span>' + esc(s.spot) + '</p>' +
            '<p class="credit">' + esc(G.creditLabel) + ': ' + extLink(s.creditUrl, esc(s.credit)) + ', ' +
              extLink(G.licenseUrl, esc(G.licenseText)) + ', via Wikimedia Commons. ' + esc(G.changes) +
              (s.sample ? ' <span class="sample-tag">Sample</span>' : '') + '</p>' +
          '</figcaption></figure></li>';
      }).join('');
      return '<div class="page"><h1 class="display d-xl" id="page-title" tabindex="-1">' + esc(G.title) + '</h1>' +
        '<p class="intro">' + esc(G.intro) + '</p><ul class="gallery-list">' + items + '</ul></div>';
    }
  };

  /* ------ Outings and groups ------ */
  PAGES['/walks'] = {
    title: C.walks.title,
    render: function () {
      var W = C.walks;
      var walks = D.walks.map(function (w) {
        return '<li><article class="card walk">' +
          '<p class="when"><span class="display">' + esc(w.date) + '</span><span class="label">' + esc(w.time) + '</span></p>' +
          '<h3 class="display">' + esc(w.title) + '</h3>' +
          (w.host ? '<p class="host">' + esc(w.host) + '</p>' : '') +
          '<p class="detail">' + esc(w.detail) + '</p>' +
          '<button class="btn save-walk" type="button" data-title="' + esc(w.title) + '">' + esc(W.save) + '</button>' +
          '</article></li>';
      }).join('');
      var groups = D.groups.map(function (g) {
        if (g.url) {
          return '<li><a href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer">' +
            '<span class="gname">' + esc(g.name) + '<span class="gwhere">' + esc(W.visit) + '</span></span>' + ICON.ext +
            '<span class="sr-only"> ' + esc(W.newTab) + '</span></a></li>';
        }
        return '<li><div class="tbd"><span class="gname">' + esc(g.name) + '<span class="gwhere">' + esc(W.linkTbd) + '</span></span></div></li>';
      }).join('');
      return '<div class="page"><h1 class="display d-xl" id="page-title" tabindex="-1">' + esc(W.title) + '</h1>' +
        '<h2 class="display d-md">' + esc(W.walksHeading) + '</h2><ul class="walk-list">' + walks + '</ul>' +
        '<p class="sr-only" id="walk-status" role="status"></p>' +
        '<h2 class="display d-md">' + esc(W.groupsHeading) + '</h2><p class="intro">' + esc(W.groupsIntro) + '</p>' +
        '<ul class="group-list">' + groups + '</ul></div>';
    },
    init: function () {
      main.addEventListener('click', walkClick);
    },
    exit: function () { main.removeEventListener('click', walkClick); }
  };
  function walkClick(e) {
    var b = e.target.closest ? e.target.closest('.save-walk') : null;
    if (!b) { return; }
    b.textContent = C.walks.saved;
    var st = $('#walk-status');
    if (st) { st.textContent = C.walks.saved + ': ' + b.getAttribute('data-title'); }
  }

  /* ------ This season ------ */
  function currentMonth() { return new Date().getMonth() + 1; }
  function seasonOfNow() { return D.season.seasonOfMonth[currentMonth() - 1]; }
  PAGES['/season'] = {
    title: C.season.title,
    render: function () {
      var S = C.season, SD = D.season, m = currentMonth();
      var head = SD.monthLetters.map(function (l, i) {
        return '<li' + (i + 1 === m ? ' class="now"' : '') + '>' + esc(l) + '</li>';
      }).join('');
      var rows = SD.rows.map(function (r) {
        var cells = '';
        for (var i = 1; i <= 12; i++) {
          var on = r.months.indexOf(i) !== -1;
          cells += '<li class="' + (on ? 'on ' + r.pattern : '') + (i === m ? ' now' : '') +
            (on && r.peakMonth === i ? ' peak' : '') + '"></li>';
        }
        return '<div class="strip-row"><p class="rlabel">' + esc(r.label) + ' <span>' + esc(r.range) +
          (r.note ? '. ' + esc(r.note) : '') + '</span></p><ol class="strip-bar" aria-hidden="true">' + cells + '</ol></div>';
      }).join('');
      var cur = seasonOfNow();
      var seasonChips = ['winter', 'spring', 'summer', 'fall'].map(function (k) {
        return '<button type="button" class="chip" data-season="' + k + '" aria-pressed="' + (k === cur) + '">' + esc(S.seasonNames[k]) + '</button>';
      }).join('');
      var links = SD.links.map(function (l) {
        return '<li>' + extLink(l.url, '<span class="lhead"><span class="display">' + esc(l.label) + '</span>' + ICON.ext + '</span><p>' + esc(l.text) + '</p>') + '</li>';
      }).join('');
      return '<div class="page"><h1 class="display d-xl" id="page-title" tabindex="-1">' + esc(S.title) + '</h1>' +
        '<h2 class="display d-md">' + esc(S.stripHeading) + '</h2>' +
        '<div class="strip"><ol class="strip-head" aria-hidden="true">' + head + '</ol>' + rows + '</div>' +
        '<p class="strip-note">' + esc(S.stripNote) + ' <span aria-hidden="true">★ = ' + esc(S.peak) + '.</span> ' +
          '<span class="sr-only">' + esc(S.thisMonth) + ': ' + esc(SD.monthNames[m - 1]) + '.</span></p>' +
        '<h2 class="display d-md">' + esc(S.lookHeading) + '</h2>' +
        '<div class="seasons" role="group" aria-label="' + esc(S.lookHeading) + '">' + seasonChips + '</div>' +
        '<ul class="look-list" id="look-list" aria-live="polite">' + lookItems(cur) + '</ul>' +
        '<h2 class="display d-md">' + esc(S.linksHeading) + '</h2><ul class="links-list">' + links + '</ul></div>';
    },
    init: function () {
      $$('.seasons .chip').forEach(function (b) {
        b.addEventListener('click', function () {
          $$('.seasons .chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          $('#look-list').innerHTML = lookItems(b.getAttribute('data-season'));
        });
      });
    }
  };
  function lookItems(season) {
    return (D.season.lookForNow[season] || []).map(function (it) {
      return '<li><h3 class="display">' + esc(it.name) + '</h3><p>' + esc(it.text) + '</p></li>';
    }).join('');
  }

  /* ------ Site guide ------ */
  function trailPath() {
    var pts = [];
    for (var x = 6; x <= 354; x += 4) {
      var y = 100 + 27 * Math.sin(2 * Math.PI * (x - 65) / 92);
      pts.push((pts.length ? 'L' : 'M') + x + ' ' + y.toFixed(1));
    }
    return pts.join('');
  }
  function mapSvg() {
    var bents = '';
    for (var i = 0; i < 7; i++) { bents += '<rect x="' + (36 + i * 46) + '" y="94" width="12" height="12" />'; }
    var trail = trailPath();
    return '' +
      '<svg class="map" viewBox="0 0 360 300" role="img" aria-label="' + esc(C.guide.mapLabel) + '">' +
        '<defs>' +
          '<pattern id="p-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="#BDC6BA" stroke-width="2.2"/></pattern>' +
          '<pattern id="p-dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.3" fill="#8A9A8E"/></pattern>' +
        '</defs>' +
        '<rect x="0" y="0" width="360" height="300" fill="#ECEFE6"/>' +
        /* Garrison Common */
        '<rect x="136" y="178" width="214" height="112" rx="14" fill="url(#p-dots)" stroke="#2A3C32" stroke-width="1.5" stroke-dasharray="5 4"/>' +
        '<text x="243" y="268" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="600" fill="#2A3C32" stroke="#ECEFE6" stroke-width="4" paint-order="stroke">GARRISON COMMON</text>' +
        /* planting beds and seats */
        '<g stroke="#2A3C32" stroke-width="1.5" fill="#BDC6BA">' +
          '<rect x="20" y="186" width="70" height="28" rx="14"/><rect x="52" y="232" width="70" height="28" rx="14"/></g>' +
        '<g stroke="#2A3C32" stroke-width="1.6" fill="none" stroke-linecap="round">' +
          '<path d="M36 200q3-9 6 0M50 200q3-9 6 0M64 200q3-9 6 0M68 246q3-9 6 0M82 246q3-9 6 0M96 246q3-9 6 0"/>' +
          '<path d="M98 194h22M98 200h22M106 204v5M114 204v5"/></g>' +
        /* the deck, with its columns and the skate trail */
        '<rect x="6" y="52" width="348" height="96" rx="3" fill="url(#p-hatch)" stroke="#2A3C32" stroke-width="1.5"/>' +
        '<g fill="#2A3C32">' + bents + '</g>' +
        '<path d="' + trail + '" fill="none" stroke="#ECEFE6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="' + trail + '" fill="none" stroke="#2A3C32" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0.1 6.5"/>' +
        '<text x="14" y="42" font-family="Inter, sans-serif" font-size="14" font-weight="600" fill="#2A3C32">THE DECK</text>' +
        /* Strachan Gate */
        '<path d="M14 190v-30a14 14 0 0 1 28 0v30" fill="none" stroke="#2A3C32" stroke-width="1.8"/>' +
      '</svg>';
  }
  PAGES['/guide'] = {
    title: C.guide.title,
    render: function () {
      var G = C.guide;
      var stops = D.stops.map(function (s) {
        return '<button type="button" class="stop" data-n="' + s.n + '" aria-pressed="false" aria-label="Stop ' + s.n + ': ' + esc(s.name) +
          '" style="left:' + s.x + '%;top:' + s.y + '%">' + s.n + '</button>';
      }).join('');
      var legend =
        '<li><svg viewBox="0 0 28 18" aria-hidden="true"><rect x="1" y="1" width="26" height="16" rx="2" fill="url(#p-hatch)" stroke="#2A3C32" stroke-width="1.4"/></svg>' + esc(G.legendDeck) + '</li>' +
        '<li><svg viewBox="0 0 28 18" aria-hidden="true"><rect x="9" y="3" width="10" height="10" fill="#2A3C32"/></svg>' + esc(G.legendBents) + '</li>' +
        '<li><svg viewBox="0 0 28 18" aria-hidden="true"><path d="M2 9q6-12 12 0t12 0" fill="none" stroke="#2A3C32" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0.1 5.5"/></svg>' + esc(G.legendTrail) + '</li>' +
        '<li><svg viewBox="0 0 28 18" aria-hidden="true"><rect x="1" y="1" width="26" height="16" rx="5" fill="url(#p-dots)" stroke="#2A3C32" stroke-width="1.4" stroke-dasharray="4 3"/></svg>' + esc(G.legendCommon) + '</li>' +
        '<li><svg viewBox="0 0 28 18" aria-hidden="true"><rect x="2" y="3" width="24" height="12" rx="6" fill="#BDC6BA" stroke="#2A3C32" stroke-width="1.4"/></svg>' + esc(G.legendBeds) + '</li>';
      return '<div class="page"><h1 class="display d-xl" id="page-title" tabindex="-1">' + esc(G.title) + '</h1>' +
        '<p class="intro">' + esc(G.intro) + '</p>' +
        '<div class="map-wrap">' + mapSvg() + stops + '</div>' +
        '<p class="map-note">' + esc(G.mapNote) + '</p>' +
        '<div class="card stop-panel" id="stop-panel" aria-live="polite"><p class="muted" style="margin:0">' + esc(G.pickStop) + '</p></div>' +
        '<ul class="legend">' + legend + '</ul>' +
        '<a class="row-link" href="#/exit" style="margin-top:36px"><span class="script">' + esc(G.leaving) + '</span>' + ICON.right + '</a></div>';
    },
    init: function () {
      var panel = $('#stop-panel');
      $$('.stop').forEach(function (b) {
        b.addEventListener('click', function () {
          var n = Number(b.getAttribute('data-n'));
          var s = D.stops.filter(function (x) { return x.n === n; })[0];
          if (!s) { return; }
          $$('.stop').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          panel.innerHTML = '<h2 class="display stop-name">' + s.n + '. ' + esc(s.name) + '</h2><p>' + esc(s.text) + '</p>';
        });
      });
    }
  };

  /* ------ Before you go ------ */
  PAGES['/exit'] = {
    title: C.exit.title,
    render: function () {
      var E = C.exit;
      var qs = D.exitQuestions.map(function (q, i) {
        return '<fieldset class="q" data-q="' + esc(q.id) + '"><legend><span class="qn" aria-hidden="true">' + (i + 1) +
          '</span><span class="qt">' + esc(q.text) + '</span></legend>' +
          '<div class="chips" data-chips="' + esc(q.id) + '">' + q.options.map(function (o) {
            return '<button type="button" class="chip" aria-pressed="false">' + esc(o) + '</button>';
          }).join('') + '</div></fieldset>';
      }).join('');
      return '<div class="page"><h1 class="display d-xl" id="page-title" tabindex="-1">' + esc(E.title) + '</h1>' +
        '<p class="intro">' + esc(E.intro) + '</p>' +
        '<form id="exit-form" novalidate>' + qs +
          '<p class="err" id="exit-error" role="alert" hidden></p>' +
          '<div class="btn-row"><button class="btn" type="submit">' + esc(E.send) + '</button></div></form>' +
        '<div class="thanks" id="exit-thanks" role="status" tabindex="-1" hidden><p>' + esc(E.thanks) + '</p>' +
          '<p><a href="' + esc(E.outingsHref) + '">' + esc(E.thanksNext) + '</a></p></div></div>';
    },
    init: function () {
      var form = $('#exit-form');
      var E = C.exit;
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var answers = {};
        $$('.q', form).forEach(function (fs) {
          var on = $('.chip[aria-pressed="true"]', fs);
          answers[fs.getAttribute('data-q')] = on ? on.textContent : '';
        });
        var any = Object.keys(answers).some(function (k) { return answers[k]; });
        var err = $('#exit-error');
        if (!any) { err.textContent = E.noAnswer; err.hidden = false; return; }
        err.hidden = true;
        sendAnswers(answers);
        form.hidden = true;
        $('.intro').hidden = true;
        var t = $('#exit-thanks');
        t.hidden = false;
        t.focus();
      });
    }
  };

  /* Send the exit answers to the Google Form, or log them if no form is set. */
  function sendAnswers(answers) {
    var payload = { answers: answers, src: SRC, timestamp: new Date().toISOString() };
    if (CONFIG.googleFormUrl) {
      var f = CONFIG.googleFormFields || {};
      var body = new URLSearchParams();
      if (f.q1) { body.set(f.q1, answers.q1 || ''); }
      if (f.q2) { body.set(f.q2, answers.q2 || ''); }
      if (f.q3) { body.set(f.q3, answers.q3 || ''); }
      if (f.src) { body.set(f.src, payload.src); }
      if (f.timestamp) { body.set(f.timestamp, payload.timestamp); }
      try {
        fetch(CONFIG.googleFormUrl, { method: 'POST', mode: 'no-cors', credentials: 'omit', body: body })
          .catch(function (err) { console.warn('[Flyway] could not send answers', err); });
      } catch (err) { console.warn('[Flyway] could not send answers', err); }
    } else {
      console.log('[Flyway] exit answers (no googleFormUrl set in data/content.js):', payload);
    }
  }

  /* ---- chips: one choice per group, aria-pressed ------------------------------------ */
  document.addEventListener('click', function (e) {
    var chip = e.target.closest ? e.target.closest('.chips .chip') : null;
    if (!chip) { return; }
    var group = chip.parentNode;
    var wasOn = chip.getAttribute('aria-pressed') === 'true';
    $$('.chip', group).forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
    chip.setAttribute('aria-pressed', wasOn ? 'false' : 'true');
  });

  /* ---- home: upload, sighting form, chat form ---------------------------------------- */
  function initHome() {
    var U = C.upload, J = C.community;
    var form = $('#sighting-form');
    var input = $('#photo'), drop = $('#drop'), title = $('#drop-title'), preview = $('#drop-preview');
    var err = $('#photo-error'), status = $('#photo-status');
    var photoUrl = null, hasPhoto = false;

    function setError(msg) { err.textContent = msg || ''; err.hidden = !msg; }
    function acceptFile(file) {
      setError('');
      if (!file) { return; }
      var okType = /^image\/(jpeg|png)$/i.test(file.type) || (!file.type && /\.(jpe?g|png)$/i.test(file.name));
      if (!okType) { setError(U.badType); return; }
      if (file.size > CONFIG.maxUploadMB * 1024 * 1024) { setError(U.tooBig); return; }
      if (photoUrl) { URL.revokeObjectURL(photoUrl); }
      photoUrl = URL.createObjectURL(file);          // the photo stays on this device
      preview.src = photoUrl;
      preview.alt = U.previewAlt;
      drop.classList.add('has-photo');
      title.textContent = U.boxChange;
      hasPhoto = true;
      status.textContent = U.ready || 'Photo added.';
    }
    function reset() {
      if (photoUrl) { URL.revokeObjectURL(photoUrl); photoUrl = null; }
      hasPhoto = false;
      input.value = '';
      preview.removeAttribute('src');
      preview.alt = '';
      drop.classList.remove('has-photo');
      title.textContent = isPhone ? U.boxPhone : U.boxDesktop;
      $('#what').value = '';
      $$('#sighting-form .chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      setError('');
      status.textContent = '';
    }

    input.addEventListener('change', function () { acceptFile(input.files && input.files[0]); });
    ['dragenter', 'dragover'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('is-over'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('is-over'); });
    });
    drop.addEventListener('drop', function (e) {
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      acceptFile(f);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!hasPhoto) { setError(U.needPhoto); return; }
      setError('');
      /* v1: nothing is sent anywhere. A later version would strip location data on the device first. */
      form.hidden = true;
      var t = $('#sighting-thanks');
      t.hidden = false;
      t.focus();
    });
    $('#another').addEventListener('click', function () {
      reset();
      $('#sighting-thanks').hidden = true;
      form.hidden = false;
      $('#drop').scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
      input.focus();
    });

    /* chat: "Join the conversation" opens a form that saves nothing */
    var joinBtn = $('#join-btn'), joinForm = $('#join-form');
    joinBtn.addEventListener('click', function () {
      var open = joinForm.hidden;
      joinForm.hidden = !open;
      joinBtn.setAttribute('aria-expanded', String(open));
      if (open) { $('#j-first').focus(); }
    });
    $('#join-cancel').addEventListener('click', function () {
      joinForm.hidden = true;
      joinBtn.setAttribute('aria-expanded', 'false');
      joinBtn.focus();
    });
    joinForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = $('#j-first'), initial = $('#j-initial'), msg = $('#j-msg'), jerr = $('#join-error');
      var bad = null;
      if (!first.value.trim()) { bad = first; }
      else if (!/^\p{L}$/u.test(initial.value.trim())) { bad = initial; }
      else if (!msg.value.trim()) { bad = msg; }
      if (bad) { jerr.textContent = J.formError; jerr.hidden = false; bad.focus(); return; }
      jerr.hidden = true;
      /* saves nothing */
      joinForm.hidden = true;
      joinBtn.hidden = true;
      var t = $('#join-thanks');
      t.hidden = false;
      t.focus();
    });
  }

  /* ---- menu ------------------------------------------------------------------------------ */
  var menu = $('#menu'), menuBtn = $('#menu-btn'), menuOpen = false;
  function buildMenu() {
    var items = C.menu.map(function (it) {
      return '<li><a href="' + esc(it.href) + '"><span class="display d-md">' + esc(it.label) + '</span>' + ICON.right + '</a></li>';
    }).join('');
    var star;
    if (CONFIG.starwayUrl) {
      star = '<li><a href="' + esc(CONFIG.starwayUrl) + '"><span class="display d-md">' + esc(C.stargazingLabel) + '</span>' + ICON.right + '</a></li>';
    } else {
      star = '<li><span class="soon"><span class="display d-md">' + esc(C.stargazingLabel) + '</span><span class="label">' + esc(C.stargazingSoon) + '</span></span></li>';
    }
    menu.innerHTML = '<nav aria-label="' + esc(C.menuHeading) + '"><ul>' + items + '</ul><ul class="menu-extra">' + star + '</ul></nav>';
  }
  function setMenu(open) {
    menuOpen = open;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? C.menuClose : C.menuOpen);
    menuBtn.innerHTML = open ? ICON.close : ICON.menu;
    [main, $('#site-footer')].forEach(function (el) { if (el) { el.inert = open; } });
    if (open) {
      var cur = $('a[aria-current="page"]', menu) || $('a', menu);
      if (cur) { cur.focus(); }
    }
  }
  function closeMenu(returnFocus) {
    if (!menuOpen) { return; }
    setMenu(false);
    if (returnFocus) { menuBtn.focus(); }
  }
  menuBtn.addEventListener('click', function () { setMenu(!menuOpen); });
  document.addEventListener('keydown', function (e) {
    if (!menuOpen) { return; }
    if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); return; }
    if (e.key === 'Tab') {
      var links = $$('a', menu);
      if (!links.length) { return; }
      var first = links[0], last = links[links.length - 1], a = document.activeElement;
      if (e.shiftKey && a === menuBtn) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && a === last) { e.preventDefault(); menuBtn.focus(); }
    }
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a')) { closeMenu(false); }
  });

  /* ---- router (hash routes work on any static host, including GitHub Pages) ---------------- */
  var current = null;
  function markMenu(path) {
    $$('a', menu).forEach(function (a) {
      if (a.getAttribute('href') === '#' + path) { a.setAttribute('aria-current', 'page'); }
      else { a.removeAttribute('aria-current'); }
    });
  }
  function show(path, moveFocus) {
    if (!PAGES[path]) { path = '/'; }
    if (current && PAGES[current].exit) { PAGES[current].exit(); }
    current = path;
    var page = PAGES[path];
    main.innerHTML = page.render();
    document.title = (path === '/' ? page.title : page.title + ' · ' + C.siteName + ' · ' + C.wordmark);
    markMenu(path);
    window.scrollTo(0, 0);
    if (page.init) { page.init(); }
    if (moveFocus) {
      var h = $('#page-title');
      if (h) { h.focus({ preventScroll: true }); }
    }
  }
  var firstRoute = true;
  function route() {
    var h = window.location.hash;
    closeMenu(false);
    if (h && h.indexOf('#/') !== 0) {                 /* an in-page anchor such as #sec-community */
      if (current !== '/') { show('/', false); }
      var target = document.getElementById(h.slice(1));
      if (target) {
        var heading = target.querySelector('h2') || target;
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        if (heading.focus) { heading.focus({ preventScroll: true }); }
      }
      return;
    }
    var path = (h.slice(1) || '/').replace(/\/+$/, '') || '/';
    if (path === current) { window.scrollTo(0, 0); return; }
    show(path, !firstRoute);
    firstRoute = false;
  }

  /* ---- start --------------------------------------------------------------------------------- */
  buildMenu();
  setMenu(false);
  window.addEventListener('hashchange', route);
  route();
  firstRoute = false;
})();
