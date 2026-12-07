/* فوانيس الحارة · درب الفوانيس: the lane of the lanterns (walk.html).
   Under an old arch at the bottom of the kids' lot, stairs go down under the houses into a covered lane, a ساباط,
   so it's dark even at noon. It runs west, and its wall has a row of thirty numbered niches, one for each night of
   Ramadan, like a calendar. Every night the hara hangs a lantern in one of them, over a tile the kids paint of whoever
   was helped that day (Nourah paints them). So each day you finish lights one more lantern, the light reaches one
   niche further down the lane, and the dark beyond it pulls back a step.
   At the end of the lane, in the dark, is an old carved gate with the hara's great brass lantern over it. You can't
   walk past the light; try, and the hara tells you that only whoever lights all thirty gets to see the end.
   On the hara the lane is the arch and the stairs going down (its glow grows with every lantern); inside it's a room
   of its own (js/hara-rooms.js). How many are lit comes from js/world.js (H.darbLit: the days you've finished);
   world.js also plays the lighting at the end of each day (H.darb.hold / release). Later days add their tile to
   H.darb.TILES. */
(function () {
  "use strict";
  var H = window.HARA = window.HARA || {};
  var A = H.pix, WD = H.world;
  if (!A || !WD || !H.rooms) return;
  var K = H.rooms.kit, cv = A.cv, Pt = A.Pt, rng = A.rng, dk = A.dk, lt = A.lt, mix = A.mix;
  var GLASS = A.GLASS, BRASS = A.BRASS;
  var DIG = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/\d/g, function (d) { return DIG[d]; }); }

  /* ---------------- the lane, inside: you face its north wall ---------------- */
  // It runs from the gate (west, on the left) to the stairs down from the kids' lot (east, on the right).
  var W = 540, HG = 150, WALL = 74;
  var PITCH = 14, NX = 508;   // slot d spans [NX - d * PITCH, + 14): day 1 by the stairs, day 30 by the gate
  var GX = 46;                // the middle of the gate
  var ST = [514, 532];        // the stairs up to the kids' lot, in the east end of the wall
  var LY = 33, TY = 49;       // a slot's lantern hangs from its bracket at LY (as high as a kid on tiptoe); its tile's frame starts at TY
  function niche(d) { var x = NX - d * PITCH; return { x: x, cx: x + 7, lx: x + 5, ly: LY, ty: TY, cy: LY + 6 }; }

  /* ---------------- how many are lit ---------------- */
  var hold = null; // while a day's lantern is being lit on screen, the count without it
  function lit() {
    var n = H.darbLit ? H.darbLit() : 0;
    if (hold != null) n = Math.min(n, hold);
    return Math.max(0, Math.min(30, n));
  }
  // how far west you can walk: to the next empty niche, where the light gives out
  function edge(n) { return n >= 30 ? GX + 20 : niche(n + 1).cx; }
  // where the dark begins: just past the next empty niche, so you can make out its hook and its number
  function fogX(n) { return n >= 30 ? -1 : niche(n + 1).x + 3; }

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
      t: "بلاطة مرسومة بإيد عيّل: راجل بطاقية بيضا وذقن رمادية، بيضحك ضحكة كبيرة. وتحتها بخط عيال مايل: «عم صابر · ١ رمضان»."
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
  var tileC = {};
  function tileImg(d) { if (!tileC[d]) { var c = cv(8, 8); paintTile(Pt(c), 0, 0, d); tileC[d] = c; } return tileC[d]; }

  /* ---------------- lanterns ---------------- */
  function lanternPx(P, x, y, glass) { // 5x12: ring, dome, a band, four panes of coloured glass round the flame, base, finial
    var b0 = BRASS[0], b1 = BRASS[1], b2 = BRASS[2];
    P.p(x + 2, y, b2);
    P.r(x + 1, y + 1, 3, 1, b1); P.r(x, y + 2, 5, 1, b0);
    P.r(x, y + 3, 5, 1, b2);
    P.r(x, y + 4, 5, 5, glass); P.r(x, y + 4, 1, 5, dk(glass, 0.3)); P.r(x + 4, y + 4, 1, 5, dk(glass, 0.3));
    P.r(x + 1, y + 4, 1, 5, lt(glass, 0.3));
    P.r(x + 2, y + 5, 1, 3, "#FFF2B8"); P.p(x + 2, y + 6, "#FFFFFF");
    P.r(x, y + 9, 5, 1, b0); P.r(x + 1, y + 10, 3, 1, b2); P.p(x + 2, y + 11, b1);
  }
  var lanC = {};
  function lanImg(d) { if (!lanC[d]) { var c = cv(5, 12); lanternPx(Pt(c), 0, 0, GLASS[(d * 5 + 1) % GLASS.length]); lanC[d] = c; } return lanC[d]; }
  function glassRgb(d) { return A.rgb(GLASS[(d * 5 + 1) % GLASS.length]).map(function (v) { return Math.round(v * 0.35 + 255 * 0.65); }); }
  function greatLantern(P, x, y, on) { // the hara's big lantern, 13x22, on a chain over the gate
    var br = on ? BRASS[1] : "#5E5040", brm = on ? BRASS[0] : "#4A3E32", brd = on ? BRASS[2] : "#30281F";
    var gl = on ? ["#FFE08A", "#FF9A5A", "#8AD0FF", "#7CE0A0"] : ["#2A2432", "#302838", "#262230", "#2C2834"];
    P.r(x + 6, y, 1, 2, brd); P.r(x + 4, y + 2, 5, 1, brm); P.r(x + 2, y + 3, 9, 1, br); P.r(x + 1, y + 4, 11, 1, brd);
    P.r(x, y + 5, 13, 10, brm);
    P.r(x + 1, y + 6, 3, 8, gl[0]); P.r(x + 5, y + 6, 3, 8, gl[1]); P.r(x + 9, y + 6, 3, 8, gl[2]);
    P.r(x + 1, y + 9, 11, 1, brd); P.p(x + 2, y + 7, gl[3]); P.p(x + 6, y + 11, gl[3]); P.p(x + 10, y + 7, gl[3]);
    if (on) { P.r(x + 6, y + 6, 1, 8, "#FFF2B8"); P.p(x + 2, y + 6, "#FFFFFF"); }
    P.r(x, y + 15, 13, 1, brd); P.r(x + 2, y + 16, 9, 1, br); P.r(x + 4, y + 17, 5, 1, brm); P.r(x + 5, y + 18, 3, 1, brd); P.r(x + 6, y + 19, 1, 3, br);
  }

  /* ---------------- painting the room ---------------- */
  function paintWall(P, R) {
    var x, y, d;
    // the ceiling of the covered lane: old beams over planks
    P.r(0, 5, W, 8, "#2A1E22");
    for (x = 3; x < W; x += 16) { P.r(x, 5, 5, 8, "#4A3226"); P.r(x, 5, 5, 1, "#6A4A34"); P.r(x + 4, 6, 1, 7, "#2E1E18"); }
    P.r(0, 12, W, 1, "#16101A");
    // the wall: old stone in courses, damp low down, nothing the sun has ever touched
    P.r(0, 13, W, WALL - 13, "#8E7A62");
    for (y = 13; y < WALL; y += 5) {
      var off = ((y - 13) / 5) % 2 ? 7 : 0;
      for (x = -off; x < W; x += 14) {
        var bx = Math.max(0, x), bw = Math.min(W, x + 13) - bx;
        if (bw <= 0) continue;
        var sc = mix("#A08A6C", A.pick(R, ["#AA9474", "#968062", "#B09A7A", "#9C8668"]), 0.5);
        P.r(bx, y, bw, 4, sc); P.r(bx, y, bw, 1, lt(sc, 0.14)); if (R() < 0.3) P.p(bx + ((R() * bw) | 0), y + 2, dk(sc, 0.18));
      }
    }
    P.dots(0, 40, W, WALL - 40, ["#7E6C56", "#6E5E4C", "#B8A888"], 260, R);
    // a band painted long ago over the niches, faded: ochre with a red line under it
    P.r(0, 16, W, 4, "#B08C58"); P.r(0, 16, W, 1, "#C8A46C"); P.r(0, 20, W, 1, "#8A3A30");
    for (x = 4; x < W; x += 9) { P.p(x, 18, "#E8D49C"); if (R() < 0.4) P.r(x + 3, 17, 2, 2, "#9A8466"); }
    // the dado
    P.r(0, WALL - 5, W, 5, "#6E5E4E"); P.r(0, WALL - 5, W, 1, "#8E7C66"); P.dots(0, WALL - 4, W, 4, ["#5E5042", "#7E6E5C"], 90, R);
    for (d = 1; d <= 30; d++) paintNiche(P, niche(d));
    paintGate(P, R);
    paintStairs(P);
  }
  function paintNiche(P, n) { // one night's place on the wall: an iron bracket for its lantern, a framed space for its tile, its number
    var x = n.x, cx = n.cx;
    // the bracket: a plate on the wall, a little curled arm, the hook hanging empty
    P.r(cx - 1, 26, 3, 4, "#3A3438"); P.p(cx, 27, "#6A6268");
    P.p(cx - 2, 30, "#3A3438"); P.p(cx + 2, 30, "#3A3438"); P.r(cx - 1, 29, 3, 1, "#4A4448");
    P.p(cx, 31, "#55505A"); P.p(cx, 32, "#76707A");
    // a small pointed hood of lighter stone over the frame
    P.r(cx - 1, TY - 4, 2, 1, "#C8B494"); P.r(cx - 3, TY - 3, 6, 1, "#C8B494"); P.r(cx - 5, TY - 2, 10, 1, "#C8B494"); P.r(x + 1, TY - 1, 12, 1, "#B09C7C");
    P.r(cx - 1, TY - 3, 2, 1, "#E0CEAC");
    // the frame, and the bare plaster waiting inside it
    P.r(x + 1, TY, 12, 12, "#C2AE8C"); P.r(x + 1, TY, 12, 1, "#DCCAA6"); P.r(x + 12, TY, 1, 12, "#8E7A60"); P.r(x + 1, TY + 11, 12, 1, "#7E6A54");
    P.r(x + 2, TY + 1, 10, 10, "#6E6052"); P.r(x + 3, TY + 2, 8, 8, "#7C6E5E"); P.r(x + 3, TY + 2, 8, 1, "#66584A");
    P.r(x + 1, TY + 12, 12, 1, "rgba(30,16,26,0.35)");
    // a small whitewashed plaque for the night's number (written live with R.text)
    P.r(x + 3, 62, 8, 6, "#CFC2A8"); P.r(x + 3, 62, 8, 1, "#E6DCC6"); P.r(x + 3, 67, 8, 1, "#8E7E66"); P.r(x + 10, 62, 1, 6, "#A89A80");
  }
  function paintGate(P, R) {
    var y;
    // the portal: dressed stone, deeper than the wall, a cornice of little teeth over it
    P.r(12, 13, 68, WALL - 13, "#B8A07C");
    for (y = 15; y < WALL; y += 5) P.r(12, y, 68, 1, "#A28A68");
    P.r(10, 13, 72, 4, "#D8C4A0"); P.r(10, 13, 72, 1, "#F0E2C4"); P.r(10, 17, 72, 1, "#8E7458");
    for (var tx = 12; tx < 80; tx += 4) P.r(tx, 18, 2, 2, "#C8B08C");
    P.r(12, 13, 2, WALL - 13, "#D0BC98"); P.r(78, 13, 2, WALL - 13, "#8E7656");
    // the pointed arch, in red and cream stones (ablaq)
    var ax = 24, aw = 44, top = 26;
    for (y = 0; y < 10; y++) {
      var hw = Math.round(Math.sqrt(Math.max(0, 1 - Math.pow((10 - y) / 10, 1.6))) * (aw / 2 + 3));
      P.r(GX - hw, top + y - 3, hw * 2, 1, (y % 2) ? "#C2553A" : "#E8D8B6");
    }
    for (y = 0; y < 10; y++) {
      var hw2 = Math.round(Math.sqrt(Math.max(0, 1 - Math.pow((10 - y) / 10, 1.6))) * (aw / 2));
      P.r(GX - hw2, top + y, hw2 * 2, 1, "#2A1A16");
    }
    // the double door, carved in panels, studded with brass
    var dy = top + 9, dh = WALL - 3 - dy;
    P.r(ax, dy, aw, dh, "#4A2E1E");
    for (var px = ax + 1; px < ax + aw - 1; px += 4) P.r(px, dy, 2, dh, "#5A3A26");
    P.r(GX - 1, top + 2, 2, WALL - 3 - top - 2, "#22140E");
    [[ax + 3, dy + 4], [GX + 3, dy + 4], [ax + 3, dy + 18], [GX + 3, dy + 18]].forEach(function (p) {
      P.r(p[0], p[1], aw / 2 - 6, 11, "#3E2618"); P.r(p[0] + 1, p[1] + 1, aw / 2 - 8, 9, "#5A3A26");
      P.p(p[0] + (aw / 4 - 3), p[1] + 5, "#B8903A"); P.r(p[0] + (aw / 4 - 4), p[1] + 4, 3, 3, "#6A4630"); P.p(p[0] + (aw / 4 - 3), p[1] + 5, "#C8A04A");
    });
    for (y = dy + 1; y < WALL - 4; y += 4) { P.p(ax + 1, y, "#B8903A"); P.p(GX - 3, y, "#B8903A"); P.p(GX + 2, y, "#B8903A"); P.p(ax + aw - 2, y, "#B8903A"); }
    P.el(GX - 6, dy + 15, 4, 4, "#2A2224"); P.el(GX + 2, dy + 15, 4, 4, "#2A2224"); // iron rings
    // a chain across the rings, and an old padlock
    for (var cx = GX - 5; cx <= GX + 4; cx += 2) P.r(cx, dy + 19, 2, 1, cx % 4 ? "#6A6268" : "#8A8288");
    P.r(GX - 2, dy + 20, 4, 4, "#8A6A3A"); P.r(GX - 1, dy + 19, 2, 1, "#6A5A4A"); P.p(GX, dy + 22, "#2A1E18"); P.p(GX - 2, dy + 23, "#A0522D");
    // the threshold, worn in the middle
    P.r(ax - 2, WALL - 3, aw + 4, 3, "#C8B494"); P.r(ax - 2, WALL - 3, aw + 4, 1, "#E0CEAC"); P.r(GX - 8, WALL - 2, 16, 1, "#B4A080");
    // the great lantern, dark, on its chain from the beams
    for (y = 5; y < 10; y++) P.p(GX, y, y % 2 ? "#5A5258" : "#3A3438");
    greatLantern(P, GX - 6, 10, false);
    P.dots(12, 20, 68, WALL - 24, ["#9A8466", "#C8B494"], 60, R);
  }
  function paintStairs(P) {
    var x0 = ST[0], x1 = ST[1], w = x1 - x0;
    // jambs and a flat lintel
    P.r(x0 - 3, 18, 3, WALL - 18, "#C8B494"); P.r(x0 - 3, 18, 1, WALL - 18, "#E0CEAC");
    P.r(x1, 18, 3, WALL - 18, "#9E8A6C"); P.r(x1 + 2, 18, 1, WALL - 18, "#7E6A54");
    P.r(x0 - 3, 16, w + 6, 4, "#D8C4A0"); P.r(x0 - 3, 16, w + 6, 1, "#F0E2C4"); P.r(x0 - 3, 19, w + 6, 1, "#8E7458");
    // the stairs going up and away toward the light: nearer steps lower and darker
    for (var s = 0; s < 8; s++) {
      var yb = WALL - s * 6, k = s / 8, c = mix("#3E3430", "#C8B494", k);
      P.r(x0, yb - 6, w, 6, dk(c, 0.18)); P.r(x0, yb - 6, w, 2, c); P.r(x0, yb - 6, w, 1, lt(c, 0.15));
    }
    P.r(x0, 20, w, 6, "#E8DCC0"); // the top: the hara's light (drawn live over this)
  }
  function paintFloor(P, R) {
    var x, y, h, i;
    // old rounded cobbles, small near the wall and bigger toward you, in the mud-dark between them
    P.r(0, WALL, W, HG - WALL, "#3E3832");
    for (y = WALL + 1, i = 0; y < HG - 6; i++) {
      h = Math.min(6, 2 + ((y - WALL) / 16 | 0));
      for (x = -((i * 5) % 9); x < W;) {
        var w = h + 2 + ((R() * 4) | 0), c = mix("#6E645A", A.pick(R, ["#7A6E60", "#655C52", "#74695C", "#6A6054", "#807462"]), 0.6);
        P.r(x + 1, y, w - 2, h, c); if (h > 2) P.r(x, y + 1, w, h - 2, c);
        P.r(x + 1, y, w - 2, 1, lt(c, 0.16)); if (h > 2) P.r(x + 1, y + h - 1, w - 2, 1, dk(c, 0.14));
        x += w + 1;
      }
      y += h + 1;
    }
    // the path worn smooth down the middle
    P.r(0, WALL + 16, W, 18, "rgba(255,236,200,0.06)"); P.r(0, WALL + 20, W, 10, "rgba(255,236,200,0.04)");
    // the shade at the foot of the wall
    P.r(0, WALL, W, 2, "rgba(20,10,20,0.4)"); P.r(0, WALL + 2, W, 2, "rgba(20,10,20,0.18)");
    // a puddle where the roof leaks
    P.el(292, WALL + 24, 16, 4, "rgba(90,110,140,0.3)"); P.el(295, WALL + 25, 7, 1, "rgba(200,220,240,0.35)");
    // lemon leaves, blown in under the gate from somewhere: you only see them when the light gets there
    for (var i = 0; i < 34; i++) {
      var lx = 18 + ((R() * 150) | 0), ly = WALL + 4 + ((R() * 40) | 0), lc = A.pick(R, ["#9AB84A", "#C8C050", "#7A9A3A", "#B0A048"]);
      if (lx > 120 && R() < 0.6) continue;
      P.r(lx, ly, 2, 1, lc); P.p(lx + (R() < 0.5 ? 2 : -1), ly + (R() < 0.5 ? 1 : -1), dk(lc, 0.2));
    }
    // the mat at the foot of the stairs, from somebody's house
    P.r(ST[0] - 4, WALL + 3, 24, 9, "#7A3A34"); P.r(ST[0] - 3, WALL + 4, 22, 7, "#A8603E");
    for (x = ST[0] - 2; x < ST[1] + 2; x += 3) P.r(x, WALL + 5, 1, 5, "#7A3A34");
  }

  /* ---------------- live: the lit niches, the dark, the light at the top of the stairs ---------------- */
  var bigC = null;
  function drawWall(R) {
    var n = lit(), T = R.T || 0;
    // the hara's light at the top of the stairs
    var sky = { asr: "#FFF2D0", pre: "#FFD09A", maghrib: "#D88A9A", night: "#2C3476", suhoor: "#262C68" }[R.time] || "#FFF2D0";
    R.rect(ST[0], 20, ST[1] - ST[0], 6, sky);
    if (R.time === "night" || R.time === "suhoor") R.rect(ST[0] + 5, 21, 1, 1, "#FFFFFF");
    for (var d = 1; d <= 30; d++) {
      var p = niche(d), on = d <= n;
      if (on) {
        R.rect(p.x + 2, TY + 1, 10, 10, "#2F5FA0"); R.rect(p.x + 2, TY + 1, 10, 1, "#6A9AD8"); R.rect(p.x + 11, TY + 1, 1, 10, "#22467A"); // glazed blue round the drawing
        R.img(tileImg(d), p.x + 3, TY + 2);
        var fl = 0.78 + 0.22 * Math.sin(T * 6.3 + d * 1.7) * Math.sin(T * 3.9 + d);
        R.alpha(0.14 * fl); R.rect(p.x + 1, LY - 2, 12, 18, "#FFE7A0"); R.alpha(0.22 * fl); R.rect(p.x + 4, LY + 2, 7, 9, "#FFE7A0"); R.alpha(1);
        var sw = Math.round(Math.sin(T * 1.1 + d * 0.7) * 0.6);
        R.img(lanImg(d), p.lx + sw, LY);
      }
      R.text(ar(d), p.cx, 65.2, 4.4, on ? "#7A2E22" : "#6E6252", "sans");
    }
    if (n >= 30) {
      if (!bigC) { bigC = cv(13, 22); greatLantern(Pt(bigC), 0, 0, true); }
      R.alpha(0.3); R.rect(GX - 12, 10, 25, 28, "#FFE7A0"); R.alpha(1);
      R.img(bigC, GX - 6, 10);
    }
  }
  // the dark at the end of the lane: solid beyond, a soft edge that breathes, so you can just make out the next
  // empty niches going on into it; something brass at the very end catches a little light now and then
  function drawDark(R) {
    var n = lit();
    if (n >= 30 || R.T == null) return;
    var fx = fogX(n), T = R.T, BAND = 5, STEP = 4, NSTEP = 12;
    for (var y = 0; y < HG; y += BAND) {
      var wob = Math.round(Math.sin(T * 0.55 + y * 0.09) * 3 + Math.sin(T * 0.31 + y * 0.21) * 2);
      var solid = fx - NSTEP * STEP + wob;
      if (solid > 0) { // at the very end it thins a little: you can almost make out something big there
        var thin = Math.min(solid, 92);
        R.alpha(0.88); R.rect(0, y, thin, BAND, "#06040A");
        if (solid > thin) { R.alpha(0.96); R.rect(thin, y, solid - thin, BAND, "#06040A"); }
      }
      for (var i = 0; i < NSTEP; i++) {
        var x = solid + i * STEP;
        if (x + STEP <= 0) continue;
        R.alpha(0.96 * Math.pow(1 - (i + 1) / (NSTEP + 1), 1.3)); R.rect(Math.max(0, x), y, STEP, BAND, "#06040A");
      }
    }
    R.alpha(1);
    var gl = (T * 0.38) % 1; // something brass, far off, catches a little light every few seconds
    if (gl < 0.09) {
      var a = Math.sin(gl / 0.09 * Math.PI);
      R.alpha(a * 0.95); R.rect(GX - 3, 18, 1, 1, "#FFF4C8");
      R.alpha(a * 0.5); R.rect(GX - 5, 18, 5, 1, "#FFE7A0"); R.rect(GX - 3, 16, 1, 5, "#FFE7A0");
      R.alpha(1);
    }
  }

  /* ---------------- the room ---------------- */
  function makeDarb() {
    var n = lit();
    var s = K.shell(W, HG, WALL, { floor: paintFloor, wall: paintWall, noDoor: true, cap: "#1E1418", seed: 30 });
    var lights = [];
    for (var d0 = 1; d0 <= 30; d0++) (function (d) {
      var p = niche(d);
      lights.push({ x: p.cx, y: LY + 8, r: 36, c: glassRgb(d), when: "full", g: 0.85, fl: 2, dyn: function () { return lit() >= d ? [1] : null; } });
      lights.push({ x: p.cx, y: WALL + 12, r: 26, c: glassRgb(d), when: "full", g: 0.1, fl: 2, dyn: function () { return lit() >= d ? [0.8] : null; } }); // its pool on the floor
    })(d0);
    lights.push({ x: GX, y: 22, r: 110, c: [255, 214, 140], when: "full", g: 1, fl: 2, dyn: function () { return lit() >= 30 ? [1] : null; } });
    lights.push({ x: (ST[0] + ST[1]) / 2, y: 40, r: 64, c: [255, 236, 200], when: "day", g: 0.35 });
    lights.push({ x: (ST[0] + ST[1]) / 2, y: 36, r: 34, c: [140, 160, 255], when: "night", g: 0.2 });
    return {
      id: "darb", name: "درب الفوانيس",
      sub: n === 0 ? "ظلمة… لسه محدش علّق فيه فانوس" : n >= 30 ? "الدرب كله منوّر" : "منوّر فيه " + ar(n) + " من ٣٠ فانوس",
      W: W, HGT: HG, ground: s.c, bed: "darbIn", wall: WALL, suhoor: true, zoom: 1.5,
      // a covered lane: dim at noon, dark at night; the lanterns are what light it
      amb: { asr: [104, 92, 104], pre: [100, 84, 94], maghrib: [74, 62, 86], night: [50, 44, 78], suhoor: [46, 40, 74], fajr: [56, 50, 82] },
      props: [
        { k: "bench", x: 400, y: 128, block: [26, 4] }, // in front of the frames of the first week: you find it as the light gets there
        { k: "plantPots", o: { n: 2, seed: 31 }, x: 520, y: 136, block: [14, 4] }
      ],
      fixtures: [{ layer: "wall", draw: drawWall }],
      over: drawDark,
      cats: [{ coat: "black", at: [508, 100], mode: "sleep" }], // the lane's cat, asleep at the foot of the stairs
      walk: [
        [ST[0] + 2, 34, ST[1] - ST[0] - 4, WALL - 30],
        { get r() { var e = edge(lit()); return [e, WALL + 3, W - 8 - e, HG - WALL - 12]; } }
      ],
      lights: lights,
      wins: [],
      exits: [{ r: [ST[0], 30, ST[1] - ST[0], 14], to: "hara", spot: "darb", at: [361, 714, 1] }],
      spawn: { hara: [ST[0] + 9, WALL + 8, 2] },
      lookz: function () {
        var n2 = lit(), e = edge(n2), out = [];
        if (n2 < 30) {
          var nx = niche(n2 + 1);
          out.push({ id: "darbEnd", r: [0, 0, Math.max(4, fogX(n2) - 4), HG], stand: [e + 4, WALL + 16] });
          out.push({ id: "darbNext", r: [nx.x, 20, 14, 48], stand: [nx.cx + 2, WALL + 9] });
        } else out.push({ id: "darbGate", r: [12, 13, 68, WALL - 13], stand: [GX, WALL + 12] });
        for (var d = 1; d <= n2; d++) { var p = niche(d); out.push({ id: "darbTile" + d, r: [p.x, 20, 14, 48], stand: [p.cx, WALL + 9] }); }
        return out;
      },
      people: function () { return []; }
    };
  }
  makeDarb.key = function () { return String(lit()); }; // rebuilt as the lanterns add up
  H.rooms.add("darb", makeDarb, "darb");

  /* ---------------- what you can tap in there ---------------- */
  WD.ACTS = WD.ACTS || {};
  WD.ACTS.darbEnd = function () {
    var n = lit(), me = H.map.me();
    me.emote = { k: "…", t: 0 };
    H.map.talk({ name: "درب الفوانيس", text: H.map.fmt(n === 0
      ? "من هنا ورا، ظلمة كحل. البراويز ماشية جوه الظلمة لحد ما العين ما تشوفش… ومن آخر الدرب حاجة بتلمع كل شوية، ولا {تعرف|تعرفي} إيه هي. بيقولوا اللي ينوّر التلاتين فانوس هو بس اللي هيشوف آخره."
      : "من هنا ورا، ظلمة كحل. مش {شايف|شايفة} حتى إيدك. بيقولوا في آخر الدرب حاجة محدش شافها من سنين، واللي ينوّر التلاتين فانوس هو بس اللي هيشوفها. منوّر لحد دلوقتي: " + ar(n) + " من ٣٠.") });
    return true;
  };
  WD.ACTS.darbNext = function () {
    var d = lit() + 1;
    H.map.talk({ name: "برواز يوم " + ar(d), text: H.map.fmt("البرواز لسه فاضي، والخطّاف اللي فوقه مستني فانوس. بيتعلّق آخر يوم " + ar(d) + " رمضان، فوق صورة حد اتساعد في اليوم ده.") });
    return true;
  };
  WD.ACTS.darbGate = function () {
    H.map.talk({ name: "درب الفوانيس", text: H.map.fmt("آخر الدرب: بوابة خشب قديمة، مسامير نحاس، وجنزير وقفل مصدّي. وفوقها فانوس الحارة الكبير… منوّر بعد سنين.") });
    return true;
  };
  for (var d1 = 1; d1 <= 30; d1++) (function (d) {
    WD.ACTS["darbTile" + d] = function () {
      var t = TILES[d];
      H.map.talk({ name: "فانوس يوم " + ar(d), text: H.map.fmt(t && t.t ? t.t : "بلاطة مرسومة بإيد عيّل: فانوس أحمر على سما زرقا. تحتها: «" + ar(d) + " رمضان».") });
      return true;
    };
  })(d1);

  /* ---------------- on the hara: the arch, the stairs going down under the houses, the glow ---------------- */
  var SX = [348, 374], SY = 723;
  WD.PROPS.push({ k: "arch", o: { w: 30, h: 46, open: 18, c: "#D6BE96" }, x: SX[0] - 2, y: SY, light: "own",
    sign: { dx: 15, dy: -40, t: "درب الفوانيس", h: 5, fg: "#FFE7A0" } });
  WD.SPOTS.darb = { name: "درب الفوانيس", stand: [361, 714], mark: [361, 664], tap: [344, 674, 34, 56] };
  WD.LIGHTS = WD.LIGHTS || [];
  // the more lanterns are lit down there, the more light comes up the stairs at night
  WD.LIGHTS.push({ x: 361, y: 752, r: 30, c: [255, 196, 120], when: "on", g: 0.8, fl: 2, dyn: function () { var n = lit(); return n ? [0.35 + 0.65 * n / 30] : null; } });
  function paintStairwell(G) {
    var P = Pt(G.ground), x0 = SX[0], x1 = SX[1], y0 = SY, y1 = 762, w = x1 - x0;
    // the houses on either side: their roof edges, in the sun
    P.r(x0 - 5, y0, 5, y1 - y0 + 2, "#C8B08A"); P.r(x0 - 5, y0, 5, 2, "#E2D0AC"); P.r(x0 - 1, y0, 1, y1 - y0 + 2, "#8E7658");
    P.r(x1, y0, 5, y1 - y0 + 2, "#C8B08A"); P.r(x1, y0, 5, 2, "#E2D0AC"); P.r(x1, y0, 1, y1 - y0 + 2, "#E8D8B6"); P.r(x1 + 4, y0, 1, y1 - y0 + 2, "#9E8664");
    // the stairs going down, darker as they go
    for (var s = 0; s < 7; s++) {
      var yy = y0 + s * 5, c = mix("#D9C6A2", "#2E2428", s / 7);
      P.r(x0, yy, w, 5, c); P.r(x0, yy, w, 1, lt(c, 0.16)); P.r(x0, yy + 4, w, 1, dk(c, 0.22));
      P.r(x0, yy, 2, 5, "rgba(40,22,46,0.3)");
    }
    // where they go in under the houses
    P.r(x0, y0 + 33, w, y1 - y0 - 33, "#120C14");
    P.r(x0 - 5, y1 - 1, w + 10, 3, "#B8A486"); P.r(x0 - 5, y1 - 1, w + 10, 1, "#D8C8A6"); P.r(x0 - 5, y1 + 2, w + 10, 1, "rgba(40,22,46,0.35)");
  }
  var prevBuilt = WD.onBuilt;
  WD.onBuilt = function (G) { if (prevBuilt) prevBuilt(G); paintStairwell(G); };

  H.darb = {
    TILES: TILES, niche: niche, lit: lit, room: "darb",
    hold: function (n) { hold = n; },   // world.js: keep today's lantern dark until it's lit on screen
    release: function () { hold = null; },
    entry: [ST[0] + 9, WALL + 8], gate: [GX, WALL + 12]
  };
})();
