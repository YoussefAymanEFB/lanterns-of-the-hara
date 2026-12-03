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
     roundGift what hangs there: 1 a bag of hot bread, 2 a suhoor bag, 3 a Ramadan box on the step, 4 the neighbours' plates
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
    // the clay water jug (qulla) at imsak, and Saber's toolbox on his way to fajr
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

  /* ================= Hamdi's grocery ================= */
  // On the counter (its top at the shop's base - 9): what Om Youssef asked for, then what she put back.
  // In front of the shop, open sacks of rice, lentils and sugar with their scoops.
  // Before her scene on Day 2 her order is already on the counter and the book lies open by it (unset: that)
  function before(R) { return R.day === 2 && (R.time === "asr" || R.time === "pre"); }
  function drawGrocer(R) {
    var b = HS.w2;
    if (!b || !b.shop) return;
    var st = R.st, x0 = b.x + b.shop.x, top = b.base - 9;
    var c = st.counter != null ? st.counter : before(R) ? 1 : 0, lg = st.ledger != null ? st.ledger : before(R) ? 1 : 0;
    if (lg === 1) R.img(IT.ledger, x0 + 32, top - 9);
    if (lg === 2) { R.rect(x0 + 34, top - 4, 10, 4, "#2E4A8A"); R.rect(x0 + 34, top - 4, 10, 1, "#4E6AAA"); R.rect(x0 + 35, top - 1, 9, 1, "#F8F4E6"); } // shut
    if (c === 1 || c === 2) R.img(IT.eggs, x0 + 3, top - 7);
    if (c >= 1) {
      R.img(IT.halawaBlock, x0 + 15, top - 5);
      R.rect(x0 + 22, top - 4, 6, 4, "#FBF8EE"); R.rect(x0 + 22, top - 4, 6, 1, "#FFFFFF"); // the cheese
      R.img(IT.yoghurt, x0 + 21, top - 12);
    }
    if (c === 1) { R.img(IT.teaPack, x0 + 29, top - 9); R.img(IT.sugar, x0 + 36, top - 10); }
    // the sacks out front, rolled down at the neck
    [["#F4F0E4", "#E8DCC0", 0], ["#C8743A", "#E89A5A", 11], ["#F8F8FA", "#E0E2E8", 22]].forEach(function (s) {
      var sx = b.x + b.shop.x + s[2] - 2, sy = b.base + 4;
      R.rect(sx, sy, 10, 8, "#C8B48A"); R.rect(sx, sy, 10, 2, "#D8C49A"); R.rect(sx + 1, sy + 1, 8, 2, s[0]); R.rect(sx + 3, sy + 1, 2, 1, s[1]);
      R.rect(sx, sy + 7, 10, 1, "#9A8462");
    });
    R.rect(b.x + b.shop.x + 6, b.base + 3, 3, 2, "#C8CED6"); // a scoop in the rice
  }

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
    var spr = gift === 1 ? IT.breadBag : gift === 4 ? IT.cheesePlate : IT.suhoorBag;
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
      t: "بلاطة مرسومة بإيد عيّل: ولد بتيشيرت أحمر شايل طبلة المسحراتي، والهلال فوقه. وتحتها بخط عيال مايل: «يوسف · أول صيام · ٢ رمضان»."
    };
  }
  addTile();

  H.lane = { win: win, door: door, ROUND: ROUND };
})();
