/* فوانيس الحارة · سهرة السحور: the suhoor nights (walk.html).
   On a suhoor night (time "suhoor", 2–3 AM) Sayed's ful corner becomes خيمة عم سيد: a big khayamiya tent with
   bulbs running to the rooftops, loudspeakers at the door, music and confetti spilling out, Hamo at the door,
   kids with sparklers, the bread boy running hot bread from the oven. Inside: a stage with a band (tabla, riq,
   mizmar) and a tanoura dancer whose skirt spins, lifts over his head and lights up when the lights go down;
   the ful cart serving; a drinks bar; a puppet booth where the aragoz beats the policeman; families on floor
   cushions eating suhoor. Out in the hara the musaharati walks with his drum and calls people by name.
   Everything here only exists at suhoor (times / when: ["suhoor"]). js/map.js runs it. */
(function () {
  "use strict";
  var H = window.HARA = window.HARA || {};
  var A = H.pix, WD = H.world;
  if (!A || !WD || !H.rooms) return;
  var PROPS = A.PROPS, sprite = A.sprite, Pt = A.Pt, rng = A.rng, dk = A.dk, lt = A.lt, SK = A.SKIN;
  var WOOD = A.WOOD, BRASS = A.BRASS, GLASS = A.GLASS;
  var SUHOOR = ["suhoor"];
  var RED = "#C8343A", NAVY = "#2A3F7A", GOLD = "#F2C14A", GREEN = "#2F8A5A", CREAM = "#F2E6C8";
  var SKIRT = ["#E8503F", "#F2C14A", "#3FA86A", "#3E78C2", "#F08A2A", "#B86BE0"];
  var NEON = ["#FF3AA0", "#3AE8FF", "#FFE83A", "#7AFF5A", "#B85AFF", "#FF8A3A"];
  function rnd(a, b) { return a + Math.random() * (b - a); }

  /* ================= the people of the suhoor nights ================= */
  var CAST = {
    mesa: { build: "thin", skin: SK.tan, head: { kind: "turban" }, top: { kind: "robe", c: "#3F5A8A" }, mus: "#E8E2D6", beard: "#E8E2D6", shoes: "#4A3328", drum: true },
    omhamo: { build: "fat", skin: SK.deep, head: { kind: "hijab", c: "#6A4A8A" }, top: { kind: "robe", c: "#2F6A5A" }, apron: "#F1EDE4", shoes: "#3A2A26" },
    tanoura: { build: "thin", skin: SK.tan, hair: { style: "short", c: "#2B1F26" }, head: { kind: "cap", c: "#8A2A34" }, top: { kind: "robe", c: "#F4EFE6" }, mus: "#2B1F26" },
    tablaP: { build: "fat", skin: SK.deep, hair: { style: "short", c: "#1F1619" }, head: { kind: "taqiyah", c: "#F4F1E8" }, top: { kind: "robe", c: "#E8E2D6" }, mus: "#1F1619" },
    riqP: { skin: SK.mid, hair: { style: "curly", c: "#2B1F26" }, top: { kind: "robe", c: "#5E7A9A" }, mus: "#2B1F26" },
    zamarP: { build: "thin", skin: SK.tan, hair: { style: "grey", c: "#9A948E" }, head: { kind: "turban" }, top: { kind: "robe", c: "#8A5A3A" }, beard: "#D8D2C8" },
    ghazl: { skin: SK.tan, hair: { style: "short", c: "#2B1F26" }, head: { kind: "cap", c: "#F48AB8" }, top: { kind: "shirt", c: "#F4EFE6" }, legs: "#3A3550", mus: "#2B1F26", shoes: "#2A2224" },
    breadboy: { kid: true, skin: SK.mid, hair: { style: "short", c: "#2B1F26" }, head: { kind: "cap", c: "#F4F1E8" }, top: { kind: "tee", c: "#F1EDE4" }, legs: "#5A5A6A", shoes: "#2A2224" },
    bilya: { kid: true, skin: SK.deep, hair: { style: "curly", c: "#1F1619" }, top: { kind: "tee", c: "#3E78C2" }, legs: "#2A2234", shoes: "#F2F0EA" },
    k7: { kid: true, skin: SK.tan, hair: { style: "braids", c: "#3A2418" }, top: { kind: "dress", c: "#4F97E8" }, shoes: "#F2F0EA" },
    k8: { kid: true, skin: SK.fair, hair: { style: "short", c: "#5A3A28" }, top: { kind: "tee", c: "#E8503F" }, legs: "#2F4A7A", shoes: "#F2F0EA" },
    // the tent: the singer, the photo family, kids on the floor, the people at the fourth table (gorilla: drawn by hand)
    munshid: { build: "fat", skin: SK.tan, hair: { style: "grey", c: "#9A948E" }, head: { kind: "taqiyah", c: "#F4F1E8" }, top: { kind: "robe", c: "#2F5D8A" }, mus: "#D8D2C8", beard: "#D8D2C8" },
    gorilla: { build: "fat", skin: SK.deep, hair: { style: "short", c: "#1A1518" }, top: { kind: "robe", c: "#2B2428" } },
    w8: { skin: SK.mid, head: { kind: "hijab", c: "#E86AA0" }, top: { kind: "robe", c: "#2F6A5A" } },
    w9: { skin: SK.fair, hair: { style: "short", c: "#3A2418" }, top: { kind: "robe", c: "#8A3A5A" } },
    m9: { build: "thin", skin: SK.fair, hair: { style: "curly", c: "#2B1F26" }, top: { kind: "shirt", c: "#C8443A" }, legs: "#2A3550", shoes: "#F2F0EA" },
    m10: { skin: SK.deep, hair: { style: "grey", c: "#8A847E" }, top: { kind: "shirt", c: "#6A8A4A" }, legs: "#3A3A48", mus: "#D8D2C8" },
    k9: { kid: true, skin: SK.mid, hair: { style: "braids", c: "#2B1F26" }, top: { kind: "dress", c: "#F48AB8" }, shoes: "#F2F0EA" },
    k10: { kid: true, skin: SK.mid, hair: { style: "short", c: "#2B1F26" }, top: { kind: "tee", c: "#3FA86A" }, legs: "#2F4A7A", shoes: "#F2F0EA" },
    k11: { kid: true, skin: SK.tan, hair: { style: "curly", c: "#3A2418" }, top: { kind: "dress", c: "#F2C14A" }, shoes: "#E8503F" },
    k12: { kid: true, skin: SK.deep, hair: { style: "short", c: "#1F1619" }, top: { kind: "tee", c: "#7A5AC8" }, legs: "#2A2234", shoes: "#F2F0EA" },
    k13: { kid: true, skin: SK.fair, hair: { style: "braids", c: "#5A3A28" }, top: { kind: "dress", c: "#B86BE0" }, shoes: "#F2F0EA" },
    k14: { kid: true, skin: SK.fair, hair: { style: "short", c: "#3A2418" }, top: { kind: "tee", c: "#4F97E8" }, legs: "#3A3A48", shoes: "#F2F0EA" }
  };
  Object.keys(CAST).forEach(function (k) { if (!WD.CAST[k]) WD.CAST[k] = CAST[k]; });

  /* ================= the tent, from outside ================= */
  // The front wall is khayamiya panels, the roof is striped canvas seen from above, a scalloped valance between
  // them. The doorway is left open: js/map.js paints the inside through it (under), then the bulbs (anim).
  function panelArt(P, x, y, w, h, ground, R) {
    P.r(x, y, w, h, ground);
    P.r(x, y, w, 1, GOLD); P.r(x, y + h - 1, w, 1, GOLD); P.r(x, y, 1, h, GOLD); P.r(x + w - 1, y, 1, h, GOLD);
    var cx = x + (w >> 1), cy = y + (h >> 1), other = ground === RED ? NAVY : RED;
    // an eight-point star medallion, then corner triangles
    for (var r = -5; r <= 5; r++) { var hw = 5 - Math.abs(r); P.r(cx - hw, cy + r, hw * 2 + 1, 1, GOLD); }
    for (var r2 = -3; r2 <= 3; r2++) { var hw2 = 3 - Math.abs(r2); P.r(cx - hw2, cy + r2, hw2 * 2 + 1, 1, other); }
    P.r(cx - 4, cy - 4, 9, 1, GREEN); P.r(cx - 4, cy + 4, 9, 1, GREEN); P.p(cx, cy, CREAM);
    [[x + 2, y + 2, 1], [x + w - 3, y + 2, -1]].forEach(function (c) { for (var i = 0; i < 3; i++) P.r(c[2] > 0 ? c[0] : c[0] - (2 - i), c[1] + i, 3 - i, 1, CREAM); });
    [[x + 2, y + h - 3, 1], [x + w - 3, y + h - 3, -1]].forEach(function (c) { for (var i = 0; i < 3; i++) P.r(c[2] > 0 ? c[0] : c[0] - (2 - i), c[1] - i, 3 - i, 1, CREAM); });
    if (R) P.dots(x + 1, y + 1, w - 2, h - 2, [dk(ground, 0.12)], (w * h / 14) | 0, R);
  }
  // 124 x 120: a big marquee with three striped peaks (the tall one in the middle carries the lantern), a wide roof,
  // seven khayamiya panels across the front and a tall doorway. js/map.js paints the inside through it (under).
  var OW = 124, OH = 120, OC = 62;
  PROPS.sahraTent = function () {
    var c = sprite(OW, OH, function (P) {
      var R = rng(27), x, y, i;
      // a peak: canvas stripes running down from its point, the left side lit, the right in shade
      function peak(cx, top, bot, hw) {
        for (y = top; y <= bot; y++) {
          var t = (y - top) / (bot - top), w = Math.round(1 + hw * t);
          for (x = cx - w; x <= cx + w; x++) {
            var u = (x - cx) / (w + 0.5), col = Math.floor(u * 3.2 + 100) % 2 ? RED : CREAM;
            P.p(x, y, u < -0.55 ? lt(col, 0.12) : u > 0.55 ? dk(col, 0.14) : col);
          }
        }
      }
      peak(24, 32, 47, 17); peak(100, 32, 47, 17);
      // a flag on each side peak
      [24, 100].forEach(function (fx, k) { P.r(fx, 22, 1, 11, WOOD[3]); for (var r = 0; r < 4; r++) P.r(fx + 1, 22 + r, 5 - r, 1, k ? "#3FA86A" : "#E8503F"); P.p(fx, 21, BRASS[1]); });
      peak(OC, 24, 47, 30);
      // the main roof: stripes fanning out from the ridge, lighter near the top
      for (y = 46; y <= 74; y++) {
        var t = (y - 46) / 28, xl = Math.round(9 - 7 * t), xr = Math.round(114 + 7 * t), sw = 6 + 2 * t;
        for (x = xl; x <= xr; x++) {
          var idx = Math.floor((x - OC) / sw + 100), col = idx % 2 ? RED : CREAM;
          P.p(x, y, t < 0.2 ? lt(col, 0.12) : t > 0.75 ? dk(col, 0.1) : col);
        }
      }
      P.r(9, 45, 106, 2, "#8C2E28"); P.r(11, 45, 102, 1, "#B5473B"); // the ridge
      // the valance: a gold band, then scalloped tabs in four colours with tassels
      P.r(1, 73, 122, 3, GOLD); P.r(1, 73, 122, 1, lt(GOLD, 0.4));
      var tabs = [RED, NAVY, GREEN, GOLD];
      for (x = 1, i = 0; x < 123; x += 6, i++) { P.el(x, 72, 6, 10, tabs[i % 4]); P.p(x + 2, 77, lt(tabs[i % 4], 0.4)); P.p(x + 3, 82, GOLD); }
      // the front wall: seven khayamiya panels between the poles
      for (i = 0; i < 7; i++) panelArt(P, 6 + i * 16, 80, 16, 36, i % 2 ? NAVY : RED, R);
      P.r(4, 79, 116, 2, CREAM); for (x = 5, i = 0; x < 119; x += 3, i++) P.p(x, 79, i % 2 ? RED : GREEN);
      // the doorway, tall, its curtains pulled back and tied with gold rope
      P.el(50, 82, 25, 14, "#E0884A"); P.r(50, 89, 25, 27, "#E0884A");
      P.r(46, 81, 5, 35, RED); P.r(50, 81, 1, 35, GOLD); P.r(74, 81, 5, 35, RED); P.r(74, 81, 1, 35, GOLD);
      P.r(45, 99, 7, 1, GOLD); P.p(45, 100, GOLD); P.r(73, 99, 7, 1, GOLD); P.p(79, 100, GOLD);
      P.el(47, 78, 31, 7, GOLD); P.el(48, 78, 29, 5, RED); P.p(OC, 79, GOLD); // the arch over it
      // the corner poles, a brass knob and a pennant on each
      [[0, 1], [121, -1]].forEach(function (p) {
        P.r(p[0], 38, 3, 78, WOOD[2]); P.r(p[0] + (p[1] > 0 ? 0 : 2), 38, 1, 78, WOOD[1]);
        P.el(p[0], 35, 3, 3, BRASS[1]);
        for (var r = 0; r < 5; r++) P.r(p[1] > 0 ? p[0] + 3 : p[0] - (5 - r), 30 + r, 5 - r, 1, r % 2 ? GOLD : "#E8503F");
        P.r(p[0] + 1, 28, 1, 8, WOOD[3]);
      });
      // two big loudspeakers either side of the door, on stands (every Egyptian party has them)
      [32, 84].forEach(function (sx) {
        P.r(sx, 88, 9, 22, "#2A2630"); P.r(sx, 88, 9, 1, "#4A4650"); P.r(sx + 8, 89, 1, 21, "#1A1620");
        P.el(sx + 1, 90, 7, 7, "#5A5560"); P.el(sx + 2, 91, 5, 5, "#3A3640"); P.p(sx + 4, 93, "#8A8590");
        P.el(sx + 1, 99, 7, 9, "#5A5560"); P.el(sx + 2, 100, 5, 7, "#3A3640"); P.p(sx + 4, 103, "#8A8590");
        P.r(sx + 3, 110, 3, 6, "#3A3640"); P.r(sx + 1, 115, 7, 1, "#2A2630");
      });
      // lanterns hang from the valance
      A.fanousBig(P, 10, 82, GLASS[0]); A.fanousBig(P, 21, 84, GLASS[3]); A.fanousBig(P, 96, 84, GLASS[1]); A.fanousBig(P, 107, 82, GLASS[2]);
      [13, 24, 99, 110].forEach(function (lx, k) { P.r(lx, k % 3 ? 80 : 80, 1, k % 3 ? 4 : 2, BRASS[2]); });
      // the sign over the door, framed in gold (the words are drawn by js/map.js)
      P.r(30, 50, 64, 18, GOLD); P.r(31, 51, 62, 16, "#1F4A3A"); P.r(31, 51, 62, 1, "#2F6A52");
      P.r(35, 68, 1, 5, WOOD[3]); P.r(88, 68, 1, 5, WOOD[3]);
      // the big lantern on the middle peak, a crescent on top
      P.map(OC - 3, 0, ["..yy....", ".y......", "y.......", "y.......", ".y......", "..yy...."], { y: GOLD });
      P.r(OC + 1, 4, 1, 2, BRASS[2]);
      P.el(OC - 5, 5, 11, 5, BRASS[0]); P.el(OC - 4, 5, 7, 3, BRASS[1]);
      P.r(OC - 6, 9, 13, 2, BRASS[2]);
      for (i = 0; i < 4; i++) { var gc = [GLASS[3], GLASS[0], GLASS[1], GLASS[4]][i]; P.r(OC - 5 + i * 3, 11, 3, 8, gc); P.r(OC - 5 + i * 3, 11, 1, 8, lt(gc, 0.45)); P.p(OC - 4 + i * 3, 14, lt(gc, 0.75)); }
      P.r(OC - 6, 11, 1, 8, BRASS[2]); P.r(OC + 6, 11, 1, 8, BRASS[2]); for (i = OC - 3; i < OC + 6; i += 3) P.r(i, 11, 1, 8, BRASS[0]);
      P.r(OC - 6, 19, 13, 2, BRASS[2]); P.r(OC - 4, 21, 9, 2, BRASS[0]); P.r(OC - 1, 23, 3, 2, BRASS[2]);
      // pennant ropes from the lantern down to the corner poles, and from the side flags
      [[OC, 25, 3, 31, 6], [OC, 25, 121, 31, 6], [24, 23, 2, 30, 3], [100, 23, 121, 30, 3]].forEach(function (e) {
        for (var k = 0; k <= 22; k++) {
          var tt = k / 22, px = Math.round(e[0] + (e[2] - e[0]) * tt), py = Math.round(e[1] + (e[3] - e[1]) * tt + e[4] * Math.sin(tt * Math.PI));
          P.p(px, py, "#5A4030");
          if (k % 3 === 1 && k < 22) { var fc = ["#E8503F", GOLD, "#4CBF73", "#4F97E8", "#F4EFE4"][k % 5]; P.r(px - 1, py + 1, 3, 1, fc); P.p(px, py + 2, fc); }
        }
      });
      // a red carpet out of the door
      P.r(52, 114, 21, 6, "#B8343A"); P.r(52, 114, 21, 1, "#D8545A"); P.r(52, 114, 1, 6, GOLD); P.r(72, 114, 1, 6, GOLD);
    }, [0, 111, OW, 9, 0.28]);
    // cut the doorway open, then sit a few people inside it, their backs to you
    var g = c.getContext("2d");
    g.clearRect(51, 88, 23, 26);
    var P2 = Pt(c);
    [[52, 109, "#3A1A24"], [58, 110, "#2E1620"], [65, 109, "#3A1A24"], [70, 110, "#2E1620"]].forEach(function (s) { P2.r(s[0], s[1], 4, 5, s[2]); P2.r(s[0] + 1, s[1] - 2, 2, 2, s[2]); });
    return c;
  };
  // what you see through the doorway: a warm glow, a coloured stage light, a tanoura spinning far inside,
  // and something big and furry bobbing beside it
  function tentDoor(R, x0, top) {
    var t = R.T, x = x0 + 51, y = top + 88, i;
    for (i = 0; i < 26; i++) R.rect(x, y + i, 23, 1, i < 7 ? "#7A3A3A" : i < 15 ? "#B85A3A" : "#E8904A");
    R.alpha(0.35); R.rect(x, y, 23, 26, ["#FF4A7A", "#4AA8FF", "#FFD24A", "#5AFF9A"][((t * 1.2) | 0) % 4]); R.alpha(1);
    var dx = x0 + 58, fy = top + 108, spin = t * 14, lift = ((t / 6) | 0) % 3 === 2;
    R.rect(dx - 1, fy - 16, 2, 3, "#8A2A34"); R.rect(dx - 1, fy - 13, 2, 2, "#C89070");
    R.rect(dx - 2, fy - 11, 4, 4, "#F4EFE6"); R.rect(dx - 3, fy - 13, 1, 3, "#C89070"); R.rect(dx + 2, fy - 13, 1, 3, "#C89070");
    for (var r = 0; r < 6; r++) {
      var hw = 2 + r;
      for (var cx = -hw; cx <= hw; cx++) R.rect(dx + cx, fy - 7 + r, 1, 1, SKIRT[(((cx + hw) >> 1) + (spin | 0)) % SKIRT.length]);
    }
    if (lift) for (var cx2 = -5; cx2 <= 5; cx2++) R.rect(dx + cx2, fy - 19, 1, 1, SKIRT[((cx2 + 5 + (spin | 0)) >> 1) % SKIRT.length]);
    // the gorilla: head and big shoulders, arms going up and down on the beat
    var gx = x0 + 69, gy = top + 103 + (((t / 0.278) | 0) % 2), up = ((t / 0.556) | 0) % 2;
    R.rect(gx - 4, gy - 4, 9, 7, "#2B2428"); R.rect(gx - 2, gy - 9, 5, 5, "#2B2428"); R.rect(gx - 1, gy - 7, 3, 2, "#8E8088");
    R.rect(gx - 6, up ? gy - 12 : gy - 3, 2, up ? 9 : 6, "#2B2428"); R.rect(gx + 5, up ? gy - 3 : gy - 12, 2, up ? 6 : 9, "#2B2428");
  }
  // the bulbs round the sign chase each other
  function tentBulbs(R, x0, top) {
    var t = (R.T * 9) | 0, n = 0, x, y;
    function bulb(px, py) { R.rect(px, py, 1, 1, (n++ + t) % 3 === 0 ? "#FFF6C0" : "#C8963E"); }
    for (x = x0 + 30; x < x0 + 94; x += 3) bulb(x, top + 49);
    for (y = top + 52; y < top + 68; y += 3) bulb(x0 + 94, y);
    for (x = x0 + 93; x > x0 + 29; x -= 3) bulb(x, top + 68);
    for (y = top + 66; y > top + 50; y -= 3) bulb(x0 + 29, y);
    // and a row of bulbs along the valance
    for (x = x0 + 3; x < x0 + 121; x += 4) R.rect(x, top + 76, 1, 1, ((x >> 2) + t) % 4 === 0 ? "#FFF6C0" : "#E8A040");
  }
  function cycle(cols, speed) { return function (T) { return [1, cols[((T * speed) | 0) % cols.length]]; }; }

  WD.PROPS.push({
    k: "sahraTent", x: 0, y: 532, block: [122, 46], times: SUHOOR, id: "tent",
    under: tentDoor, anim: tentBulbs,
    sign: { dx: OC, dy: -57, t: "خيمة عم سيد", h: 9, fg: "#FFE08A" },
    notes: [OC, -84, 40], confetti: [OC, -104],
    lights: [
      [OC, -20, [255, 176, 110], 84, { fl: 1, g: 0.45 }],
      [OC, -16, [255, 120, 160], 46, { g: 0.5, dyn: cycle([[255, 80, 130], [80, 160, 255], [255, 210, 80], [90, 255, 150]], 1.2) }],
      [OC, -104, [255, 214, 120], 46, { g: 0.95 }],
      [24, -90, [255, 190, 120], 22, { g: 0.7 }], [100, -90, [255, 190, 120], 22, { g: 0.7 }],
      [14, -34, [232, 80, 63], 20], [110, -34, [79, 151, 232], 20],
      [OC, -58, [255, 226, 150], 38, { g: 0.7, fl: 2 }]
    ]
  });
  // the cotton-candy pole: a stand, and pink bags tied all the way up
  PROPS.candyPole = function () {
    return sprite(16, 40, function (P) {
      P.r(7, 10, 1, 27, "#C9A46A"); P.r(8, 10, 1, 27, "#9C7A48");
      P.r(3, 36, 10, 2, WOOD[2]); P.r(6, 34, 4, 2, WOOD[3]);
      [[1, 2], [7, 0], [3, 7], [9, 6], [5, 12], [0, 13], [10, 12], [4, 18]].forEach(function (b, i) {
        P.el(b[0], b[1], 6, 7, i % 3 ? "#F7A8C8" : i % 2 ? "#F48AB8" : "#C8A8F0"); P.p(b[0] + 2, b[1] + 1, "#FFF0F6"); P.p(b[0] + 3, b[1] + 6, "#F2F0EA");
      });
    }, [3, 36, 10, 4, 0.25]);
  };
  WD.PROPS.push({ k: "candyPole", x: 150, y: 540, block: [6, 3], times: SUHOOR });
  // bulbs from the tent's lantern to the roofs around, and lanterns across the lane
  WD.STRINGS.push(
    { k: "bulbs", x0: OC, y0: 430, x1: 0, y1: 402, sag: 8, times: SUHOOR },
    { k: "bulbs", x0: OC, y0: 430, x1: 112, y1: 404, sag: 8, times: SUHOOR },
    { k: "bulbs", x0: OC, y0: 432, x1: 190, y1: 428, sag: 14, times: SUHOOR },
    { k: "lanterns", x0: 122, y0: 488, x1: 192, y1: 470, sag: 8, times: SUHOOR }
  );
  WD.SPOTS.tent = { name: "خيمة عم سيد", stand: [OC, 540], mark: [OC, 418], tap: [0, 420, OW, 112], times: SUHOOR };

  /* ================= the hara at suhoor ================= */
  WD.EXTRAS.push(
    { cast: "hamo", name: "حمو", at: [80, 541, 0], times: SUHOOR, say: [
      "«{اتفضل|اتفضلي}! الخيمة نوّرت! جوّه تنورة وأراجوز، وأبويا عامل فول يكفّي الحارة كلها.»",
      "«أبويا قال: اللي يدخل الخيمة ما يخرجش غير شبعان. وأنا مسؤول عن التنفيذ.»",
      "«أنا البوّاب الليلة. ما بدخّلش غير اللي بيضحك… خلاص {ادخل|ادخلي}، {ضحكت|ضحكتي}!»"] },
    { cast: "ghazl", name: "عم سعيد بتاع غزل البنات", at: [138, 532, 2], times: SUHOOR, say: [
      "«غزل البنات! بلون الفانوس وطعم العيد!»",
      "«العيال بياكلوه، والكبار بيقولوا \"ده للعيال\"… وبعدين بياكلوه.»"] },
    { cast: "k1", name: "زياد", at: [126, 545, 0], dance: true, times: SUHOOR, say: ["«الطبلة دي بتشد رجلي لوحدها!»"] },
    { cast: "k3", name: "عمر", at: [170, 547, 0], sparkle: true, times: SUHOOR, say: ["«ده شمروخ! بابا ولّعهولي، وقال ما أقربش من القماش.»"] },
    { cast: "w6", name: "أم سامح", at: [190, 531, 2], times: SUHOOR, say: ["«سلمى صحّتني الساعة اتنين: \"ماما الخيمة! الخيمة!\"… أهو صحينا.»"] },
    { cast: "k6", name: "سلمى", at: [180, 537, 2], times: SUHOOR, say: ["«أنا لابسة جزمة العيد! ماما قالت الليلة بس.»"] },
    { cast: "breadboy", name: "شادي صبي الفرن", at: [292, 522, 2], hold: "breadBoard", loop: [[90, 545, 2], [292, 522, 1]], pause: [1.5, 3], speed: 0.62, times: SUHOOR, say: [
      "«أول خبزة طالعة من الفرن رايحة على خيمة سيد على طول!»",
      "«عم حسن قال: العيش يوصل الخيمة سخن، وإلا ما {ترجعش|ترجعيش}… قصدي ما أرجعش.»"] },
    { cast: "m6", name: "عم رمضان", at: [172, 512, 2], times: SUHOOR, say: ["«قلت أتسحر وأنام… لقيت نفسي واقف قدام الخيمة.»", "«الساعة تلاتة ونص والحارة صاحية كأنها الظهر.»"] }
  );
  // the musaharati's round: where he stops, and the name he calls up at the windows there
  WD.MESA = {
    cast: "mesa", name: "عم زينهم المسحراتي",
    off: function (day) { return day === 2; }, // Day 2's suhoor is the story's: it walks him through the lane itself
    say: [
      "«تلاتين سنة بلف الحارة دي بالطبلة. عارف اسم كل عيل فيها… حتى {إنت|إنتي}!»",
      "«الطبلة دي ورثتها من أبويا. ولا ليلة نامت قبل الفجر.»",
      "«الناس فاكرة المسحراتي بيصحّي الناس. لأ… أنا بفكّرهم إنهم مش لوحدهم.»"],
    kids: [{ cast: "k2+l", name: "جنى", say: ["«إحنا ماشيين ورا عم زينهم لحد الفجر!»"] }, { cast: "k8+l", name: "آدم", say: ["«عم زينهم قال اسمي! {سمعته|سمعتيه}؟»"] }],
    route: [
      [128, 532, "«يا سيد! خلّيلي طبق فول… وخبّيه من حمو!»"],
      [270, 540, "«يا عم حسن! الفرن صاحي قبلي الليلة!»"],
      [250, 640, "«يا ولاد الحارة… اللي صاحي يقول رمضان كريم!»"],
      [160, 690, "«اصحى يا نايم وحّد الدايم… {اصحى|اصحي} يا {name}!»"],      // under our window
      [128, 690, "«يا حاجة نعمات… اصحي يا ست الكل! الزرع سهران معاكي!»"],      // under her balcony, over our door
      // Om Youssef's window: her kids are small and sleep through suhoor (he walks on quietly); from Youssef's first
      // fast on Day 2 (episodes/w02.js) he calls him every night, the fasting one first
      [46, 690, function (day) { return day >= 3 ? "«يا يوسف! يا صايم! اصحى يا بطل… ويا نورة، صحّي أخوكي!»" : ""; }],
      [370, 600, "«رمضان كريم يا حارة… والله أكرم!»"],
      [440, 690, "«يا عم صابر… اصحى يا أطيب قلب في الحارة!»"],
      [470, 500, "«يا أهل القهوة… السحور قبل الدور الجاي!»"],
      [380, 420, "«اصحى يا نايم… وحّد الدايم!»"],
      [300, 330, "«السحور يا عباد الله… السحور!»"],
      [206, 430, "«اصحى يا نايم… وحّد الرزّاق!»"]
    ]
  };
  // the places say what's different at suhoor (each list is read from the top: suhoor first)
  function before(id, line) { WD.LOOK[id] = [line].concat(WD.LOOK[id] || []); }
  before("bakery", { when: "suhoor", t: "الفرن ولّع تاني الساعة اتنين. أول خبزة للسحور طالعة، وريحتها صحّت الحارة." });
  before("cafe", { when: "suhoor", t: "القهوة لسه صاحية: دور طاولة أخير قبل السحور، والراديو شغّال قرآن." });
  before("home", { when: "suhoor", t: "ماما بتنادي من الشباك: السحور جاهز! فول وبيض وجبنة وزبادي." });
  before("steps", { when: "suhoor", t: "الجامع منوّر. فاضل ساعة على الفجر، والشيخ بيقرا." });
  before("mosque", { when: "suhoor", t: "الجامع منوّر. فاضل ساعة على الفجر، والشيخ بيقرا." });
  // fajr: the end of suhoor (the same lists), so these come first
  before("home", { when: "fajr", t: "شباك بيتنا منوّر. ماما صاحية بتصلّي الفجر." });
  before("steps", { when: "fajr", t: "الفجر أذّن، والناس داخلة الجامع تصلّي." });
  before("mosque", { when: "fajr", t: "الفجر أذّن، والناس داخلة الجامع تصلّي." });
  before("cafe", { when: "fajr", t: "القهوة بتقفل. الكراسي بتتلم، والراديو لسه شغّال قرآن." });
  before("bakery", { when: "fajr", t: "الفرن قفل بعد السحور. عم حسن روّح ينام ساعتين." });
  before("square", { when: "suhoor", t: "المائدة فاضية، بس الفوانيس لسه منوّرة. الحارة كلها عند خيمة سيد." });
  WD.LOOK.tanoura = [{ t: "مدحت ورأفت بيلفّوا من نص ساعة ولسه ما وقفوش، واحد يمين وواحد شمال. التنورة تقيلة سبعة كيلو، وكل طبقة لونها غير التانية." }];
  WD.LOOK.photo = [{ t: "هلال خشب كبير متدهن ذهب، ومتعلق فيه فانوس. كل عيلة بتقف قدامه وتتصور، وتبعت الصورة للي مسافر السنة دي." }];
  WD.LOOK.aragoz = [{ t: "الأراجوز! بيضرب الشاويش بالعصاية، والعيال بيموتوا من الضحك. صوته بيطلع من أمانة صغيرة في بُق اللاعب ورا الستارة." }];
  WD.LOOK.drinks = [{ t: "سوبيا بيضا، تمر هندي، عرقسوس، وكركديه. التلج بيخبط في الإزاز." }];

  /* ================= the tent, inside ================= */
  // 360 x 300, wider and deeper than the screen: you come in at the door at the bottom, walk up between four tables
  // to the dance floor and the stage. The ful cart and the aragoz down the left, the drinks bar and the photo
  // crescent down the right. On the stage: two tanoura dancers turning against each other, the band, the singer.
  // On the floor: the gorilla, dancing his way round. Stand still on the floor and you dance too.
  // The story can stop the music for the night's last call: ["prop", "hush", 1] (episodes/w02.js).
  var TW = 360, TH = 300, WALL = 64, MID = 180;
  var FLOOR = [100, 112, 160, 50]; // the dance floor in front of the stage
  var C = 40, S = { t0: null, last: "", cn: 1, abCyc: -1, gMove: "", danced: 0, flash: -1 }; // the show runs on a 40-second loop from when you walk in
  function phase(T) {
    if (S.t0 == null) return { k: "spin", t: 0 };
    var t = (T - S.t0) % C;
    return t < 14 ? { k: "spin", t: t } : t < 22 ? { k: "lift", t: t - 14 } : t < 34 ? { k: "led", t: t - 22 } : { k: "bow", t: t - 34 };
  }
  function hushed(R) { return !!(R && R.st && R.st.hush); }
  function onFloor(x, y) { return x > FLOOR[0] && x < FLOOR[0] + FLOOR[2] && y > FLOOR[1] && y < FLOOR[1] + FLOOR[3]; }
  function oval(R, cx, cy, rx, ry, col) { for (var dy = -ry; dy <= ry; dy++) { var w = Math.round(rx * Math.sqrt(1 - (dy * dy) / (ry * ry))); R.rect(cx - w, cy + dy, w * 2 + 1, 1, col); } }

  // a big hanging lantern, for over everyone's heads
  var bigFanous = sprite(15, 26, function (P) {
    P.map(5, 0, [".yy..", "y....", "y....", ".yy.."], { y: GOLD });
    P.r(7, 3, 1, 2, BRASS[2]);
    P.el(2, 4, 11, 6, BRASS[0]); P.el(3, 4, 7, 4, BRASS[1]);
    P.r(1, 9, 13, 2, BRASS[2]);
    for (var i = 0; i < 4; i++) { var gc = [GLASS[0], GLASS[3], GLASS[1], GLASS[2]][i]; P.r(2 + i * 3, 11, 3, 9, gc); P.r(2 + i * 3, 11, 1, 9, lt(gc, 0.45)); P.p(3 + i * 3, 14, lt(gc, 0.8)); P.p(3 + i * 3, 18, dk(gc, 0.2)); }
    P.r(1, 11, 1, 9, BRASS[2]); P.r(13, 11, 1, 9, BRASS[2]); for (var j = 4; j < 13; j += 3) P.r(j, 11, 1, 9, BRASS[0]);
    P.r(1, 15, 13, 1, BRASS[0]);
    P.r(1, 20, 13, 2, BRASS[2]); P.r(3, 22, 9, 2, BRASS[0]); P.r(6, 24, 3, 2, BRASS[2]);
  });

  // the low tables of suhoor: ful, eggs, white cheese with tomato, yoghurt, pickles, bread, tea
  PROPS.suhoorTabliya = function () {
    return sprite(32, 16, function (P) {
      P.el(1, 2, 30, 10, "#B8862E"); P.el(2, 2, 28, 8, "#E0B050"); P.el(5, 3, 22, 5, "#EAC064");
      P.r(5, 11, 2, 4, WOOD[2]); P.r(25, 11, 2, 4, WOOD[2]); P.r(15, 11, 2, 4, WOOD[3]);
      P.el(4, 3, 8, 5, "#F4EFE4"); P.el(5, 4, 6, 3, "#8A4E26"); P.p(7, 4, "#E8B040"); P.p(8, 5, "#6EBE58"); // ful with oil and parsley
      P.el(13, 2, 6, 4, "#F4EFE4"); P.el(14, 3, 2, 2, "#F2C14A"); P.el(16, 3, 2, 2, "#F2C14A"); // eggs
      P.r(20, 3, 6, 3, "#F4EFE4"); P.r(21, 3, 2, 2, "#FFFFFF"); P.p(24, 4, "#E8503F"); P.p(23, 3, "#E8503F"); // cheese and tomato
      P.el(9, 7, 6, 4, "#D9A25E"); P.p(11, 7, "#F0C888"); P.el(17, 7, 6, 4, "#E0AE6A"); // bread
      P.el(23, 7, 5, 3, "#F4EFE4"); P.r(24, 7, 3, 1, "#FFFFFF"); // yoghurt
      P.p(5, 8, "#F08A2A"); P.p(6, 9, "#F08A2A"); P.p(7, 8, "#6EBE58"); // pickles
      P.r(27, 3, 2, 3, "#E8F2F4"); P.r(27, 4, 2, 2, "#B8452A"); P.r(2, 6, 2, 3, "#E8F2F4"); P.r(2, 7, 2, 2, "#B8452A"); // tea glasses
    }, [0, 12, 32, 4, 0.25]);
  };
  // the drinks bar: big glass jugs of sobia, tamarind, licorice and karkadeh, ice, cups, a brass licorice jug
  PROPS.drinksBar = function () {
    return sprite(48, 32, function (P) {
      var R = rng(3);
      P.r(1, 16, 46, 4, "#B88A5A"); P.r(1, 16, 46, 1, "#D9AA70");
      P.r(1, 20, 46, 9, RED);
      for (var k = 1; k < 47; k += 8) { P.r(k, 21, 8, 7, (k / 8 | 0) % 2 ? NAVY : RED); P.el(k + 2, 22, 4, 4, GOLD); P.p(k + 3, 23, CREAM); }
      P.r(1, 20, 46, 1, GOLD); P.r(1, 28, 46, 1, "#8C2E28"); for (var f = 2; f < 46; f += 3) P.p(f, 29, GOLD);
      [["#F4EEE0", "#FFFFFF"], ["#6A3A1E", "#8A5A30"], ["#2A1A14", "#4A3024"], ["#B8203A", "#E8506A"]].forEach(function (d, i) {
        var x = 3 + i * 9;
        P.r(x, 4, 7, 12, "#D8ECF0"); P.r(x + 1, 6, 5, 9, d[0]); P.r(x + 1, 6, 1, 9, d[1]); P.r(x, 3, 7, 1, "#B8D0D8"); P.p(x + 5, 5, "#FFFFFF");
        P.p(x + 2, 7, "#E8F8FF"); P.p(x + 4, 9, "#E8F8FF"); // ice
      });
      // the brass licorice jug with its long spout
      P.el(39, 2, 7, 13, BRASS[0]); P.el(40, 3, 3, 8, BRASS[1]); P.r(41, 0, 3, 3, BRASS[2]); P.line(45, 6, 47, 2, BRASS[2]);
      for (var c = 0; c < 3; c++) P.r(37 - c, 12 + c, 3, 1, "#E8E2D6"); // cups
      P.dots(2, 17, 44, 2, ["#9A7048"], 6, R);
    }, [0, 28, 48, 4, 0.25]);
  };
  // the puppet booth: striped cloth, a little stage window, a valance; js/map.js plays the puppets in the window
  PROPS.aragozBooth = function () {
    return sprite(36, 52, function (P) {
      for (var x = 2; x < 34; x += 4) P.r(x, 20, 4, 30, (x / 4) % 2 ? "#E8503F" : "#F2C14A");
      P.r(2, 20, 32, 1, dk("#E8503F", 0.2));
      P.r(1, 6, 2, 46, WOOD[2]); P.r(33, 6, 2, 46, WOOD[3]);
      P.r(3, 8, 30, 12, "#3A1E36"); P.r(4, 9, 28, 10, "#2A1428"); // the window, dark inside
      P.r(3, 8, 3, 12, "#8C2E28"); P.r(30, 8, 3, 12, "#8C2E28"); // curtains
      P.r(1, 4, 34, 4, NAVY); for (var s = 1; s < 35; s += 4) { P.el(s, 6, 4, 4, GOLD); }
      P.r(0, 0, 36, 5, "#1F4A3A"); P.r(0, 0, 36, 1, "#2F6A52"); P.r(0, 4, 36, 1, GOLD);
      P.r(3, 19, 30, 2, WOOD[1]); P.r(3, 20, 30, 1, WOOD[3]); // the ledge the puppets lean on
    }, [0, 48, 36, 5, 0.25]);
  };
  // the photo crescent: a big gold crescent on a wooden stand, bulbs round its edge, a star and a lantern hanging
  // in its arms. Families stand in front of it and send the picture to whoever is away this Ramadan.
  PROPS.photoCrescent = function () {
    return sprite(46, 60, function (P) {
      var x, y;
      P.r(7, 44, 2, 14, WOOD[2]); P.r(37, 44, 2, 14, WOOD[2]); P.r(3, 57, 40, 2, WOOD[3]); P.r(3, 57, 40, 1, WOOD[1]);
      for (y = 0; y < 48; y++) for (x = 0; x < 46; x++) {
        var ox = (x - 22) / 21, oy = (y - 24) / 23, ix = (x - 31) / 16, iy = (y - 21) / 19, o = ox * ox + oy * oy;
        if (o <= 1 && ix * ix + iy * iy > 1) P.p(x, y, o > 0.8 ? "#B8862E" : x < 13 ? lt(GOLD, 0.3) : GOLD);
      }
      for (var a = 0; a < 40; a++) { // bulbs along the outside of the curve
        var an = a / 40 * Math.PI * 2, bx = Math.round(22 + 20 * Math.cos(an)), by = Math.round(24 + 22 * Math.sin(an)), ix2 = (bx - 31) / 16, iy2 = (by - 21) / 19;
        if (ix2 * ix2 + iy2 * iy2 > 1.15 && a % 2 === 0) P.p(bx, by, "#FFF6C0");
      }
      P.r(33, 2, 1, 14, BRASS[2]); A.fanousBig(P, 30, 16, GLASS[1]); // the lantern on its string
      P.map(36, 28, ["..y..", ".yyy.", "yyyyy", ".yyy.", ".y.y."], { y: "#FFE08A" });
      P.r(8, 46, 30, 9, GOLD); P.r(9, 47, 28, 7, "#1F4A3A"); // the plate (the words are drawn by js/map.js)
    }, [2, 56, 42, 4, 0.25]);
  };
  // a mic, and a phone for pictures
  WD.ITEMS = Object.assign(WD.ITEMS || {}, {
    mic: sprite(4, 9, function (P) { P.el(0, 0, 4, 4, "#3A3640"); P.p(1, 1, "#8A8590"); P.r(1, 4, 2, 5, "#1F1A24"); }),
    phone: sprite(4, 6, function (P) { P.r(0, 0, 4, 6, "#1F1A24"); P.r(1, 1, 2, 4, "#7AC8F0"); }),
    // the plate of ful Sayed keeps for Zeinhom every night: oil, cumin, parsley
    fulPlate: sprite(11, 6, function (P) { P.el(0, 1, 11, 5, "#F4EFE4"); P.el(2, 1, 7, 3, "#8A4E26"); P.p(4, 2, "#E8B040"); P.p(6, 1, "#6EBE58"); P.p(5, 3, "#C87A3A"); P.r(1, 5, 9, 1, "#C8C0B4"); })
  });

  /* ---- the tanoura dancers, drawn by hand every frame, the size of everyone else (about 36 px with the cap).
         Two of them: Medhat and Raafat, his brother's son, turning against each other ---- */
  var SKIN_D = "#C89070", SHIRT = "#F4EFE6";
  function drawDancer(R, x, y, a) {
    var st = a || S, mir = a && a.cid === "raafat" ? -1 : 1, capc = mir < 0 ? "#2F6A52" : "#8A2A34", capl = mir < 0 ? "#3F8A6A" : "#B5473B";
    var ph = phase(R.T), t = ph.t, k = ph.k, still = hushed(R), pal = k === "led" && !still ? NEON : SKIRT, r, dx;
    var speed = still ? 0 : k === "bow" ? Math.max(0, 9 - t * 4) : k === "led" ? 11 : k === "lift" ? 10 : 8;
    var dt = st.lastT == null ? 0 : Math.min(0.1, R.T - st.lastT); st.lastT = R.T;
    st.spin = (st.spin || (mir < 0 ? 3 : 0)) + speed * dt * mir;
    var spin = st.spin, flare = still ? 0.45 : k === "bow" ? Math.max(0.45, 1 - t * 0.4) : 1, bob = still || k === "bow" ? 0 : Math.round(Math.sin(R.T * 5 + (mir < 0 ? 1.5 : 0)) * 0.5);
    var bend = !still && k === "bow" && t > 1.2 && t < 5 ? 2 : 0, wy = y - 15 + bob; // the waist
    if (still) k = "rest";
    // light on the stage boards around him; in the dark it takes the colour of the skirt
    R.alpha(k === "led" ? 0.5 : 0.22); R.rect(x - 15, y - 1, 30, 3, k === "led" ? NEON[((R.T * 4) | 0) % 6] : "#FFE6A0"); R.rect(x - 11, y + 2, 22, 1, k === "led" ? NEON[((R.T * 4 + 2) | 0) % 6] : "#FFE6A0"); R.alpha(1);
    // the skirt: a bell from the waist to a round hem (seen from above, so the hem dips in the middle),
    // its stripes placed by angle round the body so they run sideways as it spins
    var first = k === "lift" ? 5 : 0, H = 14;
    function half(rr) { return Math.round((4 + Math.pow(Math.min(rr, H - 1) / (H - 1), 1.25) * 9) * (0.45 + 0.55 * flare)); }
    var hwMax = half(H - 1);
    for (r = first; r < H + 3; r++) {
      var hw = half(r);
      for (dx = -hw; dx <= hw; dx++) {
        var u = dx / (hw + 0.5), dip = r >= H - 1 ? Math.round(2.5 * (1 - u * u)) : 0;
        if (r > H - 1 + dip) continue;
        var an = Math.asin(Math.max(-1, Math.min(1, u))), band = Math.floor(an * 2.6 + spin);
        var col = pal[((band % 6) + 6 + (mir < 0 ? 3 : 0)) % 6];
        if (u < -0.6) col = lt(col, 0.22); else if (u > 0.55) col = dk(col, 0.25);
        if (r === 4 || r === 9 || r === H - 1 + dip) col = k === "led" && ((dx + ((R.T * 18) | 0)) % 3 === 0) ? "#FFFFFF" : GOLD;
        R.rect(x + dx, wy + r, 1, 1, col);
      }
    }
    if (k === "led") { R.alpha(0.18); R.rect(x - hwMax - 2, wy + 2, hwMax * 2 + 5, H, NEON[((R.T * 3) | 0) % 6]); R.alpha(1); }
    // his body: a white shirt with a sash, his face with eyes shut, the tall felt cap
    var by = wy + bend;
    R.rect(x - 3, by - 8, 7, 8, SHIRT); R.rect(x + 3, by - 8, 1, 8, "#D8D0C4"); R.rect(x - 3, by - 8, 1, 8, "#FFFFFF");
    R.rect(x - 3, by - 2, 7, 2, capc); R.rect(x - 3, by - 2, 7, 1, capl);
    R.rect(x - 1, by - 9, 3, 1, SKIN_D);
    R.rect(x - 3, by - 15, 6, 6, SKIN_D); R.rect(x + 2, by - 15, 1, 6, "#AE734C");
    R.rect(x - 2, by - 12, 2, 1, "#3A2A30"); R.rect(x + 1, by - 12, 1, 1, "#3A2A30"); R.rect(x - 1, by - 10, 2, 1, "#8A4A4A");
    R.rect(x - 3, by - 22, 6, 7, capc); R.rect(x - 2, by - 23, 4, 1, capc); R.rect(x - 3, by - 22, 1, 7, capl); R.rect(x - 3, by - 16, 6, 1, "#5A1A24");
    // arms: one palm up to the sky, one palm down to the earth (mirrored for Raafat); both up when the skirt goes
    // over his head; on his chest for the bow, and down by his sides while the music is stopped
    if (k === "lift") {
      var lift = Math.min(1, t / 1.2) * (t > 6.5 ? Math.max(0, 1 - (t - 6.5) / 1.5) : 1), dy = Math.round(by - 27 - lift * 6);
      R.rect(x - 5, dy + 3, 2, by - 6 - dy - 3, SHIRT); R.rect(x + 4, dy + 3, 2, by - 6 - dy - 3, SHIRT);
      R.rect(x - 5, dy + 2, 2, 2, SKIN_D); R.rect(x + 4, dy + 2, 2, 2, SKIN_D);
      for (r = 0; r < 6; r++) { // the top skirt, spinning over his head like a wheel
        var hw2 = Math.round(14 * Math.sqrt(1 - Math.pow((r - 2.5) / 3, 2)));
        for (var d2 = -hw2; d2 <= hw2; d2++) { var a2 = Math.atan2((r - 2.5) * 3, d2) + spin * 1.4; R.rect(x + d2, dy + r - 3, 1, 1, r === 5 ? GOLD : pal[((Math.floor(a2 * 1.9) % 6) + 6) % 6]); }
      }
    } else if (k === "bow") {
      R.rect(x - 4, by - 7, 2, 4, SHIRT); R.rect(x + 3, by - 7, 2, 4, SHIRT); R.rect(x - 2, by - 5, 5, 2, SKIN_D);
    } else if (k === "rest") {
      R.rect(x - 5, by - 7, 2, 6, SHIRT); R.rect(x + 4, by - 7, 2, 6, SHIRT); R.rect(x - 5, by - 1, 2, 2, SKIN_D); R.rect(x + 4, by - 1, 2, 2, SKIN_D);
    } else {
      var sw = Math.round(Math.sin(R.T * 2.5)), up = mir > 0 ? 4 : -6, dn = mir > 0 ? -5 : 4;
      R.rect(x + up, by - 13 + sw, 2, 6, SHIRT); R.rect(x + up + mir, by - 16 + sw, 2, 3, SKIN_D); // a hand up
      R.rect(x + dn, by - 7, 2, 4, SHIRT); R.rect(x + dn - (mir > 0 ? 2 : -1), by - 4, 3, 2, SKIN_D); // a hand down
    }
  }

  /* ---- the gorilla: a man from the hara in a gorilla suit (nobody knows who), with a red bow tie. He dances his
         way round the floor: a shuffle, beating his chest, raising the roof, turning round; he waddles on his
         knuckles from one place to the next, and claps when the tanoura bows ---- */
  var FUR = "#2B2428", FUR2 = "#3E3539", FURD = "#1A1518", CHEST = "#5C5258", FACE = "#8E8088", FACED = "#6E626A";
  var GMOVES = ["shuffle", "chest", "roof", "shuffle", "spin", "chest", "roof"];
  function gorillaMove(R, a) {
    if (hushed(R)) return "still";
    if (a && a.moving) return "walk";
    if (phase(R.T).k === "bow") return "clap";
    return GMOVES[Math.floor(R.T / 3.3) % GMOVES.length];
  }
  function drawGorilla(R, x, y, a) {
    var E = 0.278, T = R.T, beat = Math.floor(T / E), on = beat % 2, mv = gorillaMove(R, a);
    x = Math.round(x); y = Math.round(y);
    var sx = mv === "shuffle" ? (((T / (E * 2)) | 0) % 2 ? 1 : -1) : 0, bob = mv === "still" ? 0 : mv === "walk" ? (a.frame % 2 ? -1 : 0) : on ? -1 : 0;
    var back = mv === "spin" && (((T / (E * 2)) | 0) % 4 === 2), side = mv === "spin" && !back && (((T / (E * 2)) | 0) % 2 === 1);
    var bx = x + sx, by = y + bob;
    // shadow
    R.alpha(0.25); oval(R, x, y, 9, 2, "#000"); R.alpha(1);
    // legs, short and bowed, one lifted on the off beat while he shuffles
    var lL = mv === "shuffle" && on ? 2 : mv === "walk" && a.frame === 1 ? 1 : 0, lR = mv === "shuffle" && !on ? 2 : mv === "walk" && a.frame === 3 ? 1 : 0;
    R.rect(bx - 6, by - 9 - lL, 5, 8, FUR); R.rect(bx + 1, by - 9 - lR, 5, 8, FUR);
    R.rect(bx - 7, by - 2 - lL, 6, 2, FURD); R.rect(bx + 1, by - 2 - lR, 6, 2, FURD);
    // the body: big hunched shoulders, a grey chest
    R.rect(bx - 7, by - 22, 14, 14, FUR); R.rect(bx - 10, by - 26, 20, 6, FUR); R.rect(bx - 9, by - 27, 18, 1, FUR2);
    R.rect(bx - 7, by - 22, 1, 13, FUR2); R.rect(bx + 6, by - 22, 1, 13, FURD);
    if (!back) { R.rect(bx - 4, by - 21, 8, 10, CHEST); R.rect(bx - 3, by - 22, 6, 1, CHEST); R.rect(bx - 1, by - 17, 2, 1, FACED); }
    // the head
    var hx = bx + (side ? 2 : 0), hy = by - 36;
    R.rect(hx - 5, hy, 10, 10, FUR); R.rect(hx - 4, hy - 1, 8, 1, FUR); R.rect(hx - 5, hy, 10, 1, FUR2);
    if (!back) {
      R.rect(hx - 4, hy + 3, 8, 1, FURD); // the brow
      R.rect(hx - 4, hy + 4, 8, 6, FACE); R.rect(hx - 4, hy + 9, 8, 1, FACED);
      R.rect(hx - 3, hy + 4, 2, 2, "#F4F0E8"); R.rect(hx + 1, hy + 4, 2, 2, "#F4F0E8"); // round costume eyes
      R.rect(hx - 2, hy + 5, 1, 1, FURD); R.rect(hx + 1, hy + 5, 1, 1, FURD);
      R.rect(hx - 1, hy + 6, 1, 1, FACED); R.rect(hx + 1, hy + 6, 1, 1, FACED); // nostrils
      if (mv === "chest" && on) { R.rect(hx - 2, hy + 7, 5, 2, "#3A1A20"); R.rect(hx - 2, hy + 7, 5, 1, "#F4F0E8"); } // a roar
      else R.rect(hx - 2, hy + 8, 4, 1, "#3A1A20");
      R.rect(bx - 3, by - 26, 2, 2, "#D8303A"); R.rect(bx + 1, by - 26, 2, 2, "#D8303A"); R.rect(bx - 1, by - 25, 2, 1, "#A82028"); // the bow tie
    }
    // the arms: long, with big dark hands
    function arm(side2, hxp, hyp) { // from the shoulder to the hand, a thick line
      var sx2 = bx + side2 * 9, sy2 = by - 24, n = 6;
      for (var i = 0; i <= n; i++) { var px = Math.round(sx2 + (hxp - sx2) * i / n), py = Math.round(sy2 + (hyp - sy2) * i / n); R.rect(px - 1, py - 1, 3, 3, FUR); }
      R.rect(hxp - 2, hyp - 1, 4, 3, FURD);
    }
    var sw = on ? 1 : -1;
    if (mv === "chest") { arm(-1, bx - (on ? 3 : 7), by - (on ? 19 : 22)); arm(1, bx + (on ? 7 : 3), by - (on ? 22 : 19)); }
    else if (mv === "roof") { arm(-1, bx - 8, by - 40 - (on ? 2 : 0)); arm(1, bx + 8, by - 40 - (on ? 2 : 0)); }
    else if (mv === "clap") { var c = Math.floor(T / 0.2) % 2; arm(-1, bx - (c ? 1 : 4), by - 22); arm(1, bx + (c ? 1 : 4), by - 22); }
    else if (mv === "walk") { arm(-1, bx - 11, by - 4 + (a.frame === 1 ? -2 : 0)); arm(1, bx + 11, by - 4 + (a.frame === 3 ? -2 : 0)); }
    else if (mv === "still") { arm(-1, bx - 11, by - 8); arm(1, bx + 11, by - 8); }
    else if (mv === "spin") { arm(-1, bx - 14, by - 26); arm(1, bx + 14, by - 26); }
    else { arm(-1, bx - 12, by - 18 + sw * 4); arm(1, bx + 12, by - 18 - sw * 4); } // the shuffle: arms swinging out, one up, one down
  }

  /* ---- the band's instruments, on the beat (an eighth is 0.278 s, like js/audio.js); still while the music stops ---- */
  var BAND = { tabla: [116, 84], riq: [132, 82], zamr: [246, 82], singer: [MID, 78] };
  function drawBand(R) {
    var E = 0.278, still = hushed(R), step = Math.floor(R.T / E) % 8, hit = !still && (R.T % E) < 0.1, beat = still ? 0 : [1, 1, 0, 1, 1, 0, 1, 0][step];
    // the tabla (darbuka) across the drummer's lap: a skin head facing out, a tapering brass body, his hand coming down
    var tx = BAND.tabla[0] + 1, ty = BAND.tabla[1];
    R.rect(tx - 3, ty - 8, 7, 3, "#C8963E"); R.rect(tx - 3, ty - 8, 7, 1, "#F2C76C"); R.rect(tx - 5, ty - 7, 2, 1, "#8A6224");
    R.rect(tx + 4, ty - 10, 3, 7, "#8A6224"); R.rect(tx + 5, ty - 10, 2, 7, "#F4EFE4"); R.rect(tx + 5, ty - 9, 1, 1, "#FFFFFF");
    R.rect(tx - 1, ty - 7, 1, 1, "#E8F2F4"); R.rect(tx + 1, ty - 7, 1, 1, "#E8F2F4");
    R.rect(tx + 6, ty - 13 + (beat && hit ? 3 : 0), 2, 2, "#8A5838");
    // the riq held up beside his face on a raised arm, shaking: a wooden ring, a skin, brass jingles
    var px = BAND.riq[0], py = BAND.riq[1], rx = px + 8 + (hit ? 1 : 0), ry = py - 21;
    R.rect(px + 3, py - 13, 2, 3, "#5E7A9A"); R.rect(px + 4, py - 15, 2, 2, "#C68862");
    R.rect(rx - 2, ry, 5, 1, "#8A6224"); R.rect(rx - 2, ry + 6, 5, 1, "#8A6224"); R.rect(rx - 3, ry + 1, 1, 5, "#8A6224"); R.rect(rx + 3, ry + 1, 1, 5, "#8A6224");
    R.rect(rx - 2, ry + 1, 5, 5, "#F2E2BE"); R.rect(rx - 1, ry + 2, 2, 1, "#FFF8E4");
    R.rect(rx - 3, ry + 3, 1, 1, "#FFE08A"); R.rect(rx + 3, ry + 2, 1, 1, "#FFE08A"); R.rect(rx, ry - 1, 1, 1, "#FFE08A"); R.rect(rx, ry + 7, 1, 1, "#FFE08A");
    // the mizmar from the piper's mouth, its bell bobbing with the tune
    var mx = BAND.zamr[0] - 1, my = BAND.zamr[1] - 19, bb = still ? 0 : Math.round(Math.sin(R.T * 4));
    for (var i = 0; i < 7; i++) R.rect(mx - 1 - i, my + i + (i > 4 ? bb : 0), 1, 1, "#8A5A2A");
    R.rect(mx - 10, my + 6 + bb, 3, 2, "#C8963E"); R.rect(mx - 10, my + 6 + bb, 3, 1, "#F2C76C");
    // the singer's mic on its stand, in front of his mouth
    var gx = BAND.singer[0] + 4, gy = BAND.singer[1];
    R.rect(gx, gy - 20, 1, 20, "#3A3640"); R.rect(gx - 2, gy - 1, 5, 1, "#2A2630");
    if (!(R.st && R.st.micOff)) { R.rect(gx - 3, gy - 24, 3, 3, "#3A3640"); R.rect(gx - 2, gy - 23, 1, 1, "#8A8590"); R.rect(gx - 1, gy - 21, 2, 1, "#3A3640"); }
  }
  /* ---- the puppets in the booth window: the aragoz and the policeman (5.2 s loop, the whack at 3 s) ---- */
  function drawPuppets(R, x0, top) {
    var t = R.T % 5.2, wx = x0 + 4, wy = top + 9;
    var ar = t < 0.4 ? Math.round(10 - t * 25) : 0, bonk = t > 2.9 && t < 3.3, shDown = t > 3.0 && t < 4.4 ? Math.min(8, Math.round((t - 3.0) * 30)) : 0;
    var arx = wx + 8, ary = wy + 3 + ar + (t > 3.2 && t < 4.6 ? Math.round(Math.abs(Math.sin(t * 14))) * -1 : 0);
    // the policeman: black cap, moustache, khaki
    var sx = wx + 19, sy = wy + 3 + shDown;
    if (shDown < 8) {
      R.rect(sx, sy, 5, 2, "#1F1A24"); R.rect(sx - 1, sy + 1, 7, 1, "#1F1A24");
      R.rect(sx, sy + 2, 5, 4, "#E8B890"); R.rect(sx + 1, sy + 3, 1, 1, "#2A1A24"); R.rect(sx + 3, sy + 3, 1, 1, "#2A1A24"); R.rect(sx, sy + 5, 5, 1, "#2A1A24");
      R.rect(sx - 1, sy + 6, 7, Math.max(0, 5 - shDown), "#B8A26A");
    }
    // the aragoz: red tall hat, white face, big red nose, a stick
    if (ar < 10) {
      R.rect(arx + 1, ary - 3, 3, 3, "#D8303A"); R.rect(arx + 2, ary - 5, 1, 2, "#D8303A");
      R.rect(arx, ary, 5, 4, "#F6EEE4"); R.rect(arx + 1, ary + 1, 1, 1, "#2A1A24"); R.rect(arx + 3, ary + 1, 1, 1, "#2A1A24"); R.rect(arx + 4, ary + 2, 2, 1, "#E8303A");
      R.rect(arx, ary + 3, 4, 1, "#C83040"); R.rect(arx - 1, ary + 4, 7, Math.max(0, 6 - ar), "#D8303A");
      if (bonk) { R.rect(arx + 6, ary - 2, 7, 1, "#8A5A2A"); R.rect(sx + 2, sy - 3, 1, 1, "#FFF6C0"); R.rect(sx + 4, sy - 4, 1, 1, "#FFF6C0"); }
      else R.rect(arx + 5, ary - 4, 1, 6, "#8A5A2A");
    }
  }
  // the photo crescent: every few seconds the phone flashes
  function drawPhoto(R, x0, top) {
    var t = R.T % 4.6;
    if (t < 0.12) { R.alpha(0.55 * (1 - t / 0.12)); R.rect(x0 - 2, top - 2, 50, 74, "#FFFFFF"); R.alpha(1); }
  }
  // two pools of light sweep the dance floor (neon while the skirts glow); one white light on the stage when it stops
  function drawSpots(R) {
    if (hushed(R)) { R.alpha(0.2); oval(R, MID, 96, 26, 8, "#FFF0C8"); R.alpha(1); return; }
    var k = phase(R.T).k;
    for (var i = 0; i < 2; i++) {
      var an = R.T * (0.55 + i * 0.17) + i * 2.4, cx = MID + Math.sin(an) * 66, cy = 136 + Math.cos(an * 1.3) * 16;
      R.alpha(k === "led" ? 0.32 : 0.16); oval(R, cx, cy, 22, 8, k === "led" ? NEON[((R.T * 2 + i * 3) | 0) % 6] : ["#FFE6A0", "#FFB8D8"][i]); R.alpha(1);
    }
  }
  function dimmed(T) { return [phase(T).k === "led" ? 0.35 : 1, null]; } // the house lights, low while the skirts glow
  // each moment of the show sets the crowd off
  function audience(api) { return api.actors().filter(function (a) { return a.react; }); }
  function some(list, n) { return list.slice().sort(function () { return Math.random() - 0.5; }).slice(0, n); }
  function onPhase(k, api) {
    var crowd = audience(api);
    if (k === "lift") { some(crowd, 2).forEach(function (a) { api.say(a, "«الله!»", 1.6); }); some(crowd, 4).forEach(function (a) { api.jump(a); }); }
    if (k === "led") { some(crowd, 1).forEach(function (a) { api.say(a, "«ياااه! نوّروا!»", 1.8); }); some(crowd, 6).forEach(function (a) { api.emote(a, "!"); }); }
    if (k === "bow") {
      api.burst("confetti", MID, 60, 22); api.burst("confetti", 150, 70, 12); api.burst("confetti", 210, 70, 12);
      if (api.dist(MID, 130) < 170) api.sfx("clap", 1.3);
      some(crowd, 2).forEach(function (a, i) { api.say(a, i ? "«يا سلام!»" : "«الله! تاني!»", 2); });
      some(crowd, 8).forEach(function (a) { api.emote(a, "♥"); api.jump(a); });
    }
  }
  function onGorilla(mv, api) {
    var g = api.by("gorilla"); if (!g) return;
    var near = api.actors().filter(function (a) { return a !== g && a.react && Math.hypot(a.x - g.x, a.y - g.y) < 46; });
    if (mv === "chest") { some(near, 3).forEach(function (a) { api.emote(a, "!"); api.jump(a); }); if (near.length && Math.random() < 0.6) api.say(some(near, 1)[0], ["«الغوريلا!»", "«هيهجم! هيهجم!»", "«ده بيرقص أحسن من أبويا!»"][(Math.random() * 3) | 0], 1.6); }
    if (mv === "roof") some(near, 4).forEach(function (a) { api.jump(a); api.emote(a, "♪"); });
    if (mv === "spin" && near.length && Math.random() < 0.5) api.say(some(near, 1)[0], "«لف! لف!»", 1.4);
  }

  function makeTent() {
    var K = H.rooms.kit;
    var s = K.shell(TW, TH, WALL, {
      cap: "#7A2430", seed: 9,
      floor: function (P, R) {
        P.r(0, WALL, TW, TH - WALL, "#C9A46A"); P.dots(0, WALL, TW, TH - WALL, ["#B8935A", "#D9B47A"], 900, R);
        // kilims: a long one for the dance floor, two under the tables
        function kilim(x, y, w, h, a, b) {
          P.r(x, y, w, h, a); P.r(x, y, w, 2, GOLD); P.r(x, y + h - 2, w, 2, GOLD);
          for (var i = x + 3; i < x + w - 6; i += 9) for (var j = y + 4; j < y + h - 6; j += 8) { P.r(i + 2, j, 1, 5, b); P.r(i + 1, j + 1, 3, 3, b); P.r(i, j + 2, 5, 1, b); P.p(i + 2, j + 2, GOLD); }
          for (var f = x; f < x + w; f += 2) { P.p(f, y - 1, CREAM); P.p(f, y + h, CREAM); }
        }
        kilim(FLOOR[0], FLOOR[1] + 2, FLOOR[2], FLOOR[3] - 2, "#9A2430", NAVY);
        kilim(26, 178, 138, 50, NAVY, "#C8443A");
        kilim(196, 178, 138, 50, "#2F6A52", GOLD);
        P.r(168, 236, 24, TH - 236, "#B8935A"); for (var m = 168; m < 192; m += 3) P.r(m, 236, 1, TH - 236, "#A88450"); // a straw mat in from the door
        // the stage: boards seen from above, a carpet with a star, a khayamiya skirt and gold fringe down its front
        P.r(100, WALL, 160, 36, "#9C6542"); for (var b = WALL + 3; b < WALL + 36; b += 4) P.r(100, b, 160, 1, "#7A4A31");
        P.r(108, WALL + 2, 144, 30, "#8A1E2C"); P.r(110, WALL + 4, 140, 26, "#A8283A"); P.r(110, WALL + 4, 140, 1, GOLD); P.r(110, WALL + 29, 140, 1, GOLD);
        for (var o = 0; o < 10; o++) { var hw = 10 - Math.abs(o - 5) * 2; P.r(MID - hw, WALL + 11 + o, hw * 2, 1, GOLD); }
        for (var q = 0; q < 8; q++) { var hw3 = 6 - Math.abs(q - 4) * 2; if (hw3 > 0) P.r(MID - hw3, WALL + 12 + q, hw3 * 2, 1, "#8A1E2C"); }
        for (var pn = 0; pn < 10; pn++) panelArt(P, 100 + pn * 16, WALL + 36, 16, 8, pn % 2 ? NAVY : RED, null);
        for (var fr = 100; fr < 260; fr += 2) P.p(fr, WALL + 44, GOLD);
        P.r(100, WALL + 45, 160, 2, "rgba(40,20,40,0.3)");
      },
      wall: function (P, R) {
        for (var i = 0; i < 23; i++) panelArt(P, i * 16, 14, 16, WALL - 14, i % 2 ? NAVY : RED, R);
        P.r(0, 6, TW, 8, CREAM); P.r(0, 6, TW, 1, GOLD); P.r(0, 13, TW, 1, GOLD);
        for (var x = 2; x < TW; x += 6) { P.p(x, 9, RED); P.p(x + 1, 10, GREEN); P.p(x + 3, 9, RED); }
        // behind the stage: a navy backdrop with a big gold crescent and star, and curtains of fairy lights either side
        P.r(136, 14, 88, WALL - 14, "#1A2450"); P.r(136, 14, 88, 1, GOLD); P.r(136, 14, 1, WALL - 14, GOLD); P.r(223, 14, 1, WALL - 14, GOLD);
        P.el(158, 18, 32, 32, GOLD); P.el(166, 16, 29, 29, "#1A2450");
        P.map(194, 24, ["...y...", "..yyy..", "yyyyyyy", ".yyyyy.", "..yyy..", ".yy.yy.", "y.....y"], { y: GOLD });
        P.dots(137, 15, 86, WALL - 16, ["#FFF6C0", "#C9CDF0"], 60, R);
        for (var c = 0; c < 9; c++) { P.r(108 + c * 3, 14, 1, WALL - 14, "#3A2A3A"); P.r(227 + c * 3, 14, 1, WALL - 14, "#3A2A3A"); }
      }
    });
    // four low tables, two either side of the way in
    var tables = [[42, 204], [98, 204], [230, 204], [286, 204]];
    var cushions = [];
    function seats(tx, ty) { var cx = tx + 16; return [[cx - 20, ty - 4, 3], [cx + 20, ty - 4, 2], [cx, ty - 13, 0], [cx, ty + 9, 1]]; }
    tables.forEach(function (t) { seats(t[0], t[1]).forEach(function (st, i) { cushions.push({ k: "cushion", o: { c: [RED, NAVY, GREEN, "#E86AA0"][i] }, x: st[0] - 6, y: st[1] + 1, noblock: true }); }); });
    var ring = [[86, 122], [86, 140], [274, 122], [274, 140]]; // the front row, either side of the dance floor
    ring.forEach(function (p, i) { cushions.push({ k: "cushion", o: { c: [GOLD, RED, NAVY, GREEN][i] }, x: p[0] - 6, y: p[1] + 1, noblock: true }); });
    [[14, 286], [28, 288], [44, 286]].forEach(function (p, i) { cushions.push({ k: "cushion", o: { c: [GREEN, GOLD, RED][i] }, x: p[0] - 6, y: p[1] + 1, noblock: true }); });
    var room = {
      id: "tent", name: "خيمة عم سيد", sub: "تنورة وغوريلا وأراجوز… وفول لحد الفجر", W: TW, HGT: TH, ground: s.c, bed: "tentIn", wall: WALL, suhoor: true,
      amb: { suhoor: [212, 168, 150], night: [212, 168, 150] },
      showDim: function (T) { return phase(T).k === "led" ? 0.72 : 0; },
      props: [
        { k: "fulCart", x: 12, y: 152, block: [50, 30], steam: [11, -38], smoke: [41, -26], light: [42, -37, [255, 214, 150], 46], sign: { dx: 25, dy: -12, t: "فول سيد", h: 5, fg: "#B5473B" } },
        { k: "drinksBar", x: 300, y: 152, block: [46, 8], look: "drinks", sign: { dx: 24, dy: -33, t: "سوبيا · تمر · عرقسوس", h: 4.2, fg: "#FFE08A" } },
        { k: "aragozBooth", x: 6, y: 268, block: [34, 6], look: "aragoz", anim: drawPuppets, sign: { dx: 18, dy: -49, t: "الأراجوز", h: 4.4, fg: "#FFE08A" } },
        { k: "photoCrescent", x: 304, y: 276, block: [40, 4], look: "photo", anim: drawPhoto, sign: { dx: 23, dy: -9, t: "رمضان كريم", h: 4.4, fg: "#FFE08A" } },
        { k: "bigLantern", x: 144, y: 296, block: [14, 5] },
        { k: "bigLantern", x: 202, y: 296, block: [14, 5] }
      ].concat(tables.map(function (t) { return { k: "suhoorTabliya", x: t[0], y: t[1], block: [28, 6] }; }), cushions),
      fixtures: [
        { layer: "wall", draw: function (R) {
          R.text("رمضان كريم", MID, 10, 6, "#9A2430");
          for (var i = 0; i < 9; i++) for (var j = 0; j < 12; j++) { // the fairy-light curtains twinkle
            R.rect(108 + i * 3, 17 + j * 4 + (i % 2) * 2, 1, 1, Math.sin(R.T * 3 + i * 1.7 + j * 2.3) > 0.2 ? "#FFF2B0" : "#7A6A4A");
            R.rect(227 + i * 3, 17 + j * 4 + ((i + 1) % 2) * 2, 1, 1, Math.sin(R.T * 3.4 + i * 2.1 + j * 1.3) > 0.2 ? "#FFF2B0" : "#7A6A4A");
          }
          drawSpots(R);
        } },
        { layer: "sort", y: 86, draw: drawBand }
      ],
      over: function (R) {
        [[60, 70, 0], [124, 60, 0.9], [236, 60, 2.2], [300, 70, 1.7]].forEach(function (f) { var sw = Math.round(Math.sin(R.T * 1.1 + f[2]) * 1.2); R.rect(f[0] + 7 + sw, 6, 1, f[1] - 6 - 26, "#5A4030"); R.img(bigFanous, f[0] + sw, f[1] - 26); });
      },
      strings: [
        { k: "bulbs", x0: 6, y0: 16, x1: TW - 6, y1: 16, sag: 14 },
        { k: "lanterns", x0: 6, y0: 22, x1: 130, y1: 32, sag: 8 },
        { k: "lanterns", x0: 230, y0: 32, x1: TW - 6, y1: 22, sag: 8 },
        { k: "flags", x0: 6, y0: 100, x1: 96, y1: 100, sag: 6 },
        { k: "flags", x0: 264, y0: 100, x1: TW - 6, y1: 100, sag: 6 },
        { k: "bulbs", x0: 6, y0: 170, x1: 160, y1: 170, sag: 8 },
        { k: "bulbs", x0: 200, y0: 170, x1: TW - 6, y1: 170, sag: 8 }
      ],
      walk: [[8, 112, TW - 16, TH - 120], [168, TH - 8, 24, 6]],
      lights: [
        { x: MID, y: 190, r: 300, c: [255, 210, 160], when: "always", g: 0.18, dyn: function (T) { return [phase(T).k === "led" ? 0.15 : 1, null]; } },
        { x: MID, y: 86, r: 96, c: [255, 236, 200], when: "always", g: 0.85, dyn: function (T) { var p = phase(T); return p.k === "led" ? [1.25, A.rgb(NEON[((T * 3) | 0) % 6])] : p.k === "bow" ? [1.1, [255, 200, 220]] : [1, null]; } },
        { x: 120, y: 100, r: 80, c: [255, 80, 120], when: "always", g: 0.5, dyn: function (T) { return [0.6 + 0.4 * Math.sin(T * 2), [[255, 80, 120], [255, 200, 80], [120, 255, 160]][((T * 0.6) | 0) % 3]]; } },
        { x: 240, y: 100, r: 80, c: [80, 140, 255], when: "always", g: 0.5, dyn: function (T) { return [0.6 + 0.4 * Math.cos(T * 2), [[80, 140, 255], [200, 100, 255], [80, 230, 255]][((T * 0.6) | 0) % 3]]; } },
        { x: 34, y: 140, r: 40, c: [255, 190, 120], when: "always", g: 0.7, dyn: dimmed },
        { x: 324, y: 128, r: 40, c: [255, 224, 180], when: "always", g: 0.6, dyn: dimmed },
        { x: 60, y: 52, r: 32, c: [255, 120, 90], when: "always", g: 0.9 },
        { x: 300, y: 52, r: 32, c: [90, 160, 255], when: "always", g: 0.9 },
        { x: 120, y: 38, r: 30, c: [255, 236, 170], when: "always", g: 0.6, fl: 2 },
        { x: 240, y: 38, r: 30, c: [255, 236, 170], when: "always", g: 0.6, fl: 2 },
        { x: 326, y: 246, r: 46, c: [255, 220, 140], when: "always", g: 0.8, dyn: dimmed },
        { x: 24, y: 232, r: 36, c: [255, 200, 140], when: "always", g: 0.6, dyn: dimmed },
        { x: 151, y: 272, r: 38, c: [255, 200, 120], when: "always", g: 0.8, dyn: dimmed },
        { x: 209, y: 272, r: 38, c: [255, 200, 120], when: "always", g: 0.8, dyn: dimmed }
      ],
      wins: [],
      exits: [K.exitAt(TW, TH, "tent")],
      spawn: { hara: [MID, 286, 1] },
      tick: function (R, dt, api) {
        if (S.t0 == null) S.t0 = R.T;
        var still = hushed(R), p = phase(R.T), me = api.me();
        // while the music is stopped, nobody on the floor dances either (they start again with the band)
        api.actors().forEach(function (a) { if (a.scripted || a === me) return; if (still && a.dance != null) { a.held = a.dance; a.dance = null; } else if (!still && a.held != null) { a.dance = a.held; a.held = null; } });
        if (p.k !== S.last) { S.last = p.k; if (!still) onPhase(p.k, api); }
        var g = api.by("gorilla"), mv = g ? gorillaMove(R, g) : "";
        if (mv !== S.gMove) { S.gMove = mv; if (!still) onGorilla(mv, api); }
        S.cn -= dt;
        if (S.cn <= 0 && !still) { // the music lifts someone now and then
          S.cn = rnd(0.4, 1);
          if (Math.random() < 0.7) api.note(MID + rnd(-60, 60), 50);
          var crowd = audience(api);
          if (crowd.length && Math.random() < 0.6) api.emote(crowd[(Math.random() * crowd.length) | 0], Math.random() < 0.75 ? "♪" : "♥");
        }
        var cyc = Math.floor(R.T / 5.2); // the aragoz whacks the policeman: the kids in front of the booth fall about
        if (R.T % 5.2 > 3.0 && S.abCyc !== cyc) {
          S.abCyc = cyc;
          ["youssef", "nourah", "hoda"].forEach(function (id) { var a = api.by(id); if (a && Math.random() < 0.8) { api.jump(a); api.emote(a, Math.random() < 0.5 ? "!" : "♥"); } });
          var d = api.dist(26, 270);
          if (d < 90) { api.sfx("squeak", 1 - d / 110); if (Math.random() < 0.5) api.sfx("kids", 0.5); }
        }
        var fc = Math.floor(R.T / 4.6); // the phone at the crescent flashes: the kids hold their pose, then jump
        if (R.T % 4.6 > 0.2 && S.flash !== fc) {
          S.flash = fc;
          ["posey1", "posey2"].forEach(function (id) { var a = api.by(id); if (a) { api.jump(a); if (Math.random() < 0.5) api.emote(a, "♥"); } });
          if (!api.busy() && Math.random() < 0.3) api.say(api.by("photomom"), Math.random() < 0.5 ? "«تاني! بصّوا هنا… قولوا فول!»" : "«دي هبعتها لبابا.»", 1.8);
        }
        // stand still on the dance floor and you dance too (and the gorilla notices)
        if (me && !still && !api.busy() && !me.moving && onFloor(me.x, me.y)) {
          me.dance = (me.dance || 0) + dt;
          me.danceF = ((me.dance * 4.2) | 0) % 4;
          me.dir = [0, 2, 0, 3][((me.dance / 1.1) | 0) % 4];
          if (!S.danced && me.dance > 1.6) {
            S.danced = 1;
            if (g && Math.hypot(g.x - me.x, g.y - me.y) < 60) { api.emote(g, "♥"); var kid = audience(api).filter(function (a) { return Math.hypot(a.x - me.x, a.y - me.y) < 70; })[0]; if (kid) api.say(kid, "«الغوريلا بيرقص مع {name}!»", 2); }
            else { var fan = some(audience(api), 1)[0]; if (fan) api.say(fan, "«يا سلام يا {name}! {كمّل|كمّلي}!»", 2); }
            some(audience(api), 4).forEach(function (a) { api.emote(a, "♪"); });
          }
        } else if (me && me.dance != null && !me.scripted) { me.dance = null; me.danceF = 0; }
      },
      people: function (time, day) {
        S.t0 = null; S.last = ""; S.gMove = ""; S.danced = 0; S.flash = -1;
        var out = [
          // the stage: two dancers in front, the band and the singer behind them
          { id: "medhat", cast: "tanoura", name: "مدحت راقص التنورة", at: [154, 98, 0], draw: drawDancer, talk: [154, 116], say: [
            { t: "«التنورة دي تقيلة سبعة كيلو. بلف بيها من وأنا عندي اتناشر سنة.»" },
            { t: "«الدنيا كلها بتلف حواليا… وأنا الوحيد اللي ثابت.»" }] },
          { id: "raafat", cast: "tanoura", name: "رأفت ابن أخو مدحت", at: [206, 98, 0], draw: drawDancer, talk: [206, 116], say: [
            { t: "«عمي بيلف يمين، وأنا بلف شمال. كده التنورتين بيتقابلوا في النص.»" },
            { t: "«أول سنة ألف قدام الحارة كلها… رجلي بتترعش، بس التنورة ما بتعرفش.»" }] },
          { cast: "tablaP", name: "عم سلامة الطبّال", at: [BAND.tabla[0], BAND.tabla[1], 0, "sit"], talk: [116, 116], react: 0, say: ["«الإيقاع ده اسمه مقسوم. {اسأل|اسألي} رجليك، هي فاهماه.»"] },
          { cast: "riqP", name: "عزت بتاع الرق", at: [BAND.riq[0], BAND.riq[1], 0, "sit"], talk: [132, 116], say: ["«الرق لو سكت ثانية، الخيمة كلها تحس إن في حاجة ناقصة.»"] },
          { cast: "zamarP", name: "عم فرج الزمّار", at: [BAND.zamr[0], BAND.zamr[1], 0, "sit"], talk: [246, 116], say: ["«المزمار ده نفَسه طويل… زي ليالي رمضان.»"] },
          { id: "barakat", cast: "munshid", name: "عم بركات المنشد", at: [BAND.singer[0], BAND.singer[1], 0], talk: [MID, 116], say: [
            { t: "«وحوي يا وحوي… الليلة دي مش هغنيها لوحدي. الخيمة كلها بتغني معايا.»" },
            { t: "«الميكروفون ده شاف أفراح الحارة كلها من تلاتين سنة.»" }] },
          // the dance floor: the gorilla, and whoever can't sit still
          { id: "gorilla", cast: "gorilla", name: "الغوريلا", at: [140, 128, 0], draw: drawGorilla, loop: [[140, 128, 0], [218, 126, 0], [204, 150, 0], [150, 150, 0]], pause: [4.5, 7.5], speed: 0.34, say: [
            { t: "(الغوريلا ما بيتكلمش. خبط على صدره مرتين، وشاور على الأرض قدام المسرح… يعني {ارقص|ارقصي}.)" },
            { t: "(الغوريلا عمل نفسه بيفكّر، وبعدين هز كتافه: «مش أنا».)" }] },
          { cast: "tayyar", name: "مصطفى الطيار", at: [120, 124, 0], dance: true, react: 1, say: ["«الليلة دي مفيش أوردرات. الليلة دي رقص!»"] },
          { cast: "m1", name: "حمادة", at: [244, 124, 0], dance: true, react: 1, say: ["«يا حلاوة! يا حلاوة!»"] },
          { cast: "abuyasser", name: "أبو ياسر بتاع الكشري", at: [232, 152, 0], dance: true, react: 1, say: ["«قفلت الكشري وجيت. الكشري يستنى… التنورة ما بتستناش.»"] },
          { cast: "kebabgi", name: "الكبابجي", at: [126, 154, 0], dance: true, react: 1, say: ["«الفحم طافي الليلة. الليلة رقص بس.»"] },
          { cast: "k11", name: "رودينا", at: [166, 156, 1], react: 1, say: ["«الغوريلا بصّلي! بصّلي أنا!»"] },
          { cast: "k12", name: "ياسين", at: [194, 158, 1], react: 1, say: ["«أنا عارف مين جوّه الغوريلا… لأ مش عارف.»"] },
          // the front row, on cushions either side of the floor, watching
          { cast: "w1", name: "أم أحمد", at: [ring[0][0], ring[0][1], 3, "sit"], react: 1, say: ["«الولدين دول بيلفّوا من نص ساعة، وأنا اللي دايخة مكانهم!»"] },
          { cast: "w3", name: "أم وليد", at: [ring[1][0], ring[1][1], 3, "sit"], react: 1, say: ["«{استنى|استني} لما يرفعوا التنورة فوق راسهم… {هتشوف|هتشوفي}!»"] },
          { cast: "m8", name: "أشرف", at: [ring[2][0], ring[2][1], 2, "sit"], react: 1, say: ["«هصوّر الغوريلا وأبعته لأخويا في الكويت. هيموت من الغيظ.»"] },
          { cast: "w4", name: "أم هاني", at: [ring[3][0], ring[3][1], 2, "sit"], react: 1, say: ["«كل سنة وإنتو طيبين… والخيمة دي كل سنة!»"] },
          // the ful cart: Sayed at his pot, his wife at the ta'meya pan
          { id: "sayed", cast: "sayed", name: "عم سيد", at: [34, 140, 0], serve: "ful", talk: [41, 166], say: [
            { t: "«{نوّرت|نوّرتي} الخيمة! {اقعد|اقعدي} على أي طبلية، والفول جاي لحد عندك.»" },
            { t: "«الغوريلا؟ ده واحد من الحارة… ومحدش عارف مين. أول سنة يلبسها، والحارة كلها بتخمّن.»" },
            { t: "«سنة كاملة بحوّش للخيمة دي. الحارة تستاهل ليلة زي دي.»" }] },
          { cast: "omhamo", name: "أم حمو", at: [51, 137, 0], serve: "tameya", talk: [64, 166], say: [
            "«الطعمية دي بالسمسم والكزبرة. سيد بيقول إنها بتاعته… وأنا اللي بقليها من عشرين سنة.»",
            "«حمو فين؟ قال رايح يقف على الباب… أكيد بياكل طعمية من ورايا.»"] },
          { cast: "mandour", name: "عم مندور", at: [323, 138, 0], talk: [323, 166], say: [
            "«سبت العربية في الساحة وجيت الخيمة… الزباين كلهم هنا!»",
            "«سوبيا ولا تمر هندي ولا عرقسوس؟ {اشرب|اشربي} دلوقتي قبل الفجر!»",
            "«العرقسوس ده بيروي يوم صيام كامل. ده كلام الجدود مش كلامي.»"] },
          { cast: "bilya", name: "بلية بتاع الشاي", at: [232, 268, 2], hold: "tea", loop: [[MID, 180, 0], [120, 186, 2], [62, 176, 3], [MID, 250, 0], [300, 186, 3], [244, 186, 2], [232, 268, 2]], pause: [1, 2.5], speed: 0.55, say: [
            "«شاي بالنعناع؟ الكوباية بتلف الخيمة كلها وترجعلك سخنة.»",
            "«أنا والتنورة بنلف نفس اللفات… هي بيتسقف لها، وأنا بيتقالي \"فين السكر؟\"»"] },
          // the photo crescent: a mother with her phone up, her two in front of the crescent
          { id: "photomom", cast: "w8", name: "أم جودي", at: [326, 293, 1], hold: "phone", say: [{ t: "«أبوهم شغال في السعودية… كل ليلة خيمة بنتصور هنا ونبعتله. يشوف الحارة وهي منوّرة.»" }] },
          { id: "posey1", cast: "k9", name: "جودي", at: [318, 283, 0], say: [{ t: "«أنا بعمل وش فانوس! {شايف|شايفة}؟»" }] },
          { id: "posey2", cast: "k10", name: "زين", at: [334, 283, 0], say: [{ t: "«ماما صوّرت تلاتين صورة… وأنا مغمّض في كلهم.»" }] },
          // the puppet booth, with Om Youssef's kids in front of it
          // (on Day 2 they're asleep at home, or Youssef comes in with you: episodes/w02.js)
          day === 2 ? null : { id: "youssef", cast: "youssef", name: "يوسف", face: "youssef", at: [14, 284, 1, "sit"], say: [{ t: "«الأراجوز ضرب الشاويش تلات مرات! والشاويش لسه مش فاهم!»" }] },
          day === 2 ? null : { id: "nourah", cast: "nourah", name: "نورة", face: "nourah", at: [28, 286, 1, "sit"], say: [{ t: "«أنا مش خايفة من الأراجوز… بس {امسك|امسكي} إيدي شوية.»" }] },
          { id: "hoda", cast: "k5", name: "حودة", at: [44, 284, 1, "sit"], say: [{ t: "«بيتكلم إزاي كده؟ صوته زي الصفارة!»" }] }
        ];
        // the four tables: who sits where, and what they say
        var who = [
          [["m2", "عم رجب", "«ابني مسافر السنة دي… بعتّله صورة الخيمة، وكأنه قاعد معانا.»"],
           ["w7", "أم رحاب", "«بيض بالبسطرمة الساعة أربعة الفجر… ده رمضان ولا مش رمضان؟»"],
           ["m5", "عم توفيق", "«التنورة دي بتفكّرني بالحسين زمان.»"],
           ["k13", "تيا", "«أنا هصوم بكرة لحد الظهر… ماما قالت ده كويس أوي.»"]],
          [["taxi", "عم شعبان السواق", "«سبت التاكسي برا والعداد واقف… كله يهون عشان فول سيد.»"],
           ["w5", "أم سمير", "«{كُل|كُلي} كويس يا {حبيبي|حبيبتي}. بكرة النهار طويل.»"],
           ["m7", "الحاج سليمان", "«ستين سنة بتسحر في الحارة دي، وعمري ما شفت غوريلا بيرقص.»"],
           ["k4", "هنا", "«أنا كلت تلات بيضات! بكرة مش هجوع خالص!»"]],
          [["m3", "أستاذ عادل", "«بكرة عندي حصة الساعة تمانية… مش مهم. التنورة أهم.»"],
           ["w2", "أم كريم", "«أنا كنت جاية آخد فول للبيت بس… والله.»"],
           ["saber", "عم صابر", "«أول مرة من شهور أتسحر وسط ناس… والفول طعمه أحلى كده.»"],
           ["k7", "مريم", "«أنا مش نايمة! أنا بس مغمّضة.»"]],
          [["m9", "مينا", "«جيت أتسحر مع صحابي… بقالنا عشر سنين بنعملها.»"],
           ["m10", "عم حسني العجلاتي", "«العجلة برا مستنياني… بس الطعمية دي ما بتستناش.»"],
           ["w9", "أم مينا", "«كل سنة وإنتو طيبين يا جيران… خيمة سيد دي ليلة لينا كلنا.»"],
           ["k14", "كيرو", "«الغوريلا خد مني طعمية… وبعدين رجّعها!»"]]
        ];
        tables.forEach(function (t, ti) {
          seats(t[0], t[1]).forEach(function (st, i) {
            var w = who[ti][i], e = { cast: w[0], name: w[1], at: [st[0], st[1], st[2], "sit"], react: 1, say: [w[2]], talk: [st[0] + (st[2] === 3 ? -10 : st[2] === 2 ? 10 : 0), st[1] + (st[2] === 1 ? 12 : st[2] === 0 ? 30 : 8)] };
            if (w[0] === "saber") { e.face = "saber_smile"; e.id = "saber"; e.say = [{ t: w[2] }]; delete e.react; }
            if (w[0] === "k7") { e.sleep = true; delete e.react; }
            out.push(e);
          });
        });
        return out.filter(Boolean);
      }
    };
    return room;
  }
  H.rooms.add("tent", makeTent, "tent", { room: "tent", spot: "tent", when: SUHOOR });
  H.sahra = { drawDancer: drawDancer, drawGorilla: drawGorilla };
})();
