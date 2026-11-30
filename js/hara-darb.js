/* فوانيس الحارة · درب الفوانيس: the lane of the lanterns (walk.html).
   Under an old arch at the bottom of the kids' lot, eight steps go down into a narrow lane that runs west into the
   dark. Its wall has thirty niches. Every night of Ramadan the hara hangs a lantern over one of them, above a tile the
   kids paint of whoever was helped that day (Nourah paints them). So each day you finish lights one more lantern,
   and each lantern pushes the dark a little further back down the lane, showing that day's tile.
   At the end of the lane, in the dark, is an old gate with the hara's great lantern over it. Nobody remembers what
   it looks like; you only see it when all thirty are lit (the Eid night). Until then, try to walk in and the dark
   stops you, and the hara tells you why.
   How many are lit comes from js/world.js (H.darbLit: the days you've finished); world.js also plays the lighting
   at the end of each day (H.darb.spot, H.darb.hold). js/map.js draws the dark over the people (WD.OVER) and asks
   here what you can tap (WD.LOOKZ). Later days add their tile to H.darb.TILES. */
(function () {
  "use strict";
  var H = window.HARA = window.HARA || {};
  var A = H.pix, WD = H.world;
  if (!A || !WD) return;
  var cv = A.cv, Pt = A.Pt, rng = A.rng, dk = A.dk, lt = A.lt, mix = A.mix, GLASS = A.GLASS;
  var DIG = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/\d/g, function (d) { return DIG[d]; }); }
  function dark(t) { return t === "night" || t === "suhoor"; }

  /* ---------------- where everything is ---------------- */
  var X0 = 176, X1 = 374, END = 384;   // the lane runs from the gate (west) to the foot of the steps (east)
  var CAP = 721, WALL = 725, FLOOR = 760, BOT = 796; // the coping, the wall's face, the floor, the parapet beyond
  var STEPS = [348, 374];
  var GATE = [178, 206];
  function niche(d) { // day d (1..30): its niche, column by column from the steps, top to bottom
    var i = ((d - 1) / 3) | 0, r = (d - 1) % 3, nx = 335 - 14 * i, ny = 727 + 11 * r;
    return { x: nx, y: ny, lx: nx + 11, ly: ny + 1, cx: nx + 11.5, cy: ny + 4 };
  }

  /* ---------------- how many are lit ---------------- */
  var hold = null; // while a day's lantern is being lit on screen, the count without it
  function lit() {
    var n = H.darbLit ? H.darbLit() : 0;
    if (hold != null) n = Math.min(n, hold);
    return Math.max(0, Math.min(30, n));
  }
  // how far west you can walk: as far as the light goes
  function edge(n) {
    if (n >= 30) return GATE[1] + 2;
    if (n <= 0) return STEPS[0] + 2;
    return niche(Math.min(30, Math.ceil(n / 3) * 3)).x - 2;
  }

  /* ---------------- the tiles the kids paint ---------------- */
  // Each is 8x8, in a child's hand. Later days add theirs: H.darb.TILES[n] = { paint: function (P, x, y) {}, t: "..." }.
  var TILES = {
    1: { // Saber: white taqiyah, grey beard, a big smile, his brown vest
      paint: function (P, x, y) {
        P.map(x, y, [
          "bwwwwwwb",
          "bssssssb",
          "bskssksb",
          "bssssssb",
          "bgsmmsgb",
          "bggggggb",
          "bbggggbb",
          "vvvvvvvv"], { b: "#8CC4EC", w: "#FFFFFF", s: "#D9A06A", k: "#2A1A2C", g: "#D8D2C8", m: "#C8443A", v: "#6E5A3C" });
      },
      t: "بلاطة مرسومة بإيد عيّل: راجل بطاقية بيضا ودقن رمادية، بيضحك ضحكة كبيرة. وتحتها بخط عيال مايل: «عم صابر · ١ رمضان»."
    }
  };
  function paintTile(P, x, y, d) {
    var t = TILES[d];
    if (t && t.paint) { t.paint(P, x, y); return; }
    P.map(x, y, [ // a day whose story isn't written yet: a painted lantern on a night sky
      "nnnynnnn",
      "nnyyynnn",
      "nnrrrnnn",
      "nnroRnnn",
      "nnrrrnnn",
      "nnnynnnn",
      "nnnnnnnn",
      "nnnnnnnn"], { n: "#2C3A7A", y: "#F2C14A", r: "#E8503F", o: "#FFE08A", R: "#C8443A" });
  }

  /* ---------------- painting the lane into the ground ---------------- */
  function lanternPx(P, x, y, glass, on) { // 3x7: ring, cap, glass, base, finial
    var br = on ? "#C8963E" : "#5E5040", brd = on ? "#8A6224" : "#463A30";
    P.p(x + 1, y, brd);
    P.r(x, y + 1, 3, 1, br);
    P.r(x, y + 2, 3, 3, on ? lt(glass, 0.35) : "#2E2838"); P.r(x + 1, y + 2, 1, 2, on ? "#FFF0B0" : "#3E3648");
    P.r(x, y + 5, 3, 1, br); P.p(x + 1, y + 6, brd);
  }
  function greatLantern(P, x, y, on) { // the hara's big lantern, 11x17, hanging from the gate's cornice
    var br = on ? "#D8A848" : "#5E5040", brd = on ? "#8A6224" : "#3E3428", gl = on ? ["#FFE08A", "#FF9A5A", "#8AD0FF"] : ["#2E2838", "#342C3C", "#2A2634"];
    P.r(x + 5, y, 1, 3, brd); P.r(x + 3, y + 3, 5, 1, br); P.r(x + 2, y + 4, 7, 1, brd);
    P.r(x + 1, y + 5, 9, 7, br);
    P.r(x + 2, y + 6, 2, 5, gl[0]); P.r(x + 5, y + 6, 1, 5, gl[1]); P.r(x + 7, y + 6, 2, 5, gl[2]);
    if (on) { P.p(x + 2, y + 6, "#FFFFFF"); P.p(x + 5, y + 7, "#FFF0B0"); }
    P.r(x + 1, y + 12, 9, 1, brd); P.r(x + 3, y + 13, 5, 1, br); P.r(x + 4, y + 14, 3, 1, brd); P.p(x + 5, y + 15, br); P.p(x + 5, y + 16, brd);
  }
  function paint(G) {
    var P = Pt(G.ground), R = rng(3030);
    // the floor: old setts worn dark, a gutter along the far side
    var y, x;
    P.r(X0, FLOOR, END - X0, BOT - FLOOR, "#6E6254");
    for (y = FLOOR; y < BOT; y += 4) {
      var off = ((y - FLOOR) / 4) % 2 ? 3 : 0;
      for (x = X0 - off; x < END; x += 6) {
        var sx = Math.max(X0, x), ex = Math.min(END, x + 5);
        if (ex <= sx) continue;
        var c = mix("#9A8C78", A.pick(R, ["#A8987E", "#8E806C", "#9C8E76", "#A49478"]), 0.5);
        P.r(sx, y, ex - sx, 3, c); P.r(sx, y, ex - sx, 1, lt(c, 0.16)); P.r(sx, y + 2, ex - sx, 1, dk(c, 0.14));
      }
    }
    P.r(X0, BOT - 5, END - X0, 1, "#5A4E44"); P.r(X0, BOT - 4, END - X0, 1, "#8A7C68");
    P.el(250, 780, 16, 4, "rgba(70,90,110,0.22)"); P.el(300, 772, 10, 3, "rgba(70,90,110,0.16)");
    // the backs of the houses beyond: a parapet along the far side
    P.r(X0, BOT, END - X0, 2, "#D8C8A6"); P.r(X0, BOT, END - X0, 1, "#EEE2C6"); P.r(X0, BOT + 2, END - X0, 3, "#B8A486"); P.r(X0, BOT + 5, END - X0, 1, "#8E7C64");
    // the north wall: old stone in courses, darker than the houses (no sun reaches it)
    P.r(X0, WALL, STEPS[0] - X0, FLOOR - WALL, "#A89274");
    for (y = WALL; y < FLOOR; y += 5) {
      var o2 = ((y - WALL) / 5) % 2 ? 6 : 0;
      for (x = X0 - o2; x < STEPS[0]; x += 12) {
        var bx = Math.max(X0, x), bw = Math.min(STEPS[0], x + 11) - bx;
        if (bw <= 0) continue;
        var sc = mix("#B49C7C", A.pick(R, ["#BCA484", "#A8906E", "#C0A888", "#AC9676"]), 0.5);
        P.r(bx, y, bw, 4, sc); P.r(bx, y, bw, 1, lt(sc, 0.18)); if (R() < 0.25) P.p(bx + ((R() * bw) | 0), y + 2, dk(sc, 0.16));
      }
    }
    P.dots(X0, WALL, STEPS[0] - X0, FLOOR - WALL, ["#8E7A60", "#C8B494", "#7E6E5A"], 120, R); // damp and salt
    P.r(X0, FLOOR - 3, STEPS[0] - X0, 3, "#8E7A60"); P.r(X0, FLOOR - 1, STEPS[0] - X0, 1, "#5E5044"); // the plinth
    // the coping along the kids' lot, seen from above
    P.r(X0, CAP, STEPS[0] - X0, 4, "#D8C8A8"); P.r(X0, CAP, STEPS[0] - X0, 1, "#F0E4C8"); P.r(X0, CAP + 3, STEPS[0] - X0, 1, "#9E8A6C");
    for (x = X0 + 4; x < STEPS[0]; x += 11) P.p(x, CAP + 1, "#C2B090");
    // thirty niches, each with an empty hook beside it
    for (var d = 1; d <= 30; d++) {
      var n = niche(d);
      P.r(n.x - 1, n.y - 1, 12, 12, "#8E7A60"); // a worn frame
      P.r(n.x, n.y, 10, 10, "#3A2C30"); P.r(n.x, n.y, 10, 2, "#2A1E24"); P.r(n.x, n.y, 1, 10, "#2A1E24");
      P.p(n.x, n.y, "#8E7A60"); P.p(n.x + 9, n.y, "#8E7A60"); // the arched top
      P.r(n.x - 1, n.y + 10, 12, 1, "#C8B494"); // the sill catches what light there is
      P.r(n.lx, n.y - 1, 3, 1, "#2A2224"); P.p(n.lx + 1, n.y - 2, "#2A2224"); // the iron hook
      lanternPx(P, n.lx, n.ly, GLASS[d % GLASS.length], false);
    }
    // the gate at the end: a stone portal, an old door, and the great lantern over it
    P.r(GATE[0], 713, GATE[1] - GATE[0], FLOOR - 713, "#BCA27E");
    for (y = 716; y < FLOOR; y += 6) { P.r(GATE[0], y, GATE[1] - GATE[0], 1, "#A88E6C"); }
    P.r(GATE[0] - 2, 711, GATE[1] - GATE[0] + 4, 3, "#D8C4A0"); P.r(GATE[0] - 2, 711, GATE[1] - GATE[0] + 4, 1, "#F0E2C4"); P.r(GATE[0] - 2, 714, GATE[1] - GATE[0] + 4, 1, "#8E7458"); // the cornice
    var dx0 = GATE[0] + 5, dw = 18, dy0 = 728;
    for (y = 0; y < 6; y++) { var hw = Math.round(Math.sqrt(Math.max(0, 1 - Math.pow((6 - y) / 6, 2))) * dw / 2); P.r(dx0 + dw / 2 - hw, dy0 - 6 + y, hw * 2, 1, "#4A3020"); }
    P.r(dx0, dy0, dw, FLOOR - dy0, "#4A3020");
    for (x = dx0 + 1; x < dx0 + dw - 1; x += 3) P.r(x, dy0 - 3, 2, FLOOR - dy0 + 3, "#5E3E28");
    P.r(dx0 + dw / 2, dy0 - 5, 1, FLOOR - dy0 + 5, "#2E1C14");
    for (y = dy0; y < FLOOR - 2; y += 5) { P.p(dx0 + 2, y, "#B8903A"); P.p(dx0 + dw - 3, y, "#B8903A"); P.p(dx0 + 6, y + 2, "#B8903A"); P.p(dx0 + dw - 7, y + 2, "#B8903A"); }
    P.el(dx0 + 5, 742, 3, 3, "#2A2224"); P.el(dx0 + dw - 8, 742, 3, 3, "#2A2224"); // iron rings
    for (var k = 0; k < 5; k++) P.p(dx0 + 4 + k * 3, 720, k % 2 ? "#C2553A" : "#E8D8B6"); // ablaq over the arch
    P.r(192, 714, 1, 3, "#3A3030");
    greatLantern(P, 187, 716, false);
    // the steps down from the kids' lot, and the stone pier beside them
    for (var s = 0; s < 8; s++) {
      var yy = CAP + s * 5;
      P.r(STEPS[0], yy, STEPS[1] - STEPS[0], 5, s % 2 ? "#CDB894" : "#D9C6A2"); P.r(STEPS[0], yy, STEPS[1] - STEPS[0], 1, "#F0E2C4"); P.r(STEPS[0], yy + 4, STEPS[1] - STEPS[0], 1, "#9E8A6C");
      P.r(STEPS[0], yy, 2, 5, "rgba(40,22,46,0.25)");
    }
    P.r(STEPS[1], 716, END - STEPS[1], BOT - 716, "#C8B08A"); P.r(STEPS[1], 716, END - STEPS[1], 3, "#E2D0AC"); P.r(STEPS[1], 716, 1, BOT - 716, "#E8D8B6");
    for (y = 722; y < BOT; y += 6) P.r(STEPS[1] + 1, y, END - STEPS[1] - 1, 1, "#B09872");
    P.r(END - 2, 716, 2, BOT - 716, "#9E8664");
    // and the west end: the lane stops against the old houses of the home lane, a pier like the east one
    P.r(X0 - 6, 716, 8, BOT - 716 + 2, "#C2AA84"); P.r(X0 - 6, 716, 8, 3, "#E2D0AC"); P.r(X0 + 1, 716, 1, BOT - 716 + 2, "#9E8664");
    for (y = 722; y < BOT; y += 6) P.r(X0 - 6, y, 7, 1, "#AE9670");
  }

  /* ---------------- the dark, and the light that pushes it back ---------------- */
  var maskKey = "", mask = null;
  var MX = X0, MY = 709, MW = END - X0, MH = BOT - 709 + 1;
  function buildMask(n, t) {
    var c = cv(MW, MH), g = c.getContext("2d"), im = g.createImageData(MW, MH), a = im.data;
    var night = dark(t), eve = t === "maghrib" || t === "pre";
    var pools = [];
    for (var d = 1; d <= n; d++) pools.push(niche(d));
    for (var yy = 0; yy < MH; yy++) for (var xx = 0; xx < MW; xx++) {
      var wx = MX + xx + 0.5, wy = MY + yy + 0.5;
      // above the coping only the gate's portal and the arch's foot belong to the lane
      if (wy < CAP && !(wy >= 715 && wx >= GATE[0] - 2 && wx < GATE[1] + 2)) continue;
      if (wx >= STEPS[0] && wy < FLOOR && wx < STEPS[1]) { // the steps: daylight comes down them
        var st = (wy - CAP) / (FLOOR - CAP);
        var sa = night ? 0.25 + 0.3 * st : 0.05 + 0.2 * st;
        put(xx, yy, sa); continue;
      }
      if (wx >= STEPS[1]) continue; // the pier
      var u = Math.max(0, Math.min(1, (X1 - wx) / (X1 - X0)));
      // by day the lane is a canyon in the shade of the tall houses beyond it, deepening toward the end; at night it's black
      var base = night ? 0.55 + 0.45 * Math.pow(u, 0.5) : eve ? 0.34 + 0.6 * Math.pow(u, 0.5) : 0.24 + 0.66 * Math.pow(u, 0.55);
      var keep = 1;
      for (var i = 0; i < pools.length; i++) {
        var p = pools[i], ex = (wx - p.cx) / 13, ey = (wy - (p.cy + 6)) / 19;
        var f = 1 - (ex * ex + ey * ey);
        if (f > 0) keep *= 1 - 0.93 * Math.pow(f, 0.55);
        if (wx >= p.x - 1 && wx < p.x + 11 && wy >= p.y - 1 && wy < p.y + 11) keep *= 0.12; // its tile, in full light
      }
      if (n >= 30) keep *= 0.15;
      // the moon (or the sky) still touches the top of the wall and the far parapet, so the lane keeps its shape
      if (wy < CAP + 3) keep *= 0.55; else if (wy < CAP + 6) keep *= 0.8;
      if (wy > BOT - 4) keep *= 0.8;
      put(xx, yy, Math.min(night ? 0.92 : 0.95, base * keep));
    }
    function put(xx, yy, v) { // banded, like light in pixel art (no dither: it reads as a mesh up close)
      var q = Math.round(v * 9) / 9;
      var i4 = (yy * MW + xx) * 4;
      if (night) { a[i4] = 10; a[i4 + 1] = 8; a[i4 + 2] = 28; } else { a[i4] = 26; a[i4 + 1] = 14; a[i4 + 2] = 30; } a[i4 + 3] = Math.round(Math.max(0, Math.min(0.97, q)) * 255);
    }
    g.putImageData(im, 0, 0);
    return c;
  }
  function getMask(t) {
    var n = lit(), key = n + "|" + (dark(t) ? "n" : t === "maghrib" || t === "pre" ? "e" : "d");
    if (key !== maskKey) { maskKey = key; mask = buildMask(n, t); }
    return mask;
  }
  // tiles go on the wall under the people (a prop sorted at the wall's foot); the dark and the lit lanterns go over
  var tileC = {};
  function tileImg(d) {
    if (!tileC[d]) { var c = cv(8, 8); paintTile(Pt(c), 0, 0, d); tileC[d] = c; }
    return tileC[d];
  }
  function drawTiles(R) {
    var n = lit();
    for (var d = 1; d <= n; d++) {
      var p = niche(d);
      R.rect(p.x, p.y, 10, 10, "#E8D8B4"); R.img(tileImg(d), p.x + 1, p.y + 1);
      R.rect(p.x + 2, p.y + 9, 2, 1, "#6A4A3A"); R.rect(p.x + 5, p.y + 9, 3, 1, "#6A4A3A"); // the name, in a child's hand
    }
  }
  var lanC = {};
  function lanImg(d, on) {
    var k = d + (on ? "on" : "off");
    if (!lanC[k]) { var c = cv(3, 7); lanternPx(Pt(c), 0, 0, GLASS[d % GLASS.length], on); lanC[k] = c; }
    return lanC[k];
  }
  var bigC = null;
  function over(R) {
    if (R.T == null) return;
    var n = lit();
    R.img(getMask(R.time), MX, MY);
    for (var d = 1; d <= n; d++) {
      var p = niche(d), fl = 0.75 + 0.25 * Math.sin(R.T * 7 + d * 1.7) * Math.sin(R.T * 4.3 + d);
      R.alpha(0.18 * fl); R.rect(p.lx - 2, p.ly, 7, 8, "#FFE7A0"); R.alpha(0.1 * fl); R.rect(p.lx - 4, p.ly + 2, 11, 12, "#FFD27A"); R.alpha(1);
      R.img(lanImg(d, true), p.lx, p.ly);
    }
    // something brass at the end catches a little light now and then
    if (n < 30) { var gl = (R.T * 0.27) % 1; if (gl < 0.05) { R.alpha(Math.sin(gl / 0.05 * Math.PI) * 0.9); R.rect(190, 724, 1, 1, "#FFE7A0"); R.rect(189, 725, 3, 1, "rgba(255,231,160,0.35)"); R.alpha(1); } }
    if (n >= 30) {
      if (!bigC) { bigC = cv(11, 17); greatLantern(Pt(bigC), 0, 0, true); }
      R.alpha(0.25); R.rect(183, 718, 19, 20, "#FFE7A0"); R.alpha(1);
      R.img(bigC, 187, 716);
    }
  }

  /* ---------------- hooking it into the hara ---------------- */
  defineProps();
  function defineProps() {
    // the tiles ride on an invisible prop at the wall's foot, so people in the lane walk in front of them
    A.PROPS.darbTiles = function () { return cv(STEPS[0] - X0, FLOOR - CAP + 3); }; // as big as the wall, so it's drawn whenever the wall is in view
    // a railing along the edge of the kids' lot, so nobody falls in (sorted just south of the lot, so kids stand behind it)
    A.PROPS.darbRail = function (o) {
      var w = o.w || 100;
      return A.sprite(w, 10, function (P) {
        P.r(0, 1, w, 1, "#3A3A40"); P.r(0, 2, w, 1, "#5A5A62");
        for (var x = 1; x < w; x += 5) { P.r(x, 2, 1, 7, "#3A3A40"); if (x % 10 === 1) P.p(x, 3, "#7A7A84"); }
        P.r(0, 1, 2, 9, "#3A3A40"); P.r(w - 2, 1, 2, 9, "#3A3A40");
      });
    };
  }
  WD.PROPS.push(
    { k: "darbTiles", x: X0, y: FLOOR + 0.5, noblock: true, anim: function (R) { drawTiles(R); } },
    { k: "darbRail", o: { w: STEPS[0] - 2 - X0 }, x: X0, y: CAP + 1.5, noblock: true },
    { k: "arch", o: { w: 30, h: 46, open: 18, c: "#D6BE96" }, x: STEPS[0] - 2, y: CAP + 1, light: "own",
      sign: { dx: 15, dy: -40, t: "درب الفوانيس", h: 5, fg: "#FFE7A0" }, look: "darb" }
  );

  // the lit lanterns light the lane at night
  WD.LIGHTS = WD.LIGHTS || [];
  for (var d0 = 1; d0 <= 30; d0++) (function (d) {
    var p = niche(d);
    WD.LIGHTS.push({ x: p.cx, y: p.cy + 2, r: 20, c: A.rgb(GLASS[d % GLASS.length]).map(function (v) { return Math.round(v * 0.4 + 255 * 0.6); }), when: "on", g: 0.9, fl: 2,
      if: function () { return lit() >= d; } });
  })(d0);
  WD.LIGHTS.push({ x: 192, y: 726, r: 44, c: [255, 214, 140], when: "on", g: 1, fl: 2, if: function () { return lit() >= 30; } });

  WD.OVER = WD.OVER || [];
  WD.OVER.push(over);

  // what you can tap: the dark (it tells you why you can't go on), and each lit tile
  WD.LOOKZ = WD.LOOKZ || [];
  WD.LOOKZ.push(function () {
    var n = lit(), e = edge(n), out = [];
    if (n < 30) out.push({ id: "darbEnd", r: [X0, CAP - 8, Math.max(4, e - X0 - 2), BOT - CAP + 8], stand: [e + 4, 776] });
    else out.push({ id: "darbGate", r: [GATE[0], 711, GATE[1] - GATE[0], FLOOR - 711], stand: [GATE[0] + 14, 770] });
    for (var d = 1; d <= n; d++) { var p = niche(d); out.push({ id: "darbTile" + d, r: [p.x - 1, p.y - 1, 12, 12], stand: [p.cx, 772] }); }
    return out;
  });
  WD.ACTS = WD.ACTS || {};
  WD.ACTS.darbEnd = function () {
    var n = lit(), me = H.map.me();
    me.emote = { k: "…", t: 0 };
    H.map.talk({ name: "درب الفوانيس", text: H.map.fmt(n === 0
      ? "الدرب ضلمة كحل من أول درجة. تلاتين طاقة في الحيطة، وفوق كل واحدة خطّاف فاضي… ومن آخر الدرب، ولا حاجة. بيقولوا اللي ينوّر التلاتين فانوس هو بس اللي هيشوف آخره."
      : "من هنا ورا، ضلمة كحل. مش {شايف|شايفة} حتى إيدك. بيقولوا في آخر الدرب حاجة محدش شافها من سنين، واللي ينوّر التلاتين فانوس هو بس اللي هيشوفها. منوّر لحد دلوقتي: " + ar(n) + " من ٣٠.") });
    return true;
  };
  WD.ACTS.darbGate = function () {
    H.map.talk({ name: "درب الفوانيس", text: H.map.fmt("آخر الدرب: بوابة خشب قديمة، مسامير نحاس، وفوقها فانوس الحارة الكبير… منوّر بعد سنين.") });
    return true;
  };
  for (var d1 = 1; d1 <= 30; d1++) (function (d) {
    WD.ACTS["darbTile" + d] = function () {
      var t = TILES[d];
      H.map.talk({ name: "فانوس يوم " + ar(d), text: H.map.fmt(t && t.t ? t.t : "بلاطة مرسومة بإيد عيّل: فانوس أحمر على سما زرقا. تحتها: «" + ar(d) + " رمضان».") });
      return true;
    };
  })(d1);
  WD.ACTS.darb = function () {
    var n = lit();
    H.map.talk({ name: "درب الفوانيس", text: H.map.fmt(n === 0
      ? "قوس قديم، ومكتوب عليه بخط باهت «درب الفوانيس». تحته سلم نازل لدرب ضيق وضلمة، وفي حيطته طاقات صغيرة كتير… وفوق كل واحدة خطّاف فاضي، مستني فانوس."
      : n >= 30 ? "«درب الفوانيس». التلاتين فانوس منوّرين، والدرب كله دهب."
      : "«درب الفوانيس». كل ليلة في رمضان فانوس جديد بيتعلّق هنا، فوق صورة حد اتساعد. منوّر " + ar(n) + " من ٣٠… والباقي ضلمة.") });
    return true;
  };

  // a name and a line when you walk in
  WD.PLACES.unshift({ id: "darb", name: "درب الفوانيس", sub: "", r: [X0, CAP, END - X0, BOT - CAP], bed: "alley",
    fn: function () { var n = lit(); return { sub: n === 0 ? "ضلمة… لسه محدش نوّر فيه فانوس" : n >= 30 ? "الدرب كله منوّر" : "منوّر فيه " + ar(n) + " من ٣٠ فانوس" }; } });

  // paint it, and let people walk down the steps and as far as the light goes
  var prevBuilt = WD.onBuilt;
  WD.onBuilt = function (G) {
    if (prevBuilt) prevBuilt(G);
    paint(G);
    G.walk.push([STEPS[0] + 4, 712, STEPS[1] - STEPS[0] - 8, 54]);
    G.walk.push({ get r() { var e = edge(lit()); return [e, FLOOR + 4, X1 - e, 26]; } });
  };

  H.darb = {
    TILES: TILES, niche: niche, lit: lit,
    hold: function (n) { hold = n; maskKey = ""; },   // world.js: keep today's lantern dark until it's lit on screen
    release: function () { hold = null; maskKey = ""; },
    entry: [STEPS[0] + 13, 776], gate: [GATE[0] + 14, 770]
  };
})();
