/* فوانيس الحارة · the street things of Day 2 (episodes/w02.js): Om Youssef's window and door, Hamdi's counter,
   and the dark windows on the musaharati's round.
   Om Youssef lives on the ground floor of the pink house next to ours (h1), with Youssef and Nourah. Hamdi's grocery
   is the ground floor of the teal house in Saber's yard (w2), open till suhoor in Ramadan.
   The story sets things out in the street with ["prop", key, value] (js/map.js keeps them for the day, like a room's):
     omyLamp   her window: 0 dark, 2 the lamp on (unset: what the hour says)
     kidsWin   1: Youssef's and Nourah's sleepy faces at her window's bars
     omyDoor   1: her door open; omyStep 1: her plate left on her doorstep
     nbasket   0..1: Nemat's basket coming down on its rope from her balcony (nbasketK 0: empty)
     counter   what's on Hamdi's counter: 1 Om Youssef's whole order (eggs, cheese, halawa, yoghurt, tea, sugar),
               2 what she put back (eggs, cheese, halawa, yoghurt), 3 the same less the eggs, 0 nothing
               (unset on Day 2 before maghrib: 1, her order waiting)
     ledger    Hamdi's credit book on the counter: 1 open, 2 shut, 0 in his hands (unset on Day 2 before maghrib: 1)
     roundC2, roundN3, roundN2   the round's three dark windows (the lilac house by the café, and either side of the
               mosque the ochre house and the pink one): 1 something hung on the door (what: roundGift), 2 the window lit
     roundGift what hangs there: 1 a bag of hot bread, 2 a suhoor bag, 3 a Ramadan box on the step, 4 the neighbours' plates, 5 ful and bread
   Also: the things people carry in this story, and Nourah's tile for frame 2 of درب الفوانيس. */
(function () {
  "use strict";
  var H = window.HARA = window.HARA || {};
  var A = H.pix, WD = H.world;
  if (!A || !WD) return;
  var sprite = A.sprite, dk = A.dk;
  function day() { return H.map && H.map.day ? H.map.day() : 1; }

  /* ================= where things are (read from the painted houses once they're built) ================= */
  var HS = {};
  var prevBuilt = WD.onBuilt;
  WD.onBuilt = function (G) {
    if (prevBuilt) prevBuilt(G);
    G.houses.forEach(function (b) { HS[b.id] = b; });
    G.fixtures = (G.fixtures || []).concat(FIX);
  };
  function winOf(id) { var b = HS[id], w = b && b.out.ctrlWin; return w ? { x: b.x + w.x, y: b.y + w.y, w: w.w, h: w.h } : null; }
  function doorOf(id) { var b = HS[id], d = b && b.out.door; return d ? { x: b.x + d.x, y: b.y + d.y } : null; } // the middle of its sill
  function win() { return winOf("h1"); }
  function door() { var d = doorOf("h1"); return d ? { x: d.x - 7, y: d.y - 27, w: 14, h: 27 } : null; }
  function balcony() { var b = HS.h2, o = b && b.out.balcony; return o ? { x: b.x + o.x, y: b.y + o.y, w: o.w } : null; }
  function dark(t) { return t === "night" || t === "suhoor" || t === "fajr" || t === "maghrib"; }
  function lampNow(st, t) { return st.omyLamp != null ? st.omyLamp : dark(t) ? 2 : 0; }

  /* ================= things people carry ================= */
  var PLATE = function (P, x, y) { P.el(x, y + 2, 13, 5, "#2E5A9A"); P.el(x + 1, y + 2, 11, 4, "#F4F1EA"); P.p(x + 2, y + 4, "#3E78C2"); P.p(x + 10, y + 4, "#3E78C2"); P.p(x + 6, y + 6, "#3E78C2"); }; // her plate: white china with a blue rim
  function egg(P, x, y) { P.el(x, y, 3, 4, "#F4E8D4"); P.p(x + 1, y, "#FFFFFF"); }
  function halawa(P, x, y) { P.r(x, y, 6, 4, "#D8B88A"); P.r(x, y, 6, 1, "#E8D0A8"); P.p(x + 2, y + 2, "#B8926A"); P.p(x + 4, y + 1, "#7A5A3A"); } // a block of tahini halawa, a pistachio or two in it
  function cheese(P, x, y) { P.r(x, y, 6, 4, "#FBF8EE"); P.r(x, y, 6, 1, "#FFFFFF"); P.r(x + 5, y + 1, 1, 3, "#E8E2D0"); P.p(x + 1, y + 2, "#D8D2BE"); } // white cheese, cut from the tin
  var IT = {
    // Om Youssef's plate, with her qatayef under a white cloth
    plateCov: sprite(15, 11, function (P) { PLATE(P, 1, 3); P.el(2, 1, 11, 7, "#F4EFE4"); P.el(3, 1, 9, 4, "#FFFFFF"); P.r(2, 6, 11, 1, "#C8B8A0"); for (var i = 3; i < 12; i += 2) P.p(i, 7, "#D84A5A"); }),
    plateQat: sprite(15, 9, function (P) { PLATE(P, 1, 1); [[3, 2], [6, 1], [9, 2], [4, 4], [8, 4]].forEach(function (q) { P.r(q[0], q[1], 3, 2, "#D9A060"); P.r(q[0], q[1], 3, 1, "#F0C888"); }); }),
    plateEmpty: sprite(15, 8, function (P) { PLATE(P, 1, 0); }),
    // mama's béchamel pasta, half of the tray, on the plate
    platePasta: sprite(15, 9, function (P) { PLATE(P, 1, 1); P.r(4, 2, 7, 4, "#E8C070"); P.r(4, 2, 7, 1, "#C8843A"); P.p(6, 3, "#B86A2A"); P.p(9, 4, "#B86A2A"); P.r(4, 5, 7, 1, "#F4E2B0"); }),
    pastaTray: sprite(17, 8, function (P) { P.r(1, 2, 15, 5, "#8A8E94"); P.r(1, 2, 15, 1, "#C8CED6"); P.r(2, 3, 13, 3, "#E8C070"); P.p(4, 3, "#B86A2A"); P.p(8, 4, "#B86A2A"); P.p(12, 3, "#B86A2A"); P.r(8, 3, 1, 3, "#F4E2B0"); }),
    // the free way: the plate goes back with our own suhoor on it, eggs, cheese and halawa
    plateSuhoor: sprite(17, 11, function (P) { P.el(1, 4, 15, 6, "#2E5A9A"); P.el(2, 4, 13, 5, "#F4F1EA"); egg(P, 3, 3); egg(P, 5, 4); cheese(P, 8, 4); halawa(P, 9, 1); }),
    // at Hamdi's: the eggs, the cheese, the halawa, two cups of yoghurt, a packet of tea, a bag of sugar
    eggs: sprite(13, 8, function (P) { P.r(1, 4, 11, 3, "#B8A07A"); P.r(1, 4, 11, 1, "#D0BA92"); for (var i = 0; i < 4; i++) egg(P, 1 + i * 3, 1); P.r(1, 6, 11, 1, "#9A8462"); }),
    yoghurt: sprite(11, 8, function (P) { [1, 6].forEach(function (x) { P.r(x, 2, 4, 5, "#F4F4F8"); P.r(x, 2, 4, 1, "#3E78C2"); P.r(x, 4, 4, 1, "#9AC0E8"); }); }),
    halawaBlock: sprite(8, 6, function (P) { halawa(P, 1, 1); }),
    teaPack: sprite(8, 9, function (P) { P.r(1, 1, 6, 7, "#C8343A"); P.r(1, 1, 6, 1, "#E8503F"); P.r(2, 3, 4, 2, "#F2C14A"); P.p(3, 6, "#FFFFFF"); }),
    sugar: sprite(9, 10, function (P) { P.r(2, 0, 5, 2, "#E8E2D6"); P.el(1, 2, 7, 7, "#F8F8FA"); P.r(2, 4, 5, 2, "#3E78C2"); P.p(3, 7, "#D8DAE0"); }),
    // her bag on the way out: the tea and the sugar, that's all
    smallBag: sprite(11, 12, function (P) { P.r(3, 0, 1, 3, "#E8E2D6"); P.r(7, 0, 1, 3, "#E8E2D6"); P.r(2, 3, 7, 8, "#F4F4F0"); P.r(2, 3, 7, 1, "#FFFFFF"); P.r(3, 5, 3, 3, "#C8343A"); P.r(5, 7, 3, 3, "#E8E8F0"); }),
    // the same bag, full: what she put back, going after her (paid at Hamdi's)
    fullBag: sprite(15, 13, function (P) { P.r(4, 0, 1, 3, "#E8E2D6"); P.r(10, 0, 1, 3, "#E8E2D6"); P.r(2, 4, 11, 9, "#F4F4F0"); P.r(2, 4, 11, 1, "#FFFFFF"); egg(P, 3, 2); egg(P, 5, 2); halawa(P, 7, 1); P.r(3, 7, 5, 3, "#FBF8EE"); P.r(8, 8, 4, 3, "#3E78C2"); }),
    // Hamdi's credit book, open: a column of names, a column of numbers; and a page torn out of it
    ledger: sprite(15, 10, function (P) { P.r(0, 2, 15, 7, "#2E4A8A"); P.r(1, 1, 6, 7, "#F8F4E6"); P.r(8, 1, 6, 7, "#F4EEDC"); P.r(7, 1, 1, 8, "#C8BCA0"); for (var y = 2; y < 8; y += 2) { P.r(2, y, 3, 1, "#5A5A7A"); P.r(9, y, 4, 1, "#5A5A7A"); } P.r(11, 0, 1, 4, "#E8C040"); }),
    ledgerPage: sprite(9, 10, function (P) { P.r(1, 1, 7, 8, "#F8F4E6"); for (var y = 3; y < 8; y += 2) P.r(2, y, 5, 1, "#5A5A7A"); P.p(1, 1, "#E8E2D0"); P.p(7, 8, "#E8E2D0"); P.p(4, 1, "#E8E2D0"); }),
    // on the round: a bag of hot bread, a suhoor bag (ful, eggs, cheese, bread), a Ramadan box (rice, oil, sugar, pasta)
    breadBag: sprite(12, 12, function (P) { P.r(3, 0, 1, 3, "#E8E2D6"); P.r(8, 0, 1, 3, "#E8E2D6"); P.r(2, 4, 8, 7, "#F4F4F0"); P.el(2, 2, 5, 4, "#D9A25E"); P.el(5, 1, 5, 4, "#E0AE6A"); P.p(6, 2, "#F0C888"); }),
    // ful and bread for a dark window's door: loaves in a white bag, a knotted little bag of ful tied on with them
    fulBag: sprite(13, 12, function (P) { P.r(3, 0, 1, 3, "#E8E2D6"); P.r(8, 0, 1, 3, "#E8E2D6"); P.r(2, 4, 9, 7, "#F4F4F0"); P.el(2, 2, 5, 4, "#D9A25E"); P.p(4, 3, "#F0C888"); P.r(7, 2, 5, 5, "#8A5A30"); P.r(7, 2, 5, 1, "rgba(244,240,228,0.85)"); P.p(8, 4, "#A8743E"); P.p(10, 5, "#6E4424"); P.r(9, 1, 1, 1, "#E8E2D6"); }),
    suhoorBag: sprite(13, 13, function (P) { P.r(3, 0, 1, 4, "#C8963E"); P.r(9, 0, 1, 4, "#C8963E"); P.r(1, 4, 11, 9, "#E8D8B8"); P.r(1, 4, 11, 1, "#F4EAD0"); P.r(1, 12, 11, 1, "#B8A47E"); P.el(2, 2, 5, 4, "#D9A25E"); egg(P, 7, 2); P.r(4, 7, 5, 3, "#3F8C5C"); P.p(6, 8, "#F2C14A"); }),
    ramadanBox: sprite(16, 13, function (P) { P.r(1, 2, 14, 10, "#C89A62"); P.r(1, 2, 14, 2, "#D8AE78"); P.r(7, 2, 2, 10, "#E8D8B0"); P.r(1, 11, 14, 1, "#9A7448"); P.el(10, 5, 4, 4, "#F2C14A"); P.el(11, 5, 4, 4, "#C89A62"); P.r(3, 7, 3, 1, "#7A5A3A"); P.r(2, 0, 3, 2, "#F4F4F0"); P.r(11, 0, 2, 2, "#E8C040"); }),
    // Youssef's first suhoor in one hand: a loaf split open round an egg
    sandwich: sprite(11, 7, function (P) { P.el(0, 1, 11, 6, "#D9A25E"); P.el(1, 1, 9, 3, "#E0AE6A"); P.r(2, 3, 7, 2, "#FFFFFF"); P.p(5, 3, "#F2B020"); }),
    // Zeinhom's drum, small, with its stick (the baza): Youssef holds it
    baza: sprite(11, 10, function (P) { P.el(1, 3, 8, 6, "#C8743A"); P.el(1, 3, 8, 3, "#F4EAD0"); P.r(2, 7, 6, 1, "#8A4A24"); P.line(7, 2, 10, 0, "#8A5A30"); }),
    // the neighbours' doors: a plate of cheese, pickles, honey, a pan of eggs
    cheesePlate: sprite(13, 8, function (P) { P.el(1, 3, 11, 4, "#F4EFE4"); P.r(3, 2, 7, 3, "#F8F4EA"); P.r(3, 2, 7, 1, "#FFFFFF"); P.p(5, 3, "#3F8C3F"); P.p(8, 2, "#E8503F"); }),
    pickles: sprite(9, 11, function (P) { P.r(1, 2, 7, 8, "#E8F0E0"); P.r(2, 3, 5, 6, "#C8A040"); P.p(3, 4, "#E8503F"); P.p(5, 6, "#6EBE58"); P.p(4, 7, "#F2C14A"); P.r(2, 0, 5, 2, "#C8443A"); }),
    honey: sprite(9, 11, function (P) { P.r(1, 3, 7, 7, "#F2A830"); P.r(2, 4, 2, 5, "#FFD068"); P.r(2, 1, 5, 2, "#8A6224"); P.r(1, 6, 7, 2, "#F4EFE4"); }),
    eggPan: sprite(16, 8, function (P) { P.r(0, 4, 4, 1, "#3A3434"); P.el(3, 2, 12, 5, "#3A3A40"); P.el(4, 2, 10, 4, "#55555E"); P.el(5, 2, 4, 3, "#FFFFFF"); P.p(6, 3, "#F2B020"); P.el(9, 3, 4, 3, "#FFFFFF"); P.p(10, 4, "#F2B020"); }),
    // the clay water jug (qulla) before fajr, and Saber's toolbox on his way to fajr
    qulla: sprite(9, 13, function (P) { P.r(3, 0, 3, 3, "#B8643A"); P.el(1, 3, 7, 9, "#C8743E"); P.el(2, 4, 4, 6, "#D8904E"); P.r(2, 11, 5, 1, "#8A4A24"); }),
    toolbox: sprite(16, 10, function (P) { P.r(1, 3, 14, 6, "#8A5A30"); P.r(1, 3, 14, 1, "#B07A48"); P.r(1, 8, 14, 1, "#5A3A20"); P.r(5, 0, 6, 1, "#5A5A64"); P.r(5, 0, 1, 3, "#5A5A64"); P.r(10, 0, 1, 3, "#5A5A64"); P.r(7, 5, 2, 2, A.BRASS[1]); })
  };
  WD.ITEMS = Object.assign(WD.ITEMS || {}, IT);

  /* ================= her window, her door, Nemat's basket ================= */
  function drawWindow(R) {
    var w = win();
    if (!w) return;
    var st = R.st, lamp = lampNow(st, R.time), x = w.x, y = w.y, ww = w.w, wh = w.h;
    if (lamp === 0) { R.rect(x, y, ww, wh, "#3A2838"); R.rect(x, y, ww, 2, "#2A1C2A"); }
    else { R.rect(x, y, ww, wh, "#F2C870"); R.rect(x + 3, y + 2, ww - 6, wh - 4, "#FFE7A8"); R.rect(x + 6, y, 2, 2, "#FFF6D8"); }
    if (st.kidsWin) { // two sleepy faces pressed to the bars, against the lamp (Youssef yawning)
      R.rect(x + 2, y + 1, 3, 2, "#24191E"); R.rect(x + 1, y + 2, 1, 1, "#24191E"); // Youssef's curls
      R.rect(x + 2, y + 3, 3, 3, "#A8724C"); R.rect(x + 2, y + 4, 1, 1, "#2A1A2C"); R.rect(x + 4, y + 4, 1, 1, "#2A1A2C"); R.rect(x + 3, y + 5, 1, 1, "#4A1A20");
      R.rect(x + 2, y + 7, 3, 5, "#D23B33");
      R.rect(x + 10, y + 1, 3, 2, "#5A3524"); R.rect(x + 9, y + 3, 1, 3, "#5A3524"); R.rect(x + 13, y + 3, 1, 3, "#5A3524"); // Nourah, braids out past the bars
      R.rect(x + 10, y + 3, 3, 3, "#C08A64"); R.rect(x + 10, y + 4, 1, 1, "#2A1A2C"); R.rect(x + 12, y + 4, 1, 1, "#2A1A2C"); R.rect(x + 11, y + 5, 1, 1, "#B85A6A");
      R.rect(x + 10, y + 7, 3, 5, "#C266A8");
    }
    // curtains: open at the sides (pushed right back when the lamp is on)
    var cur = "#E8B0A0", cw = lamp === 0 ? 2 : 1;
    R.rect(x, y, cw, wh, cur); R.rect(x + ww - cw, y, cw, wh, dk(cur, 0.15));
    for (var g = x + 1; g < x + ww; g += 4) R.rect(g, y, 1, wh, "#2A2224"); // the bars
    R.rect(x, y + (wh >> 1), ww, 1, "#2A2224");
    // the tin of mint on the sill (a tin of ghee once; now her mint for the tea)
    var tx = x + 1, ty = y + wh - 2;
    R.rect(tx, ty, 4, 3, "#8E9AA4"); R.rect(tx, ty, 4, 1, "#C0C8D0"); R.rect(tx + 1, ty + 1, 2, 1, "#E8C040");
    R.rect(tx, ty - 2, 1, 2, "#4C9A4C"); R.rect(tx + 1, ty - 3, 1, 3, "#6EBE58"); R.rect(tx + 2, ty - 2, 1, 2, "#4C9A4C"); R.rect(tx + 3, ty - 3, 1, 2, "#7ACB6A");
  }
  function drawDoor(R) {
    var d = door();
    if (!d || !R.st.omyDoor) return;
    var lamp = lampNow(R.st, R.time), inside = lamp === 2 ? "#6A4A34" : "#3A2838";
    R.rect(d.x + 2, d.y + 4, d.w - 4, d.h - 4, inside);
    if (lamp === 2) { R.rect(d.x + 4, d.y + 8, d.w - 8, d.h - 10, "#8A6444"); R.alpha(0.35); R.rect(d.x, d.y + d.h, d.w, 6, "#FFD98A"); R.alpha(1); } // the light spills onto the lane
    R.rect(d.x + 2, d.y + 4, 2, d.h - 4, "#3F8B5C"); R.rect(d.x + 2, d.y + 4, 1, d.h - 4, "#5DAA77"); // the door leaf, swung in
  }
  function drawStep(R) { // her plate on the doorstep, under its cloth
    var d = door();
    if (!d || !R.st.omyStep) return;
    var x = d.x + 3, y = d.y + d.h + 1;
    R.rect(x, y + 2, 9, 3, "#2E5A9A"); R.rect(x + 1, y + 2, 7, 2, "#F4F1EA"); R.rect(x + 1, y, 7, 3, "#FFFFFF"); R.rect(x + 1, y + 2, 7, 1, "#D84A5A");
  }
  function drawBasket(R) {
    var k = R.st.nbasket || 0, b = balcony();
    if (!b || k <= 0) return;
    var x = b.x + b.w - 8, y0 = b.y + 2, y1 = y0 + 4 + Math.min(1, k) * 32, sw = Math.round(Math.sin(R.T * 1.7) * Math.min(1, k));
    for (var y = y0; y < y1; y++) R.rect(x + Math.round(sw * (y - y0) / (y1 - y0 || 1)), y, 1, 1, "#E8DCC4");
    var bx = x + sw - 4;
    R.rect(bx, y1, 9, 6, "#B98A55"); R.rect(bx, y1, 9, 1, "#D9AA70"); R.rect(bx + 1, y1 + 3, 7, 1, "#8A6238");
    if (R.st.nbasketK !== 0) { R.rect(bx + 1, y1 - 2, 7, 2, "#F4EFE4"); R.rect(bx + 2, y1 - 3, 5, 1, "#F8F4EA"); } // a plate of cheese, sticking out
  }

  /* ================= Hamdi's grocery, from the lane ================= */
  // In front of the shop, open sacks of rice, lentils and sugar with their scoops. You walk in through the open front.
  function before(R) { return R.day === 2 && (R.time === "asr" || R.time === "pre"); }
  function drawGrocer(R) {
    var b = HS.w2;
    if (!b || !b.shop) return;
    // the sacks out front, rolled down at the neck
    [["#F4F0E4", "#E8DCC0", 0], ["#C8743A", "#E89A5A", 11], ["#F8F8FA", "#E0E2E8", 22]].forEach(function (s) {
      var sx = b.x + b.shop.x + s[2] - 2, sy = b.base + 4;
      R.rect(sx, sy, 10, 8, "#C8B48A"); R.rect(sx, sy, 10, 2, "#D8C49A"); R.rect(sx + 1, sy + 1, 8, 2, s[0]); R.rect(sx + 3, sy + 1, 2, 1, s[1]);
      R.rect(sx, sy + 7, 10, 1, "#9A8462");
    });
    R.rect(b.x + b.shop.x + 6, b.base + 3, 3, 2, "#C8CED6"); // a scoop in the rice
    if (R.time === "maghrib" || R.time === "fajr") { // the iron shutter down: gone to iftar, or asleep after suhoor
      var sx0 = b.x + b.shop.x, sy0 = b.base - 31, sw0 = b.shop.w;
      R.rect(sx0, sy0, sw0, 31, "#8A9098");
      for (var ry = sy0 + 1; ry < b.base; ry += 2) R.rect(sx0, ry, sw0, 1, "#6E747C");
      R.rect(sx0, b.base - 2, sw0, 2, "#5A6068"); R.rect(sx0 + (sw0 >> 1) - 2, b.base - 6, 4, 4, "#C8963E"); R.rect(sx0 + (sw0 >> 1) - 1, b.base - 8, 2, 2, "#8A8E94");
    }
  }

  /* ================= Hamdi's grocery, inside ================= */
  // The old baqqal: shelves to the ceiling, open sacks on the floor, a fridge with a glass door, a wooden counter with
  // a glass case of biscuits, a jar of sweets and a brass scale; the blue credit book; his father's photo, «هذا من فضل
  // ربي» in gold on green velvet, a wooden radio on its bracket playing low (js/audio.js: grocerIn), a bare bulb, a
  // fanous and paper bunting. Open from asr to suhoor; shut for iftar and after suhoor.
  // On the counter (its top at y 80): what Om Youssef asked for, then what she put back; the book (story: counter, ledger).
  var GW = 172, GH = 150, GWALL = 60, CX = 42, CY = 98, OX = 52, OW = 68; // the counter's left end and base; the open front
  var PRP = A.PROPS, rng = A.rng, lt = A.lt, WOOD = A.WOOD, BRASS = A.BRASS;
  function pickC(R, a) { return a[(R() * a.length) | 0]; }
  PRP.groCounter = function () {
    return sprite(88, 30, function (P) {
      var R = rng(41);
      // the jar of sweets at the left end, a red lid
      P.r(3, 1, 9, 2, "#C8343A"); P.r(2, 3, 11, 9, "#D8EEF4"); P.r(2, 3, 1, 9, "#F4FCFF");
      for (var i = 0; i < 18; i++) P.r(3 + ((R() * 9) | 0), 5 + ((R() * 6) | 0), 1, 1, pickC(R, ["#E8503F", "#F2C14A", "#6EBE58", "#F27AB0", "#4F97E8"]));
      // the brass scale at the right end: the post, the beam, two pans on their strings, a weight in one
      P.r(80, 3, 1, 9, BRASS[2]); P.r(73, 3, 15, 1, BRASS[1]); P.r(79, 11, 3, 1, BRASS[2]);
      P.r(74, 4, 1, 4, "#8A8478"); P.r(86, 4, 1, 4, "#8A8478");
      P.el(71, 8, 7, 3, BRASS[0]); P.r(72, 8, 5, 1, BRASS[1]); P.el(83, 8, 7, 3, BRASS[0]); P.r(84, 8, 5, 1, BRASS[1]);
      P.r(85, 6, 3, 2, BRASS[2]);
      // the top: a worn board
      P.r(0, 12, 88, 3, "#C89A62"); P.r(0, 12, 88, 1, "#E0B880"); P.r(0, 14, 88, 1, "#9A6A42"); P.dots(0, 12, 88, 2, ["#B8885A", "#D8AA72"], 24, R);
      // the front: a glass case of biscuits on the left, carved panels on the right
      P.r(0, 15, 88, 15, "#8A5435"); P.r(0, 29, 88, 1, "#5A3420"); P.r(0, 15, 88, 1, "#6A3E27");
      P.r(2, 16, 42, 10, "#3A2A26"); P.r(3, 17, 40, 8, "#A8D4E0");
      for (var bx = 4; bx < 41; bx += 6) { var c = pickC(R, ["#E8C040", "#C8443A", "#3E78C2", "#F4EFE4", "#E8A040", "#B86BE0"]); P.r(bx, 20, 5, 4, c); P.r(bx, 20, 5, 1, lt(c, 0.3)); }
      P.r(3, 17, 40, 1, "#E4F6FA"); P.r(23, 17, 1, 8, "#6A4A3A"); P.p(5, 18, "#FFFFFF"); P.p(26, 18, "#FFFFFF");
      [48, 67].forEach(function (px) { P.r(px, 17, 17, 10, "#7A4A2E"); P.r(px + 1, 18, 15, 8, "#9A6040"); P.r(px + 7, 20, 3, 4, BRASS[0]); P.p(px + 8, 19, BRASS[0]); P.p(px + 8, 24, BRASS[0]); });
    }, [0, 26, 88, 5, 0.3]);
  };
  PRP.groFridge = function () {
    return sprite(26, 36, function (P) {
      P.r(1, 0, 24, 6, "#C8343A"); P.r(1, 0, 24, 1, "#E8604F"); P.r(4, 2, 18, 2, "#F4EFE4"); P.r(8, 2, 1, 2, "#C8343A"); P.r(15, 2, 1, 2, "#C8343A");
      P.r(1, 6, 24, 28, "#E8ECEE"); P.r(1, 6, 24, 1, "#FFFFFF");
      P.r(3, 8, 20, 21, "#9CC6D4"); P.r(3, 8, 20, 1, "#D8F0F6");
      for (var i = 0; i < 5; i++) { P.r(4 + i * 4, 10, 3, 4, "#F8F8FA"); P.r(4 + i * 4, 10, 3, 1, "#3E78C2"); } // yoghurt
      P.r(3, 14, 20, 1, "#B8C0C8");
      for (i = 0; i < 3; i++) { P.r(4 + i * 6, 16, 5, 4, "#FBF8EE"); P.r(4 + i * 6, 16, 5, 1, "#E8E0C8"); } // white cheese
      P.r(3, 20, 20, 1, "#B8C0C8");
      for (i = 0; i < 6; i++) { P.r(4 + i * 3, 22, 2, 6, "#F4F4F0"); P.r(4 + i * 3, 22, 2, 1, i % 2 ? "#E8503F" : "#4CBF73"); } // milk bottles
      P.r(21, 13, 1, 10, "#C8CED6");
      P.r(1, 29, 24, 5, "#C8D0D8"); P.r(3, 30, 20, 1, "#8A929C"); P.r(3, 32, 20, 1, "#8A929C");
      P.r(2, 34, 3, 2, "#5A5A66"); P.r(21, 34, 3, 2, "#5A5A66");
      P.r(5, 26, 7, 1, "rgba(255,255,255,0.55)"); P.r(13, 12, 6, 1, "rgba(255,255,255,0.45)"); // mist on the glass
    }, [0, 32, 26, 4, 0.25]);
  };
  PRP.openSacks = function () {
    return sprite(53, 18, function (P) {
      var R = rng(9);
      [["#F4F0E4", "#E0D8C4"], ["#E8913A", "#C8702A"], ["#FAFAFC", "#E4E6EC"], ["#8A5A34", "#6A4024"]].forEach(function (g, i) {
        var x = 1 + i * 13;
        P.r(x, 6, 12, 11, "#C8B48A"); P.r(x, 6, 1, 11, "#D8C49A"); P.r(x + 11, 6, 1, 11, "#A8946A"); P.r(x, 16, 12, 1, "#8A7452");
        for (var t = 8; t < 16; t += 2) P.r(x + 1, t, 10, 1, "rgba(120,96,60,0.25)");
        P.r(x, 3, 12, 4, "#D8C49A"); P.r(x, 3, 12, 1, "#E8D8B0");
        P.el(x + 1, 2, 10, 4, g[0]); P.dots(x + 2, 2, 8, 3, [g[1], lt(g[0], 0.2)], 8, R);
      });
      P.r(4, 1, 4, 2, BRASS[0]); P.r(7, 0, 1, 2, BRASS[2]); // the brass scoop in the rice
      P.p(31, 3, "#FFFFFF"); P.p(34, 2, "#FFFFFF");
    }, [0, 14, 53, 4, 0.3]);
  };
  PRP.sodaCrates = function () {
    return sprite(24, 24, function (P) {
      [[0, 13, "#C8343A"], [1, 4, "#E8A030"]].forEach(function (c) {
        P.r(c[0], c[1], 22, 10, c[2]); P.r(c[0], c[1], 22, 1, lt(c[2], 0.3)); P.r(c[0], c[1] + 9, 22, 1, dk(c[2], 0.3));
        P.r(c[0] + 3, c[1] + 3, 5, 2, dk(c[2], 0.35)); P.r(c[0] + 14, c[1] + 3, 5, 2, dk(c[2], 0.35)); // the handles
      });
      for (var i = 0; i < 5; i++) { P.r(3 + i * 4, 1, 2, 4, "#4A2E24"); P.r(3 + i * 4, 0, 2, 1, "#C8CED6"); } // the bottles' necks and caps
    }, [0, 21, 24, 4, 0.3]);
  };
  PRP.eggTrays = function () {
    return sprite(14, 18, function (P) {
      for (var j = 0; j < 4; j++) { var y = 14 - j * 3; P.r(1, y, 12, 3, "#B8A88A"); P.r(1, y, 12, 1, "#D0C2A4"); }
      for (var i = 0; i < 4; i++) for (var k = 0; k < 2; k++) { P.el(2 + i * 3, 1 + k * 3, 3, 4, "#F4E8D4"); P.p(3 + i * 3, 1 + k * 3, "#FFFFFF"); }
    }, [0, 15, 14, 3, 0.3]);
  };
  function groRoom() {
    var K = H.rooms.kit;
    var s = K.shell(GW, GH, GWALL, {
      floor: function (P, R) { // the old patterned tiles, worn in front of the counter
        for (var y = GWALL; y < GH; y += 10) for (var x = 0; x < GW; x += 10) {
          var alt = ((x + y) / 10) % 2;
          P.r(x, y, 10, 10, alt ? "#D2C4A6" : "#C8B898"); P.r(x, y, 10, 1, "#B4A486"); P.r(x, y, 1, 10, "#B4A486");
          if (alt) { P.r(x + 4, y + 3, 2, 4, "#A8705A"); P.r(x + 3, y + 4, 4, 2, "#A8705A"); P.p(x + 4, y + 4, "#E8D8B0"); }
          else { P.p(x + 5, y + 5, "#7E9A80"); }
        }
        P.dots(30, 100, 110, 20, ["rgba(255,255,255,0.18)", "rgba(80,60,40,0.12)"], 160, R);
      },
      wall: function (P, R) {
        K.plaster(P, 0, 6, GW, GWALL - 6, "#E8E0CC", R);
        P.r(0, 44, GW, GWALL - 44, "#5E8A7A"); P.r(0, 43, GW, 1, "#F4EFE4"); P.dots(0, 45, GW, GWALL - 45, ["#4E7A6A", "#6E9A8A"], 60, R);
        // shelves to the ceiling, five boards, full
        P.r(40, 6, 89, 54, "#5A3A2A");
        for (var b = 0; b < 5; b++) {
          var by = 16 + b * 10;
          P.r(40, by, 89, 2, "#9C6542"); P.r(40, by, 89, 1, "#BA8155");
          for (var x = 42; x < 126;) {
            var w = 0;
            if (b === 0) { w = 7; P.r(x, by - 7, 6, 7, "#E8C040"); P.r(x, by - 5, 6, 2, "#3F8C5C"); P.r(x, by - 7, 6, 1, "#F2D870"); } // tins of ghee
            else if (b === 1) { w = pickC(R, [4, 5]); var tc = pickC(R, ["#C8343A", "#2F5FB0", "#E8A040", "#4C9A4C"]); P.r(x, by - 6, w - 1, 6, tc); P.r(x, by - 6, w - 1, 1, lt(tc, 0.3)); P.r(x + 1, by - 4, w - 3, 1, "#F2C14A"); } // tea, soap, matches
            else if (b === 2) { w = 6; var jc = pickC(R, ["#D8B88A", "#C8343A", "#6A8A3A", "#E8A040", "#8A3A5A"]); P.r(x, by - 7, 5, 7, "#CDE6EE"); P.r(x, by - 5, 5, 5, jc); P.r(x, by - 8, 5, 1, pickC(R, ["#C8343A", "#E8C040", "#3E78C2"])); P.p(x, by - 6, "#FFFFFF"); } // jars
            else if (b === 3) { if (R() < 0.5) { w = 4; P.r(x + 1, by - 8, 2, 8, "#E8C050"); P.r(x + 1, by - 9, 2, 1, "#C8343A"); P.p(x + 1, by - 6, "#FFF0A0"); } else { w = 6; var pc = pickC(R, ["#3E78C2", "#F4EFE4", "#E8503F"]); P.r(x, by - 7, 5, 7, pc); P.r(x + 1, by - 5, 3, 2, "#F2C14A"); } } // oil, pasta
            else { w = 6; var cc = pickC(R, ["#C8CED6", "#C8CED6", "#E8503F", "#2F5FB0"]); P.r(x, by - 6, 5, 6, cc); P.r(x, by - 4, 5, 2, pickC(R, ["#C8343A", "#3F8C5C", "#F2C14A"])); P.r(x, by - 6, 5, 1, "#E8ECF0"); } // cans of ful, boxes of soap powder
            x += w;
          }
        }
        P.r(40, 6, 2, 54, "#7A4A31"); P.r(84, 6, 2, 54, "#7A4A31"); P.r(127, 6, 2, 54, "#7A4A31");
        // left: the clock, and his father's photograph
        P.el(10, 10, 13, 13, "#6A4530"); P.el(11, 11, 11, 11, "#F4EFE4"); P.r(16, 13, 1, 4, "#2A1C22"); P.r(16, 16, 3, 1, "#2A1C22");
        K.frame(P, 26, 8, 12, 15, "#3A2A22", "#C8B898"); P.el(29, 11, 6, 6, "#6A5A48"); P.r(29, 10, 6, 2, "#4A2A22"); P.r(28, 17, 8, 5, "#5A4A3A"); P.r(30, 15, 4, 1, "#3A2A22");
        // right: the velvet frame (its words are painted live), and the radio's bracket
        K.frame(P, 133, 8, 32, 14, BRASS[0], "#2F6A4A"); P.r(134, 9, 30, 1, BRASS[1]);
        P.r(138, 45, 24, 2, "#9C6542"); P.r(138, 45, 24, 1, "#BA8155"); P.r(140, 47, 1, 3, "#7A4A31"); P.r(159, 47, 1, 3, "#7A4A31");
        P.r(149, 22, 1, 10, "#5A4A4A"); // the radio's aerial wire, up to a nail
        // a strip of crisp packets hanging by the shelves
        for (var c = 0; c < 4; c++) { P.r(131, 24 + c * 5, 1, 1, "#8A8478"); P.r(130, 25 + c * 5, 3, 4, ["#E8C040", "#E8503F", "#3E78C2", "#4CBF73"][c]); }
      },
      noDoor: true, seed: 5
    });
    var P = s.P;
    // the open front: the shutter rolled up, the threshold, the lane's light on it
    P.r(OX, GH - 6, OW, 6, "#8A7460"); P.r(OX, GH - 6, OW, 1, "#B8A088"); P.r(OX, GH - 2, OW, 2, "#F2D8A8");
    P.r(OX - 2, GH - 9, 2, 9, "#9AA0A8"); P.r(OX + OW, GH - 9, 2, 9, "#9AA0A8");
    return {
      id: "grocer", name: "بقالة عم حمدي", sub: "رز، وسكر، وكشكول أزرق", W: GW, HGT: GH, ground: s.c, bed: "grocerIn", wall: GWALL,
      props: [
        { k: "groFridge", x: 8, y: 72, block: [26, 6], look: "g_fridge" },
        { k: "groCounter", x: CX, y: CY, block: [88, 8], look: "g_counter" },
        { k: "eggTrays", x: 134, y: 104, block: [14, 5] },
        { k: "openSacks", x: 9, y: 130, block: [53, 6], look: "g_sacks" },
        { k: "sodaCrates", x: 140, y: 140, block: [24, 6], look: "g_crates" },
        { k: "stool", x: 151, y: 118, noblock: true }
      ],
      fixtures: [
        { layer: "wall", draw: function (R) {
          R.text("هذا من فضل ربي", 149, 15.5, 5.5, "#F2C76C");
          // the radio: wood, a cloth speaker, the dial lit, the needle trembling with the music
          var rx = 141, ry = 34;
          R.rect(rx, ry, 18, 11, "#8A5435"); R.rect(rx, ry, 18, 1, "#B07A48"); R.rect(rx + 2, ry + 2, 7, 7, "#C8B48A");
          for (var g = ry + 3; g < ry + 9; g += 2) R.rect(rx + 2, g, 7, 1, "#A8946A");
          R.rect(rx + 10, ry + 2, 6, 3, "#FFE7A0"); R.rect(rx + 11 + Math.round((Math.sin(R.T * 7) + 1) * 1.5), ry + 2, 1, 3, "#C8343A");
          R.rect(rx + 10, ry + 7, 2, 2, "#F4EFE4"); R.rect(rx + 14, ry + 7, 2, 2, "#F4EFE4");
          // paper bunting along the top, two strings
          [[8, 84], [88, 164]].forEach(function (sg, si) {
            for (var x = sg[0]; x < sg[1]; x += 4) {
              var t = (x - sg[0]) / (sg[1] - sg[0]), y = 5 + Math.round(5 * 4 * t * (1 - t));
              R.rect(x, y, 4, 1, "#E8DCC4");
              var c = ["#E8503F", "#F2C14A", "#4CBF73", "#4F97E8", "#B86BE0"][(((x / 4) | 0) + si * 2) % 5];
              if (((x / 4) | 0) % 2 === 0) { R.rect(x, y + 1, 3, 2, c); R.rect(x + 1, y + 3, 1, 1, c); }
            }
          });
        } },
        { layer: "sort", y: CY + 0.3, draw: function (R) { // what's on the counter's top (y 80)
          var st = R.st, x0 = CX, top = 81;
          var c = st.counter != null ? st.counter : before(R) ? 1 : 0, lg = st.ledger != null ? st.ledger : before(R) ? 1 : 2;
          if (lg === 1) R.img(IT.ledger, x0 + 57, top - 9);
          if (lg === 2) { R.rect(x0 + 58, top - 4, 11, 4, "#2E4A8A"); R.rect(x0 + 58, top - 4, 11, 1, "#4E6AAA"); R.rect(x0 + 59, top - 1, 10, 1, "#F8F4E6"); R.rect(x0 + 66, top - 6, 1, 3, "#E8C040"); } // shut, a pencil on it
          if (c === 1 || c === 2) R.img(IT.eggs, x0 + 14, top - 7);
          if (c >= 1) {
            R.img(IT.halawaBlock, x0 + 27, top - 5);
            R.rect(x0 + 34, top - 4, 6, 4, "#FBF8EE"); R.rect(x0 + 34, top - 4, 6, 1, "#FFFFFF"); // the cheese
          }
          if (c === 1) { R.img(IT.teaPack, x0 + 41, top - 9); R.img(IT.sugar, x0 + 48, top - 10); }
        } }
      ],
      over: function (R) { // the bare bulb over the counter, and the fanous by the radio, each on its wire
        var sw = Math.round(Math.sin(R.T * 0.9) * 0.6);
        for (var y = 0; y < 38; y++) R.rect(88 + Math.round(sw * y / 38), y, 1, 1, "#3A2E36");
        R.rect(86 + sw, 38, 5, 2, "#5A4A4A"); R.rect(86 + sw, 40, 5, 5, "#FFF2C0"); R.rect(87 + sw, 41, 2, 2, "#FFFFFF");
        for (var y2 = 0; y2 < 22; y2++) R.rect(124, y2, 1, 1, "#3A2E36");
        R.rect(121, 22, 7, 2, BRASS[0]); R.rect(120, 24, 9, 9, "#C8963E"); R.rect(121, 25, 7, 7, "#E8503F"); R.rect(122, 26, 2, 5, "#FFE08A"); R.rect(125, 26, 2, 5, "#4CBF73");
        R.rect(122, 33, 5, 2, BRASS[0]); R.rect(124, 35, 1, 2, BRASS[2]);
      },
      walk: [[8, 102, GW - 16, GH - 110], [OX, GH - 9, OW, 7]],
      lights: [
        { x: 88, y: 50, r: 96, c: [255, 214, 150], when: "always", g: 0.6 },
        { x: 124, y: 30, r: 34, c: [255, 140, 80], when: "always", g: 0.7, fl: 1 },
        { x: 22, y: 52, r: 26, c: [200, 230, 255], when: "always", g: 0.35 },
        { x: 152, y: 38, r: 12, c: [255, 210, 120], when: "always", g: 0.6 },
        { x: 86, y: GH, r: 64, c: [255, 232, 190], when: "day", g: 0.3 }
      ],
      wins: [],
      exits: [{ r: [OX, GH - 16, OW, 16], to: "hara", spot: "grocer" }],
      spawn: { hara: [86, 138, 1] },
      suhoor: true,
      cats: [{ coat: "grey", at: [128, 142], mode: "sleep" }],
      lookz: function () { return [
        { id: "g_radio", r: [139, 28, 22, 18], stand: [148, 106] },
        { id: "g_frame", r: [133, 8, 32, 14], stand: [148, 106] },
        { id: "g_photo", r: [8, 8, 32, 16], stand: [30, 106] },
        { id: "g_shelves", r: [40, 6, 89, 40], stand: [64, 106] }
      ]; },
      people: function (time, day) {
        var out = [];
        if (time === "maghrib" || time === "fajr") return out;
        out.push({ id: "hamdi", cast: "hamdi", name: "عم حمدي", at: [88, 84, 0], talk: [88, 106], say: [
          { when: "suhoor", t: "«فاتحين لحد السحور، زي كل رمضان. الزبادي لسه واصل.»" },
          { minDay: 3, t: "«يوسف عدّى عليّا الصبح وقالي: أنا صايم يا عم حمدي. قلتله: عارف… الحارة كلها عارفة.»" },
          { t: "«رز، سكر، عدس، زيت… وكشكول. البقالة من غير كشكول تبقى سوبر ماركت.»" }] });
        if (time !== "suhoor") out.push({ id: "saad", cast: "saad", name: "سعد", at: [155, 117, 2, "sit"], talk: [146, 112], say: [
          { when: "night", t: "«جدّو بيقول هبقى بقال زيه… وأنا عايز أبقى لعّيب كورة.»" },
          { t: "«أنا اللي بوصّل الطلبات. الحارة كلها حافظاني.»" }] });
        if (day === 2 && (time === "asr" || time === "pre")) return out; // the story's own scene at the counter
        if (time === "asr") out.push({ cast: "w5", name: "أم نادية", at: [70, 108, 1], queue: true, say: ["«باكو شاي وكيلو سكر يا عم حمدي… والحساب آخر الشهر زي العادة.»"] });
        if (time === "pre") out.push({ cast: "k5", name: "حودة", at: [104, 110, 1], queue: true, say: ["«عم حمدي! كيس تلج بسرعة، ماما مستنياه قبل المدفع!»"] });
        if (time === "night") out.push({ cast: "m6", name: "عم رمضان", at: [72, 110, 1], queue: true, say: ["«زبادي للسحور يا عم حمدي، اتنين… لا، تلاتة. العيال صاحيين.»"] });
        return out;
      },
      state: {}
    };
  }
  if (H.rooms) H.rooms.add("grocer", groRoom, "grocer", { room: "grocer", spot: "grocer", when: ["asr", "pre", "night", "suhoor"] });
  WD.LOOK.g_radio = [{ t: "راديو خشب قديم بزراير عاج، على رف صغير في الحيطة. شغال على أغاني رمضان بصوت واطي، وفيه وشوشة." }];
  WD.LOOK.g_frame = [{ t: "لوحة قطيفة خضرا، مكتوب عليها بخط ذهبي: «هذا من فضل ربي». متعلّقة هنا من أيام أبو عم حمدي." }];
  WD.LOOK.g_photo = [{ t: "صورة قديمة أبيض وأسود لراجل بشنب وطربوش: أبو عم حمدي، صاحب البقالة الأولاني. وجنبها ساعة حيطة بتتأخر خمس دقايق من زمان." }];
  WD.LOOK.g_shelves = [{ t: "رفوف لحد السقف: صفايح سمنة، وبرطمانات مربى وحلاوة، وأكياس مكرونة، وقزايز زيت. عم حمدي عارف مكان كل حاجة من غير ما يبص." }];
  WD.LOOK.g_fridge = [{ t: "تلاجة قديمة بباب قزاز عليه بخار. جواها زبادي، وجبنة بيضا، وقزايز لبن." }];
  WD.LOOK.g_sacks = [{ t: "شوالات مفتوحة: رز، وعدس أصفر، وسكر، وفول. الكوز النحاس مدفون في الرز." }];
  WD.LOOK.g_crates = [{ t: "صناديق قزايز ساقع. القزازة الفاضية بترجع لعم حمدي، واللي يكسرها يدفع تمنها." }];
  WD.LOOK.g_counter = [{ t: "ترابيزة خشب عليها برطمان بونبوني بكل الألوان، وميزان نحاس بكفّتين، وكشكول أزرق ورقه منفوخ من كتر ما اتقلب." }];

  /* ================= the round: the windows that don't light up at suhoor ================= */
  // Three ground-floor windows, one by the café and two on the mosque square, are the story's (their gwin has
  // ctrl "round" in js/hara-world.js). At night they're lit like everyone's. On Day 2 at suhoor they're dark, until
  // whatever the round hung on their doors has been found.
  var ROUND = [{ id: "c2", key: "roundC2" }, { id: "n3", key: "roundN3" }, { id: "n2", key: "roundN2" }];
  function roundLit(st, r, t) { if (!dark(t)) return false; if (day() === 2 && t === "suhoor") return st[r.key] === 2; return true; }
  function drawRound(R, r) {
    var w = winOf(r.id), d = doorOf(r.id), st = R.st;
    if (w && roundLit(st, r, R.time)) { R.rect(w.x + 1, w.y + 1, w.w - 2, w.h - 1, "#FFD98A"); R.rect(w.x + 1, w.y + w.h - 3, w.w - 2, 2, "#FFC064"); for (var g = w.x + 1; g < w.x + w.w; g += 3) R.rect(g, w.y, 1, w.h, "#2A2224"); }
    if (!d || !st[r.key] || day() !== 2) return;
    var gift = st.roundGift || 2, hx = d.x + 3, hy = d.y - 16; // the door's handle
    if (gift === 3) { R.img(IT.ramadanBox, d.x - 8, d.y - 12); return; } // a box on the step
    var spr = gift === 1 ? IT.breadBag : gift === 4 ? IT.cheesePlate : gift === 5 ? IT.fulBag : IT.suhoorBag;
    if (gift === 4) { R.img(IT.breadBag, hx - 5, hy); R.img(spr, d.x - 9, d.y - 7); return; } // the neighbours' plates, bread in a bag on the handle
    R.img(spr, hx - 5, hy);
  }

  var FIX = [
    { layer: "sort", y: 660.3, draw: function (R) { if (HS.h1) { drawWindow(R); drawDoor(R); } } },
    { layer: "sort", y: 664, draw: drawStep },
    { layer: "sort", y: 660.4, draw: drawBasket },
    { layer: "sort", y: 640.3, draw: drawGrocer }
  ].concat(ROUND.map(function (r) { return { layer: "sort", y: 0, draw: function (R) { drawRound(R, r); }, round: r }; }));
  // their y is the house's base (known once the houses are built)
  var prevBuilt2 = WD.onBuilt;
  WD.onBuilt = function (G) {
    prevBuilt2(G);
    FIX.forEach(function (f) { if (f.round && HS[f.round.id]) f.y = HS[f.round.id].base + 0.4; });
  };

  /* ================= lights ================= */
  WD.LIGHTS = WD.LIGHTS || [];
  WD.LIGHTS.push(
    // her window, lamp on
    { x: 46, y: 640, r: 36, c: [255, 210, 140], when: "on", g: 0.7, dyn: function (T, st) { return st && win() && lampNow(st, H.map.time()) === 2 ? [1] : null; } }
  );
  // the round's windows (placed once the houses are built, before js/map.js reads the lights)
  var RL = ROUND.map(function (r) {
    var L = { x: -99, y: -99, r: 16, c: [255, 196, 120], when: "on", g: 0.45, dyn: function (T, st) { return st && roundLit(st, r, H.map.time()) ? [1] : null; } };
    WD.LIGHTS.push(L);
    return L;
  });
  var prevBuilt3 = WD.onBuilt;
  WD.onBuilt = function (G) {
    prevBuilt3(G);
    ROUND.forEach(function (r, i) { var w = winOf(r.id); if (w) { RL[i].x = w.x + w.w / 2; RL[i].y = w.y + w.h / 2; } });
  };

  /* ================= frame 2 of درب الفوانيس: Nourah's tile ================= */
  function addTile() {
    if (!H.darb || !H.darb.TILES) return;
    H.darb.TILES[2] = { // her brother in his red tee with the musaharati's drum, under the crescent
      paint: function (P, x, y) {
        P.map(x, y, [
          "pppppppy",
          "pkkkppyy",
          "pkssppyp",
          "prrrdddp",
          "srrrdddp",
          "pbbptddp",
          "pbbppppp",
          "lplplplp"], { p: "#2B3F78", y: "#F2C14A", k: "#24191E", s: "#A8724C", r: "#D23B33", d: "#C8743A", t: "#F4EAD0", b: "#2F4A7A", l: "#5A3A22" });
      },
      t: "بلاطة مرسومة بإيد عيّل: ولد بتيشيرت أحمر شايل طبلة المسحراتي، والهلال فوقه. وتحتها بخط عيال مايل: «يوسف · أول سحور · ٢ رمضان»."
    };
  }
  addTile();

  H.lane = { win: win, door: door, ROUND: ROUND };
})();
