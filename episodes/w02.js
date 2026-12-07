/*
  Day 2 · أول صيام ليوسف · played in the world (walk.html, js/world.js). The story of DAY2.md.
  ------------------------------------------------------------
  Youssef fasts his first full day tomorrow, and wants a real suhoor and the musaharati to call his name. At Hamdi's
  grocery his mother quietly puts back the eggs, the cheese and the halawa she wanted for his suhoor. You see it once;
  nobody says it out loud, and she never learns who helped. At 3 AM Zeinhom, who knows every window in the hara, shows
  you the ones that stay dark at suhoor, and his round leaves something on their doors.
    1. door      asr, at home: Nourah and Youssef bring Om Youssef's qatayef; Youssef's first fast    (choice)
       dish      mama empties the plate (it never goes back empty) and sends you to Hamdi's for yoghurt
    2. grocer    before maghrib, Hamdi's grocery: she puts back the eggs, the cheese, the halawa         (GIVE 1)
                 free: her plate goes back with our own suhoor on it; paid: Saad runs after her with the bag,
                 and at 200/500 Hamdi tears her page (or every page) out of his credit book
       plate     home: mama fills the plate (our eggs and cheese and halawa, or her béchamel)
    3. omdoor    at her door: how you give the plate back                                                (choice)
       iftar     maghrib at home: the cannon, her qatayef
    4. suhoor    2:45 AM: the drum under our window; and Youssef?                                        (choice)
       awake     every path: Youssef at his door with an egg sandwich; Zeinhom and the dark windows
    5. (awake)   what the round leaves on the dark windows' doors                                        (GIVE 2)
                 the round starts at Sayed's tent, where the bread or the bags are handed over
    6. tent      inside Sayed's tent: the gorilla, the two tanouras; the last call before imsak is Youssef's (choice)
       imsak     back at her door: the qulla, the imsak cannon, the fajr adhan
    7. (imsak)   after fajr: the mosque, her doorstep, or the roof                                       (choice)
  Running jokes: Youssef "sleeps like a stone"; Nourah owns the ball; Hamdi's "she forgot it".
  The street things (her window, Hamdi's counter, the round's windows and doors) are js/hara-lane.js.
  A node: see episodes/w01.js. dir: 0 down, 1 up, 2 left, 3 right.
*/
window.HARA = window.HARA || {}; HARA.worldEpisodes = HARA.worldEpisodes || {};
(function () {
  // her plate as it goes back: our own suhoor on it (the free way), else mama's béchamel
  function plate(who, ms) {
    return [
      { if: "gave_g1_free", do: [["item", who, "plateSuhoor", ms || 0]] },
      { if: "!gave_g1_free", do: [["item", who, "platePasta", ms || 0]] }
    ];
  }
  // Hamdi hands over mama's yoghurt, at the end of every way at his counter
  var YOGHURT = [["item", "hamdi", "yoghurt", 400], ["item", "hamdi", null], ["item", "me", "yoghurt", 400], ["item", "me", null]];
  // Saad runs after her with what she put back
  function saadRuns(item) {
    return [
      ["item", "saad", item, 400],
      { who: "saad", name: "سعد", t: "«حاضر يا جدّو!»" },
      ["walk", "saad", 400, 690, 2, 1.7], ["gone", "saad"]
    ];
  }
  /* ---------- the round, on foot ----------
     Zeinhom's round as it happens, on screen and without a cut to black: out of the lane to Sayed's tent (every night it
     starts at the tent door, where Sayed keeps him a plate of ful), then the dark windows: the lilac house by the café,
     the ochre house on the mosque square and the pink one across it, and back to the tent. He beats his drum as he walks
     and calls up at the lit windows; whoever answers, answers over their own head without stopping anyone. Whoever's
     carrying walks along behind him (["along"]). Doors: c2 (503, 452), n3 (405, 236), n2 (121, 236), their bases. */
  var CREW = [["youssef", 13, -7], ["me", 13, 8]];
  // one walk: to [x, y, face], the drum going (["beat"]), the crew along behind him. calls: [ms after setting off, who,
  // line] said over their heads as they pass. The camera goes with him.
  function leg(to, calls, crew, speed) {
    crew = crew || CREW;
    var L = [["beat", "mesa", 0.75]];
    crew.forEach(function (c) { L.push(["along", c[0], "mesa", c[1], c[2]]); });
    L.push(["walk&", "mesa", to[0], to[1], to[2], speed || 1.9], ["track", "mesa", 1.5, 900]);
    var t = 900;
    (calls || []).forEach(function (c) { L.push(["wait", Math.max(0, c[0] - t)], ["says", c[1], c[2], 2200]); t = Math.max(t, c[0]); });
    L.push(["walk", "mesa", to[0], to[1], to[2], speed || 1.9], ["beat", "mesa"]);
    crew.forEach(function (c) { L.push(["along", c[0]]); });
    return L;
  }
  // out of the lane, round the corner to the tent door. Hamo is moved out of the doorway first, while it's out of sight
  var TO_TENT = [["place", "hamo", 40, 541, 0]].concat(leg([84, 546, 2], [
    [900, "mesa", "«اصحى يا نايم… وحّد الدايم!»"],
    [3400, "k3", "«عم زينهم جه!»"]
  ]), [
    ["walk&", "youssef", 72, 552, 1], ["walk", "me", 98, 552, 1], ["face", "mesa", 1],
    ["cam", [80, 512], 2, 700]
  ]);
  // at the tent door: the tent from outside, the gorilla through the doorway, Zeinhom's plate. pick: what is handed over
  // here (10: Shady's bread; 50 and 200: suhoor bags from Sayed; 500: nothing, the boxes are at Hamdi's)
  function tentDoor(pick) {
    return [
      "خيمة عم سيد، والسحور في عزّه: الكهارب طالعة منها لحد السطوح، وصوت المزمار والطبلة طالع من ورا القماش.",
      ["jump", "youssef"], ["emote", "youssef", "!", 300],
      { who: "youssef", t: "«حمو قالّي العصر إن الخيمة السنة دي فيها غوريلا! غوريلا بجد!»" },
      ["face", "hamo", "youssef"],
      { who: "hamo", name: "حمو", t: "«وبيرقص كمان! بس بعد اللفّة… عم زينهم مستعجل.»" },
      ["drum", "mesa", 0.8, 3, 420],
      { who: "mesa", t: "«يا سيد! خلّيلي طبق فول… وخبّيه من حمو!»" },
      { who: "sayed", name: "عم سيد", t: "«متشال يا زينهم! بعد اللفّة!»" }
    ].concat(pick || []);
  }
  // one dark window's door: who hangs it (keep: they still carry one for a later door), Zeinhom's two knocks, two low
  // strokes of the drum. d: { key, door: [x, y], gift, hang, keep, before, after }
  function hangAt(d) {
    var x = d.door[0], y = d.door[1];
    return [["walk&", "mesa", x - 10, y + 14, 1], ["walk", d.hang, x + 6, y + 7, 1]].concat(d.before || [], [
      d.keep ? ["wait", 0] : ["item", d.hang, null], ["sfx", d.gift === 3 ? "thud" : "rustle"], ["prop", "roundGift", d.gift], ["prop", d.key, 1],
      ["walk", d.hang, x + 14, y + 16, 1],
      ["walk", "mesa", x, y + 7, 1], ["sfx", "knock"], ["wait", 260], ["sfx", "knock"], ["wait", 300],
      ["drum", "mesa", 0.3, 2, 560]
    ], d.after || []);
  }
  // the round from the tent door. o: gift (1 bread, 2 a suhoor bag, 3 a Ramadan box, 4 the neighbours' plates);
  // n 1 (the café door only) or 3; hang: who hangs at each door; keep: who still carries after the first; crew: who walks
  // along; from: the walk to the first door, if not the tent door's
  function round(o) {
    var crew = o.crew || CREW, hang = o.hang || ["me", "youssef", "me"];
    var first = (o.from || leg([494, 470, 1], [
      [1200, "mesa", "«يا عم حسن! الفرن صاحي قبلي الليلة!»"],
      [3500, "hassan", "«من الساعة اتنين يا زينهم!»"],
      [5800, "mesa", "«يا أهل القهوة… السحور قبل الدور الجاي!»"],
      [8100, "maalem", "«دور واحد بس يا عم زينهم!»"]
    ], crew)).concat([
      ["cam", [503, 446], 2.2, 700],
      "البيت البنفسجي اللي جنب القهوة. الشباك اللي جنب الباب لسه ظلمة."
    ], hangAt({ key: "roundC2", door: [503, 452], gift: o.gift, hang: hang[0], keep: o.keep }), [
      "عم زينهم خبط على الباب خبطتين خفاف… خبطته هو. ودقّ دقتين واطيين على الطبلة، ومشى على طول."
    ], leg([458, 474, 2], [], crew, 1.3), [
      ["cam", [482, 462], 2, 600],
      ["wait", 500], ["prop", "roundC2", 2], ["sfx", "tap"],
      ["face", "youssef", 3], ["emote", "youssef", "!", 300],
      "ووراكم… الشباك الظلمة نوّر.",
      { who: "youssef", t: "«نوّر!»" },
      ["face", "mesa", "youssef"],
      { who: "mesa", t: "«ما تبصّش ورا يا يوسف. دي أصول المهنة.»" }
    ]);
    if (o.n === 1) return first.concat([
      ["face", "youssef", "mesa"],
      { who: "youssef", t: "«والشباكين التانيين اللي عند الجامع؟»" },
      { who: "mesa", t: "«ليهم رب… وبكرة لفّة تانية. يلا، وآخر اللفّة زي كل ليلة: الخيمة.»" }
    ], leg([84, 546, 2], [
      [1800, "mesa", "«يا ولاد الحارة… اللي صاحي يقول رمضان كريم!»"],
      [5200, "youssef", "«الغوريلا! أنا جاي يا غوريلا!»"]
    ], crew), INTO_TENT);
    // up the alley to the mosque square: the ochre house
    return first.concat(leg([420, 256, 1], [
      [1200, "mesa", "«السحور يا عباد الله… السحور!»"],
      [3500, "youssef", "«السحور!»"]
    ], crew), [
      ["cam", [410, 238], 2.1, 700],
      "البيت الأصفر اللي جنب الجامع. ونفس الحكاية: الشباك اللي جنب الباب… ظلمة."
    ], hangAt({ key: "roundN3", door: [405, 236], gift: o.gift, hang: hang[1], before: o.n3 && o.n3.before, after: o.n3 && o.n3.after }),
    // across the square, past the sheikh at the mosque door: the pink house
    leg([132, 264, 2], [
      [1000, "mesa", "«سحور يا شيخ عبد الله!»"],
      [3300, "sheikh", "«لسه بدري على الأذان يا زينهم!»"]
    ], crew), [
      ["cam", [121, 230], 2.2, 700]
    ], hangAt({ key: "roundN2", door: [121, 236], gift: o.gift, hang: hang[2], before: o.n2 && o.n2.before, after: o.n2 && o.n2.after }),
    // off toward the tent; at the corner of the square they look back
    leg([196, 292, 0], [], crew, 1.3), [
      ["face", "youssef", 1], ["face", "me", 1], ["face", "mesa", 1],
      ["cam", [116, 226], 1.6, 900],
      ["wait", 400], ["prop", "roundN2", 2], ["sfx", "tap"],
      { who: "youssef", t: "«واحد…»" },
      ["cam", [408, 226], 1.6, 1600],
      ["prop", "roundN3", 2], ["sfx", "tap"],
      { who: "youssef", t: "«اتنين…»" },
      ["cam", "mesa+youssef", 1.9, 900],
      { who: "youssef", t: "«والبنفسجي اللي عند القهوة… تلاتة!»" },
      ["face", "mesa", "youssef"],
      { who: "mesa", t: "«مش قلت لك ما تبصّش ورا؟»" },
      { who: "youssef", t: "«أنا ما بصّيتش… أنا بعدّ.»" },
      ["face", "mesa", 0],
      { who: "mesa", t: "«كده اللفّة خلصت. وآخرها زي كل ليلة… الخيمة. طبق الفول مستنيني.»" }
    ], o.home || [], leg([84, 546, 2], [
      [1800, "youssef", "«الغوريلا! أنا جاي يا غوريلا!»"]
    ], o.crewHome || CREW), INTO_TENT);
  }
  // and in through the doorway (the tent node starts inside)
  var INTO_TENT = [["walk&", "mesa", 62, 536, 1], ["walk&", "youssef", 56, 538, 1, 1.3], ["walk", "me", 68, 538, 1]];
  // the people of the last call in the tent, for a game resumed in the middle of it
  var TENT = { mesa: ["mesa", 166, 234, 3], youssef: ["youssef", 182, 198, 0] };

  HARA.worldEpisodes[2] = {
    id: 2, day: 2, dayLabel: "تاني يوم رمضان", title: "أول صيام ليوسف", start: "door", gives: 2,
    endTitle: "تاني فانوس نوّر",
    endTime: "fajr", // the lane of the lanterns, after fajr
    freeLine: "{رجّعت|رجّعتي} طبق أم يوسف بسحور من بيتنا، {ولفّيت|ولفّيتي} الحارة مع عم زينهم.",
    shareText: "تاني يوم رمضان: يوسف صايم أول يوم كامل، وعم زينهم المسحراتي عارف كل شباك في الحارة… حتى اللي ما بينوّرش. العب الحلقة ٢ من فوانيس الحارة على COH.",
    // after the story, the hara in the first light, every window lit
    roam: { time: "fajr", label: "امشي في الحارة مع أول النهار", clock: "الفجر", street: { omyLamp: 2 },
      task: "أول النهار في الحارة. {اتمشى|اتمشي} {وسلّم|وسلّمي} على اللي لسه صاحيين." },

    quests: [
      { from: "mama", t: "{هات|هاتي} علبتين زبادي للسحور من بقالة عم حمدي", done: "at_grocer" },
      { from: "mama", if: "at_grocer", t: "{رجّع|رجّعي} لأم يوسف طبقها قبل المغرب", done: "at_omdoor", subs: [
        { t: "{خد|خدي} الطبق من ماما", done: "at_plate" }] },
      { from: "mama", if: "at_omdoor", t: "{ارجع|ارجعي} البيت قبل المدفع", done: "at_iftar" }
    ],

    // Frame 2 of درب الفوانيس: Nourah's tile of her brother with the musaharati's drum (js/hara-lane.js)
    lanternStage: [["spawn", "nourah", "nourah+l", 500, 88, 2]],
    lantern: [
      ["wait", 400],
      "{نزلت|نزلتي} درب الفوانيس تاني، ونور الفجر الرمادي نازل {وراك|وراكي} على السلالم.",
      ["walk&", "me", 498, 84, 2, 1, "direct"], ["walk", "nourah", 474, 84, 3, 1, "direct"], ["face", "nourah", "me"],
      "الفانوس الأول منوّر فوق بلاطة عم صابر. وجنبه البرواز التاني… لسه فاضي.",
      ["face", "nourah", 1], ["face", "me", 1],
      "نورة طلّعت بلاطة جديدة من ورق جرنال، زي اللي قبلها، وحطّتها في البرواز رقم ٢.",
      ["face", "nourah", "me"], ["item", "me", "lantern", 600],
      { who: "nourah", t: "«{علّقه|علّقيه}… وأنا أولّعه. زي امبارح.»" },
      ["face", "me", 1], ["jump", "me", 260], ["item", "me", null], ["sfx", "tap"],
      ["darbLight"],
      ["cam", "nourah+me", 2.3, 700], ["face", "nourah", "me"], ["emote", "nourah", "♪", 400],
      { who: "nourah", t: "«رسمت يوسف وهو شايل طبلة عم زينهم. هو اللي قالّي أرسمه كده.»" },
      { who: "me", t: "«حلوة.»" },
      ["wait", 400], ["face", "nourah", 1],
      { who: "nourah", t: "«ما {تقولّوش|تقوليلوش} إنها حلوة… هيتغرّ.»" },
      "فانوسين. والظلمة رجعت لورا برواز كمان."
    ],

    nodes: {

      /* ---------- 1 · THE DOOR ---------- */
      door: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [104, 150, 2], cast: { mama: ["mama", 19, 84, 1] },
        lines: [
          ["cam", "me+mama", 1.5, 0], ["wait", 700],
          "تاني يوم رمضان. ماما في المطبخ من بدري، والبيت ريحته بصل محمّر وكمون.",
          ["sfx", "doorknock"], ["face", "me", 0], ["emote", "me", "?"],
          ["face", "mama", 0],
          { who: "mama", t: "«{شوف|شوفي} مين على الباب يا {name}… إيدي في البصل.»" },
          ["face", "mama", 1],
          ["walk", "me", 74, 170, 3],
          ["cam", [94, 152], 1.9, 700],
          ["spawn", "nourah", "nourah", 98, 236, 1], ["spawn", "youssef", "youssef", 112, 242, 1],
          ["item", "nourah", "plateCov"],
          ["walk&", "youssef", 116, 176, 2], ["walk", "nourah", 100, 172, 2],
          "نورة شايلة طبق متغطّي بفوطة بيضا بإيديها الاتنين، كأنه كنز. ويوسف وراها بينطّ.",
          { who: "nourah", t: "«ماما بتقولّكم رمضان كريم… وباعتالكم قطايف.»" },
          ["face", "mama", 0], ["emote", "mama", "!"], ["jump", "mama", 200],
          { who: "mama", t: "«قطايف أم يوسف؟! أيوه بقى… كده رمضان بقى رمضان.»" },
          ["face", "mama", 1],
          ["jump", "youssef"],
          { who: "youssef", t: "«وبكرة أنا صايم! يوم كامل، من السحور للمدفع!»" },
          ["face", "nourah", "youssef"],
          { who: "nourah", t: "«امبارح صام لحد الظهر… وبعدين شرب من الحنفية.»" },
          ["emote", "youssef", "angry", 300],
          { who: "youssef", t: "«كنت بتمضمض!»" },
          ["face", "nourah", 1], ["face", "youssef", 1],
          { who: "youssef", t: "«وماما قالت: اللي يصوم يتسحّر زي الكبار. وعم زينهم المسحراتي هينادي اسمي!»" },
          { who: "nourah", t: "«وإنت نومك تقيل زي الحجر.»" }
        ],
        choice: { prompt: "يوسف باصص لك، مستني حد يصدّقه…", options: [
          { t: "{توعده|توعديه}: «لو نمت، هخبّط لك على الشباك»", set: { promise: true }, log: "{وعدت|وعدتي} يوسف تصحّيه على السحور", next: "c_promise" },
          { t: "{تسأل|تسألي} نورة: «إيه سر القطايف دي؟»", set: { secret: true }, log: "{عرفت|عرفتي} سر قطايف أم يوسف", next: "c_secret" },
          { t: "{تراهنه|تراهنيه} إنه هينام قبل الفجر", set: { bet: true }, log: "{راهنت|راهنتي} يوسف إنه هينام قبل الفجر", next: "c_bet" }
        ]}
      },

      c_promise: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [74, 170, 3], cast: { mama: ["mama", 19, 84, 1], nourah: ["nourah", 100, 172, 2], youssef: ["youssef", 116, 176, 2] },
        lines: [
          ["face", "me", "youssef"],
          { who: "me", t: "«لو نمت… أنا هخبّط لك على الشباك وقت السحور. وعد.»" },
          ["emote", "youssef", "!"],
          { who: "youssef", t: "«وعد؟ بس {خبّط|خبّطي} جامد. ماما بتقول نومي تقيل زي الحجر.»" },
          { who: "nourah", t: "«حجر وبيشخّر كمان.»" },
          ["emote", "youssef", "angry", 300],
          ["item", "nourah", null], ["item", "me", "plateCov", 500]
        ],
        next: "dish"
      },

      c_secret: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [74, 170, 3], cast: { mama: ["mama", 19, 84, 1], nourah: ["nourah", 100, 172, 2], youssef: ["youssef", 116, 176, 2] },
        lines: [
          { who: "me", t: "«نورة… إيه سر قطايف مامتك؟ ريحتها واصلة لحد هنا.»" },
          ["emote", "nourah", "♪", 300],
          { who: "nourah", t: "«ماية ورد! وصفة تيتا…»" },
          ["emote", "nourah", "!"], ["jump", "nourah", 200],
          { who: "nourah", t: "«…يا نهار أبيض! ما {تقولش|تقوليش} لحد.»" },
          ["face", "youssef", "nourah"],
          { who: "youssef", t: "«خلاص. كده الحارة كلها عرفت.»" },
          ["item", "nourah", null], ["item", "me", "plateCov", 500]
        ],
        next: "dish"
      },

      c_bet: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [74, 170, 3], cast: { mama: ["mama", 19, 84, 1], nourah: ["nourah", 100, 172, 2], youssef: ["youssef", 116, 176, 2] },
        lines: [
          ["face", "me", "youssef"],
          { who: "me", t: "«أراهنك إنك هتنام قبل الفجر.»" },
          ["emote", "youssef", "?"],
          { who: "youssef", t: "«على إيه؟»" },
          { who: "me", t: "«على الكورة.»" },
          ["face", "nourah", "me"], ["emote", "nourah", "angry", 300],
          { who: "nourah", t: "«الكورة بتاعتي على فكرة.»" },
          ["jump", "youssef"],
          { who: "youssef", t: "«خلاص… على كورة نورة!»" },
          ["item", "nourah", null], ["item", "me", "plateCov", 500]
        ],
        next: "dish"
      },

      // The plate goes back full: that's the custom. Mama keeps it to fill it, and sends you out first.
      dish: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [74, 170, 3], cast: { mama: ["mama", 19, 84, 1], nourah: ["nourah", 100, 172, 2], youssef: ["youssef", 116, 176, 2] },
        lines: [
          ["walk", "mama", 58, 166, 3],
          ["cam", "me+mama", 1.9, 700],
          { who: "mama", t: "«{هات|هاتي} يا {name}.»" },
          ["item", "me", null], ["item", "mama", "plateQat", 400],
          ["walk", "mama", 95, 136, 0],
          "ماما فضّت القطايف في طبقنا الأزرق، وحطّته على الطبلية.",
          ["prop", "qat", 2],
          ["item", "mama", "plateEmpty"], ["walk", "mama", 58, 166, 3],
          { who: "mama", t: "«وطبق الجيران ما يرجعش فاضي. دي الأصول.»" },
          ["face", "nourah", "youssef"],
          { who: "nourah", t: "«يلا يا يوسف! الماتش هيبدأ من غيرنا!»" },
          { who: "youssef", t: "«أنا لازم أتمرّن على الصيام… بالجري!»" },
          ["walk&", "youssef", 112, 242, 0, 1.4], ["walk", "nourah", 98, 238, 0, 1.4],
          ["gone", "youssef"], ["gone", "nourah"],
          ["face", "mama", "me"], ["face", "me", "mama"],
          { who: "mama", t: "«الطبق يفضل معايا لحد ما أجهّزه. {وانزل|وانزلي} {هاتلي|هاتيلي} علبتين زبادي للسحور من عند عم حمدي البقال.»" },
          ["item", "mama", "coins", 300], ["item", "mama", null], ["item", "me", "coins", 400], ["item", "me", null],
          { who: "mama", t: "«{وسلّملي|وسلّميلي} عليه.»" }
        ],
        next: "grocer"
      },

      /* ---------- 2 · HAMDI'S GROCERY · GIVE 1 ---------- */
      // What she wanted for her son's first suhoor is on the counter. She looks at her page in his book, and puts it back.
      grocer: {
        loc: "hara", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        walk: { task: "{هات|هاتي} الزبادي من بقالة عم حمدي، في ساحة الورشة", to: { loc: "hara", spot: "grocer" },
          murmur: [{ who: "hamdi", t: "«بيض، وجبنة، وحلاوة… وإيه كمان يا ست أم يوسف؟»" }] },
        walkFrom: "home", at: [74, 170, 0],
        cast: { omyoussef: ["omyoussef", 522, 650, 1], hamdi: ["hamdi", 544, 650, 2], saad: ["saad", 562, 664, 2] },
        lines: [
          ["face", "me", 3],
          ["cam", [514, 636], 2.3, 900],
          "قدام بقالة عم حمدي. أم يوسف واقفة عند الترابيزة، وظهرها {ليك|ليكي}.",
          "وعلى الترابيزة: بيض، وجبنة بيضا، وحتة حلاوة، وباكو شاي، وكيس سكر.",
          ["face", "hamdi", "omyoussef"],
          { who: "hamdi", name: "عم حمدي", t: "«سحور ملوكي يا أم يوسف! بيض وجبنة وحلاوة…»" },
          { who: "omyoussef", t: "«بكرة أول صيام ليوسف. عايزاه يتسحّر زي الكبار.»" },
          ["emote", "hamdi", "♪", 300],
          { who: "hamdi", name: "عم حمدي", t: "«ربنا يقويه. أكتبهم في الكشكول؟»" },
          ["prop", "ledger", 0], ["item", "hamdi", "ledger", 500],
          "عم حمدي فتح كشكوله الأزرق القديم على صفحتها. وأم يوسف فضلت باصّة فيها… كتير.",
          ["emote", "omyoussef", "…", 900],
          { who: "omyoussef", t: "«لا… سيب البيض والجبنة والحلاوة يا عم حمدي. الشاي والسكر بس.»" },
          { who: "hamdi", name: "عم حمدي", t: "«يا ست أم يوسف، الحساب مش هيطير.»" },
          { who: "omyoussef", t: "«ولا هيخلص. لما ربنا يسهّل.»" },
          ["item", "hamdi", null], ["prop", "ledger", 1], ["prop", "counter", 2], ["item", "omyoussef", "smallBag", 400],
          "خدت الشاي والسكر بس. والباقي فضل مكانه على الترابيزة.",
          ["face", "omyoussef", 0], ["emote", "omyoussef", "!"],
          ["face", "me", "omyoussef"],
          { who: "omyoussef", t: "«{name}! القطايف وصلت؟»" },
          { who: "me", t: "«وصلت… وماما بتقول كده رمضان بقى رمضان.»" },
          ["emote", "omyoussef", "♪", 400],
          { who: "omyoussef", t: "«ربنا يخليهالك. يلا، ألحق أعمل الفطار.»" },
          ["walk", "omyoussef", 400, 690, 2], ["gone", "omyoussef"],
          ["cam", "hamdi+me", 2.3, 700], ["face", "hamdi", "me"], ["face", "me", "hamdi"],
          "عم حمدي بصّ للكشكول، وبعدين للبيض والجبنة والحلاوة اللي فضلوا على الترابيزة.",
          { who: "hamdi", name: "عم حمدي", t: "«أول صيام لابنها بكرة… وكانت عايزة تعمله سحور زي الكبار.»" },
          ["wait", 500],
          { who: "hamdi", name: "عم حمدي", t: "«{اؤمر|اؤمري} يا {حبيبي|حبيبتي}؟»" },
          { who: "me", t: "«علبتين زبادي… لماما.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null]
        ],
        give: { prompt: "البيض والجبنة والحلاوة لسه على الترابيزة… والكشكول مفتوح على صفحة أم يوسف.", options: [
          { key: "g1_free", price: 0, icon: "🍳", t: "طبقها يرجع لها بسحور من بيتنا: بيض وجبنة وحلاوة", log: "{رجّعت|رجّعتي} طبق أم يوسف بسحور من بيتنا", next: "g1_free" },
          { key: "g1_10", price: 10, icon: "🥚", t: "البيض اللي رجّعته يروح لها", set: { bag: true }, log: "{بعت|بعتي} لأم يوسف البيض اللي رجّعته", next: "g1_10" },
          { key: "g1_50", price: 50, icon: "🧺", t: "كل اللي رجّعته يروح لها: سحور أول صيام كامل", set: { bag: true }, log: "{بعت|بعتي} لأم يوسف سحور أول صيام ليوسف", next: "g1_50" },
          { key: "g1_200", price: 200, icon: "📒", t: "اللي رجّعته يروح لها… وصفحتها في الكشكول تتقطع", set: { bag: true, tabPaid: true }, log: "{خلّصت|خلّصتي} حساب أم يوسف عند عم حمدي", next: "g1_200" },
          { key: "g1_500", price: 500, icon: "📖", t: "اللي رجّعته يروح لها… وكل صفحات الكشكول تتقطع", set: { bag: true, tabPaid: true, allTabs: true }, log: "{خلّصت|خلّصتي} كشكول عم حمدي كله", next: "g1_500" }
        ]}
      },

      g1_free: {
        loc: "hara", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        at: [500, 656, 3], cast: { hamdi: ["hamdi", 544, 650, 2], saad: ["saad", 562, 664, 2] },
        lines: YOGHURT.concat([
          { who: "hamdi", name: "عم حمدي", t: "«{سلّملي|سلّميلي} على ماما.»" },
          "{خدت|خدتي} الزبادي. وفي دماغك حاجة واحدة: طبق أم يوسف لسه فاضي عند ماما… ومش لازم يرجع بمكرونة."
        ]),
        next: "plate"
      },

      g1_10: {
        loc: "hara", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        at: [500, 656, 3], cast: { hamdi: ["hamdi", 544, 650, 2], saad: ["saad", 562, 664, 2] },
        lines: [
          { who: "me", t: "«عم حمدي… البيض ده أنا هدفع تمنه. ويروح لأم يوسف.»" },
          ["emote", "hamdi", "!", 300],
          { who: "hamdi", name: "عم حمدي", t: "«من غير ما تعرف مين؟»" },
          { who: "me", t: "«من غير ما تعرف مين.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["emote", "hamdi", "♪", 300],
          { who: "hamdi", name: "عم حمدي", t: "«يا سعد!»" },
          ["walk", "saad", 554, 662, 2],
          { who: "hamdi", name: "عم حمدي", t: "«خد البيض ده واجري على أم يوسف. قولّها: نسيتيه.»" },
          { who: "saad", name: "سعد", t: "«بس هي ما نسيتوش يا جدّو… أنا شفتها وهي بترجّعه.»" },
          { who: "hamdi", name: "عم حمدي", t: "«قولّها نسيتيه.»" },
          ["prop", "counter", 3]
        ].concat(saadRuns("eggs"), YOGHURT, [
          { who: "hamdi", name: "عم حمدي", t: "«وده الزبادي بتاع ماما. {سلّملي|سلّميلي} عليها.»" }
        ]),
        next: "plate"
      },

      g1_50: {
        loc: "hara", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        at: [500, 656, 3], cast: { hamdi: ["hamdi", 544, 650, 2], saad: ["saad", 562, 664, 2] },
        lines: [
          { who: "me", t: "«عم حمدي… كل اللي رجّعته أم يوسف، أنا هدفع تمنه. سحور أول صيام ليوسف.»" },
          ["emote", "hamdi", "!", 300],
          { who: "hamdi", name: "عم حمدي", t: "«من غير ما تعرف مين؟»" },
          { who: "me", t: "«من غير ما تعرف مين.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          "عم حمدي لمّ البيض والجبنة والحلاوة في شنطة… وحط فوقهم علبة زبادي.",
          { who: "hamdi", name: "عم حمدي", t: "«والعلبة دي عليّا. يا سعد!»" },
          ["walk", "saad", 554, 662, 2],
          { who: "hamdi", name: "عم حمدي", t: "«خد الشنطة دي واجري على أم يوسف. قولّها: نسيتيها.»" },
          { who: "saad", name: "سعد", t: "«كلها؟ دي ما نسيتش حاجة يا جدّو، دي رجّعت كل حاجة.»" },
          { who: "hamdi", name: "عم حمدي", t: "«قولّها نسيتيها.»" },
          ["prop", "counter", 0]
        ].concat(saadRuns("fullBag"), YOGHURT),
        next: "plate"
      },

      g1_200: {
        loc: "hara", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        at: [500, 656, 3], cast: { hamdi: ["hamdi", 544, 650, 2], saad: ["saad", 562, 664, 2] },
        lines: [
          { who: "me", t: "«عم حمدي… كل اللي رجّعته أم يوسف يروح لها. وصفحتها في الكشكول… {عايز|عايزة} أخلّصها.»" },
          ["face", "hamdi", "me"], ["emote", "hamdi", "…", 800],
          { who: "hamdi", name: "عم حمدي", t: "«دي صفحة طويلة يا {ابني|بنتي}.»" },
          { who: "me", t: "«{عارف|عارفة}.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["prop", "ledger", 0], ["item", "hamdi", "ledger", 400], ["sfx", "rustle"], ["wait", 300], ["item", "hamdi", "ledgerPage", 600],
          "عم حمدي قطع الصفحة من الكشكول بالراحة، وطبّقها، وحطّها في جيبه.",
          ["item", "hamdi", null], ["prop", "ledger", 1],
          { who: "hamdi", name: "عم حمدي", t: "«يا سعد! الشنطة دي لأم يوسف. قولّها: نسيتيها. وقولّها جدّو بيقولك: الحساب خالص.»" },
          ["walk", "saad", 554, 662, 2],
          { who: "saad", name: "سعد", t: "«ولو سألتني مين اللي خلّصه؟»" },
          { who: "hamdi", name: "عم حمدي", t: "«ما تعرفش.»" },
          ["face", "saad", "me"], ["wait", 500],
          { who: "saad", name: "سعد", t: "«…ما أعرفش.»" },
          ["prop", "counter", 0]
        ].concat(saadRuns("fullBag"), YOGHURT),
        next: "plate"
      },

      g1_500: {
        loc: "hara", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        at: [500, 656, 3], cast: { hamdi: ["hamdi", 544, 650, 2], saad: ["saad", 562, 664, 2] },
        lines: [
          { who: "me", t: "«عم حمدي… كل اللي رجّعته أم يوسف يروح لها. والكشكول ده… كل الصفحات اللي فيه، {عايز|عايزة} أخلّصها.»" },
          ["face", "hamdi", "me"], ["emote", "hamdi", "!"], ["jump", "hamdi"],
          { who: "hamdi", name: "عم حمدي", t: "«كله؟!»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["prop", "ledger", 0], ["item", "hamdi", "ledger", 400],
          ["sfx", "rustle"], ["wait", 260], ["sfx", "rustle"], ["wait", 260], ["sfx", "rustle"],
          "عم حمدي قلّب الصفحات واحدة واحدة. أسامي من الحارة كلها، وجنب كل اسم رقم.",
          { who: "hamdi", name: "عم حمدي", t: "«الكشكول ده معايا من عشرين سنة.»" },
          ["sfx", "rustle"], ["wait", 200], ["sfx", "rustle"], ["wait", 200], ["sfx", "rustle"],
          "وقطّع الصفحات كلها، وقفل الكشكول على ورق أبيض.",
          ["emote", "hamdi", "♥", 600],
          { who: "hamdi", name: "عم حمدي", t: "«أول مرة يتقفل فاضي. ومحدش هيعرف… ولا أنا هقول.»" },
          ["item", "hamdi", null], ["prop", "ledger", 2],
          { who: "hamdi", name: "عم حمدي", t: "«يا سعد! الشنطة دي لأم يوسف. قولّها: نسيتيها. وقولّها جدّو بيقولك: الحساب خالص.»" },
          ["walk", "saad", 554, 662, 2],
          { who: "saad", name: "سعد", t: "«وباقي الناس اللي في الكشكول؟»" },
          { who: "hamdi", name: "عم حمدي", t: "«اللي ييجي يشتري… هيلاقي صفحته مش موجودة. وأنا هعمل نفسي ناسي.»" },
          ["prop", "counter", 0]
        ].concat(saadRuns("fullBag"), YOGHURT),
        next: "plate"
      },

      // home: mama fills the plate
      plate: {
        loc: "home", place: "plate", time: "pre", clock: "فاضل ساعة وربع على المغرب",
        walk: { task: "{ارجع|ارجعي} بالزبادي لماما", to: { enter: "home" } },
        walkFrom: "hara", at: [500, 656, 2],
        cast: { mama: ["mama", 58, 150, 0] },
        lines: [
          ["walk", "me", 74, 166, 2],
          ["cam", "me+mama", 1.9, 700], ["face", "mama", "me"],
          { who: "me", t: "«الزبادي يا ماما. وعم حمدي بيسلّم عليكي.»" },
          // the free way: you ask for the plate to go back with suhoor on it
          { if: "gave_g1_free", who: "me", t: "«ماما… طبق أم يوسف. ما نرجّعهولها بسحور؟ بيض وجبنة وحلاوة… يوسف صايم بكرة أول يوم.»" },
          { if: "gave_g1_free", do: [["emote", "mama", "!", 300], ["wait", 400], ["emote", "mama", "♥", 500]] },
          { if: "gave_g1_free", who: "mama", t: "«سحور أول صيام… دي فكرة أحلى من المكرونة كمان.»" },
          { if: "gave_g1_free", do: [["walk", "mama", 19, 86, 1], ["sfx", "clink"], ["wait", 500], ["item", "mama", "plateSuhoor", 600]] },
          { if: "gave_g1_free", t: "ماما فتحت التلاجة: بيض، وحتة جبنة بيضا، وحلاوة من البرطمان الكبير. ورصّتهم في الطبق." },
          { if: "gave_g1_free", do: [["walk", "mama", 58, 160, 3]] },
          { if: "gave_g1_free", who: "mama", t: "«الطبق ما يرجعش فاضي… ومحدش هيسأل رجع بإيه.»" },
          // the paid ways: her béchamel, as every year
          { if: "!gave_g1_free", do: [["walk", "mama", 19, 86, 1], ["item", "mama", "pastaTray", 500]] },
          { if: "!gave_g1_free", t: "ماما فتحت الفرن وطلّعت صينية مكرونة بالبشاميل… مقسومة نصين من الصبح." },
          { if: "!gave_g1_free", do: [["walk", "mama", 58, 160, 3], ["face", "mama", "me"]] },
          { if: "!gave_g1_free", who: "mama", t: "«أنا عاملة حسابهم فيها من الصبح. طبق أم يوسف بييجي كل سنة تاني يوم رمضان.»" },
          { if: "!gave_g1_free", do: [["item", "mama", "platePasta", 400]] },
          ["item", "mama", null]
        ].concat(plate("me", 500), [
          { who: "mama", t: "«يلا، {ودّيهولها|ودّيهولها} قبل ما المدفع يضرب.»" }
        ]),
        next: "omdoor"
      },

      /* ---------- 3 · OM YOUSSEF'S DOOR ---------- */
      omdoor: {
        loc: "hara", place: "omdoor", time: "pre", clock: "فاضل ساعة على المغرب",
        walk: { task: "{ودّي|ودّي} الطبق لأم يوسف. بيتها جنبنا على طول", to: { loc: "hara", spot: "omdoor" } },
        walkFrom: "hara", at: [133, 680, 2],
        lines: [
          ["walk", "me", 30, 684, 1],
          ["cam", [30, 660], 2.4, 900],
          "قدام باب أم يوسف. وعلى حرف الشباك علبة صفيح مزروع فيها نعناع."
        ],
        choice: { prompt: "هتديها الطبق إزاي؟", options: [
          { t: "{تخبط|تخبطي} {وتسلّمه|وتسلّميه} بإيديك الاتنين", set: { hands: true }, log: "{سلّمت|سلّمتي} الطبق لأم يوسف بإيديك الاتنين", next: "o_hands" },
          { t: "{تسيبه|تسيبيه} على العتبة، {وتخبط|وتخبطي} وتجري", set: { ran: true }, log: "{سبت|سبتي} الطبق على عتبتها {وجريت|وجريتي}", next: "o_run" },
          { t: "{تخبط|تخبطي} {وتقول|وتقولي}: «ماما بتقول قطايفك ملهاش حل»", set: { praise: true }, log: "{قلت|قلتي} لأم يوسف إن قطايفها ملهاش حل", next: "o_praise" }
        ]}
      },

      o_hands: {
        loc: "hara", place: "omdoor", time: "pre", clock: "فاضل ساعة على المغرب",
        at: [30, 684, 1],
        lines: plate("me", 300).concat([
          ["sfx", "doorknock"], ["wait", 700],
          ["prop", "omyDoor", 1], ["spawn", "omyoussef", "omyoussef", 19, 664, 0], ["walk", "omyoussef", 20, 671, 0],
          "الباب اتفتح، وطلعت أم يوسف، لافّة طرحتها على السريع.",
          ["face", "me", "omyoussef"], ["emote", "omyoussef", "!"],
          { who: "omyoussef", t: "«{name}؟ ده إيه ده؟»" },
          { who: "me", t: "«الطبق ما يرجعش فاضي.»" },
          "{مدّيت|مدّيتي} الطبق بإيديك الاتنين، زي ما ماما بتعمل.",
          ["item", "me", null]
        ], plate("omyoussef", 400), [
          ["emote", "omyoussef", "…", 500],
          { who: "omyoussef", t: "«{اتعلمت|اتعلمتي} الأصول دي منين؟»" },
          { who: "me", t: "«من ماما.»" },
          ["emote", "omyoussef", "♥", 400],
          { who: "omyoussef", t: "«{طالع|طالعة} لأمك.»" }
        ]),
        next: "omdoor_end"
      },

      o_run: {
        loc: "hara", place: "omdoor", time: "pre", clock: "فاضل ساعة على المغرب",
        at: [30, 684, 1],
        lines: plate("me", 300).concat([
          ["walk", "me", 20, 674, 1],
          ["item", "me", null], ["prop", "omyStep", 1],
          "{حطيت|حطيتي} الطبق على العتبة بالراحة…",
          ["sfx", "doorknock"],
          ["walk", "me", 182, 670, 3, 1.9], ["face", "me", 2],
          ["cam", [60, 670], 1.4, 700],
          "…{وجريت|وجريتي} لحد آخر الزقاق، قبل ما الباب يتفتح.",
          ["prop", "omyDoor", 1], ["spawn", "omyoussef", "omyoussef", 19, 664, 0], ["walk", "omyoussef", 20, 669, 0],
          ["emote", "omyoussef", "?", 500],
          ["prop", "omyStep", 0]
        ], plate("omyoussef", 400), [
          ["face", "omyoussef", 3],
          { who: "omyoussef", t: "«يا {ابني|بنتي}! {تعالى|تعالي} هنا!»" },
          ["emote", "me", "sweat", 400],
          "{إنت|إنتي} خلاص عند الناصية، {ولازق|ولازقة} في الحيطة."
        ]),
        next: "omdoor_end"
      },

      o_praise: {
        loc: "hara", place: "omdoor", time: "pre", clock: "فاضل ساعة على المغرب",
        at: [30, 684, 1],
        lines: plate("me", 300).concat([
          ["sfx", "doorknock"], ["wait", 700],
          ["prop", "omyDoor", 1], ["spawn", "omyoussef", "omyoussef", 19, 664, 0], ["walk", "omyoussef", 20, 671, 0],
          ["face", "me", "omyoussef"], ["emote", "omyoussef", "!"],
          { who: "omyoussef", t: "«{name}! ده إيه ده؟»" },
          { who: "me", t: "«ماما بتقول قطايفك ملهاش حل.»" },
          ["emote", "omyoussef", "♪", 400],
          "أم يوسف اتعدلت في وقفتها… زي حد افتكر حاجة حلوة.",
          { who: "omyoussef", t: "«القطايف دي كانت شغلانتي زمان… قبل العيال. كان ليّا ترابيزة، والطابور كان بيقف عندي.»" },
          ["item", "me", null]
        ], plate("omyoussef", 400), [
          ["emote", "omyoussef", "…", 500],
          { who: "omyoussef", t: "«{سلّملي|سلّميلي} عليها… {وقولّها|وقوليلها} إن الكلمة دي عندي بالدنيا.»" }
        ]),
        next: "omdoor_end"
      },

      // what she finds: our suhoor on her plate (free), or Saad's bag that came before you (paid)
      omdoor_end: {
        loc: "hara", place: "omdoor", time: "pre", clock: "فاضل ساعة على المغرب",
        at: [30, 684, 1],
        lines: [
          // the free way: she lifts the cloth
          { if: "gave_g1_free&!ran", t: "أم يوسف رفعت الفوطة… بيض، وجبنة، وحلاوة." },
          { if: "gave_g1_free&!ran", do: [["emote", "omyoussef", "!", 500]] },
          { if: "gave_g1_free&!ran", who: "omyoussef", t: "«ده… سحور!»" },
          { if: "gave_g1_free&!ran", who: "me", t: "«سحور أول صيام. من ماما.»" },
          { if: "gave_g1_free&!ran", do: [["emote", "omyoussef", "…", 900]] },
          { if: "gave_g1_free&!ran", who: "omyoussef", t: "«يوسف هيطير من الفرحة. {قولّها|قوليلها}: الطبق ده هيرجعلها… ومليان.»" },
          { if: "gave_g1_free&ran", t: "ومن عند الناصية {شفتها|شفتيها} بترفع الفوطة… وبعدين بتحط إيدها على قلبها." },
          { if: "gave_g1_free&ran", who: "omyoussef", t: "«تسلم إيدك يا جارتي.»" },
          // the paid ways: Saad got there first
          { if: "bag&!ran&!gave_g1_10", who: "omyoussef", t: "«{تصدّق|تصدّقي}؟ سعد بتاع عم حمدي لسه جايبلي شنطة جري. بيقول نسيتها!»" },
          { if: "gave_g1_10&!ran", who: "omyoussef", t: "«{تصدّق|تصدّقي}؟ سعد بتاع عم حمدي لسه جايبلي البيض جري. بيقول نسيته!»" },
          { if: "bag&!ran&!gave_g1_10", who: "omyoussef", t: "«وأنا والله رجّعتهم بإيدي.»" },
          { if: "gave_g1_10&!ran", who: "omyoussef", t: "«وأنا والله رجّعته بإيدي.»" },
          { if: "tabPaid&!ran", who: "omyoussef", t: "«وبيقولي: جدّو بيقولك الحساب خالص. خالص إزاي؟ مين اللي…»" },
          { if: "bag&!ran", do: [["face", "omyoussef", "me"], ["emote", "me", "sweat", 400]] },
          { if: "bag&!ran", t: "{بصّيت|بصّيتي} لعلبة النعناع اللي على الشباك، كأنها أهم حاجة في الدنيا." },
          { if: "bag&!ran", do: [["emote", "omyoussef", "…", 900]] },
          { if: "bag&!ran", who: "omyoussef", t: "«ربنا يجبر بخاطر اللي عملها… مين ما كان.»" },
          { if: "bag&ran", t: "ومن عند الناصية {سمعتها|سمعتيها} بتكلّم نفسها:" },
          { if: "bag&ran", who: "omyoussef", t: "«هو النهارده الحاجات بتيجي لوحدها؟»" },
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"], ["prop", "omyDoor", 0],
          ["cam", "me", 1.8, 900],
          "والباب اتقفل بالراحة. والشمس بدأت تحمرّ."
        ],
        next: "iftar"
      },

      /* ---------- MAGHRIB ---------- */
      iftar: {
        loc: "home", place: "iftar", time: "pre", clock: "فاضل ربع ساعة على المغرب",
        walk: { task: "{ارجع|ارجعي} البيت. المدفع قرّب", to: { enter: "home" } },
        walkFrom: "hara", at: [30, 684, 3],
        lines: [
          ["walk", "me", 104, 160, 1],
          ["fade", 1, 600], ["time", "maghrib", true], ["repop"],
          ["place", "me", 124, 150, 2], ["pose", "me", "sit"],
          ["cam", [96, 132], 1.8, 0], ["fade", 0, 800],
          "المغرب. الطبلية مليانة، وفي نصها طبق القطايف.",
          ["cannon"],
          "ضرب المدفع. «اللهم لك صمت»… وتمرة، وبُق مية.",
          ["item", "me", "date", 500], ["item", "me", null],
          ["face", "mama", "me"],
          { who: "mama", t: "«{دوق|دوقي} القطايف… {وقولّي|وقوليلي} مين بيعمل أحسن قطايف في الحارة.»" },
          { who: "me", t: "«أم يوسف.»" },
          ["emote", "mama", "♪", 300],
          { who: "mama", t: "«{شاطر|شاطرة}. ده الجواب الوحيد الصح.»" },
          ["wait", 500],
          { who: "mama", t: "«ويوسف الليلة هيتسحّر لأول مرة. ربنا يقويه بكرة.»" },
          { if: "bet", who: "me", t: "«وهينام قبل الفجر. أنا {مراهن|مراهنة}.»" },
          { if: "bet", who: "mama", t: "«على كورة نورة؟ ربنا يستر.»" },
          { if: "promise", who: "me", t: "«وأنا وعدته أصحّيه.»" },
          { if: "promise", who: "mama", t: "«يبقى {اصحى إنت|اصحي إنتي} الأول.»" },
          "وفطرنا… وصلّينا التراويح، والحارة نامت بدري. عشان تصحى.",
          ["fade", 1, 900]
        ],
        next: "suhoor"
      },

      /* ---------- 4 · SUHOOR ---------- */
      suhoor: {
        loc: "home", place: "suhoor", time: "suhoor", clock: "السحور · ٣:٣٠",
        me: [124, 150, 2],
        lines: [
          ["time", "suhoor", true], ["prop", "qat", 0], ["repop"],
          ["place", "me", 124, 150, 2], ["pose", "me", "sit"],
          ["cam", "me+mama", 1.7, 0],
          ["fade", 0, 1200],
          "الساعة تلاتة ونص. ماما صاحية من بدري، والسحور على الطبلية: فول وبيض وجبنة وزبادي.",
          { if: "gave_g1_free", t: "والبيض أقل من كل يوم بشوية… ومحدش جاب سيرة." },
          ["sfxv", "baza", 0.25], ["wait", 900], ["sfxv", "baza", 0.4], ["wait", 700],
          ["face", "me", 1], ["emote", "me", "!"],
          "طبلة. في الزقاق، تحت شباكنا على طول.",
          ["sfxv", "baza", 0.6],
          { who: "mesa", t: "«اصحى يا نايم وحّد الدايم… {اصحى|اصحي} يا {name}!»" },
          ["emote", "mama", "♪", 300],
          { who: "mama", t: "«عم زينهم عمره ما فوّت شباك.»" },
          { if: "promise", t: "والوعد وعد." }
        ],
        choice: { prompt: "الطبلة في الزقاق… ويوسف؟", options: [
          { t: "{تخبط|تخبطي} على شباك يوسف", set: { knocked: true }, log: "{خبطت|خبطتي} على شباك يوسف وقت السحور", next: "s_knock" },
          { t: "تجري ورا عم زينهم: «قول اسم يوسف!»", set: { followed: true }, log: "{جريت|جريتي} ورا المسحراتي عشان ينادي يوسف", next: "s_follow" },
          { t: "{تتسحر|تتسحري} مع ماما الأول", set: { ate: true }, log: "{اتسحرت|اتسحرتي} مع ماما الأول", next: "s_eat" }
        ]}
      },

      s_knock: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٣٥",
        at: [134, 676, 0],
        lines: [
          ["fade", 1, 400],
          ["go", "hara", [134, 676, 0], true], ["calm"], ["prop", "omyLamp", 0],
          ["spawn", "mesa", "mesa", 214, 694, 2], ["spawn", "jana", "k2+l", 224, 698, 2], ["spawn", "adam", "k8+l", 232, 700, 2],
          ["cam", [84, 672], 1.8, 0],
          ["fade", 0, 600],
          "{نزلت|نزلتي} الزقاق على طراطيف صوابعك. شباك يوسف ظلمة.",
          ["walk", "me", 46, 678, 1],
          ["cam", [46, 640], 3, 800],
          ["sfx", "tap"], ["wait", 350], ["sfx", "tap"], ["wait", 800],
          "ولا حس ولا خبر.",
          ["sfx", "tap"], ["wait", 200], ["sfx", "tap"], ["wait", 200], ["sfx", "tap"], ["wait", 600],
          ["prop", "omyLamp", 2], ["prop", "kidsWin", 1],
          "اللمبة نوّرت. ووشّين نعسانين لزقوا في حديد الشباك.",
          { who: "youssef", t: "«أنا صاحي! أنا صاحي!»" },
          { who: "nourah", t: "«هو بيتكلم وهو نايم. أنا اللي صاحية.»" },
          ["prop", "kidsWin", 0],
          ["cam", [70, 684], 1.6, 800],
          ["walk&", "jana", 72, 706, 2], ["walk&", "adam", 62, 710, 2], ["walk", "mesa", 48, 694, 2],
          ["face", "mesa", 1], ["drum", "mesa", 1, 4, 380],
          { who: "mesa", t: "«يا يوسف! يا صايم! اصحى يا بطل… أول سحور ليك!»" },
          ["face", "mesa", "me"],
          { who: "mesa", t: "«الحارة كلها عارفة يا {ابني|بنتي}. أمه قالتلي من العصر.»" },
          ["walk&", "jana", 214, 698, 3], ["walk&", "adam", 222, 700, 3]
        ],
        next: "awake"
      },

      s_follow: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٣٥",
        at: [134, 676, 0],
        lines: [
          ["fade", 1, 400],
          ["go", "hara", [134, 676, 0], true], ["calm"], ["prop", "omyLamp", 0],
          ["spawn", "mesa", "mesa", 158, 694, 1], ["spawn", "jana", "k2+l", 170, 698, 1], ["spawn", "adam", "k8+l", 180, 700, 1],
          ["cam", [120, 682], 1.6, 0],
          ["fade", 0, 600],
          "{نزلت|نزلتي} الزقاق جري. عم زينهم بالجلابية والطبلة، ووراه جنى وآدم بالفوانيس.",
          ["walk", "mesa", 128, 694, 2], ["face", "mesa", 1], ["drum", "mesa", 0.8, 2, 500],
          { who: "mesa", t: "«يا حاجة نعمات… اصحي يا ست الكل! الزرع سهران معاكي!»" },
          { who: "nemat", t: "«صاحية يا زينهم! أنا صاحية من قبلك!»" },
          ["walk", "me", 112, 688, 2], ["face", "mesa", "me"],
          { who: "me", t: "«عم زينهم! يوسف صايم أول يوم كامل… قول اسمه! ده مستنيه من امبارح!»" },
          ["emote", "mesa", "♪", 300],
          { who: "mesa", t: "«عارف. أمه وصّتني من العصر… بس طالما {إنت|إنتي} كمان بتوصّي، يبقى نداء مخصوص.»" },
          ["track", "mesa", 1.6, 600],
          ["walk&", "jana", 72, 706, 2], ["walk&", "adam", 62, 710, 2], ["walk&", "me", 84, 688, 2], ["walk", "mesa", 48, 694, 2],
          ["face", "mesa", 1], ["drum", "mesa", 1, 4, 380],
          { who: "mesa", t: "«يا يوسف! يا صايم! اصحى يا بطل… أول سحور ليك!»" },
          ["prop", "omyLamp", 2], ["prop", "kidsWin", 1], ["cam", [46, 639], 3.2, 700],
          "اللمبة نوّرت. ووشّين نعسانين لزقوا في حديد الشباك.",
          { who: "youssef", t: "«قال اسمي!!! {سمعت|سمعتي}؟ قال اسمي!»" },
          { who: "nourah", t: "«وقال بطل كمان. ربنا يستر.»" },
          ["prop", "kidsWin", 0],
          ["cam", [70, 684], 1.6, 700],
          ["walk&", "jana", 214, 698, 3], ["walk&", "adam", 222, 700, 3]
        ],
        next: "awake"
      },

      s_eat: {
        loc: "home", place: "suhoor", time: "suhoor", clock: "السحور · ٣:٣٥",
        me: [124, 150, 2],
        lines: [
          ["item", "me", "bread", 400],
          "{غمّست|غمّستي} العيش في الفول، وبعدين في البيض، وبعدين في الفول تاني.",
          ["face", "mama", "me"], ["emote", "mama", "!", 300],
          { who: "mama", t: "«{إنت بتاكل كأنك صايم|إنتي بتاكلي كأنك صايمة} من سنة!»" },
          { who: "me", t: "«ده فول ماما… ده مش أكل، ده واجب.»" },
          ["item", "me", null], ["emote", "mama", "♪", 300],
          ["sfxv", "baza", 0.35],
          { who: "mama", t: "«{روح|روحي} {اطّمن|اطّمني} على يوسف. لو فاته السحور هيعيّط لحد المغرب.»" },
          ["pose", "me", "stand"],
          ["fade", 1, 400],
          ["go", "hara", [134, 676, 0], true], ["calm"], ["prop", "omyLamp", 0],
          ["spawn", "mesa", "mesa", 96, 694, 2], ["spawn", "jana", "k2+l", 108, 698, 2], ["spawn", "adam", "k8+l", 118, 700, 2],
          ["cam", [96, 676], 1.6, 0],
          ["fade", 0, 600],
          ["emote", "me", "♪"],
          "{نزلت|نزلتي} الزقاق، {ولحقت|ولحقتي} عم زينهم وهو بيعدّي.",
          ["face", "mesa", "me"],
          { who: "me", t: "«عم زينهم! يوسف!»" },
          { who: "mesa", t: "«عارف، عارف. أمه قالتلي من العصر.»" },
          ["walk&", "jana", 72, 706, 2], ["walk&", "adam", 62, 710, 2], ["walk", "mesa", 48, 694, 2],
          ["face", "mesa", 1], ["drum", "mesa", 1, 4, 380],
          { who: "mesa", t: "«يا يوسف! يا صايم! اصحى يا بطل… أول سحور ليك!»" },
          ["prop", "omyLamp", 2], ["prop", "kidsWin", 1], ["cam", [46, 639], 3.2, 700],
          "اللمبة نوّرت. ووشّين نعسانين لزقوا في حديد الشباك.",
          { who: "youssef", t: "«قال اسمي!!!»" },
          { who: "nourah", t: "«وصحّاني أنا كمان. شكرًا يا عم زينهم.»" },
          ["prop", "kidsWin", 0],
          ["cam", [70, 684], 1.6, 700],
          ["walk&", "jana", 214, 698, 3], ["walk&", "adam", 222, 700, 3]
        ],
        next: "awake"
      },

      /* ---------- 5 · YOUSSEF'S SUHOOR, AND THE DARK WINDOWS · GIVE 2 ---------- */
      awake: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٤٥",
        at: [66, 690, 2], cast: { mesa: ["mesa", 48, 694, 1] },
        lines: [
          ["walk", "me", 60, 688, 2],
          ["prop", "omyDoor", 1], ["spawn", "youssef", "youssef", 19, 664, 0], ["item", "youssef", "sandwich"],
          ["walk", "youssef", 24, 678, 0],
          ["cam", "youssef+me", 2.2, 700],
          ["gone", "jana"], ["gone", "adam"], // they walked off with their lanterns; out of sight now
          "والباب اتفتح، ويوسف طالع منه، شعره منكوش، وفي إيده سندوتش بيض.",
          ["jump", "youssef"],
          { if: "!gave_g1_10", who: "youssef", t: "«بيض! وجبنة! وحلاوة! ماما عاملة سحور كبار!»" },
          { if: "gave_g1_10", who: "youssef", t: "«بيض! ماما عملتلي بيض في السحور… زي الكبار!»" },
          { if: "gave_g1_free", who: "youssef", t: "«وماما بتقول الطبق بتاعنا رجع مليان. هو الطبق ده سحري؟»" },
          { if: "gave_g1_free", who: "me", t: "«لأ. دي الأصول.»" },
          { if: "bag&!gave_g1_10", who: "youssef", t: "«وسعد بتاع عم حمدي جه قبل المغرب بشنطة! وماما قالت إنها نسيتها… وماما عمرها ما نسيت حاجة.»" },
          { if: "gave_g1_10", who: "youssef", t: "«وسعد بتاع عم حمدي جه قبل المغرب جري بالبيض! وماما قالت إنها نسيته… وماما عمرها ما نسيت حاجة.»" },
          { if: "bag", do: [["emote", "me", "sweat", 400]] },
          { if: "bet", who: "youssef", t: "«وأنا صاحي! يعني الكورة بتاعتي!»" },
          { if: "bet", t: "ونورة من جوّه البيت: «الكورة بتاعتي!»" },
          ["spawn", "omyoussef", "omyoussef", 19, 664, 0], ["walk", "omyoussef", 16, 670, 0],
          { who: "omyoussef", t: "«يوسف! كمّل سحورك جوّه، الإمساك قرّب!»" },
          ["face", "youssef", "omyoussef"],
          { who: "youssef", t: "«ماما، عايز ألف مع عم زينهم! مرة واحدة بس!»" },
          ["face", "omyoussef", "mesa"],
          { who: "mesa", t: "«سيبيه معايا يا أم يوسف. لفّة، وآخرها خيمة سيد زي كل ليلة… ويرجع قبل الإمساك. ومعاه {name}.»" },
          ["emote", "omyoussef", "…", 600],
          { who: "omyoussef", t: "«لفّة واحدة. ومن الخيمة على هنا على طول… يشرب مية.»" },
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"], ["prop", "omyDoor", 0],
          // Zeinhom shows you the dark windows
          ["cam", [56, 680], 1.7, 800], ["face", "mesa", 1],
          { who: "mesa", t: "«كل شباك في الحارة نوّر على السحور… إلا كام شباك.»" },
          { who: "mesa", t: "«تلاتين سنة بلف الحارة دي. الشباك اللي ما بينوّرش في السحور… يا صاحبه نايم، يا مفيش سحور.»" },
          ["wait", 500],
          { who: "mesa", t: "«وأنا عارف الفرق.»" },
          ["face", "youssef", "mesa"],
          { who: "youssef", t: "«طب ما نسيب لهم سحور على الباب؟ من غير ما حد يعرف…»" },
          { if: "bag", who: "youssef", t: "«…زي شنطة سعد!»" },
          { if: "!bag", who: "youssef", t: "«…زي ما طبقنا رجعلنا مليان!»" },
          ["emote", "mesa", "♪", 400],
          { who: "mesa", t: "«الواد ده هيطلع مسحراتي.»" }
        ],
        give: { prompt: "تلات شبابيك في الحارة لسه ظلمة… وعم زينهم بيعدّي على أبوابهم كل ليلة.", options: [
          { key: "z_free", price: 0, icon: "🥁", t: "{تخبط|تخبطي} مع عم زينهم على الجيران: كل بيت منوّر يطلّع حاجة", log: "{لمّيت|لمّيتي} سحور من الجيران مع عم زينهم", next: "z_free" },
          { key: "z_10", price: 10, icon: "🍞", t: "عيش سخن من أول خبزة عند عم حسن، على الأبواب التلاتة", log: "{علّقت|علّقتي} عيش سخن على تلات أبواب", next: "z_10" },
          { key: "z_50", price: 50, icon: "🛍️", t: "شنطة سحور من خيمة عم سيد على باب منهم", log: "{علّقت|علّقتي} شنطة سحور على باب", next: "z_50" },
          { key: "z_200", price: 200, icon: "🧺", t: "شنطة سحور على كل باب من التلاتة", log: "{علّقت|علّقتي} شنط سحور على تلات أبواب", next: "z_200" },
          { key: "z_500", price: 500, icon: "📦", t: "كرتونة رمضان لكل بيت منهم: رز وزيت وسكر ومكرونة، تكفي لآخر الشهر", log: "{سبت|سبتي} كراتين رمضان على تلات أبواب", next: "z_500" }
        ]}
      },

      // the free way: the lit houses of the lane give what they have, then the round
      z_free: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٥٥",
        at: [60, 688, 2], cast: { mesa: ["mesa", 48, 694, 1], youssef: ["youssef", 24, 678, 0] },
        lines: [
          { who: "me", t: "«عم زينهم! نخبط على البيوت المنوّرة… كل بيت يطلّع حاجة!»" },
          ["emote", "mesa", "♪", 300],
          { who: "mesa", t: "«دي أحلى فكرة سمعتها من تلاتين سنة.»" },
          ["walk", "mesa", 112, 694, 3], ["face", "mesa", 1], ["drum", "mesa", 0.7, 3, 420],
          { who: "mesa", t: "«يا حاجة نعمات! عندك حاجة للي شبابيكهم ظلمة؟»" },
          ["cam", [140, 628], 2, 800],
          { who: "nemat", t: "«عندي جبنة… ومش عايزة أعرف رايحة لمين!»" },
          ["sfx", "basket"], ["prop", "nbasketK", 1], ["tween", "nbasket", 0, 1, 1600],
          "والسبت نزل على الحبل… وفيه طبق جبنة.",
          ["walk", "me", 152, 674, 1], ["item", "me", "cheesePlate", 500], ["prop", "nbasketK", 0],
          ["tween&", "nbasket", 1, 0, 1200],
          ["cam", [130, 690], 1.6, 800],
          ["spawn", "n1", "w1", 214, 700, 2], ["spawn", "n3", "w3", 224, 698, 2],
          ["item", "n1", "pickles"], ["item", "n3", "breadBag"],
          ["walk&", "n1", 150, 704, 2], ["walk&", "youssef", 140, 700, 3], ["walk", "n3", 160, 700, 2],
          "وبابين في آخر الزقاق اتفتحوا: أم سعاد بطرشي، والحاجة فاطمة بعيش.",
          { who: "n1", name: "أم سعاد", t: "«الطرشي ده من البلد. اللي ما ياكلوش يفوته نص عمره.»" },
          ["item", "n3", null], ["item", "youssef", "breadBag", 400], ["item", "n1", null],
          "وحطّت برطمان الطرشي في كيس العيش اللي في إيد يوسف.",
          { who: "n3", name: "الحاجة فاطمة", t: "«والعيش ده لسه سخن. ومحدش يقول إنه مني.»" },
          ["walk&", "n1", 214, 700, 3], ["walk&", "n3", 224, 698, 3],
          { who: "mesa", t: "«يلا. أول وقفة في اللفّة… زي كل ليلة.»" }
        ].concat(TO_TENT, tentDoor(), round({ gift: 4, n: 3, keep: true })),
        next: "tent"
      },

      // 10: hot bread, from Shady at the tent door
      z_10: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٥٥",
        at: [60, 688, 2], cast: { mesa: ["mesa", 48, 694, 1], youssef: ["youssef", 24, 678, 0] },
        lines: [
          { who: "me", t: "«عيش سخن على الأبواب التلاتة… من أول خبزة عند عم حسن.»" },
          ["emote", "mesa", "♪", 300],
          { who: "mesa", t: "«شادي بيجري بعيش الخيمة كل ليلة… نلحقه عند بابها. يلا، أول وقفة في اللفّة.»" }
        ].concat(TO_TENT, tentDoor([
          ["place", "breadboy", 186, 538, 2], ["item", "breadboy", "breadBag"],
          ["walk", "breadboy", 112, 552, 2, 1.5], ["face", "breadboy", "me"], ["face", "me", "breadboy"],
          { who: "breadboy", name: "شادي صبي الفرن", t: "«عيش الخيمة، لسه طالع من الفرن!»" },
          { who: "me", t: "«يا شادي… {عايز|عايزة} تلات شنط عيش كمان. مش للخيمة.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["item", "breadboy", null], ["item", "me", "breadBag", 400], ["item", "youssef", "breadBag", 300],
          { who: "breadboy", name: "شادي صبي الفرن", t: "«تلات شنط، والعيش بيلسع! ومحدش يعرف رايحين فين؟… خلاص، أنا ما شفتش حاجة.»" },
          ["walk&", "breadboy", 292, 522, 3, 1.5]
        ]), round({ gift: 1, n: 3, keep: true })),
        next: "tent"
      },

      // 50: one suhoor bag from Sayed, for the café door
      z_50: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٥٥",
        at: [60, 688, 2], cast: { mesa: ["mesa", 48, 694, 1], youssef: ["youssef", 24, 678, 0] },
        lines: [
          { who: "me", t: "«شنطة سحور من خيمة عم سيد… على باب منهم.»" },
          ["emote", "mesa", "♪", 300],
          { who: "mesa", t: "«يبقى الخيمة أول وقفة… زي كل ليلة.»" }
        ].concat(TO_TENT, tentDoor([
          ["spawn", "sayed", "sayed", 62, 534, 0], ["walk", "sayed", 64, 544, 0], ["face", "sayed", "me"],
          { who: "me", t: "«عم سيد… شنطة سحور كاملة، لو سمحت.»" },
          ["walk", "sayed", 62, 534, 1], ["gone", "sayed"], ["wait", 900],
          ["spawn", "sayed", "sayed", 62, 534, 0], ["item", "sayed", "suhoorBag"], ["walk", "sayed", 64, 544, 0], ["face", "sayed", "me"],
          { who: "sayed", name: "عم سيد", t: "«فول وطعمية وبيض وجبنة وعيش… والطعمية لسه بتطشّ من الزيت.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["item", "sayed", null], ["item", "me", "suhoorBag", 400],
          { who: "sayed", name: "عم سيد", t: "«وما بسألش رايحة لمين… الطبلة عارفة.»" },
          ["walk", "sayed", 62, 534, 1], ["gone", "sayed"]
        ]), round({ gift: 2, n: 1 })),
        next: "tent"
      },

      // 200: three bags; Hamo carries the third, and swears he won't eat from it
      z_200: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٥٥",
        at: [60, 688, 2], cast: { mesa: ["mesa", 48, 694, 1], youssef: ["youssef", 24, 678, 0] },
        lines: [
          { who: "me", t: "«شنطة سحور من خيمة عم سيد… على كل باب من التلاتة.»" },
          ["emote", "mesa", "♪", 300],
          { who: "mesa", t: "«يبقى الخيمة أول وقفة… زي كل ليلة.»" }
        ].concat(TO_TENT, tentDoor([
          ["spawn", "sayed", "sayed", 62, 534, 0], ["walk", "sayed", 64, 544, 0], ["face", "sayed", "me"],
          { who: "me", t: "«عم سيد… تلات شنط سحور، لو سمحت.»" },
          { who: "sayed", name: "عم سيد", t: "«تلاتة؟ يا حمو! هات الشنط اللي متجهّزة!»" },
          ["walk", "hamo", 54, 536, 1], ["gone", "hamo"], ["wait", 900],
          ["spawn", "hamo", "hamo", 54, 534, 0], ["item", "hamo", "suhoorBag"], ["walk", "hamo", 50, 546, 3],
          { who: "sayed", name: "عم سيد", t: "«فول وطعمية وبيض وجبنة وعيش… والطعمية لسه بتطشّ من الزيت. وما بسألش رايحين لمين… الطبلة عارفة.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["item", "me", "suhoorBag", 400], ["item", "youssef", "suhoorBag", 300],
          { who: "hamo", name: "حمو", t: "«وأنا شايل التالتة… ومش هاكل منها. والله ما هاكل.»" },
          ["walk", "sayed", 62, 534, 1], ["gone", "sayed"]
        ]), round({ gift: 2, n: 3, hang: ["me", "youssef", "hamo"], crew: CREW.concat([["hamo", 26, 0]]),
          n2: { after: [
            ["face", "mesa", "hamo"],
            { who: "mesa", t: "«كاملة يا حمو؟»" },
            { who: "hamo", name: "حمو", t: "«كاملة!»" },
            ["wait", 700], ["emote", "hamo", "sweat", 400],
            { who: "hamo", name: "حمو", t: "«…ناقصة طعمية واحدة.»" }
          ] },
          home: [["walk&", "hamo", 40, 541, 0, 1.9]] })),
        next: "tent"
      },

      // 500: a Ramadan box for each house, from Hamdi's grocery, open until suhoor; Hamdi and Saad carry two of them
      z_500: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٥٥",
        at: [60, 688, 2], cast: { mesa: ["mesa", 48, 694, 1], youssef: ["youssef", 24, 678, 0] },
        lines: [
          { who: "me", t: "«كرتونة رمضان لكل بيت من التلاتة. رز وزيت وسكر ومكرونة… تكفّي لآخر الشهر.»" },
          ["emote", "mesa", "!", 300],
          { who: "mesa", t: "«كراتين؟ يبقى نعدّي على حمدي بعد الخيمة. فاتح لحد السحور زي كل رمضان.»" },
          ["spawn", "hamdi", "hamdi", 544, 650, 2], ["spawn", "saad", "saad", 562, 664, 2]
        ].concat(TO_TENT, tentDoor(), round({ gift: 3, n: 3, hang: ["me", "saad", "hamdi"],
          crew: CREW.concat([["hamdi", 26, -4], ["saad", 26, 10]]),
          from: leg([510, 668, 3], [
            [1200, "mesa", "«يا عم حسن! الفرن صاحي قبلي الليلة!»"],
            [3500, "hassan", "«من الساعة اتنين يا زينهم!»"]
          ]).concat([
            ["cam", [530, 650], 2.2, 700],
            ["face", "hamdi", "mesa"],
            { who: "hamdi", name: "عم حمدي", t: "«زينهم؟ إنت بتخبّط على البقالين كمان؟»" },
            { who: "mesa", t: "«جايبلك زبون يا حمدي.»" },
            ["face", "hamdi", "me"], ["face", "me", "hamdi"],
            { who: "me", t: "«عم حمدي… تلات كراتين رمضان.»" },
            ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
            { who: "hamdi", name: "عم حمدي", t: "«الكراتين دي جاهزة من أول رمضان… مستنية حد.»" },
            ["item", "hamdi", "ramadanBox", 300], ["item", "saad", "ramadanBox", 300], ["item", "me", "ramadanBox", 400],
            { who: "saad", name: "سعد", t: "«وأنا شايل واحدة لوحدي!»" },
            { who: "youssef", t: "«وأنا أشيل إيه؟»" },
            { who: "mesa", t: "«إنت شايل أتقل حاجة فينا… أول يوم صيام.»" }
          ], leg([494, 470, 1], [
            [3800, "mesa", "«يا أهل القهوة… السحور قبل الدور الجاي!»"],
            [6100, "maalem", "«دور واحد بس يا عم زينهم!»"]
          ], CREW.concat([["hamdi", 26, -4], ["saad", 26, 10]]))),
          n3: { after: [
            { who: "saad", name: "سعد", t: "«حطّيتها، ومحدش شافني!»" },
            { who: "hamdi", name: "عم حمدي", t: "«إحنا كلنا شايفينك يا سعد.»" }
          ] },
          n2: { after: [
            ["face", "hamdi", 0],
            { who: "hamdi", name: "عم حمدي", t: "«عشرين سنة بكتب في الكشكول… أول مرة أشيل كرتونة لحد باب.»" }
          ] },
          home: [
            { who: "hamdi", name: "عم حمدي", t: "«يلا يا سعد… البقالة.»" },
            ["walk&", "hamdi", 544, 650, 2, 1.2], ["walk&", "saad", 562, 664, 2, 1.4]
          ] })),
        next: "tent"
      },

      /* ---------- 6 · THE TENT, AND THE LAST CALL ---------- */
      tent: {
        loc: "tent", place: "tent", time: "suhoor", clock: "السحور · ٤:٣٠",
        at: [194, 276, 1], cast: { mesa: ["mesa", 168, 280, 1], youssef: ["youssef", 180, 286, 1] },
        lines: [
          ["fade", 1, 350],
          ["go", "tent", [194, 276, 1], true],
          ["prop", "hush", 0], ["prop", "micOff", 0],
          ["spawn", "mesa", "mesa", 168, 280, 1], ["spawn", "youssef", "youssef", 180, 286, 1],
          ["cam", [180, 120], 1.15, 0],
          ["fade", 0, 700],
          "خيمة عم سيد من جوّه. الفرقة شغالة، واتنين راقصين تنورة بيلفّوا عكس بعض على المسرح، والحارة كلها قاعدة على الطبالي.",
          ["walk&", "mesa", 166, 234, 1], ["walk&", "youssef", 180, 228, 1], ["walk&", "me", 196, 234, 1],
          ["cam", [180, 150], 1.6, 1500],
          "وقدام المسرح، وسط الناس… غوريلا. غوريلا بيرقص.",
          ["walk", "me", 196, 234, 1],
          ["cam", [180, 196], 1.9, 700],
          ["jump", "youssef"], ["emote", "youssef", "!", 300],
          { who: "youssef", t: "«غوريلا!!! حمو ما كانش بيكذب!»" },
          ["walk", "gorilla", 180, 184, 0],
          ["emote", "gorilla", "♥", 500],
          "الغوريلا وقف قدام يوسف، وخبط على صدره… وبعدين شاور على الأرض: يعني ارقص.",
          ["walk", "youssef", 182, 198, 1], ["pose", "youssef", "dance"], ["sfx", "clap"],
          ["item", "sayed", "fulPlate"], ["walk&", "sayed", 150, 234, 3],
          "ويوسف رقص. واللي قاعدين على الطبالي حواليهم بيسقّفوا.",
          ["crowd", [180, 200], 90, "emote", "♪"],
          { who: "youssef", t: "«{name}! {تعالى|تعالي}! الغوريلا بيحبني!»" },
          ["walk", "me", 196, 204, 1], ["pose", "me", "dance"], ["wait", 2200],
          ["pose", "youssef", "stand"], ["pose", "me", "stand"], ["face", "youssef", "me"],
          { who: "youssef", t: "«مين اللي جوّه الغوريلا؟»" },
          { who: "mesa", t: "«محدش يعرف. ودي أحلى حاجة فيه.»" },
          // Sayed with the plate he keeps for Zeinhom every night
          ["walk", "sayed", 150, 234, 3],
          { who: "sayed", name: "عم سيد", t: "«طبقك يا زينهم. خبّيته من حمو بالعافية.»" },
          ["item", "sayed", null], ["item", "mesa", "fulPlate", 400],
          { who: "mesa", t: "«تسلم إيدك يا سيد. ده أحلى طبق في اللفّة كلها.»" },
          ["walk&", "sayed", 34, 140, 0],
          // the last call before imsak
          ["prop", "hush", 1], ["hush"],
          ["cam", [180, 130], 1.5, 900],
          "والفرقة سكتت. والتنورتين وقفوا. والغوريلا كمان.",
          ["cam", "mesa+youssef", 2, 800],
          { who: "mesa", t: "«آخر نداء قبل الإمساك… والليلة مش بتاعي.»" },
          ["face", "mesa", "youssef"],
          { who: "mesa", t: "«يلا يا مسحراتي.»" },
          ["jump", "youssef"],
          { who: "youssef", t: "«أنا؟!»" }
        ],
        choice: { prompt: "الخيمة كلها ساكتة، ويوسف مستني…", options: [
          { t: "تخلّي عم زينهم يدّي يوسف الطبلة", set: { drum: true }, log: "يوسف ضرب طبلة المسحراتي في الخيمة", next: "y_drum" },
          { t: "تخلّي يوسف ينادي في ميكروفون عم بركات المنشد", set: { called: true }, log: "يوسف نادى على الحارة من ميكروفون الخيمة", next: "y_call" },
          { t: "{تسأل|تسألي} عم زينهم عن سر الخبطتين", set: { knockSecret: true }, log: "{عرفت|عرفتي} سر خبطة المسحراتي", next: "y_knock" }
        ]}
      },

      y_drum: {
        loc: "tent", place: "tent", time: "suhoor", clock: "السحور · ٤:٣٥",
        at: [196, 204, 2], cast: TENT, props: { hush: 1 },
        lines: [
          ["prop", "hush", 1], ["hush"],
          ["item", "mesa", null], ["item", "youssef", "baza", 500],
          "عم زينهم إدّى يوسف الطبلة والعصاية… ويوسف بصّ لها كأنها كأس العالم.",
          ["wait", 500], ["jump", "youssef"], ["sfx", "drum"], ["shake", 400, 1.4],
          "دقة واحدة… بكل قوته.",
          ["wait", 600],
          ["prop", "hush", 0], ["hush", false],
          ["cam", [180, 120], 1.5, 700],
          "وعم سلامة الطبّال رد عليه بدقة. وبعدين الرق… وبعدين المزمار. والتنورتين رجعوا يلفّوا.",
          ["crowd", [180, 200], 130, "jump"], ["sfx", "cheer"],
          ["cam", "mesa+youssef", 2, 700],
          { who: "mesa", t: "«دي مش طبلة يا يوسف… دي مدفع.»" },
          { who: "youssef", t: "«يعني الحارة صحيت؟»" },
          { who: "mesa", t: "«الحارة… والحارة اللي جنبها.»" },
          ["item", "youssef", null]
        ],
        next: "imsak"
      },

      y_call: {
        loc: "tent", place: "tent", time: "suhoor", clock: "السحور · ٤:٣٥",
        at: [196, 204, 2], cast: TENT, props: { hush: 1 },
        lines: [
          ["prop", "hush", 1], ["hush"],
          ["walk&", "youssef", 180, 116, 1, 1.3],
          ["cam", [180, 104], 2, 900],
          ["walk", "youssef", 180, 116, 1, 1.3],
          ["walk", "barakat", 180, 102, 0, 1, "direct"],
          ["prop", "micOff", 1], ["item", "barakat", "mic", 300],
          "عم بركات المنشد شال الميكروفون من على الحامل، ونزّله ليوسف.",
          ["item", "barakat", null], ["item", "youssef", "mic", 400],
          ["face", "youssef", 0], ["jump", "youssef"],
          { who: "youssef", t: "«اصحى يا نايم… وحّد الدايم!»" },
          ["shake", 300, 0.8],
          "صوته طلع من السماعات وملا الخيمة… واتشرخ في الآخر. والخيمة كلها ردّت عليه بصوت واحد:",
          { who: "tentcrowd", name: "الخيمة كلها", t: "«لا إله إلا الله!»" },
          ["crowd", [180, 200], 140, "jump"], ["sfx", "cheer"],
          ["cam", [180, 150], 1.7, 700],
          { who: "mesa", t: "«صوتك لسه فيه فول… بس ماشي.»" },
          ["jump", "youssef"],
          { who: "youssef", t: "«اصحى يا يوسف!»" },
          { who: "me", t: "«إنت صاحي يا يوسف.»" },
          { who: "youssef", t: "«بتأكّد بس.»" },
          ["item", "youssef", null], ["item", "barakat", "mic", 300], ["item", "barakat", null], ["prop", "micOff", 0],
          ["walk", "barakat", 180, 78, 0, 1, "direct"],
          ["prop", "hush", 0], ["hush", false],
          "وعم بركات رجّع الميكروفون مكانه، والفرقة رجعت تعزف."
        ],
        next: "imsak"
      },

      y_knock: {
        loc: "tent", place: "tent", time: "suhoor", clock: "السحور · ٤:٣٥",
        at: [196, 204, 2], cast: TENT, props: { hush: 1 },
        lines: [
          ["prop", "hush", 1], ["hush"],
          ["item", "mesa", null], ["item", "youssef", "baza", 400],
          "عم زينهم حط إيده على إيد يوسف، وخبطوا على الطبلة خبطتين على الخفيف.",
          ["sfxv", "baza", 0.5], ["wait", 320], ["sfxv", "baza", 0.5], ["wait", 600],
          "نفس الخبطتين اللي على الأبواب.",
          ["prop", "hush", 0], ["hush", false],
          "والفرقة رجعت تعزف.",
          ["item", "youssef", null],
          { who: "me", t: "«عم زينهم… الخبطتين دول ليه بالذات؟»" },
          ["face", "mesa", "me"],
          { who: "mesa", t: "«دي خبطة أبويا. اللي يسمعها يعرف إن اللي على الباب ده من عند ربنا… مش من عند حد.»" },
          ["wait", 500],
          { who: "mesa", t: "«وعشان كده محدش بيبص ورا.»" },
          ["face", "youssef", "mesa"],
          { who: "youssef", t: "«ده سر؟»" },
          { who: "mesa", t: "«سر المهنة. ما تقولوش لحد.»" },
          { who: "youssef", t: "«حتى نورة؟»" },
          { who: "mesa", t: "«نورة بالذات.»" }
        ],
        next: "imsak"
      },

      /* ---------- IMSAK AND FAJR, AT HER DOOR · 7 ---------- */
      imsak: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٤:٥٠",
        at: [60, 688, 2], cast: { mesa: ["mesa", 48, 694, 1], youssef: ["youssef", 30, 684, 1] },
        lines: [
          // out of the tent and straight down to the lane, as promised; his mother is at her door with the qulla
          ["fade", 1, 350],
          ["go", "hara", [98, 552, 0], true],
          ["spawn", "mesa", "mesa", 84, 548, 0], ["spawn", "youssef", "youssef", 72, 552, 0],
          ["prop", "omyDoor", 1], ["spawn", "omyoussef", "omyoussef", 19, 670, 0], ["item", "omyoussef", "qulla"],
          ["cam", [84, 540], 1.9, 0],
          ["fade", 0, 600],
          { who: "mesa", t: "«يلا يا يوسف. فاضل دقيقتين على الإمساك… وأمك مستنياك بالقلة.»" },
          ["walk&", "youssef", 30, 684, 1, 1.9],
          ["says", "youssef", "«جاي يا ماما! جاي!»", 2400]
        ].concat(leg([72, 696, 2], [[2600, "mesa", "«رمضان كريم يا حارة… والله أكرم!»"]], [["me", 13, 8]]), [
          ["walk", "me", 50, 690, 2],
          ["cam", [40, 674], 2.2, 800],
          { who: "omyoussef", t: "«الحمد لله على السلامة. اشرب يا يوسف، بسرعة.»" },
          ["item", "omyoussef", null], ["item", "youssef", "qulla", 400],
          "ويوسف لحق يشرب القلة كلها قبل المدفع… لوحده.",
          ["imsak"],
          "ومن بعيد… مدفع الإمساك.",
          { who: "omyoussef", t: "«يا يوسف! هتفرقع!»" },
          { who: "youssef", t: "«أنا بخزّن.»" },
          ["item", "youssef", null],
          ["wait", 900],
          ["adhan"], ["time", "fajr", false, true],
          ["cam", [252, 132], 1.15, 4200],
          "وبعدين… أذان الفجر. والحارة سكتت.",
          ["wait", 1600],
          "وفوق السطوح، السما بقت رمادي… وبعدين بمبي.",
          ["cam", [40, 674], 2.2, 2600],
          { who: "youssef", t: "«كده… أنا صايم؟»" },
          ["emote", "omyoussef", "♥", 500],
          { who: "omyoussef", t: "«كده إنت صايم يا حبيبي.»" },
          { if: "knockSecret", who: "youssef", t: "«ماما… أنا عارف سر. بس مش هقوله.»" },
          { if: "drum", who: "omyoussef", t: "«وإنت اللي ضربت الطبلة دي؟ أنا قلت المدفع ضرب بدري.»" },
          { if: "called", who: "omyoussef", t: "«وإنت اللي كنت بتزعّق «وحّد الدايم» في الميكروفون؟ ده أنا قلت عم زينهم صوته راح!»" },
          ["face", "mesa", "omyoussef"],
          { who: "mesa", t: "«الواد ده هيطلع مسحراتي يا أم يوسف. وأنا قلت كلمتي.»" },
          ["walk&", "mesa", 206, 694, 3], ["beat", "mesa", 0.45]
        ]),
        choice: { prompt: "الفجر أذّن…", options: [
          { t: "تصلي الفجر في الجامع مع يوسف", log: "{صليت|صليتي} الفجر في الجامع مع يوسف", next: "f_mosque" },
          { t: "{تقعد|تقعدي} مع يوسف على العتبة لحد ما النور يطلع", log: "{قعدت|قعدتي} مع يوسف على العتبة لحد النهار", next: "f_step" },
          { t: "{تطلع|تطلعي} السطوح {تشوف|تشوفي} النهار وهو طالع", log: "{طلعت|طلعتي} السطوح مع أول النهار", next: "f_roof" }
        ]}
      },

      /* ---------- AFTER FAJR ---------- */
      f_mosque: {
        loc: "mosque", place: "mosque", time: "fajr", clock: "الفجر",
        lines: [
          ["fade", 1, 700],
          ["go", "mosque", [104, 170, 1], true],
          ["spawn", "saber", "saber", 104, 124, 1], ["pose", "saber", "pray"],
          ["spawn", "youssef", "youssef", 118, 126, 1], ["pose", "youssef", "pray"],
          { if: "!fem", do: [["clearAt", [104, 148]], ["place", "me", 104, 148, 1]] },
          { if: "fem", do: [["clearAt", [106, 214]], ["place", "me", 106, 214, 1]] },
          ["pose", "me", "pray"],
          ["cam", [116, 156], 1.2, 0],
          ["fade", 0, 900],
          "الفجر في الجامع. صفين بس، وناس نعسانة… بس صاحية.",
          { if: "!fem", t: "وفي الصف اللي قدامك، يوسف واقف جنب عم صابر، على طراطيف صوابعه عشان يبان أطول." },
          { if: "fem", t: "ومن ورا المشربية، يوسف في الصف الأول جنب عم صابر، واقف على طراطيف صوابعه عشان يبان أطول." },
          ["wait", 2600],
          ["fade", 1, 600], ["pray", "end"],
          ["go", "hara", [262, 262, 3], true],
          ["place", "me", 262, 290, 1], ["spawn", "saber", "saberWork", 282, 263, 0, "work"], ["spawn", "youssef", "youssef", 248, 280, 3],
          ["cam", [270, 266], 1.9, 0], ["fade", 0, 900],
          "بعد الصلاة، عم صابر فرد الحمار الخشب قدام الجامع في أول النور، وحط عليه أول كرسي.",
          ["sfx", "hammer"], ["wait", 800],
          { who: "youssef", t: "«عم صابر! أنا صايم!»" },
          ["emote", "saber", "♪", 300],
          { who: "saber", face: "saber_smile", t: "«وأنا كمان. نشوف مين فينا يوصل المغرب الأول.»" },
          { who: "youssef", t: "«أنا!»" }
        ],
        end: true
      },

      f_step: {
        loc: "hara", place: "lane", time: "fajr", clock: "الفجر",
        at: [50, 690, 2],
        lines: [
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"],
          ["walk", "youssef", 24, 676, 0], ["pose", "youssef", "sit"],
          ["walk", "me", 36, 678, 2], ["pose", "me", "sit"],
          ["cam", [32, 668], 2.6, 900],
          "{قعدت|قعدتي} جنب يوسف على العتبة. والنور بيطلع على الزقاق شوية شوية.",
          { who: "youssef", t: "«{تفتكر|تفتكري} هوصل للمدفع؟»" },
          { who: "me", t: "«هتوصل.»" },
          { who: "youssef", t: "«ولو جعت؟»" },
          { who: "me", t: "«افتكر البيض.»" },
          ["wait", 900],
          ["pose", "youssef", "doze"],
          "وبعد دقيقة… يوسف نام وهو قاعد، وراسه على الباب.",
          { if: "bet", t: "والرهان؟ نام بعد الأذان بدقيقة… يعني {خسرت|خسرتي} بدقيقة. بس محدش هياخد كورة نورة." },
          ["prop", "omyDoor", 1], ["spawn", "omyoussef", "omyoussef", 19, 664, 0], ["walk", "omyoussef", 20, 670, 0],
          ["emote", "omyoussef", "♥", 500],
          { who: "omyoussef", t: "«أول يوم صيام… وأول مرة ينام على العتبة.»" },
          ["pose", "youssef", "stand"],
          ["walk&", "youssef", 19, 664, 1, 0.6], ["walk", "omyoussef", 22, 668, 1, 0.6],
          ["gone", "youssef"],
          ["face", "omyoussef", "me"],
          { who: "omyoussef", t: "«{روّح|روّحي} {نام|نامي} يا {name}. ربنا {يخليك|يخليكي} لأمك.»" },
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"], ["prop", "omyDoor", 0],
          ["pose", "me", "stand"],
          "والزقاق فضي… وشباك أم يوسف لسه منوّر.",
          ["cam", [46, 646], 2.4, 1200]
        ],
        end: true
      },

      f_roof: {
        loc: "roof", place: "roof", time: "fajr", clock: "الفجر",
        lines: [
          ["fade", 1, 700],
          ["go", "roof", [108, 160, 1], true],
          ["gone", "youssef"], ["gone", "nourah"], ["gone", "omyoussef"], ["gone", "mesa"],
          ["cam", [104, 54], 1.35, 0],
          ["fade", 0, 1200],
          "{طلعت|طلعتي} السطوح. الحارة تحتك لسه نايمة نص نومة، والفوانيس لسه والعة.",
          ["walk", "me", 108, 150, 1],
          "والسما فوق الجامع بقت بمبي… والنور نازل على الحارة شوية شوية.",
          ["spawn", "mama", "mama", 141, 82, 0], ["walk", "mama", 124, 152, 2],
          ["cam", "me+mama", 1.9, 900], ["face", "me", "mama"],
          { who: "mama", t: "«عم زينهم عدّى من تحت الشباك وقال: {ابنك لفّ|بنتك لفّت} معايا الحارة كلها.»" },
          ["emote", "me", "♥", 300],
          { who: "mama", t: "«ويوسف صايم النهارده. ده يوم كبير في الزقاق.»" },
          ["face", "mama", 1], ["face", "me", 1],
          "ووقفتوا سوا، وإنتو بتبصّوا على الحارة وهي بتصحى."
        ],
        end: true
      }
    }
  };
})();
