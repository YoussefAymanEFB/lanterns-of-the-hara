/* فوانيس الحارة · زقاق البيت on Day 2 (episodes/w02.js): Om Youssef's window and door, and the lane's suhoor.
   Om Youssef lives on the ground floor of the pink house next to ours (h1), with Youssef and Nourah. Her window is
   drawn here every frame, so her story can light it: on Day 2 at suhoor she sits alone by a small lamp with a glass
   of tea and three loaves; once she lights the big lamp to make tea for the lane, it's the brightest window in the
   hara, and every night after it. A tin of mint grows on her sill.
   The story sets things out in the street with ["prop", key, value] (js/map.js keeps them for the day, like a room's):
     omyLamp   her window: 0 daytime, 1 the small lamp, 2 the big lamp (unset: what the hour and the day say)
     omyIn     1: she's sitting at her window (with the small lamp)
     kidsWin   1: Youssef's and Nourah's sleepy faces at the bars
     omyDoor   1: her door open; omyStep 1: her plate left on her doorstep
     chair     1: an empty plastic chair waiting in front of her door
     nbasket   0..1: Nemat's basket coming down on its rope from her balcony, with a plate of cheese in it
     lane      how many tables are out: 1 ours, 2 Nemat's, 3 Om Sameh's, 4 Om Youssef's low round table and cushions
     klob      1: the pressure lamp hung on a nail over the tables
     wobble    1: the three tables rock (none the same height); wedges 1: Saber's wedges under the short legs
     fOurs, fCheese, fSameh, fDoors, fBread, fFul, fTea, fLoaves, fKids: what's on the tables
   Also: the things people carry in this story (plates, the folding table, the teapot), and Nourah's tile for frame 2
   of درب الفوانيس. */
(function () {
  "use strict";
  var H = window.HARA = window.HARA || {};
  var A = H.pix, WD = H.world;
  if (!A || !WD) return;
  var sprite = A.sprite, dk = A.dk, lt = A.lt, WOOD = A.WOOD, BRASS = A.BRASS;
  function day() { return H.map && H.map.day ? H.map.day() : 1; }

  /* ================= where things are (read from the painted houses once they're built) ================= */
  var H1 = null, H2 = null;
  var prevBuilt = WD.onBuilt;
  WD.onBuilt = function (G) {
    if (prevBuilt) prevBuilt(G);
    G.houses.forEach(function (b) { if (b.id === "h1") H1 = b; if (b.id === "h2") H2 = b; });
    G.fixtures = (G.fixtures || []).concat(FIX);
  };
  function win() { var w = H1 && H1.out.ctrlWin; return w ? { x: H1.x + w.x, y: H1.y + w.y, w: w.w, h: w.h } : null; }
  function door() { return H1 && H1.door ? { x: H1.x + H1.door.x, y: H1.base - 27, w: 14, h: 27 } : null; }
  function balcony() { var b = H2 && H2.out.balcony; return b ? { x: H2.x + b.x, y: H2.y + b.y, w: b.w } : null; }
  function dark(t) { return t === "night" || t === "suhoor" || t === "fajr" || t === "maghrib"; }
  // her lamp: what the story set, else lit at night like everyone's (on Day 2, before fajr, only the small lamp)
  function lampNow(st, t) {
    if (st.omyLamp != null) return st.omyLamp;
    if (!dark(t)) return 0;
    return day() === 2 && (t === "suhoor" || t === "fajr") ? 1 : 2;
  }

  /* ================= things people carry ================= */
  var PLATE = function (P, x, y) { P.el(x, y + 2, 13, 5, "#2E5A9A"); P.el(x + 1, y + 2, 11, 4, "#F4F1EA"); P.p(x + 2, y + 4, "#3E78C2"); P.p(x + 10, y + 4, "#3E78C2"); P.p(x + 6, y + 6, "#3E78C2"); }; // her plate: white china with a blue rim
  var IT = {
    // Om Youssef's plate, with her qatayef under a white cloth
    plateCov: sprite(15, 11, function (P) { PLATE(P, 1, 3); P.el(2, 1, 11, 7, "#F4EFE4"); P.el(3, 1, 9, 4, "#FFFFFF"); P.r(2, 6, 11, 1, "#C8B8A0"); for (var i = 3; i < 12; i += 2) P.p(i, 7, "#D84A5A"); }),
    plateQat: sprite(15, 9, function (P) { PLATE(P, 1, 1); [[3, 2], [6, 1], [9, 2], [4, 4], [8, 4]].forEach(function (q) { P.r(q[0], q[1], 3, 2, "#D9A060"); P.r(q[0], q[1], 3, 1, "#F0C888"); }); }),
    plateEmpty: sprite(15, 8, function (P) { PLATE(P, 1, 0); }),
    // mama's béchamel pasta, half of the tray, on the plate
    platePasta: sprite(15, 9, function (P) { PLATE(P, 1, 1); P.r(4, 2, 7, 4, "#E8C070"); P.r(4, 2, 7, 1, "#C8843A"); P.p(6, 3, "#B86A2A"); P.p(9, 4, "#B86A2A"); P.r(4, 5, 7, 1, "#F4E2B0"); }),
    pastaTray: sprite(17, 8, function (P) { P.r(1, 2, 15, 5, "#8A8E94"); P.r(1, 2, 15, 1, "#C8CED6"); P.r(2, 3, 13, 3, "#E8C070"); P.p(4, 3, "#B86A2A"); P.p(8, 4, "#B86A2A"); P.p(12, 3, "#B86A2A"); P.r(8, 3, 1, 3, "#F4E2B0"); }),
    // ful and hot ta'meya (10); the whole breakfast heaped on her plate (50)
    plateFul: sprite(15, 10, function (P) { PLATE(P, 1, 2); P.el(3, 2, 6, 4, "#8A5A30"); P.p(5, 3, "#E8C040"); P.p(6, 4, "#3F8C3F"); [[9, 2], [10, 4], [8, 5]].forEach(function (b) { P.el(b[0], b[1], 3, 3, "#7A4A22"); P.p(b[0] + 1, b[1], "#A8743A"); }); }),
    plateBig: sprite(17, 12, function (P) { P.el(1, 5, 15, 6, "#2E5A9A"); P.el(2, 5, 13, 5, "#F4F1EA"); P.el(3, 3, 6, 4, "#8A5A30"); P.p(5, 4, "#E8C040"); [[9, 2], [11, 4], [8, 6]].forEach(function (b) { P.el(b[0], b[1], 3, 3, "#7A4A22"); }); P.el(12, 6, 3, 2, "#FFFFFF"); P.p(13, 6, "#F2B020"); P.r(4, 7, 4, 2, "#F8F4EA"); P.r(6, 0, 2, 3, "#7A3A20"); P.r(9, 0, 2, 2, "#8A4A2A"); P.p(7, 0, "#B86A3A"); }),
    // on the way back: a bunch of mint from her window, and Nourah's drawing of you
    plateMint: sprite(15, 12, function (P) { PLATE(P, 1, 4); P.r(3, 2, 6, 5, "#F8F4EA"); P.r(4, 3, 3, 1, "#3E78C2"); P.r(5, 4, 1, 2, "#E8503F"); P.r(7, 4, 1, 1, "#F2C14A"); [[9, 1], [10, 3], [11, 2], [12, 4], [9, 4]].forEach(function (l) { P.el(l[0], l[1], 3, 3, "#4C9A4C"); P.p(l[0] + 1, l[1], "#7ACB6A"); }); }),
    // the folding table from our kitchen, carried over your head
    tableC: sprite(22, 10, function (P) { P.r(1, 1, 20, 4, "#C8935A"); P.r(1, 1, 20, 1, "#E0AE78"); P.r(1, 4, 20, 1, "#8A5A30"); P.r(3, 5, 2, 4, WOOD[2]); P.r(17, 5, 2, 4, WOOD[2]); P.line(5, 8, 16, 6, WOOD[3]); }),
    tableN: sprite(22, 10, function (P) { P.r(1, 1, 20, 4, "#F4EFE4"); for (var i = 2; i < 20; i += 3) P.p(i, 4, "#D8D0C0"); P.r(1, 4, 20, 1, "#B8B0A0"); P.r(3, 5, 2, 4, WOOD[1]); P.r(17, 5, 2, 4, WOOD[1]); }),
    tableS: sprite(22, 10, function (P) { P.r(1, 1, 20, 4, "#4F8A6A"); P.r(1, 1, 20, 1, "#6FAA88"); P.r(1, 4, 20, 1, "#2F6A4E"); P.r(3, 5, 2, 4, "#2F6A4E"); P.r(17, 5, 2, 4, "#2F6A4E"); }),
    tabliyaC: sprite(20, 8, function (P) { P.el(1, 1, 18, 5, "#B8862E"); P.el(2, 1, 16, 4, "#E0B050"); P.r(4, 5, 2, 3, WOOD[2]); P.r(14, 5, 2, 3, WOOD[2]); }),
    // mama's suhoor on a tray: ful, eggs, cheese, yoghurt, bread
    suhoorTray: sprite(19, 9, function (P) { P.el(0, 3, 19, 6, "#A8742E"); P.el(1, 3, 17, 5, "#D8A850"); P.el(2, 2, 5, 4, "#F4EFE4"); P.el(3, 3, 3, 2, "#8A5A30"); P.el(8, 3, 4, 3, "#FFFFFF"); P.p(9, 4, "#F2B020"); P.r(13, 3, 4, 3, "#F8F4EA"); P.p(15, 3, "#E8503F"); P.el(6, 5, 6, 3, "#D9A25E"); }),
    cheesePlate: sprite(13, 8, function (P) { P.el(1, 3, 11, 4, "#F4EFE4"); P.r(3, 2, 7, 3, "#F8F4EA"); P.r(3, 2, 7, 1, "#FFFFFF"); P.p(5, 3, "#3F8C3F"); P.p(8, 2, "#E8503F"); }),
    // Sayed's copper ful pot, carried on Hamo's head
    fulPot: sprite(16, 13, function (P) { P.r(3, 1, 10, 2, "#8A4A24"); P.r(5, 0, 6, 1, "#A85A2A"); P.el(1, 3, 14, 9, "#B8642E"); P.el(2, 3, 12, 7, "#D07A3A"); P.r(3, 5, 2, 4, "#E8A060"); P.r(0, 6, 2, 2, "#8A4A24"); P.r(14, 6, 2, 2, "#8A4A24"); }),
    // a tray of food going to a door (500)
    doorTray: sprite(17, 8, function (P) { P.el(0, 3, 17, 5, "#A8742E"); P.el(1, 3, 15, 4, "#E0B060"); P.el(2, 2, 6, 3, "#F4EFE4"); P.el(3, 3, 4, 1, "#8A5A30"); P.el(9, 2, 6, 3, "#F4EFE4"); P.r(10, 2, 4, 1, "#D9A25E"); P.p(11, 3, "#7A4A22"); }),
    // the neighbours' doors: pickles, honey, a pan of eggs
    pickles: sprite(9, 11, function (P) { P.r(1, 2, 7, 8, "#E8F0E0"); P.r(2, 3, 5, 6, "#C8A040"); P.p(3, 4, "#E8503F"); P.p(5, 6, "#6EBE58"); P.p(4, 7, "#F2C14A"); P.r(2, 0, 5, 2, "#C8443A"); }),
    honey: sprite(9, 11, function (P) { P.r(1, 3, 7, 7, "#F2A830"); P.r(2, 4, 2, 5, "#FFD068"); P.r(2, 1, 5, 2, "#8A6224"); P.r(1, 6, 7, 2, "#F4EFE4"); }),
    eggPan: sprite(16, 8, function (P) { P.r(0, 4, 4, 1, "#3A3434"); P.el(3, 2, 12, 5, "#3A3A40"); P.el(4, 2, 10, 4, "#55555E"); P.el(5, 2, 4, 3, "#FFFFFF"); P.p(6, 3, "#F2B020"); P.el(9, 3, 4, 3, "#FFFFFF"); P.p(10, 4, "#F2B020"); }),
    // her teapot, her glasses, her mint
    teapot: sprite(14, 12, function (P) { P.r(6, 0, 2, 1, "#8A8E94"); P.el(3, 1, 8, 3, "#C8CED6"); P.el(2, 3, 10, 8, "#A8AEB6"); P.el(3, 3, 8, 6, "#D8DEE6"); P.line(11, 5, 13, 2, "#A8AEB6"); P.r(0, 4, 2, 4, "#8A8E94"); P.p(4, 5, "#FFFFFF"); }),
    teaGlass: sprite(7, 9, function (P) { P.r(2, 2, 3, 6, "#E8F2F4"); P.r(2, 3, 3, 5, "#B8452A"); P.p(2, 2, "#FFFFFF"); P.el(3, 0, 4, 3, "#4C9A4C"); }),
    loaves: sprite(15, 8, function (P) { P.el(0, 3, 15, 5, "#E8E2D6"); P.el(1, 2, 5, 4, "#D9A25E"); P.el(5, 1, 5, 4, "#E0AE6A"); P.el(9, 2, 5, 4, "#D9A25E"); P.p(3, 3, "#F0C888"); P.p(7, 2, "#F0C888"); P.p(11, 3, "#F0C888"); }),
    // Saber's thin wooden wedges, and the clay water jug (qulla) at imsak
    wedge: sprite(11, 6, function (P) { [0, 4].forEach(function (x) { P.line(x, 5, x + 6, 2, "#C8935A"); P.line(x, 4, x + 6, 2, "#E0AE78"); }); }),
    qulla: sprite(9, 13, function (P) { P.r(3, 0, 3, 3, "#B8643A"); P.el(1, 3, 7, 9, "#C8743E"); P.el(2, 4, 4, 6, "#D8904E"); P.r(2, 11, 5, 1, "#8A4A24"); }),
    // Saber's toolbox, the one he nearly sold, on his way to his first morning at the mosque
    toolbox: sprite(16, 10, function (P) { P.r(1, 3, 14, 6, "#8A5A30"); P.r(1, 3, 14, 1, "#B07A48"); P.r(1, 8, 14, 1, "#5A3A20"); P.r(5, 0, 6, 1, "#5A5A64"); P.r(5, 0, 1, 3, "#5A5A64"); P.r(10, 0, 1, 3, "#5A5A64"); P.r(7, 5, 2, 2, BRASS[1]); }),
    drawing: sprite(10, 9, function (P) { P.r(1, 1, 8, 7, "#F8F4EA"); P.r(3, 2, 2, 2, "#C8946A"); P.r(3, 4, 2, 2, "#3E78C2"); P.el(5, 4, 4, 3, "#F4F1EA"); P.p(6, 5, "#D9A060"); P.r(1, 1, 8, 1, "#E8E2D6"); })
  };
  WD.ITEMS = Object.assign(WD.ITEMS || {}, IT);

  /* ================= her window, her door, Nemat's basket ================= */
  function drawWindow(R) {
    var w = win();
    if (!w) return;
    var st = R.st, lamp = lampNow(st, R.time), x = w.x, y = w.y, ww = w.w, wh = w.h;
    if (lamp === 0) {
      R.rect(x, y, ww, wh, "#3A2838"); R.rect(x, y, ww, 2, "#2A1C2A");
    } else if (lamp === 1) { // the small lamp: a warm spot in the dark, and her by it (laid out between the bars)
      var fl = 0.85 + 0.15 * Math.sin(R.T * 9) * Math.sin(R.T * 5.3);
      R.rect(x, y, ww, wh, "#16121E");
      R.rect(x + 2, y + 3, 7, 9, "#3A2420"); R.rect(x + 2, y + 5, 4, 7, "#5A3424"); // the lamp's light on the wall and the table
      R.rect(x + 2, y + 9, 2, 1, "#C8963E"); R.alpha(fl); R.rect(x + 2, y + 7, 1, 2, "#FFE7A0"); R.rect(x + 3, y + 8, 1, 1, "#F2A050"); R.alpha(1); // a little oil lamp
      if (st.omyIn !== 0) {
        R.rect(x + 6, y + 2, 3, 4, "#3A4E8E"); R.rect(x + 6, y + 3, 1, 3, "#D8A27A"); R.rect(x + 6, y + 2, 1, 1, "#5A6EAE"); // her hijab, her face turned to the lamp
        R.rect(x + 6, y + 7, 3, 5, "#33437A"); R.rect(x + 6, y + 7, 1, 5, "#5A6EAE"); // her shoulders, lit on the lamp's side
        R.rect(x + 4, y + 7, 1, 1, "#F4F4F8"); R.rect(x + 4, y + 8, 1, 2, "#E07A3A"); // the glass of tea, full, by her hand
        R.rect(x + 10, y + 11, 3, 1, "#E8E2D6"); R.rect(x + 10, y + 10, 1, 1, "#E0AE6A"); R.rect(x + 11, y + 10, 1, 1, "#D9A25E"); R.rect(x + 12, y + 10, 1, 1, "#E0AE6A"); // three loaves in a cloth, untouched
      }
    } else { // the big lamp: the whole room lit
      R.rect(x, y, ww, wh, "#F2C870"); R.rect(x + 3, y + 2, ww - 6, wh - 4, "#FFE7A8"); R.rect(x + 6, y, 2, 2, "#FFF6D8");
      if (st.omyIn === 1) { R.rect(x + 6, y + 3, 4, 4, "#2B3F78"); R.rect(x + 5, y + 7, 7, 5, "#33437A"); }
    }
    if (st.kidsWin) { // two sleepy faces pressed to the bars, against the lamp (Youssef yawning)
      R.rect(x + 2, y + 1, 3, 2, "#24191E"); R.rect(x + 1, y + 2, 1, 1, "#24191E"); // Youssef's curls
      R.rect(x + 2, y + 3, 3, 3, "#A8724C"); R.rect(x + 2, y + 4, 1, 1, "#2A1A2C"); R.rect(x + 4, y + 4, 1, 1, "#2A1A2C"); R.rect(x + 3, y + 5, 1, 1, "#4A1A20");
      R.rect(x + 2, y + 7, 3, 5, "#D23B33");
      R.rect(x + 10, y + 1, 3, 2, "#5A3524"); R.rect(x + 9, y + 3, 1, 3, "#5A3524"); R.rect(x + 13, y + 3, 1, 3, "#5A3524"); // Nourah, braids out past the bars
      R.rect(x + 10, y + 3, 3, 3, "#C08A64"); R.rect(x + 10, y + 4, 1, 1, "#2A1A2C"); R.rect(x + 12, y + 4, 1, 1, "#2A1A2C"); R.rect(x + 11, y + 5, 1, 1, "#B85A6A");
      R.rect(x + 10, y + 7, 3, 5, "#C266A8");
    }
    // curtains: open at the sides (pushed right back when the big lamp is on)
    var cur = "#E8B0A0", cw = lamp === 0 ? 2 : 1;
    R.rect(x, y, cw, wh, cur); R.rect(x + ww - cw, y, cw, wh, dk(cur, 0.15));
    // the bars: iron, every few pixels, one across the middle
    for (var g = x + 1; g < x + ww; g += 4) R.rect(g, y, 1, wh, "#2A2224");
    R.rect(x, y + (wh >> 1), ww, 1, "#2A2224");
    // the tin of mint on the sill (a tin of ghee once; now her mint for the tea)
    var tx = x + 1, ty = y + wh - 2;
    R.rect(tx, ty, 4, 3, "#8E9AA4"); R.rect(tx, ty, 4, 1, "#C0C8D0"); R.rect(tx + 1, ty + 1, 2, 1, "#E8C040");
    R.rect(tx, ty - 2, 1, 2, "#4C9A4C"); R.rect(tx + 1, ty - 3, 1, 3, "#6EBE58"); R.rect(tx + 2, ty - 2, 1, 2, "#4C9A4C"); R.rect(tx + 3, ty - 3, 1, 2, "#7ACB6A");
  }
  function drawDoor(R) {
    var d = door();
    if (!d || !R.st.omyDoor) return;
    var lamp = lampNow(R.st, R.time), inside = lamp === 2 ? "#6A4A34" : lamp === 1 ? "#24181E" : "#3A2838";
    R.rect(d.x + 2, d.y + 4, d.w - 4, d.h - 4, inside);
    if (lamp === 2) { R.rect(d.x + 4, d.y + 8, d.w - 8, d.h - 10, "#8A6444"); R.alpha(0.35); R.rect(d.x, d.y + d.h, d.w, 6, "#FFD98A"); R.alpha(1); } // the light spills onto the lane
    R.rect(d.x + 2, d.y + 4, 2, d.h - 4, "#3F8B5C"); R.rect(d.x + 2, d.y + 4, 1, d.h - 4, "#5DAA77"); // the door leaf, swung in
  }
  var CHAIR = A.PROPS.chair ? A.PROPS.chair({ f: 0, c: "#3E78C2" }) : null;
  function drawStep(R) { // her plate on the doorstep, under its cloth; the empty chair waiting across from her door
    var d = door();
    if (!d) return;
    if (R.st.omyStep) { var x = d.x + 3, y = d.y + d.h + 1; R.rect(x, y + 2, 9, 3, "#2E5A9A"); R.rect(x + 1, y + 2, 7, 2, "#F4F1EA"); R.rect(x + 1, y, 7, 3, "#FFFFFF"); R.rect(x + 1, y + 2, 7, 1, "#D84A5A"); }
  }
  function drawChair(R) { var d = door(); if (d && R.st.chair && CHAIR) R.img(CHAIR, d.x + 2, d.y + d.h + 22 - CHAIR.height); }
  function drawBasket(R) {
    var k = R.st.nbasket || 0, b = balcony();
    if (!b || k <= 0) return;
    var x = b.x + b.w - 8, y0 = b.y + 2, y1 = y0 + 4 + Math.min(1, k) * 32, sw = Math.round(Math.sin(R.T * 1.7) * Math.min(1, k));
    for (var y = y0; y < y1; y++) R.rect(x + Math.round(sw * (y - y0) / (y1 - y0 || 1)), y, 1, 1, "#E8DCC4");
    var bx = x + sw - 4;
    R.rect(bx, y1, 9, 6, "#B98A55"); R.rect(bx, y1, 9, 1, "#D9AA70"); R.rect(bx + 1, y1 + 3, 7, 1, "#8A6238");
    if (R.st.nbasketK !== 0) { R.rect(bx + 1, y1 - 2, 7, 2, "#F4EFE4"); R.rect(bx + 2, y1 - 3, 5, 1, "#F8F4EA"); } // the cheese plate, sticking out
  }

  /* ================= the lane's tables ================= */
  // Three tall tables end to end between her door and ours (none the same height), and her low round table for the
  // kids by our door, on floor cushions. Base line y 700; people sit behind them at y 690, facing you.
  var BASE = 700;
  var TABLES = [
    { id: "sameh", n: 3, x: 34, legs: 11, top: "#4F8A6A", edge: "#2F6A4E", cloth: "news" },   // Om Sameh's: green paint, newspaper on it
    { id: "ours", n: 1, x: 62, legs: 9, top: "#C8935A", edge: "#8A5A30", cloth: "flowers" }, // ours: the kitchen table, a plastic cloth with flowers
    { id: "nemat", n: 2, x: 90, legs: 10, top: "#F4EFE4", edge: "#B8B0A0", cloth: "lace" }    // Nemat's: lace
  ];
  var TW = 28;
  function tableTop(t) { return BASE - t.legs - 10; } // y of the top surface's back edge
  function drawTable(R, t, j) {
    var x = t.x, y = tableTop(t) + j;
    R.alpha(0.25); R.rect(x + 1, BASE - 1, TW - 2, 2, "#1A1020"); R.alpha(1); // its shadow
    // legs (the short one stands on Saber's wedge once he's been)
    R.rect(x + 2, y + 10, 2, BASE - y - 10, dk(t.edge, 0.1)); R.rect(x + TW - 4, y + 10, 2, BASE - y - 10, dk(t.edge, 0.1));
    R.rect(x + 3, y + 8, 1, 4, dk(t.edge, 0.3)); R.rect(x + TW - 3, y + 8, 1, 4, dk(t.edge, 0.3));
    // top and apron
    R.rect(x, y, TW, 8, t.top); R.rect(x, y, TW, 1, lt(t.top, 0.25)); R.rect(x, y + 8, TW, 2, t.edge);
    if (t.cloth === "news") { R.rect(x + 2, y + 1, 12, 6, "#E8E4D8"); R.rect(x + 13, y + 2, 12, 6, "#DEDAD0"); for (var ny = y + 2; ny < y + 7; ny += 2) { R.rect(x + 3, ny, 9, 1, "#A8A49A"); R.rect(x + 14, ny + 1, 9, 1, "#A8A49A"); } }
    else if (t.cloth === "flowers") { R.rect(x + 1, y + 1, TW - 2, 7, "#F4EFE4"); for (var fx = x + 3; fx < x + TW - 2; fx += 6) { R.rect(fx, y + 2, 2, 2, "#E8503F"); R.rect(fx + 3, y + 5, 2, 2, "#F2C14A"); R.rect(fx + 1, y + 4, 1, 1, "#6EBE58"); } R.rect(x + 1, y + 8, TW - 2, 1, "#E8503F"); }
    else if (t.cloth === "lace") { for (var lx = x + 1; lx < x + TW - 1; lx += 2) R.rect(lx, y + 8, 1, 2, "#FFFFFF"); R.rect(x + 1, y + 1, TW - 2, 1, "#FFFFFF"); }
  }
  function plate(R, x, y, food) { // a plate on a table, seen from above at a slant: x, y its top-left
    R.rect(x, y + 1, 7, 3, "#E8E2D6"); R.rect(x + 1, y, 5, 4, "#F8F4EA");
    if (food === "ful") { R.rect(x + 2, y + 1, 3, 2, "#8A5A30"); R.rect(x + 3, y + 1, 1, 1, "#E8C040"); }
    else if (food === "egg") { R.rect(x + 2, y + 1, 3, 2, "#FFFFFF"); R.rect(x + 3, y + 1, 1, 1, "#F2B020"); }
    else if (food === "cheese") { R.rect(x + 2, y + 1, 3, 2, "#FFFFFF"); R.rect(x + 4, y + 1, 1, 1, "#E8503F"); }
    else if (food === "tameya") { R.rect(x + 2, y + 1, 1, 1, "#7A4A22"); R.rect(x + 4, y + 1, 1, 1, "#7A4A22"); R.rect(x + 3, y + 2, 1, 1, "#7A4A22"); }
    else if (food === "yoghurt") { R.rect(x + 2, y + 1, 3, 2, "#F4F4F8"); }
  }
  function bread(R, x, y) { R.rect(x, y + 1, 6, 2, "#D9A25E"); R.rect(x + 1, y, 4, 1, "#E0AE6A"); R.rect(x + 2, y + 1, 1, 1, "#F0C888"); }
  function glass(R, x, y) { R.rect(x, y, 2, 3, "#E8F2F4"); R.rect(x, y + 1, 2, 2, "#B8452A"); }
  function quarter(R, x, y) { R.rect(x, y, 2, 1, "#E0AE6A"); R.rect(x, y + 1, 1, 1, "#D9A25E"); } // a quarter of one of her loaves, on every plate
  function foodOn(R, t, j) {
    var st = R.st, x = t.x, y = tableTop(t) + j + 1;
    if (t.id === "ours" && st.fOurs) { plate(R, x + 2, y, "ful"); plate(R, x + 10, y + 1, "egg"); plate(R, x + 19, y, "cheese"); plate(R, x + 14, y + 4, "yoghurt"); bread(R, x + 4, y + 4); }
    if (t.id === "nemat" && st.fCheese) { R.rect(x + 3, y + 1, 9, 5, "#F4EFE4"); R.rect(x + 4, y + 1, 7, 3, "#F8F4EA"); R.rect(x + 6, y + 2, 1, 1, "#3F8C3F"); plate(R, x + 15, y + 1, "cheese"); R.rect(x + 23, y + 1, 3, 4, "#C8343A"); R.rect(x + 23, y, 3, 1, "#F4EFE4"); } // her cheese, and a jar of jam
    if (t.id === "sameh" && st.fSameh) { plate(R, x + 3, y + 1, "tameya"); R.rect(x + 13, y, 3, 5, "#C8E0F0"); R.rect(x + 13, y + 2, 3, 3, "#8EC8E8"); plate(R, x + 18, y + 1, "egg"); } // ta'meya, a jug of water, eggs
    if (st.fDoors) { // the neighbours' doors: pickles, honey, a pan of eggs
      if (t.id === "sameh") { R.rect(x + 9, y + 4, 3, 4, "#C8A040"); R.rect(x + 9, y + 3, 3, 1, "#C8443A"); }
      if (t.id === "nemat") { R.rect(x + 13, y + 4, 3, 3, "#F2A830"); R.rect(x + 13, y + 3, 3, 1, "#8A6224"); }
      if (t.id === "ours") { R.rect(x + 21, y + 4, 6, 3, "#3A3A40"); R.rect(x + 22, y + 4, 2, 2, "#FFFFFF"); R.rect(x + 24, y + 5, 2, 1, "#FFFFFF"); }
    }
    if (st.fBread) { bread(R, x + 9, y - 1); bread(R, x + 17, y + 5); }
    if (st.fFul && t.id === "ours") { R.rect(x + 9, y - 3, 10, 6, "#B8642E"); R.rect(x + 10, y - 3, 8, 2, "#8A5A30"); R.rect(x + 11, y - 3, 2, 1, "#E8C040"); R.rect(x + 10, y + 1, 3, 2, "#E8A060"); R.rect(x + 17, y - 5, 1, 3, "#8A8E94"); } // the copper pot in the middle, its ladle
    if (st.fFul && t.id !== "ours") { plate(R, x + 9, y + 3, "ful"); }
    if (st.fTea) { glass(R, x + 4, y + 5); glass(R, x + 12, y + 5); glass(R, x + 22, y + 5); if (t.id === "ours") { R.rect(x + 11, y - 4, 6, 5, "#A8AEB6"); R.rect(x + 12, y - 4, 4, 3, "#D8DEE6"); R.rect(x + 13, y - 5, 2, 1, "#8A8E94"); R.rect(x + 17, y - 3, 2, 1, "#A8AEB6"); } }
    if (st.fLoaves) { quarter(R, x + 3, y + 1); quarter(R, x + 11, y + 2); quarter(R, x + 20, y + 1); }
  }
  // her low round table for the kids, on floor cushions, by our door
  var TAB = { x: 124, y: 708 };
  function drawTabliya(R) {
    var st = R.st, x = TAB.x, y = TAB.y - 9;
    [[-6, 2, "#C8443A"], [24, 2, "#2F5FB0"]].forEach(function (c) { R.rect(x + c[0], y + c[1] + 3, 8, 4, c[2]); R.rect(x + c[0], y + c[1] + 3, 8, 1, lt(c[2], 0.3)); }); // the side cushions
    R.alpha(0.25); R.rect(x + 2, TAB.y - 1, 22, 2, "#1A1020"); R.alpha(1);
    R.rect(x + 4, y + 6, 2, 3, WOOD[2]); R.rect(x + 20, y + 6, 2, 3, WOOD[2]);
    R.rect(x + 2, y, 22, 6, "#E0B050"); R.rect(x + 1, y + 1, 24, 4, "#E0B050"); R.rect(x + 3, y, 20, 1, "#EAC064"); R.rect(x + 2, y + 5, 22, 1, "#B8862E");
    if (st.fKids) { bread(R, x + 4, y + 1); plate(R, x + 12, y, "egg"); plate(R, x + 17, y + 2, "cheese"); if (st.fTea) glass(R, x + 10, y + 3); if (st.fLoaves) quarter(R, x + 7, y + 3); }
  }
  function drawLane(R) {
    var st = R.st, n = st.lane || 0;
    if (!n) return;
    TABLES.forEach(function (t, i) {
      if (t.n > n) return;
      var j = st.wobble && !st.wedges ? Math.round(Math.sin(R.T * 7 + i * 2.1) * 0.6) : 0; // rocking on its short leg
      drawTable(R, t, j); foodOn(R, t, j);
      if (st.wedges) { R.rect(t.x + 1, BASE - 1, 4, 1, "#E0AE78"); R.rect(t.x + TW - 5, BASE - 1, 4, 1, "#E0AE78"); }
    });
  }
  // the pressure lamp (كلوب) on a nail in the wall between her house and ours, hissing over the tables
  var KLOB = { x: 92, y: 644 };
  function drawKlob(R) {
    if (!R.st.klob) return;
    var x = KLOB.x, y = KLOB.y;
    R.rect(x, y - 12, 1, 3, "#3A3434"); R.rect(x - 1, y - 9, 3, 1, BRASS[0]);
    R.rect(x - 3, y - 8, 7, 2, BRASS[1]); R.rect(x - 2, y - 6, 5, 4, "#FFF6D8"); R.rect(x - 1, y - 5, 3, 2, "#FFFFFF");
    R.rect(x - 3, y - 2, 7, 1, BRASS[0]); R.rect(x - 2, y - 1, 5, 3, BRASS[1]); R.rect(x - 2, y - 1, 1, 3, BRASS[2]);
  }
  var FIX = [
    { layer: "sort", y: 660.3, draw: function (R) { if (H1) { drawWindow(R); drawDoor(R); } } },
    { layer: "sort", y: 664, draw: drawStep },
    { layer: "sort", y: 682, draw: drawChair },
    { layer: "sort", y: 660.4, draw: function (R) { drawBasket(R); drawKlob(R); } },
    { layer: "sort", y: BASE, draw: drawLane },
    { layer: "sort", y: TAB.y, draw: function (R) { if ((R.st.lane || 0) >= 4) drawTabliya(R); } }
  ];

  /* ================= lights ================= */
  WD.LIGHTS = WD.LIGHTS || [];
  function wl(k) { return function (T, st) { var w = win(); if (!w || !st) return null; var l = lampNow(st, H.map.time()); return k(l, T); }; }
  WD.LIGHTS.push(
    // her window: the small lamp is a warm spot; the big lamp lights the lane in front of it
    { x: 44, y: 639, r: 20, c: [255, 170, 90], when: "on", g: 0.9, dyn: wl(function (l, T) { return l === 1 ? [0.8 + 0.1 * Math.sin(T * 9)] : null; }) },
    { x: 46, y: 640, r: 36, c: [255, 210, 140], when: "on", g: 0.7, dyn: wl(function (l) { return l === 2 ? [1] : null; }) },
    // the pressure lamp, white and bright, over the whole table
    { x: KLOB.x, y: KLOB.y - 4, r: 84, c: [255, 240, 210], when: "on", g: 0.9, dyn: function (T, st) { return st && st.klob ? [0.92 + 0.05 * Math.sin(T * 23)] : null; } }
  );

  /* ================= frame 2 of درب الفوانيس: Nourah's tile ================= */
  function addTile() {
    if (!H.darb || !H.darb.TILES) return;
    H.darb.TILES[2] = { // her mother in her navy hijab, pouring from the big teapot, four tables in a row under her
      paint: function (P, x, y) {
        P.map(x, y, [
          "ppnnpppp",
          "pnssnppp",
          "pnnnnttp",
          "nnnnntap",
          "nnnnnpap",
          "ppppppap",
          "wwwwwwww",
          "lplplplp"], { p: "#F2C0B0", n: "#2B3F78", s: "#C8946A", t: "#C8CED6", a: "#C2552E", w: "#8A5A30", l: "#5A3A22" });
      },
      t: "بلاطة مرسومة بإيد عيّل: ست بطرحة كحلي بتصب شاي من براد كبير، وتحتها ترابيزات ورا بعض. وتحتها بخط عيال مايل: «ماما · ٢ رمضان»."
    };
  }
  addTile();

  H.lane = { TABLES: TABLES, TAB: TAB, KLOB: KLOB, win: win, door: door };
})();
