/* فوانيس الحارة · ألعاب الملاهي: the games at the fair (walk.html).
   A game opens over the hara in its own little frame: the stall seen close up, painted in the same pixels.
   You tap to play; points become tickets (تذاكر) that the prize stall swaps for prizes, the paper cone hat first.
     صيد البط      ducks float round a trough; drop the hook as one passes under it
     النيشان       a board of balloons; the sight wanders, tap to shoot (ten pellets)
     رمي الحلقات   a ring, a field of bottles; the aim swings, tap to throw (six rings)
     اضرب الجرس    the strongman's tower; tap at the top of the swing to ring the bell (three hits)
     المرجيحة      the boat swing; push at the bottom of each swing to go higher
   And the hara's own, played in the stories (no tickets: H.games.play(id, { noTickets: true })):
     ضربات جزاء     five kicks at Youssef in goal; the mark slides along the goal mouth, tap to shoot there
     طبلة المسحراتي  the beats fall onto the baza while Zeinhom calls; tap as each one lands
     طبلة عم سلامة   the same beats in Sayed's tent, on Salama the drummer's tabla (Day 2's duel)
     رقصة الغوريلا   the gorilla does his moves; do them back in the same order (longer each round)
   H.games.play(id) pauses the map and resolves with { points, tickets } when you're done. */
(function () {
  "use strict";
  var H = window.HARA = window.HARA || {};
  var A = H.pix;
  if (!A) return;
  var GW = 120, GH = 150, SC = 2; // the game's own pixels (drawn twice as fine, so the words stay sharp)
  var DIG = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/\d/g, function (d) { return DIG[d]; }); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function fmt(t) { return H.map && H.map.fmt ? H.map.fmt(t) : String(t).replace(/\{([^|}]*)\|[^}]*\}/g, "$1"); }
  function sfx(n, v) { var a = H.audio; if (a && a.fxv) a.fxv(n, v == null ? 1 : v); }
  function el(tag, cls, parent, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (parent) parent.appendChild(e); return e; }

  /* ================= the frame every game plays in ================= */
  var root = null, cvs, g2, titleEl, scoreEl, leftEl, howEl, resEl, cur = null, raf = 0, last = 0;
  function build() {
    root = el("div", "gm"); root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true");
    var box = el("div", "gm-box", root);
    var top = el("div", "gm-top", box);
    titleEl = el("b", "gm-title", top);
    var st = el("div", "gm-stats", top);
    scoreEl = el("span", "gm-score", st); leftEl = el("span", "gm-left", st);
    cvs = el("canvas", "gm-cv", box); cvs.width = GW * SC; cvs.height = GH * SC;
    g2 = cvs.getContext("2d");
    howEl = el("p", "gm-how", box);
    resEl = el("div", "gm-res", box); resEl.hidden = true;
    var x = el("button", "gm-x", box, "×"); x.type = "button"; x.setAttribute("aria-label", "قفل اللعبة");
    x.addEventListener("click", function (e) { e.stopPropagation(); if (cur) finish(true); });
    cvs.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      if (!cur || cur.over) return;
      var r = cvs.getBoundingClientRect(), gx = (e.clientX - r.left) / r.width * GW, gy = (e.clientY - r.top) / r.height * GH;
      if (!cur.started) { cur.started = true; howEl.classList.add("dim"); }
      cur.game.tap(cur, gx, gy);
    });
  }
  // the painter: whole game-pixels, plus words drawn sharp
  var P = {
    r: function (x, y, w, h, c) { if (w <= 0 || h <= 0) return; g2.fillStyle = c; g2.fillRect(Math.round(x) * SC, Math.round(y) * SC, Math.round(w) * SC, Math.round(h) * SC); },
    p: function (x, y, c) { g2.fillStyle = c; g2.fillRect(Math.round(x) * SC, Math.round(y) * SC, SC, SC); },
    el: function (x, y, w, h, c) {
      g2.fillStyle = c;
      for (var j = 0; j < h; j++) { var yy = (j + 0.5 - h / 2) / (h / 2), hw = (w / 2) * Math.sqrt(Math.max(0, 1 - yy * yy)), x0 = Math.round(x + w / 2 - hw), x1 = Math.round(x + w / 2 + hw); if (x1 > x0) g2.fillRect(x0 * SC, (Math.round(y) + j) * SC, (x1 - x0) * SC, SC); }
    },
    img: function (c, x, y) { g2.drawImage(c, Math.round(x) * SC, Math.round(y) * SC, c.width * SC, c.height * SC); },
    alpha: function (a) { g2.globalAlpha = a; },
    text: function (t, x, y, size, c, o) {
      g2.font = "700 " + Math.round(size * SC) + 'px "IBM Plex Sans Arabic", sans-serif'; g2.textAlign = "center"; g2.textBaseline = "middle";
      if (!o) { g2.fillStyle = "rgba(30,15,20,0.6)"; g2.fillText(t, x * SC, y * SC + 2); }
      g2.fillStyle = c; g2.fillText(t, x * SC, y * SC);
    }
  };
  function hud() {
    scoreEl.textContent = "النقط: " + ar(cur.points);
    leftEl.textContent = cur.game.left(cur);
  }
  function frame(t) {
    raf = 0;
    if (!cur) return;
    var dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; last = t;
    cur.T += dt;
    if (cur.started && !cur.over) cur.game.step(cur, dt);
    cur.pops = cur.pops.filter(function (p) { p.t += dt; p.y -= dt * 14; return p.t < 1; });
    g2.setTransform(1, 0, 0, 1, 0, 0); g2.imageSmoothingEnabled = false; g2.globalAlpha = 1;
    cur.game.draw(cur, P);
    cur.pops.forEach(function (p) { P.alpha(1 - p.t * p.t); P.text(p.t0, p.x, p.y, 7, p.c || "#FFE07A"); P.alpha(1); });
    if (!cur.started) {
      var sy = cur.game.startY || 144;
      P.alpha(0.6); P.r(16, sy - 6, 88, 12, "#1A1030"); P.alpha(0.55 + 0.45 * Math.sin(cur.T * 4)); P.text(fmt("{اضغط|اضغطي} عشان {تبدأ|تبدأي}"), 60, sy, 6.5, "#FFFFFF"); P.alpha(1);
    }
    hud();
    raf = requestAnimationFrame(frame);
  }
  function count(n, one, two, few, many) { return n === 1 ? one + " واحدة" : n === 2 ? two : ar(n) + " " + (n >= 3 && n <= 10 ? few : many); }
  function finish(quit) {
    if (!cur || cur.over) return;
    cur.over = true;
    var c = cur, pts = c.points, tk = quit || c.opts.noTickets ? 0 : Math.max(pts > 0 ? 1 : 0, Math.round(pts / 5));
    if (quit) { close(c, { points: 0, tickets: 0 }); return; }
    setTimeout(function () {
      resEl.textContent = ""; resEl.hidden = false;
      el("p", "gm-res-k", resEl, c.game.verdict ? c.game.verdict(c) : "خلصت!");
      el("p", "gm-res-p", resEl, pts ? fmt("{جمعت|جمعتي} ") + count(pts, "نقطة", "نقطتين", "نقط", "نقطة") : fmt("{ما جمعتش|ما جمعتيش} ولا نقطة… المرة الجاية!"));
      if (!c.opts.noTickets) el("p", "gm-res-t", resEl, tk ? fmt("🎟️ {كسبت|كسبتي} ") + count(tk, "تذكرة", "تذكرتين", "تذاكر", "تذكرة") : "المرة الجاية!");
      var acts = el("div", "gm-res-acts", resEl);
      var again = el("button", "wl-btn", acts, fmt("{العب|العبي} تاني")); again.type = "button";
      var done = el("button", "wl-btn ghost", acts, "كفاية كده"); done.type = "button";
      again.addEventListener("click", function () { var cb = c.res; c.res = null; close(c, { points: pts, tickets: tk, again: true }, cb); });
      done.addEventListener("click", function () { close(c, { points: pts, tickets: tk }); });
      if (tk || (c.opts.noTickets && pts > 0)) sfx("ding", 0.8); else sfx("whoosh", 0.6);
    }, 700);
  }
  function close(c, out, cb) {
    if (raf) cancelAnimationFrame(raf); raf = 0;
    cur = null; root.classList.remove("on");
    setTimeout(function () { if (!cur) root.hidden = true; }, 260);
    if (H.map && H.map.resume) H.map.resume();
    var r = cb || c.res; c.res = null;
    if (r) r(out);
  }
  function play(id, opts) {
    var game = GAMES[id];
    if (!game) return Promise.resolve({ points: 0, tickets: 0 });
    if (!root) build();
    if (!root.isConnected) (document.getElementById("app") || document.body).appendChild(root);
    if (H.map && H.map.pause) H.map.pause();
    return new Promise(function (res) {
      cur = { game: game, points: 0, T: 0, pops: [], started: false, over: false, res: res, opts: opts || {} };
      game.init(cur);
      titleEl.textContent = game.title; howEl.textContent = game.how; howEl.classList.remove("dim");
      resEl.hidden = true; root.hidden = false; void root.offsetWidth; root.classList.add("on");
      last = 0; raf = requestAnimationFrame(frame);
    });
  }
  function pop(c, x, y, t, col) { c.pops.push({ x: x, y: y, t0: t, t: 0, c: col }); }

  /* ================= the backdrops ================= */
  function tentBack(P, c1, c2) { // the stall's striped canvas back and its bulbs
    for (var x = 0; x < GW; x += 8) P.r(x, 0, 8, GH, ((x / 8) % 2) ? c1 : c2);
    P.alpha(0.55); P.r(0, 0, GW, GH, "#1A1030"); P.alpha(1);
  }
  function bulbs(P, T, y) { for (var x = 3; x < GW; x += 6) P.r(x, y, 2, 2, ((x + ((T * 8) | 0)) % 3) ? "#FFE07A" : "#FFFFFF"); }

  /* ================= the games ================= */
  var GAMES = {};

  // صيد البط: the hook hangs at the front of the trough; ducks drift round; tap to drop it
  GAMES.duck = {
    title: "صيد البط", how: "البط بيلف في المية. {اضغط|اضغطي} لما بطة تعدّي تحت السنارة. البطة الذهبي بخمسين!",
    init: function (c) {
      c.time = 25; c.ducks = [];
      for (var i = 0; i < 9; i++) c.ducks.push({ a: i / 9 * Math.PI * 2, v: [5, 10, 5, 20, 5, 10, 5, 10, 50][i], bob: rnd(0, 6) });
      c.hook = { drop: 0, got: null }; c.speed = 0.55;
    },
    left: function (c) { return "⏱ " + ar(Math.ceil(Math.max(0, c.time))); },
    step: function (c, dt) {
      c.time -= dt; c.speed = 0.55 + (25 - c.time) * 0.02;
      c.ducks.forEach(function (d) { if (!d.out) d.a += dt * c.speed; else { d.out -= dt; if (d.out <= 0) { d.out = 0; d.v = [5, 10, 20, 5, 10][(Math.random() * 5) | 0]; if (Math.random() < 0.15) d.v = 50; } } });
      if (c.hook.drop > 0) {
        c.hook.drop -= dt;
        if (c.hook.drop <= 0.2 && !c.hook.checked) {
          c.hook.checked = true;
          var best = null;
          c.ducks.forEach(function (d) { if (d.out) return; var p = duckPos(d); if (p.front && Math.abs(p.x - 60) < 7 && (!best || Math.abs(p.x - 60) < Math.abs(duckPos(best).x - 60))) best = d; });
          if (best) { c.points += best.v; best.out = 1.2; c.hook.got = best.v; pop(c, 60, 92, "+" + ar(best.v), best.v >= 50 ? "#FFE07A" : "#FFFFFF"); sfx("splash", 0.9); if (best.v >= 50) sfx("ding", 0.7); }
          else { pop(c, 60, 100, "فاتتك!", "#9ACCF4"); sfx("splash", 0.5); }
        }
      }
      if (c.time <= 0) finish();
    },
    tap: function (c) { if (c.hook.drop > 0) return; c.hook = { drop: 0.55, got: null, checked: false }; sfx("whoosh", 0.4); },
    draw: function (c, P) {
      tentBack(P, "#2F6A8A", "#F4EFE4"); bulbs(P, c.T, 4);
      // the trough: a round tub of water seen from above and in front
      P.el(6, 66, 108, 62, "#8A5A3A"); P.el(8, 66, 104, 56, "#B8743A"); P.el(12, 70, 96, 48, "#2F8AC8"); P.el(18, 74, 84, 38, "#3FA0D8");
      for (var w = 0; w < 6; w++) { var wy = 78 + w * 6, wx = 24 + ((c.T * 10 + w * 17) % 70); P.r(wx, wy, 6, 1, "#8AD0F4"); }
      // the ducks: those at the back first
      var list = c.ducks.filter(function (d) { return !d.out; }).map(function (d) { return { d: d, p: duckPos(d) }; }).sort(function (a, b) { return a.p.y - b.p.y; });
      list.forEach(function (o) { duck(P, o.p.x, o.p.y + Math.sin(c.T * 3 + o.d.bob) * 0.6, o.d.v, o.p.s); });
      // the front rim, over the ducks at the front
      P.r(8, 118, 104, 3, "#8A5A3A"); P.el(10, 112, 100, 14, "rgba(0,0,0,0)");
      // the rod and the hook
      var dropK = c.hook.drop > 0 ? 1 - Math.abs(c.hook.drop - 0.275) / 0.275 : 0, hy = 70 + dropK * 34;
      P.r(60, 22, 1, hy - 22, "#E8E2D6"); P.r(58, 18, 60, 2, "#C9A46A");
      P.r(59, hy, 3, 1, "#C8C8D0"); P.r(61, hy - 2, 1, 3, "#C8C8D0"); P.p(58, hy - 1, "#C8C8D0");
      if (c.hook.got && c.hook.drop > 0 && c.hook.drop < 0.2) duck(P, 60, hy + 6, c.hook.got, 1);
      P.alpha(0.35); P.r(56, 103, 9, 2, "#FFFFFF"); P.alpha(1); // where it lands
    },
    verdict: function (c) { return c.points >= 80 ? "صياد محترف!" : c.points >= 40 ? "صيد حلو!" : "البط شاطر النهارده…"; }
  };
  function duckPos(d) { var x = 60 + Math.cos(d.a) * 40, y = 92 + Math.sin(d.a) * 16; return { x: x, y: y, front: Math.sin(d.a) > 0.55, s: 0.85 + Math.sin(d.a) * 0.15 }; }
  function duck(P, x, y, v, s) {
    var gold = v >= 50, body = gold ? "#FFD24A" : "#FFE07A", dk2 = gold ? "#C8963E" : "#E8B840";
    P.el(x - 6, y - 3, 12, 7, body); P.r(x - 6, y + 1, 12, 1, dk2); P.el(x + 1, y - 8, 6, 6, body); P.p(x + 4, y - 6, "#2A1A24"); P.r(x + 6, y - 5, 3, 2, "#F08A2A");
    P.r(x - 5, y - 3, 7, 5, gold ? "#FFFFFF" : "#F4EFE4"); P.r(x - 5, y + 1, 7, 1, "#C8B8A0"); P.text(ar(v), x - 1.5, y - 0.4, 4.4, gold ? "#C8302C" : "#B5473B", true);
  }

  // النيشان: ten pellets, a board of balloons, a wandering sight
  GAMES.shoot = {
    title: "النيشان", how: "النيشان بيلف لوحده. {اضغط|اضغطي} لما يقف على بالونة. {معاك|معاكي} عشر رصاصات… البالونة الذهبي بتلاتين!",
    init: function (c) {
      c.shots = 10; c.bal = [];
      var cols = ["#E8503F", "#4F97E8", "#4CBF73", "#F2C14A", "#B86BE0", "#FF8F3F"];
      for (var j = 0; j < 4; j++) for (var i = 0; i < 6; i++) c.bal.push({ x: 15 + i * 18, y: 36 + j * 18, c: cols[(i + j * 2) % 6], gold: false, hit: 0 });
      c.bal[(Math.random() * c.bal.length) | 0].gold = true; c.bal[(Math.random() * c.bal.length) | 0].gold = true;
      c.flash = 0;
    },
    left: function (c) { return "🎯 " + ar(c.shots); },
    sight: function (c) { var t = c.T; return [60 + Math.sin(t * 1.25) * 46 + Math.sin(t * 3.1) * 4, 63 + Math.sin(t * 1.9 + 1) * 28 + Math.cos(t * 2.7) * 3]; },
    step: function (c, dt) { if (c.flash > 0) c.flash -= dt; c.bal.forEach(function (b) { if (b.hit > 0) b.hit += dt; }); if (c.shots <= 0 && c.flash <= 0) finish(); },
    tap: function (c) {
      if (c.shots <= 0) return;
      c.shots--; c.flash = 0.12; sfx("thud", 0.5);
      var s = GAMES.shoot.sight(c), hit = null;
      c.bal.forEach(function (b) { if (!b.hit && Math.hypot(b.x - s[0], b.y - s[1]) < 6.5) hit = b; });
      if (hit) { hit.hit = 0.01; var v = hit.gold ? 30 : 10; c.points += v; pop(c, hit.x, hit.y - 6, "+" + ar(v), hit.gold ? "#FFE07A" : "#FFFFFF"); sfx("pop", 1); }
      else pop(c, s[0], s[1] - 6, "طاشت!", "#C8C0B0");
    },
    draw: function (c, P) {
      tentBack(P, "#8A2A34", "#F2C14A"); bulbs(P, c.T, 4);
      P.r(6, 22, 108, 84, "#6A4430"); P.r(8, 24, 104, 80, "#E8DCC0"); for (var y = 26; y < 104; y += 6) P.r(8, y, 104, 1, "#D8C8A8");
      c.bal.forEach(function (b) {
        if (b.hit > 0.25) return;
        if (b.hit > 0) { P.alpha(1 - b.hit * 4); for (var k = 0; k < 6; k++) P.r(b.x + Math.cos(k) * b.hit * 30, b.y + Math.sin(k) * b.hit * 30, 2, 1, b.c); P.alpha(1); return; }
        var col = b.gold ? "#FFD24A" : b.c, wob = Math.sin(c.T * 2 + b.x) * 0.5;
        P.el(b.x - 5, b.y - 6 + wob, 10, 12, col); P.r(b.x - 2, b.y - 4 + wob, 2, 3, "#FFFFFF"); P.r(b.x, b.y + 6 + wob, 1, 3, "#8A8478");
        if (b.gold) P.r(b.x + 2, b.y - 3, 1, 1, "#FFFFFF");
      });
      // the counter in front, with the air rifle resting on it
      P.r(0, 108, GW, 42, "#8A5A3A"); P.r(0, 108, GW, 2, "#B8743A"); for (var x = 0; x < GW; x += 10) P.r(x, 112, 1, 38, "#6A4430");
      P.r(70, 118, 44, 5, "#3A3440"); P.r(98, 116, 18, 9, "#6A4430"); P.r(70, 117, 30, 1, "#8A8E94");
      var s = GAMES.shoot.sight(c);
      P.r(s[0] - 6, s[1], 4, 1, "#E8303A"); P.r(s[0] + 3, s[1], 4, 1, "#E8303A"); P.r(s[0], s[1] - 6, 1, 4, "#E8303A"); P.r(s[0], s[1] + 3, 1, 4, "#E8303A");
      P.alpha(0.5); P.el(s[0] - 4, s[1] - 4, 9, 9, "rgba(255,255,255,0.15)"); P.alpha(1);
      if (c.flash > 0) { P.alpha(0.5); P.r(0, 0, GW, GH, "#FFF6E0"); P.alpha(1); }
      for (var i = 0; i < c.shots; i++) P.r(6 + i * 4, 140, 2, 4, "#C8963E");
    },
    verdict: function (c) { return c.points >= 90 ? "عين صقر!" : c.points >= 50 ? "نيشان حلو!" : "البالونات زعلانة منك شوية."; }
  };

  // رمي الحلقات: six rings; the aim swings across, the reach swings up and down; land one round a bottle neck
  GAMES.rings = {
    title: "رمي الحلقات", how: "العلامة بتتحرك. {اضغط|اضغطي} عشان {ترمي|ترمي} الحلقة عليها. لو لبست في رقبة إزازة… عشرين نقطة!",
    init: function (c) {
      c.rings = 6; c.fly = null; c.on = [];
      c.bottles = [];
      for (var j = 0; j < 3; j++) for (var i = 0; i < 5 - (j % 2); i++) c.bottles.push({ x: 18 + i * 21 + (j % 2) * 10, y: 50 + j * 17, c: ["#3FA86A", "#C8443A", "#4F97E8", "#F2C14A"][(i + j) % 4], ring: false });
    },
    left: function (c) { return "⭕ " + ar(c.rings); },
    aim: function (c) { return [60 + Math.sin(c.T * 1.6) * 48, 70 + Math.sin(c.T * 2.3 + 0.7) * 26]; },
    step: function (c, dt) {
      if (c.fly) {
        c.fly.t += dt / 0.6;
        if (c.fly.t >= 1) {
          var f = c.fly, hit = null; c.fly = null;
          c.bottles.forEach(function (b) { if (!b.ring && Math.hypot(b.x - f.x1, (b.y - 6) - f.y1) < 3.6) hit = b; });
          if (hit) { hit.ring = true; c.points += 20; pop(c, hit.x, hit.y - 16, "+٢٠", "#FFE07A"); sfx("clink", 1.2); sfx("ding", 0.5); }
          else { c.on.push({ x: f.x1 + rnd(-4, 4), y: f.y1 + rnd(2, 6) }); pop(c, f.x1, f.y1 - 6, "قرّبت!", "#C8C0B0"); sfx("clink", 0.6); }
          if (c.rings <= 0) setTimeout(function () { if (cur === c) finish(); }, 500);
        }
      }
    },
    tap: function (c) {
      if (c.fly || c.rings <= 0) return;
      var a = GAMES.rings.aim(c); c.rings--;
      c.fly = { x0: 60, y0: 138, x1: a[0] + rnd(-1.5, 1.5), y1: a[1] + rnd(-1.5, 1.5), t: 0 };
      sfx("whoosh", 0.5);
    },
    draw: function (c, P) {
      tentBack(P, "#3F8F5F", "#F4EFE4"); bulbs(P, c.T, 4);
      P.r(4, 30, 112, 78, "#C8A070"); for (var y = 32; y < 108; y += 5) P.r(4, y, 112, 1, "#B8905E"); P.r(4, 30, 112, 2, "#E0B880");
      c.bottles.forEach(function (b) {
        P.r(b.x - 3, b.y - 10, 7, 11, b.c); P.r(b.x - 3, b.y - 10, 2, 11, A.lt(b.c, 0.35)); P.r(b.x - 1, b.y - 15, 3, 5, b.c); P.r(b.x - 1, b.y - 16, 3, 1, "#E8E2D6");
        if (b.ring) { P.el(b.x - 5, b.y - 9, 11, 4, "#E8503F"); P.el(b.x - 3, b.y - 8, 7, 2, b.c); }
      });
      c.on.forEach(function (r) { P.el(r.x - 5, r.y - 2, 11, 4, "#E8503F"); P.el(r.x - 3, r.y - 1, 7, 2, "#C8A070"); });
      var a = GAMES.rings.aim(c);
      if (!c.fly && c.rings > 0) { P.alpha(0.7 + 0.3 * Math.sin(c.T * 8)); P.el(a[0] - 5, a[1] - 2, 11, 5, "#FFFFFF"); P.el(a[0] - 3, a[1] - 1, 7, 3, "#C8A070"); P.alpha(1); }
      if (c.fly) { var f = c.fly, t = f.t, x = f.x0 + (f.x1 - f.x0) * t, y = f.y0 + (f.y1 - f.y0) * t - Math.sin(t * Math.PI) * 30, s = 1.6 - t * 0.6; P.el(x - 5 * s, y - 2 * s, 11 * s, 5 * s, "#E8503F"); P.el(x - 3 * s, y - 1 * s, 7 * s, 3 * s, "rgba(0,0,0,0)"); }
      P.r(0, 112, GW, 38, "#6A4430"); P.r(0, 112, GW, 2, "#8A5A3A");
      for (var i = 0; i < c.rings; i++) { P.el(8 + i * 12, 130, 10, 6, "#E8503F"); P.el(10 + i * 12, 131, 6, 4, "#6A4430"); }
    },
    verdict: function (c) { return c.points >= 80 ? "إيدك تتلف في حرير!" : c.points >= 40 ? "حلو قوي!" : "الإزاز ده متدهن زيت أكيد."; }
  };

  // اضرب الجرس: three hits; the power swings; ring the bell at the top
  GAMES.hammer = {
    title: "اضرب الجرس", how: "العداد بيطلع وينزل. {اضغط|اضغطي} وهو في الأحمر فوق عشان الجرس يرن!",
    init: function (c) { c.hits = 3; c.puck = null; c.best = 0; },
    left: function (c) { return "🔨 " + ar(c.hits); },
    power: function (c) { var k = (c.T * 1.15) % 2; return k < 1 ? k : 2 - k; },
    step: function (c, dt) {
      if (!c.puck) return;
      var p = c.puck; p.t += dt;
      var up = Math.min(1, p.t / 0.55), h = p.pw * Math.sin(up * Math.PI / 2);
      p.h = p.t < 0.55 ? h : Math.max(0, p.pw - (p.t - 0.55) * 1.6);
      if (!p.scored && p.t >= 0.55) {
        p.scored = true;
        var v = p.pw > 0.95 ? 40 : p.pw > 0.8 ? 20 : p.pw > 0.55 ? 10 : 0;
        c.points += v; c.best = Math.max(c.best, p.pw);
        if (p.pw > 0.95) { sfx("ding", 1.3); c.ring = 0.8; pop(c, 60, 20, "دينننج! +٤٠", "#FFE07A"); }
        else pop(c, 60, 120 - p.pw * 90, v ? "+" + ar(v) : "ضعيف!", v ? "#FFFFFF" : "#C8C0B0");
      }
      if (c.ring > 0) c.ring -= dt;
      if (p.h <= 0 && p.t > 0.6) { c.puck = null; if (c.hits <= 0) setTimeout(function () { if (cur === c) finish(); }, 400); }
    },
    tap: function (c) {
      if (c.puck || c.hits <= 0) return;
      c.hits--; var pw = GAMES.hammer.power(c);
      c.puck = { pw: clamp(pw * 1.02, 0, 1), t: 0, h: 0 }; sfx("thud", 1); cvs.classList.remove("shake"); void cvs.offsetWidth; cvs.classList.add("shake");
    },
    draw: function (c, P) {
      tentBack(P, "#2A3F7A", "#E8503F"); bulbs(P, c.T, 4);
      // the tower with its scale, the bell on top
      P.r(52, 18, 16, 112, "#E8DCC0"); P.r(52, 18, 2, 112, "#FFFFFF"); P.r(66, 18, 2, 112, "#B8A888");
      for (var i = 0; i < 10; i++) { var y = 120 - i * 10; P.r(54, y, 12, 1, "#8A7A6A"); P.r(54, y - 9, 12, 9, ["#4CBF73", "#4CBF73", "#8AD04A", "#C8D040", "#F2C14A", "#F2A040", "#F08A2A", "#E8603A", "#E8503F", "#C8302C"][i]); }
      P.alpha(0.6); P.r(54, 20, 12, 100, "#E8DCC0"); P.alpha(1);
      P.r(59, 20, 2, 100, "#5A4A48");
      var ring = c.ring > 0, bx = 52 + (ring ? Math.round(Math.sin(c.T * 40)) : 0);
      P.el(bx, 6, 16, 14, "#F2C76C"); P.el(bx + 2, 7, 12, 10, "#C8963E"); P.r(bx + 7, 16, 2, 3, "#8A6224");
      if (ring) { P.alpha(0.6); P.el(36, -4, 48, 34, "#FFF6C0"); P.alpha(1); }
      var h = c.puck ? c.puck.h : 0; P.r(56, 118 - h * 100, 8, 5, "#E8503F"); P.r(56, 118 - h * 100, 8, 1, "#FF8A7A");
      P.r(40, 130, 40, 6, "#8A8E94"); P.r(46, 128, 28, 3, "#6A6E74");
      // the power swing on the side
      var pw = GAMES.hammer.power(c);
      P.r(90, 30, 10, 100, "#2A1C26"); P.r(91, 31, 8, 98, "#4A3A48");
      P.r(91, 31, 8, 8, "#E8503F");
      P.r(91, 129 - pw * 98, 8, pw * 98, pw > 0.92 ? "#FF5A4A" : pw > 0.7 ? "#F2C14A" : "#4CBF73");
      P.r(88, 129 - pw * 98, 14, 2, "#FFFFFF");
      // the strongman's mallet, ready
      var sw = c.puck && c.puck.t < 0.2 ? 1 : 0;
      P.r(20, 96 + sw * 22, 4, 34 - sw * 22, "#8A5A3A"); P.r(12, 90 + sw * 22, 20, 9, "#6A6E74"); P.r(12, 90 + sw * 22, 20, 2, "#9A9EA4");
    },
    verdict: function (c) { return c.best > 0.95 ? "الجرس رن! {أقوى واحد|أقوى واحدة} في الحارة!" : c.best > 0.8 ? "{قربت|قربتي} من الجرس!" : "الشاكوش تقيل… {جرّب|جرّبي} تاني."; }
  };

  // المرجيحة: the boat swing; push when it passes the bottom; the higher you go, the more points
  GAMES.swing = {
    title: "المرجيحة", how: "{اضغط|اضغطي} لما المركب يعدّي من تحت خالص عشان {تزقّه|تزقّيه}. كل ما {تعلى|تعلي}… النقط تزيد!",
    init: function (c) { c.amp = 0.25; c.ph = 0; c.time = 18; c.best = 0; c.push = 0; },
    left: function (c) { return "⏱ " + ar(Math.ceil(Math.max(0, c.time))); },
    step: function (c, dt) {
      c.time -= dt; c.ph += dt * 2.4; c.amp = Math.max(0.2, c.amp - dt * 0.015);
      c.best = Math.max(c.best, c.amp); c.points = Math.round(Math.max(0, c.best - 0.25) / 1.1 * 100);
      if (c.push > 0) c.push -= dt;
      var top = Math.abs(Math.cos(c.ph)) > 0.995;
      if (top && c.amp > 1.1 && !c.cheered) { c.cheered = true; sfx("cheer", 0.6); }
      if (!top) c.cheered = false;
      if (c.time <= 0) finish();
    },
    tap: function (c) {
      var bottom = Math.abs(Math.sin(c.ph)) > 0.86; // passing the bottom: the angle is near zero there
      if (bottom) { c.amp = Math.min(1.35, c.amp + 0.14); c.push = 0.3; pop(c, 60, 120, "زقّة!", "#7CFFB0"); sfx("whoosh", 0.6); }
      else { c.amp = Math.max(0.15, c.amp - 0.05); pop(c, 60, 120, "مش دلوقتي", "#C8C0B0"); }
    },
    draw: function (c, P) {
      tentBack(P, "#B86BE0", "#F2C14A"); bulbs(P, c.T, 4);
      P.r(0, 128, GW, 22, "#8A6A48");
      // the frame and the bar
      P.r(10, 20, 100, 4, "#C8443A"); P.r(14, 24, 3, 104, "#8A2A34"); P.r(103, 24, 3, 104, "#8A2A34");
      var ang = Math.cos(c.ph) * c.amp, px = 60, py = 22, L = 70, bx = px + Math.sin(ang) * L, by = py + Math.cos(ang) * L;
      for (var k = 0; k <= 20; k++) { P.r(px + Math.sin(ang) * L * k / 20 - 4, py + Math.cos(ang) * L * k / 20, 1, 1, "#E8E2D6"); P.r(px + Math.sin(ang) * L * k / 20 + 4, py + Math.cos(ang) * L * k / 20, 1, 1, "#E8E2D6"); }
      // the boat: painted wood with a pattern, you in it
      P.r(bx - 13, by, 26, 9, "#2F6A8A"); P.r(bx - 15, by - 2, 30, 3, "#F2C14A"); P.r(bx - 11, by + 9, 22, 2, "#2F6A8A");
      for (var d = -10; d < 11; d += 5) P.r(bx + d, by + 3, 2, 2, "#E8503F");
      P.r(bx - 3, by - 12, 6, 6, "#E5B088"); P.r(bx - 3, by - 13, 6, 2, "#2B1F26"); P.r(bx - 4, by - 6, 8, 6, "#3F9A9A"); P.p(bx - 2, by - 10, "#2A1A24"); P.p(bx + 1, by - 10, "#2A1A24");
      // how high you've been
      var hk = Math.min(1, c.amp / 1.35);
      P.r(112, 30, 4, 90, "#2A1C26"); P.r(112, 120 - hk * 90, 4, hk * 90, hk > 0.9 ? "#FF5A4A" : "#7CFFB0");
      if (Math.abs(Math.sin(c.ph)) > 0.86) { P.alpha(0.7); P.r(52, 136, 16, 3, "#7CFFB0"); P.alpha(1); }
    },
    verdict: function (c) { return c.best > 1.2 ? "{طرت|طرتي} لحد السما!" : c.best > 0.8 ? "{عليت|عليتي} قوي!" : "{زقّ|زقّي} أقوى المرة الجاية!"; }
  };

  /* ================= the hara's own games (the stories play them, no tickets) ================= */

  // ضربات جزاء: Youssef in goal in the kids' lot, at asr. The mark slides about the goal mouth; tap to shoot at it.
  // He throws himself one way: sometimes he reads you, mostly he guesses. The corners are the hardest to reach.
  GAMES.penalty = {
    startY: 100, title: "ضربات جزاء", how: "العلامة بتتحرك جوّه الجون. {اضغط|اضغطي} عشان {تشوط|تشوطي} عندها. يوسف هيرمي نفسه… خمس شوطات!",
    init: function (c) { c.kicks = 5; c.goals = 0; c.ball = null; c.keeper = { x: 60, to: 60, dive: 0 }; c.wait = 0; c.cheer = 0; },
    left: function (c) { return "شوطات: " + ar(c.kicks); },
    aim: function (c) { var t = c.T; return [60 + Math.sin(t * 1.6) * 36, 46 + Math.sin(t * 2.5 + 1) * 11]; },
    step: function (c, dt) {
      var k = c.keeper;
      k.x += (k.to - k.x) * Math.min(1, dt * 10);
      if (c.cheer > 0) c.cheer -= dt;
      if (c.ball) {
        var b = c.ball; b.t += dt / 0.5;
        if (b.t >= 1 && !b.done) {
          b.done = true;
          var reach = Math.abs(b.tx - 60) > 28 ? 5 : 9;
          if (Math.abs(b.tx - k.to) < reach) { b.saved = true; pop(c, b.tx, b.ty - 10, "مسكها!", "#9ACCF4"); sfx("thud", 0.8); }
          else { c.goals++; c.points += 20; c.cheer = 1; pop(c, b.tx, b.ty - 10, "جوووول!", "#FFE07A"); sfx("cheer", 0.6); }
          c.wait = 1.2;
        }
      }
      if (c.wait > 0) { c.wait -= dt; if (c.wait <= 0) { c.ball = null; k.to = 60; k.dive = 0; if (c.kicks <= 0) finish(); } }
    },
    tap: function (c) {
      if (c.ball || c.kicks <= 0) return;
      var a = GAMES.penalty.aim(c);
      c.kicks--;
      c.ball = { t: 0, tx: a[0], ty: a[1] };
      var to = Math.random() < 0.3 ? a[0] : [28, 60, 92][(Math.random() * 3) | 0];
      c.keeper.to = clamp(to, 28, 92); c.keeper.dive = c.keeper.to < 50 ? -1 : c.keeper.to > 70 ? 1 : 0;
      sfx("kick", 0.9);
    },
    draw: function (c, P) {
      // the evening over the lot: the sky, the back wall, the sand
      P.r(0, 0, GW, 26, "#F2B880"); P.r(0, 14, GW, 12, "#F8D0A0");
      P.r(0, 26, GW, 48, "#C89A72"); for (var y = 30; y < 74; y += 6) for (var x = ((y / 6) % 2) * 5; x < GW; x += 10) P.r(x, y, 9, 5, "#D2A67C");
      P.r(0, 74, GW, 76, "#D8B88A"); [[12, 90], [40, 110], [88, 96], [104, 132], [22, 136], [70, 128]].forEach(function (s) { P.r(s[0], s[1], 2, 1, "#C4A274"); });
      // the goal: two posts and a bar, a net
      P.alpha(0.4); for (var nx = 22; nx < 99; nx += 4) P.r(nx, 25, 1, 49, "#FFFFFF"); for (var ny = 27; ny < 74; ny += 4) P.r(21, ny, 78, 1, "#FFFFFF"); P.alpha(1);
      P.r(18, 22, 84, 3, "#F4EFE4"); P.r(18, 22, 3, 52, "#F4EFE4"); P.r(99, 22, 3, 52, "#F4EFE4");
      // Youssef in goal: red tee, curly hair, arms out; flat out in the air when he dives
      var k = c.keeper, kx = k.x, flying = c.ball && k.dive !== 0;
      if (flying) {
        var d = k.dive, by = 56;
        P.r(kx - 11, by, 22, 7, "#D23B33"); P.r(kx + d * 11 - 3, by - 1, 6, 6, "#A8724C"); P.r(kx + d * 11 - 3, by - 2, 6, 3, "#24191E");
        P.r(kx - d * 11 - 6 * (d > 0 ? 1 : 0), by + 1, 6, 5, "#2F4A7A"); P.r(kx + d * 15 - 2, by - 4, 4, 3, "#A8724C");
      } else {
        P.r(kx - 4, 62, 3, 11, "#2F4A7A"); P.r(kx + 1, 62, 3, 11, "#2F4A7A"); P.r(kx - 5, 72, 4, 2, "#F4EFE4"); P.r(kx + 1, 72, 4, 2, "#F4EFE4");
        P.r(kx - 5, 50, 10, 12, "#D23B33"); P.r(kx - 12, 51, 7, 3, "#D23B33"); P.r(kx + 5, 51, 7, 3, "#D23B33"); P.r(kx - 14, 50, 3, 3, "#A8724C"); P.r(kx + 11, 50, 3, 3, "#A8724C");
        P.r(kx - 3, 42, 7, 8, "#A8724C"); P.r(kx - 4, 40, 9, 4, "#24191E"); P.p(kx - 1, 46, "#2A1A2C"); P.p(kx + 2, 46, "#2A1A2C");
      }
      // Nourah on the side, cheering for whoever scores
      var nj = c.cheer > 0 ? Math.round(Math.abs(Math.sin(c.cheer * 12)) * 3) : 0;
      P.r(8, 116 - nj, 7, 10, "#C266A8"); P.r(9, 109 - nj, 5, 6, "#C08A64"); P.r(8, 108 - nj, 7, 3, "#5A3524"); P.r(7, 110 - nj, 1, 5, "#5A3524"); P.r(15, 110 - nj, 1, 5, "#5A3524");
      if (nj) { P.r(5, 106 - nj, 2, 6, "#C08A64"); P.r(16, 106 - nj, 2, 6, "#C08A64"); }
      // the spot, and the ball: in the air, or waiting
      P.r(58, 129, 5, 1, "#F4EFE4");
      var bx = 60, byy = 126, bs = 7;
      if (c.ball) {
        var b = c.ball, t = Math.min(1, b.t);
        bx = 60 + (b.tx - 60) * t; byy = 126 + (b.ty - 126) * t - Math.sin(Math.PI * t) * 10; bs = 7 - t * 3;
        if (b.done && b.saved) { var f = Math.min(1, (b.t - 1) * 2); bx += (b.tx < 60 ? -1 : 1) * f * 10; byy += f * 26; }
      }
      P.el(bx - bs / 2, byy - bs / 2, bs, bs, "#F4EFE4"); P.r(bx - 1, byy - 1, 2, 2, "#2A2224");
      // the mark
      if (!c.ball && c.kicks > 0) { var a = GAMES.penalty.aim(c); P.r(a[0] - 4, a[1], 3, 1, "#E8303A"); P.r(a[0] + 2, a[1], 3, 1, "#E8303A"); P.r(a[0], a[1] - 4, 1, 3, "#E8303A"); P.r(a[0], a[1] + 2, 1, 3, "#E8303A"); }
      for (var i = 0; i < 5; i++) P.el(6 + i * 8, 140, 5, 5, i < 5 - c.kicks ? "#8A7A60" : "#F4EFE4");
    },
    verdict: function (c) { return c.goals >= 5 ? "خمسة من خمسة! يوسف قاعد على الأرض مش مصدّق." : c.goals >= 3 ? "ماتش حلو! يوسف بيقول: بكرة الثأر." : "يوسف حارس جامد… النهارده بس."; }
  };

  // طبلة المسحراتي: at Nemat's lit window. The beats fall onto the baza in the musaharati's rhythm (dum . tak tak dum
  // . tak .), Zeinhom's call underneath; tap as each one lands on the skin.
  function beats(c, P) { // the track, and the beats coming down it
    P.alpha(0.18); P.r(52, 8, 16, 96, "#FFE7A0"); P.alpha(1);
    c.notes.forEach(function (n) {
      if (n.hit) return;
      var dt = n.at - c.t; if (dt > 1.4 || dt < -0.2) return;
      var y = 104 - dt / 1.4 * 94, s = n.k === "dum" ? 9 : 6;
      P.el(60 - s / 2, y - s / 2, s, s, n.k === "dum" ? "#C8743A" : "#F2C14A"); P.el(60 - s / 2 + 2, y - s / 2 + 1, s - 4, s - 4, n.k === "dum" ? "#E8A060" : "#FFE7A0");
    });
  }
  GAMES.drum = {
    startY: 72, title: "طبلة المسحراتي", how: "عم زينهم بينادي، {وإنت|وإنتي} على الطبلة. {اضغط|اضغطي} لما الدقة توصل للطبلة!",
    init: function (c) {
      var E = 0.34, bar = [0, 2, 3, 4, 6];
      c.E = E; c.t = -1.6; c.notes = []; c.hitT = 0;
      for (var b = 0; b < 6; b++) bar.forEach(function (e, i) { c.notes.push({ at: b * 8 * E + e * E, k: i === 0 || i === 3 ? "dum" : "tak", hit: 0 }); });
      c.end = 6 * 8 * E + 0.8; c.max = c.notes.length * 10;
    },
    left: function (c) { return "دقّات: " + ar(c.notes.filter(function (n) { return !n.hit; }).length); },
    step: function (c, dt) {
      c.t += dt; if (c.hitT > 0) c.hitT -= dt;
      c.notes.forEach(function (n) { if (!n.hit && c.t - n.at > 0.2) { n.hit = -1; c.pops.length = 0; pop(c, 60, 92, "فاتت", "#9ACCF4"); } });
      if (c.t > c.end) finish();
    },
    tap: function (c) {
      var best = null, bd = 1, au = H.audio;
      c.notes.forEach(function (n) { if (n.hit) return; var d = Math.abs(c.t - n.at); if (d < bd) { bd = d; best = n; } });
      if (best && bd < 0.17) {
        best.hit = 1; c.points += bd < 0.08 ? 10 : 5; c.hitT = 0.15;
        if (au && au.baza) au.baza(0.9, best.k);
        c.pops.length = 0; pop(c, 60, 90, bd < 0.08 ? "مضبوط!" : "حلو", bd < 0.08 ? "#FFE07A" : "#FFFFFF");
      } else if (au && au.baza) au.baza(0.4, "tak");
    },
    draw: function (c, P) {
      // the lane at suhoor: the night, the zeena, Nemat's window lit up there, the houses dark
      P.r(0, 0, GW, GH, "#141C3C"); P.r(0, 0, GW, 30, "#10163A");
      [[10, 6], [44, 12], [92, 4], [70, 20], [110, 14]].forEach(function (s) { P.r(s[0], s[1], 1, 1, "#F4EFE4"); });
      P.r(0, 30, GW, 80, "#3A3450"); P.r(0, 30, GW, 1, "#4E4866");
      P.r(14, 40, 18, 16, "#FFD98A"); P.r(16, 42, 14, 12, "#FFE7A8"); for (var g = 15; g < 32; g += 4) P.r(g, 40, 1, 16, "#2A2224"); // her window
      P.r(20, 46, 5, 6, "#5A4A58"); P.r(21, 43, 3, 3, "#5A4A58"); // her, at the bars
      P.r(84, 44, 14, 12, "#2A2434"); P.r(84, 44, 14, 1, "#4E4866");
      for (var z = 0; z < GW; z += 6) { var zy = 32 + Math.round(Math.sin(z / GW * Math.PI) * 4); P.r(z, zy, 6, 1, "#5A4A40"); P.r(z + 2, zy + 1, 2, 2, ["#E8503F", "#F2C14A", "#4F97C8", "#6EBE58"][(z / 6) % 4]); }
      beats(c, P);
      // the baza: a copper kettle with a goatskin head, the stick
      var hit = c.hitT > 0;
      P.el(36, 108, 48, 24, "#8A4A24"); P.el(37, 100, 46, 16, "#C8743A"); P.el(40, 101, 40, 12, hit ? "#FFF6E0" : "#F4EAD0"); P.el(44, 103, 32, 8, hit ? "#FFFFFF" : "#E8DCC0");
      if (hit) { P.alpha(c.hitT / 0.15); P.el(32, 96, 56, 24, "rgba(255,231,160,0.35)"); P.alpha(1); }
      P.r(86, hit ? 98 : 92, 2, 16, "#8A5A30");
      // the call, as far as the beats have got
      var bar = Math.floor(Math.max(0, c.t) / (8 * c.E)), words = ["اصحى يا نايم…", "وحّد الدايم…", "رمضان كريم!"];
      P.text(words[Math.min(2, Math.floor(bar / 2))], 60, 141, 7.5, "#FFE7A0");
    },
    verdict: function (c) { var k = c.points / c.max; return k >= 0.8 ? fmt("{مسحراتي أصيل|مسحراتية أصيلة}!") : k >= 0.5 ? "إيدك ماشية مع الطبلة!" : "الطبلة لسه بتتعرّف {عليك|عليكي}."; }
  };

  // طبلة عم سلامة: in Sayed's tent, a round against Salama the drummer: his rhythm comes down, you play it on his tabla
  GAMES.tabla = {
    startY: 40, title: "طبلة عم سلامة", how: "عم سلامة بيدق الإيقاع، {وإنت|وإنتي} {ترد|تردي} عليه. {اضغط|اضغطي} لما الدقة توصل للطبلة!",
    init: function (c) { GAMES.drum.init(c); }, left: function (c) { return GAMES.drum.left(c); },
    step: function (c, dt) { GAMES.drum.step(c, dt); }, tap: function (c) { GAMES.drum.tap(c); },
    draw: function (c, P) {
      tentBack(P, "#C8343A", "#1F7A54"); bulbs(P, c.T, 4);
      // Salama on his stool at the side: white galabeya and cap, a moustache, his own tabla under his arm, skin to the beat, his hand going
      var sb = Math.round(Math.sin(c.T * 9));
      P.r(92, 70, 18, 26, "#F2EEE4"); P.r(95, 58, 12, 12, "#8A5A3A"); P.r(95, 55, 12, 4, "#F2EEE4");
      P.r(97, 63, 2, 1, "#2A1A1C"); P.r(103, 63, 2, 1, "#2A1A1C"); P.r(98, 66, 6, 1, "#3A2418");
      P.r(90, 96, 22, 3, "#6A4430");
      for (var i = 0; i < 15; i++) { var h = i < 9 ? 12 - i * 0.7 : 5.7 + (i - 9) * 0.9; P.r(84 + i, Math.round(84 - h / 2), 1, Math.round(h), i % 6 < 2 ? "#3E78C2" : i % 6 < 4 ? "#F0DCA8" : "#C8A050"); }
      P.el(81, 78, 5, 12, "#F4EAD0"); P.r(79, 75 + sb * 2, 5, 4, "#8A5A3A");
      beats(c, P);
      // the tabla: a goblet of brass and mother-of-pearl, the skin on top
      var hit = c.hitT > 0;
      for (var y = 106; y < 136; y++) {
        var w = y < 126 ? 17 - (y - 106) * 0.55 : 6 + (y - 126) * 0.9;
        P.r(60 - w, y, w * 2, 1, y % 6 < 2 ? "#3E78C2" : y % 6 < 4 ? "#F0DCA8" : "#C8A050");
      }
      P.el(42, 99, 36, 11, "#8A6A30"); P.el(43, 100, 34, 9, hit ? "#FFFFFF" : "#F4EAD0"); P.el(48, 102, 24, 5, hit ? "#FFFFFF" : "#E8DCC0");
      if (hit) { P.alpha(c.hitT / 0.15); P.el(32, 94, 56, 22, "rgba(255,231,160,0.35)"); P.alpha(1); }
      var bar = Math.floor(Math.max(0, c.t) / (8 * c.E)), words = ["دم… تك تك…", "تك… دم…", "الله الله!"];
      P.text(words[Math.min(2, Math.floor(bar / 2))], 60, 143, 7.5, "#FFE7A0");
    },
    verdict: function (c) { var k = c.points / c.max; return k >= 0.8 ? "عم سلامة رفع إيده: «الله!»" : k >= 0.5 ? "إيدك ماشية مع الإيقاع!" : "الطبلة لسه بتتعرّف {عليك|عليكي}."; }
  };

  // رقصة الغوريلا: in the tent. He does his moves, one at a time; you do them back in the same order. Every round he
  // adds one more. Three hearts; five rounds and the tent is yours.
  var MOVES = [{ k: "up", t: "إيدين فوق", c: "#E0A830", fx: "ding" }, { k: "clap", t: "سقفة", c: "#C8443A", fx: "clap" }, { k: "spin", t: "لفّة", c: "#3E78C2", fx: "whoosh" }, { k: "stomp", t: "دبدبة", c: "#3F8C5C", fx: "thud" }];
  function padAt(gx, gy) { if (gy < 100) return -1; return (gy < 124 ? 0 : 2) + (gx < 60 ? 0 : 1); }
  GAMES.dance = {
    startY: 91, title: "رقصة الغوريلا", how: "الغوريلا هيعمل حركات. {اتفرج|اتفرجي} كويس، وبعدين {اعملها|اعمليها} زيه بنفس الترتيب!",
    init: function (c) { c.wins = 0; c.hearts = 3; c.seq = []; c.mode = "wait"; c.t = 0.6; c.i = 0; c.pose = null; c.poseT = 0; c.flash = -1; c.laugh = 0; c.retry = false; },
    left: function (c) { var s = ""; for (var i = 0; i < c.hearts; i++) s += "♥"; return s || "…"; },
    step: function (c, dt) {
      if (c.poseT > 0) { c.poseT -= dt; if (c.poseT <= 0) { c.pose = null; c.flash = -1; } }
      if (c.laugh > 0) c.laugh -= dt;
      if (c.mode === "wait") {
        c.t -= dt;
        if (c.t > 0) return;
        if (c.hearts <= 0 || c.wins >= 5) { c.mode = "end"; finish(); return; }
        if (!c.retry) { c.seq.push((Math.random() * 4) | 0); if (c.seq.length < 2) c.seq.push((Math.random() * 4) | 0); }
        c.retry = false; c.mode = "show"; c.i = 0; c.t = 0.4;
      } else if (c.mode === "show") {
        c.t -= dt;
        if (c.t > 0) return;
        if (c.i < c.seq.length) { var m = MOVES[c.seq[c.i]]; c.pose = m.k; c.poseT = 0.5; c.flash = c.seq[c.i]; sfx(m.fx, 0.7); c.i++; c.t = 0.7; }
        else { c.mode = "you"; c.i = 0; pop(c, 60, 24, "دورك!", "#FFE07A"); }
      }
    },
    tap: function (c, gx, gy) {
      if (c.mode !== "you") return;
      var pad = padAt(gx, gy);
      if (pad < 0) return;
      var m = MOVES[pad]; c.pose = m.k; c.poseT = 0.35; c.flash = pad; sfx(m.fx, 0.8);
      if (pad === c.seq[c.i]) {
        c.i++;
        if (c.i >= c.seq.length) { c.wins++; c.points += 10 * c.seq.length; pop(c, 60, 24, "برافو!", "#FFE07A"); sfx("cheer", 0.5); c.mode = "wait"; c.t = 1.1; }
      } else { c.hearts--; c.laugh = 1.2; c.retry = true; pop(c, 60, 24, fmt("لأ يا {حبيبي|حبيبتي}!"), "#F4B0A8"); c.mode = "wait"; c.t = 1.5; }
    },
    draw: function (c, P) {
      tentBack(P, "#C8343A", "#1F7A54"); bulbs(P, c.T, 4);
      P.r(0, 82, GW, 18, "#8A5A3A"); for (var x = 0; x < GW; x += 12) P.r(x, 82, 1, 18, "#6A4430"); // the dance floor
      // the gorilla, doing the move
      var gx = 60, pose = c.pose, sp = pose === "spin" ? Math.sin(c.T * 30) : 0, st = pose === "stomp", bob = Math.round(Math.sin(c.T * 6));
      var B = "#2A2428", Bl = "#4A4248", F = "#9A8A90";
      if (st) { P.alpha(0.5); P.r(gx - 18, 88, 8, 2, "#D8C8A8"); P.r(gx + 10, 88, 8, 2, "#D8C8A8"); P.alpha(1); }
      P.r(gx - 9, 74 + bob, 7, 12, B); P.r(gx + 2, st ? 68 + bob : 74 + bob, 7, st ? 10 : 12, B); // legs, one up for the stomp
      P.el(gx - 13, 46 + bob, 26, 32, B); P.el(gx - 8, 52 + bob, 16, 18, Bl); // body, chest
      P.el(gx - 8, 30 + bob, 16, 18, B); P.el(gx - 5, 36 + bob, 10, 9, F); P.p(gx - 3, 38 + bob, "#FFFFFF"); P.p(gx + 2, 38 + bob, "#FFFFFF"); // head, face
      if (c.laugh > 0) P.r(gx - 2, 42 + bob, 5, 2, "#7A2A2A"); else P.r(gx - 2, 42 + bob, 5, 1, "#3A2428");
      if (pose === "up") { P.r(gx - 18, 22 + bob, 6, 28, B); P.r(gx + 12, 22 + bob, 6, 28, B); }
      else if (pose === "clap") { P.r(gx - 14, 52 + bob, 12, 6, B); P.r(gx + 2, 52 + bob, 12, 6, B); P.r(gx - 2, 50 + bob, 4, 8, F); }
      else if (pose === "spin") { P.r(gx - 22 + sp * 4, 50 + bob, 10, 5, B); P.r(gx + 12 + sp * 4, 50 + bob, 10, 5, B); P.alpha(0.4); P.r(gx - 26, 60, 6, 1, "#FFFFFF"); P.r(gx + 20, 56, 6, 1, "#FFFFFF"); P.alpha(1); }
      else { P.r(gx - 18, 50 + bob, 6, 24, B); P.r(gx + 12, 50 + bob, 6, 24, B); }
      // the four moves to tap
      MOVES.forEach(function (m, i) {
        var px = i % 2 ? 62 : 4, py = i < 2 ? 102 : 126, on = c.flash === i;
        P.r(px, py, 54, 22, on ? "#FFE7A0" : m.c); P.r(px, py, 54, 1, "rgba(255,255,255,0.4)");
        P.text(m.t, px + 27, py + 11.5, 7, on ? "#3A2418" : "#FFFFFF");
      });
      if (c.mode === "show") { P.alpha(0.6); P.text(fmt("{اتفرج|اتفرجي}…"), 60, 16, 6, "#FFFFFF"); P.alpha(1); }
    },
    verdict: function (c) { return c.wins >= 5 && c.hearts === 3 ? "الغوريلا انحنالك… الخيمة كلها بتسقّف!" : c.wins >= 3 ? "رقص ولا أحلى! الغوريلا عايز ياخدك معاه." : "الغوريلا بيضحك… بس مبسوط إنك {رقصت|رقصتي} معاه."; }
  };

  // the words of a game follow who you are (him or her), the hara's own games included
  Object.keys(GAMES).forEach(function (k) {
    var g = GAMES[k];
    ["how"].forEach(function (f) { var raw = g[f]; Object.defineProperty(g, f, { get: function () { return H.map && H.map.fmt ? H.map.fmt(raw) : raw; } }); });
    var v = g.verdict; if (v) g.verdict = function (c) { var t = v(c); return H.map && H.map.fmt ? H.map.fmt(t) : t; };
  });

  H.games = { play: play, list: Object.keys(GAMES) };

})();
