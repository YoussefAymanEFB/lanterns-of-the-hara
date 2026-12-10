/*
  Day 2 · أول صيام ليوسف · played in the world (walk.html, js/world.js). The story of DAY2.md.
  ------------------------------------------------------------
  Youssef fasts his first full day tomorrow, and wants a real suhoor and the musaharati to call his name. At Hamdi's
  grocery his mother quietly puts back the eggs, the cheese and the halawa she wanted for his suhoor. You see it once;
  nobody says it out loud, and she never learns who helped. At 3:30 AM Zeinhom, who knows every window in the hara,
  takes you on his round to the three that stay dark at suhoor, and you leave something on each of their doors.
    1. door      asr, at home: mama sautés the béchamel's filling; Nourah and Youssef bring the qatayef   (choice)
       dish      the plate never goes back empty: it'll go back with béchamel. First, yoghurt from Hamdi's
    2. grocer    inside Hamdi's grocery: she puts back the eggs, the cheese, the halawa                    (GIVE 1)
                 free: you think of the plate (it goes back with our suhoor); paid: Saad runs after her with it
       plate     home: our suhoor on her plate (free), or the first piece of the béchamel just out of the oven
    3. omdoor    at her door: how you give the plate back. Paid: she tells you about Saad's bag, once     (choice)
       iftar     the walk home under the orange sky (the mercy table, optional); the cannon; mama's joke
       nap       my room: you lie down after tarawih, and wake at 3:30 to Zeinhom's drum
    4. (nap)     choose by walking: Youssef's window, Zeinhom, or suhoor with mama                         (choice)
       awake     Youssef at his door; Zeinhom asks his mother; the three dark windows
    5. (awake)   what the round leaves on each of the three doors                                           (GIVE 2)
                 the round: the drum at Nemat's window (a game), the goods, then you walk it, door by door
    6. tent      Sayed's tent, free to wander (the gorilla, Salama's drum, sobia, a madih); the ful, the
                 night's last call is Youssef's                                                             (choice)
       imsak     back to her door before fajr: the qulla, the adhan, «كده… أنا صايم؟»
    7. (imsak)   after fajr: the mosque, her doorstep, or the roof                                          (choice)
  Optional on the way (EP.sides, «اختياري» in the errands): penalties with Youssef, the mercy table, and the tent's four.
  Running jokes: Youssef "sleeps like a stone"; Nourah owns the ball.
  The street things (her window, Hamdi's grocery, the round's windows and doors) are js/hara-lane.js; my room and
  home are js/hara-rooms.js; the tent is js/hara-sahra.js; the games js/hara-games.js.
  A node: see episodes/w01.js. dir: 0 down, 1 up, 2 left, 3 right.
*/
window.HARA = window.HARA || {}; HARA.worldEpisodes = HARA.worldEpisodes || {};
(function () {
  // her plate as it goes back: our own suhoor on it (the free way), else the first piece of mama's béchamel
  function plate(who, ms) {
    return [
      { if: "gave_g1_free", do: [["item", who, "plateSuhoor", ms || 0]] },
      { if: "!gave_g1_free", do: [["item", who, "platePasta", ms || 0]] }
    ];
  }
  // Hamdi hands mama's yoghurt over the counter, at the end of every way at his grocery
  var YOGHURT = [["item", "hamdi", "yoghurt", 400], ["item", "hamdi", null], ["item", "me", "yoghurt", 400], ["item", "me", null]];
  // Saad gets up off his stool, takes it over the counter, and runs after her
  function saadRuns(item) {
    return [
      ["item", "hamdi", item, 300],
      ["walk", "saad", 124, 108, 1],
      ["item", "hamdi", null], ["item", "saad", item, 300],
      { who: "saad", name: "سعد", t: "«حاضر يا جدّو!»" },
      ["walk", "saad", 86, 148, 0, 1.7], ["gone", "saad"]
    ];
  }
  // at her door, on the paid ways: she comes out holding what Saad brought, and tells you about it. Once.
  var BAG = [
    { if: "bag&!gave_g1_10", who: "omyoussef", t: "«{name}! {تصدّق|تصدّقي}؟ سعد حفيد عم حمدي لسه جايبلي الشنطة دي… وبيقول إني نسيتها. وأنا ما نسيتش حاجة.»" },
    { if: "gave_g1_10", who: "omyoussef", t: "«{name}! {تصدّق|تصدّقي}؟ سعد حفيد عم حمدي لسه جايبلي البيض ده… وبيقول إني نسيته. وأنا ما نسيتش حاجة.»" },
    { if: "tabPaid", who: "omyoussef", t: "«وبيقولي: جدّو بيقولك الحساب خالص. خالص إزاي؟»" },
    { if: "bag", do: [["face", "me", 1]] },
    { if: "bag", t: "{بصّيت|بصّيتي} لعلبة النعناع اللي على الشباك، كأنها أهم حاجة في الدنيا." },
    { if: "bag", do: [["emote", "omyoussef", "…", 900]] },
    { if: "bag", who: "omyoussef", t: "«ربنا يجبر بخاطر اللي عملها… مين ما كان.»" },
    { if: "bag", do: [["walk", "omyoussef", 19, 664, 1], ["item", "omyoussef", null], ["walk", "omyoussef", 20, 671, 0]] }
  ];
  // the free way: what she finds on her plate
  var LIFT = [
    { if: "gave_g1_free", t: "أم يوسف بصّت في الطبق… بيض، وجبنة، وحلاوة." },
    { if: "gave_g1_free", do: [["emote", "omyoussef", "!", 500]] },
    { if: "gave_g1_free", who: "omyoussef", t: "«ده… سحور!»" },
    { if: "gave_g1_free", who: "me", t: "«سحور أول صيام. من ماما.»" },
    { if: "gave_g1_free", do: [["emote", "omyoussef", "♥", 600]] },
    { if: "gave_g1_free", who: "omyoussef", t: "«يوسف هيطير من الفرحة.»" }
  ];
  // she opens her door (with Saad's bag in her hands, on the paid ways)
  var OPEN = [
    ["prop", "omyDoor", 1], ["spawn", "omyoussef", "omyoussef", 19, 664, 0],
    { if: "bag&!gave_g1_10", do: [["item", "omyoussef", "fullBag"]] }, { if: "gave_g1_10", do: [["item", "omyoussef", "eggs"]] },
    ["walk", "omyoussef", 20, 671, 0]
  ];

  /* ---------- the round, walked by you ----------
     The three windows that stay dark at suhoor: the lilac house by the café, the ochre house on the mosque square and
     the pink one across it. Doors: c2 (503, 452), n3 (405, 236), n2 (121, 236), their bases. Whoever carries walks
     with you (walk.follow, ["follow"]); what they carry stays in their hands on the way (["carry"]). */
  var DOOR = { c2: [503, 452], n3: [405, 236], n2: [121, 236] };
  var CREW = ["mesa", "youssef"];
  // at a door: who sets it down (by what was given; at the first door you keep one of yours for the third), your two
  // soft knocks, his two low strokes. i: 0, 1, 2 for the three doors
  function hangAt(key, d, i) {
    var x = d[0], y = d[1];
    function one(who, keep, box) {
      var L = [["walk&", "mesa", x - 13, y + 15, 1], ["walk", who, x + 5, y + 7, 1]];
      L.push(keep ? ["wait", 200] : ["item", who, null], ["sfx", box ? "thud" : "rustle"], ["prop", key, 1]);
      if (who !== "me") L.push(["walk", who, x + 16, y + 15, 2]);
      return L;
    }
    return [
      { if: "!gave_z_200&!gave_z_500", do: one(["me", "youssef", "me"][i], i === 0) },
      { if: "gave_z_200", do: one(["me", "youssef", "hamo"][i], false) },
      { if: "gave_z_500", do: one(["me", "saad", "hamdi"][i], false, true) },
      ["walk", "me", x - 2, y + 9, 1], ["sfx", "knock"], ["wait", 260], ["sfx", "knock"], ["wait", 320],
      ["drum", "mesa", 0.3, 2, 560]
    ];
  }
  // what he calls as you walk the round together (his drum goes all the way: walk.beat)
  var CALLS = [
    { who: "mesa", t: "«اصحى يا نايم… وحّد الدايم!»" },
    { who: "youssef", t: "«السحور!»" },
    { who: "mesa", t: "«السحور يا عباد الله… السحور!»" },
    { who: "youssef", t: "«اصحى يا نايم!»" }
  ];
  // the first stop of every round, whatever was given: Nemat's lit window, over our door. Zeinhom gives you the drum.
  var NEMAT = [
    ["walk&", "youssef", 110, 704, 1], ["walk&", "me", 144, 702, 1], ["walk", "mesa", 128, 694, 1],
    ["cam", [128, 640], 1.45, 800], // her balcony over our door, and the three of you under it
    { who: "mesa", t: "«أول خبطة في اللفّة كل ليلة… للحاجة نعمات. بس الليلة مش أنا اللي هضرب.»" },
    ["item", "me", "baza", 500],
    ["face", "me", 1],
    ["game", "drum", "drumOk", 150],
    ["item", "me", null],
    { if: "drumOk", who: "nemat", t: "«صاحية! صاحية! مين {الطبّال الجديد ده|الطبّالة الجديدة دي} يا زينهم؟»" },
    { if: "!drumOk", who: "nemat", t: "«صاحية يا زينهم… بس الطبلة الليلة نعسانة أكتر مني!»" },
    { who: "mesa", t: "«{ده|دي} {name}… {مساعد|مساعدة} المسحراتي الليلة.»" }
  ];
  // the people of the last call, for a game resumed in the middle of it
  var TENT = { mesa: ["mesa", 14, 286, 1, "sit"], youssef: ["youssef", 58, 292, 1, "sit"] };
  // out of the tent, straight down to her door, as promised (a door: a short fade, no words)
  var OUT = [
    ["pose", "mesa", "stand"], ["pose", "youssef", "stand"], ["pose", "me", "stand"],
    { who: "mesa", t: "«يلا. الفجر قرّب… وأنا وعدت أم يوسف.»" },
    ["walk&", "mesa", 170, 292, 0], ["walk&", "youssef", 192, 292, 0], ["walk", "me", 180, 294, 0],
    ["fade", 1, 350], ["go", "hara", [62, 548, 0], true],
    ["spawn", "mesa", "mesa", 48, 548, 0], ["spawn", "youssef", "youssef", 76, 552, 0],
    ["cam", "me", 1.7, 0], ["fade", 0, 350]
  ];

  HARA.worldEpisodes[2] = {
    id: 2, day: 2, dayLabel: "تاني يوم رمضان", title: "أول صيام ليوسف", start: "door", gives: 2,
    endTitle: "تاني فانوس نوّر",
    endTime: "fajr", // the lane of the lanterns, after fajr
    freeLine: "{رجّعت|رجّعتي} طبق أم يوسف بسحور من بيتنا، {ولفّيت|ولفّيتي} الحارة مع عم زينهم.",
    shareText: "تاني يوم رمضان: يوسف بيتسحّر لأول صيام كامل في حياته، وعم زينهم المسحراتي عارف كل شباك في الحارة… حتى اللي ما بينوّرش. العب الحلقة ٢ من فوانيس الحارة على COH.",
    // after the story, the hara in the first light, every window lit
    roam: { time: "fajr", label: "امشي في الحارة مع أول النهار", clock: "الفجر", street: { omyLamp: 2 },
      task: "أول النهار في الحارة. {اتمشى|اتمشي} {وسلّم|وسلّمي} على اللي لسه صاحيين." },

    // one errand at a time; the optional ones sit under «اختياري» with a "where?"
    quests: [
      { from: "mama", if: "at_home&!at_grocer", t: "{هات|هاتي} علبتين زبادي من بقالة عم حمدي", done: "at_grocer" },
      { from: "mama", if: "at_grocer&!at_plate", t: "{رجّع|رجّعي} الزبادي لماما", done: "at_plate" },
      { from: "mama", if: "at_plate&!at_omdoor", t: "ودّي طبق أم يوسف قبل المغرب", done: "at_omdoor" },
      { from: "mama", if: "at_omdoor&!at_iftar", t: "{ارجع|ارجعي} البيت قبل المدفع", done: "at_iftar" },
      { from: "mama", if: "at_iftar&!at_nap", t: "{نام|نامي} شوية في أوضتك قبل السحور", done: "at_nap" },
      { from: "mesa", if: "at_awake&!at_round3", t: "{لفّ|لفّي} مع عم زينهم على التلات شبابيك الظلمة", done: "at_round3" },
      { from: "mesa", if: "at_round3&!at_tentful", t: "{اقعد|اقعدي} مع عم زينهم على طبق الفول في الخيمة", done: "at_tentful" },
      { from: "omyoussef", if: "at_tentful&!at_imsak", t: "{رجّع|رجّعي} يوسف لأمه قبل الفجر", done: "at_imsak" },
      // optional
      { opt: true, icon: "⚽", from: "youssef", if: "at_home&!at_iftar", t: "ضربات جزاء مع يوسف في ملعب العيال", done: "pen_done", go: "kids" },
      { opt: true, icon: "🍽️", if: "at_home&!at_iftar", t: "{ساعد|ساعدي} الحاج رضا في فرش مائدة الرحمن", done: "table_done", go: "square" },
      { opt: true, icon: "🦍", if: "at_tent&!at_tentful", t: "{ارقص|ارقصي} مع الغوريلا", done: "dance_done" },
      { opt: true, icon: "🥁", if: "at_tent&!at_tentful", t: "{نافس|نافسي} عم سلامة الطبّال على الطبلة", done: "duel_done" },
      { opt: true, icon: "🥤", if: "at_tent&!at_tentful", t: "{اشرب|اشربي} سوبيا من عم مندور", done: "sobia_done" },
      { opt: true, icon: "🎤", if: "at_tent&!at_tentful", t: "{اسمع|اسمعي} مدح عم بركات", done: "madih_done" }
    ],

    // the optional things on the way: talk to them while you walk (js/world.js sideTalk)
    sides: [
      // penalties in the kids' lot: Youssef in goal, Nourah on the line
      { id: "pen", who: "youssef", if: "at_home&!at_iftar", done: "pen_done", lines: [
        { who: "youssef", t: "«{name}! {تعالى|تعالي} {شوط|شوطي} فيّا ضربات جزاء! أنا أحسن حارس في الحارة!»" },
        { who: "nourah", t: "«هو بيقول كده كل يوم… وكل يوم بيدخل فيه خمسة.»" },
        ["game", "penalty", "penWin", 60],
        { if: "penWin", who: "youssef", t: "«ده كان حظ! بكرة الثأر… بعد الفطار.»" },
        { if: "!penWin", who: "youssef", t: "«{شفت|شفتي}؟ محدش بيعدّي مني!»" },
        { if: "!penWin", who: "nourah", t: "«النهارده بس.»" }
      ], again: [
        { who: "youssef", t: "«تاني؟ ماشي… بس المرة دي مش هسيب ولا واحدة!»" },
        ["game", "penalty", "penWin", 60],
        { if: "penWin", who: "youssef", t: "«خلاص… أنا هبقى مهاجم.»" },
        { if: "!penWin", who: "youssef", t: "«قلتلك!»" }
      ] },
      // the mercy table going up on the mosque square: the wobbly table, and the dates in the middle
      { id: "table", who: "vol2", if: "at_home&!at_iftar", done: "table_done", lines: [
        { who: "vol2", name: "الحاج رضا", t: "«{تعالى|تعالي} يا {ابني|بنتي}، الله يكرمك! الترابيزة دي بتعرج… {امسكها|امسكيها} لحد ما أحط الكرتونة تحت رجلها.»" },
        ["walk", "me", 96, 318, 1], ["sfx", "creak"], ["wait", 500], ["sfx", "thud"],
        { who: "vol2", name: "الحاج رضا", t: "«كده! وقفت زي الألف.»" },
        { who: "vol2", name: "الحاج رضا", t: "«و{خد|خدي} طبق البلح ده، {وحطّه|وحطّيه} في نص الترابيزة اللي هناك.»" },
        ["item", "me", "plate", 400], ["walk", "me", 60, 318, 1], ["item", "me", null], ["sfx", "clink"], // the middle of the table (x 12–108)
        "{حطيت|حطيتي} البلح في النص. والمائدة بقت جاهزة للمدفع.",
        { who: "vol2", name: "الحاج رضا", t: "«ربنا يتقبّل منك. المائدة دي بتتفرش هنا من عشرين سنة… وكل سنة حد جديد بيساعد.»" }
      ], again: [{ who: "vol2", name: "الحاج رضا", t: "«المائدة جاهزة، الحمد لله. {روّح|روّحي} {افطر|افطري} مع أهلك.»" }] },
      // the tent: the gorilla's dance
      { id: "dance", who: "gorilla", if: "at_tent&!at_tentful", done: "dance_done", lines: [
        "الغوريلا وقف قدامك، وخبط على صدره مرتين… وبعدين شاور على الأرض: يعني {ارقص|ارقصي}.",
        ["game", "dance", "danceOk", 60],
        { if: "danceOk", do: [["emote", "gorilla", "♥", 400], ["crowd", [180, 150], 90, "emote", "♪"], ["sfx", "cheer"]] },
        { if: "danceOk", t: "الغوريلا انحنى {ليك|ليكي}… واللي حوالين الحلبة سقّفوا." },
        { if: "!danceOk", t: "الغوريلا هز كتافه وضحك من غير صوت… وطبطب على راسك." }
      ], again: [["game", "dance", "danceOk", 60], { if: "danceOk", do: [["emote", "gorilla", "♥", 400]] }] },
      // Salama the drummer: a round of the drum against him
      { id: "duel", who: "tablaP", if: "at_tent&!at_tentful", done: "duel_done", lines: [
        { who: "tablaP", name: "عم سلامة الطبّال", t: "«سمعت إن زينهم معاه {طبّال جديد|طبّالة جديدة} الليلة. {تعالى|تعالي} نشوف إيد مين أخف.»" },
        ["game", "tabla", "duelOk", 150],
        { if: "duelOk", who: "tablaP", name: "عم سلامة الطبّال", t: "«الله! الإيد دي اتولدت على طبلة.»" },
        { if: "!duelOk", who: "tablaP", name: "عم سلامة الطبّال", t: "«مش بطّال… بس الطبلة عايزة صبر. {تعالى|تعالي} بكرة.»" }
      ], again: [["game", "tabla", "duelOk", 150], { who: "tablaP", name: "عم سلامة الطبّال", t: "«كل مرة أحسن من اللي قبلها.»" }] },
      // a sobia from Mandour, before fajr
      { id: "sobia", who: "mandour", if: "at_tent&!at_tentful", done: "sobia_done", lines: [
        { who: "mandour", name: "عم مندور", t: "«سوبيا ساقعة قبل الفجر؟ الكوباية الأولى عليّا… علشان خاطر رمضان.»" },
        ["item", "mandour", "juice", 400], ["item", "mandour", null], ["item", "me", "juice", 400],
        "{شربت|شربتي} السوبيا على بُق واحد. ساقعة، وريحتها جوز هند وفانيليا.",
        ["item", "me", null],
        { who: "mandour", name: "عم مندور", t: "«بس {اشرب|اشربي} مية كمان قبل الأذان. السوبيا حلوة… بس المية هي اللي بتصبّر.»" }
      ], again: [{ who: "mandour", name: "عم مندور", t: "«كوباية تانية؟ لأ يا {حبيبي|حبيبتي}… مية بقى.»" }] },
      // a madih from Barakat
      { id: "madih", who: "barakat", if: "at_tent&!at_tentful", done: "madih_done", lines: [
        { who: "barakat", name: "عم بركات المنشد", t: "«{عايز|عايزة} مدح؟ ده أحلى وقت للمدح… قبل الفجر بشوية.»" },
        "عم بركات قرّب الميكروفون، والمزمار وطّى صوته عشانه.",
        { who: "barakat", name: "عم بركات المنشد", t: "«صلّوا على النبي… نور الليالي، وهادي القلوب!»" },
        { who: "tentcrowd", name: "الخيمة كلها", t: "«عليه الصلاة والسلام!»" },
        ["crowd", [180, 180], 140, "emote", "♥"]
      ], again: [{ who: "barakat", name: "عم بركات المنشد", t: "«المدح ما بيخلصش… بس الفجر قرّب.»" }] }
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
      ["face", "nourah", "me"], ["face", "me", "nourah"], ["item", "me", "lantern", 600],
      { who: "nourah", t: "«{علّقه|علّقيه}… وأنا أولّعه. زي امبارح.»" },
      ["face", "me", 1], ["jump", "me", 260], ["item", "me", null], ["sfx", "tap"],
      ["darbLight"],
      ["cam", "nourah+me", 2.3, 700], ["face", "nourah", "me"], ["emote", "nourah", "♪", 400],
      { who: "nourah", t: "«رسمت يوسف وهو شايل طبلة عم زينهم. هو اللي قالّي أرسمه كده.»" },
      ["face", "me", "nourah"],
      { who: "me", t: "«حلوة.»" },
      ["wait", 400], ["face", "nourah", 1], ["wait", 700], ["face", "nourah", "me"],
      { who: "nourah", t: "«ما {تقولّوش|تقوليلوش} إنها حلوة… هيتغرّ.»" },
      "فانوسين. والظلمة رجعت لورا برواز كمان."
    ],

    nodes: {

      /* ---------- 1 · THE DOOR ---------- */
      door: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [100, 118, 2], cast: { mama: ["mama", 19, 84, 1] },
        lines: [
          ["cam", "me+mama", 1.6, 0], ["wait", 600],
          ["sfx", "ladle"], ["wait", 300],
          "تاني يوم رمضان. ماما بتشوّح البصل واللحمة المفرومة للمكرونة بالبشاميل، والريحة مالية البيت.",
          ["sfx", "doorknock"], ["emote", "me", "?"],
          { who: "mama", t: "«{شوف|شوفي} مين على الباب يا {name}… إيدي في التشويح.»" },
          ["face", "mama", 1],
          ["walk", "me", 80, 172, 3],
          ["cam", [94, 160], 1.9, 700],
          ["spawn", "nourah", "nourah", 98, 236, 1], ["spawn", "youssef", "youssef", 112, 242, 1],
          ["item", "nourah", "plateCov"],
          ["walk&", "youssef", 112, 178, 2], ["walk", "nourah", 96, 174, 2],
          "نورة شايلة طبق متغطّي بفوطة بيضا بإيديها الاتنين، كأنه كنز. ويوسف وراها بينطّ.",
          { who: "nourah", t: "«ماما بتقولّكم رمضان كريم… وباعتالكم قطايف.»" },
          ["cam", [64, 134], 1.25, 700], ["face", "mama", "nourah"], ["emote", "mama", "!"],
          { who: "mama", t: "«قطايف أم يوسف؟! كده رمضان بقى رمضان.»" },
          ["cam", [94, 160], 1.9, 700],
          ["jump", "youssef"],
          { who: "youssef", t: "«وبكرة أنا صايم! يوم كامل، من السحور للمدفع!»" },
          { who: "nourah", t: "«امبارح صام لحد الظهر… وبعدين شرب من الحنفية.»" },
          { who: "youssef", t: "«كنت بتمضمض!»" },
          { who: "youssef", t: "«وعم زينهم المسحراتي هينادي اسمي على السحور!»" },
          { who: "nourah", t: "«ده لو صحيت. نومك تقيل زي الحجر.»" }
        ],
        choice: { prompt: "يوسف باصص {ليك|ليكي}، مستني حد يصدّقه…", options: [
          { t: "{توعده|توعديه}: «لو نمت، هخبّط لك على الشباك»", set: { promise: true }, log: "{وعدت|وعدتي} يوسف تصحّيه على السحور", next: "c_promise" },
          { t: "{تسأل|تسألي} نورة: «إيه سر القطايف دي؟»", set: { secret: true }, log: "{عرفت|عرفتي} سر قطايف أم يوسف", next: "c_secret" },
          { t: "{تراهنه|تراهنيه} إنه هينام قبل الفجر", set: { bet: true }, log: "{راهنت|راهنتي} يوسف إنه هينام قبل الفجر", next: "c_bet" }
        ]}
      },

      c_promise: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [80, 172, 3], cast: { mama: ["mama", 19, 84, 1], nourah: ["nourah", 96, 174, 2], youssef: ["youssef", 112, 178, 2] },
        lines: [
          { who: "me", t: "«لو نمت… أنا هخبّط لك على الشباك وقت السحور. وعد.»" },
          ["emote", "youssef", "!"],
          { who: "youssef", t: "«وعد؟ بس {خبّط|خبّطي} جامد.»" },
          { who: "nourah", t: "«جامد أوي. ده بيشخّر كمان.»" },
          ["item", "nourah", null], ["item", "me", "plateCov", 500]
        ],
        next: "dish"
      },

      c_secret: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [80, 172, 3], cast: { mama: ["mama", 19, 84, 1], nourah: ["nourah", 96, 174, 2], youssef: ["youssef", 112, 178, 2] },
        lines: [
          { who: "me", t: "«نورة… إيه سر قطايف مامتك؟ ريحتها واصلة لحد هنا.»" },
          ["emote", "nourah", "♪", 300],
          { who: "nourah", t: "«ماية ورد! وصفة تيتا…»" },
          ["emote", "nourah", "!"], ["jump", "nourah", 200],
          { who: "nourah", t: "«…يا نهار أبيض! ما {تقولش|تقوليش} لحد.»" },
          { who: "youssef", t: "«خلاص. كده الحارة كلها عرفت.»" },
          ["item", "nourah", null], ["item", "me", "plateCov", 500]
        ],
        next: "dish"
      },

      c_bet: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [80, 172, 3], cast: { mama: ["mama", 19, 84, 1], nourah: ["nourah", 96, 174, 2], youssef: ["youssef", 112, 178, 2] },
        lines: [
          { who: "me", t: "«أراهنك إنك هتنام قبل الفجر.»" },
          ["emote", "youssef", "?"],
          { who: "youssef", t: "«على إيه؟»" },
          { who: "me", t: "«على الكورة.»" },
          ["emote", "nourah", "!"],
          { who: "nourah", t: "«الكورة بتاعتي على فكرة.»" },
          ["jump", "youssef"],
          { who: "youssef", t: "«خلاص… على كورة نورة!»" },
          ["item", "nourah", null], ["item", "me", "plateCov", 500]
        ],
        next: "dish"
      },

      // The plate goes back full: that's the custom. It'll go back with the béchamel, once it's out of the oven.
      dish: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [80, 172, 3], cast: { mama: ["mama", 19, 84, 1], nourah: ["nourah", 96, 174, 2], youssef: ["youssef", 112, 178, 2] },
        lines: [
          ["walk", "mama", 62, 166, 3],
          ["cam", "me+mama", 1.9, 700],
          { who: "mama", t: "«{هات|هاتي} يا {name}.»" },
          ["item", "me", null], ["item", "mama", "plateQat", 400],
          ["walk", "mama", 95, 138, 0],
          "ماما فضّت القطايف في طبقنا الأزرق، وحطّته على الطبلية.",
          ["prop", "qat", 2],
          ["item", "mama", "plateEmpty"], ["walk", "mama", 62, 166, 3],
          { who: "mama", t: "«قولوا لماما تسلم إيدها. والطبق هيرجعلها بعد شوية… طبق الجيران ما يرجعش فاضي.»" },
          { who: "nourah", t: "«يلا يا يوسف! الماتش هيبدأ من غيرنا!»" },
          { who: "youssef", t: "«أنا لازم أتمرّن على الصيام… بالجري!»" },
          ["walk&", "youssef", 112, 242, 0, 1.4], ["walk", "nourah", 98, 238, 0, 1.4],
          ["gone", "youssef"], ["gone", "nourah"],
          { who: "mama", t: "«الطبق ده هيرجع بأول حتة من صينية البشاميل، أول ما تطلع من الفرن. بس الأول {انزل|انزلي} {هاتلي|هاتيلي} علبتين زبادي للسحور من عند عم حمدي.»" },
          ["item", "mama", "coins", 300], ["item", "mama", null], ["item", "me", "coins", 400], ["item", "me", null],
          { who: "mama", t: "«{وسلّملي|وسلّميلي} عليه.»" }
        ],
        next: "grocer"
      },

      /* ---------- 2 · HAMDI'S GROCERY · GIVE 1 ---------- */
      // Inside the grocery. What she wanted for her son's first suhoor is on the counter; she looks at her page in his
      // book, and puts it back.
      grocer: {
        loc: "grocer", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        walk: { task: "{هات|هاتي} الزبادي من بقالة عم حمدي، في ساحة الورشة", to: { enter: "grocer", label: "بقالة عم حمدي" },
          murmur: [{ who: "youssef", t: "«جوووول!»" }, { who: "nourah", t: "«دي مش جون! دي برّه!»" }] },
        walkFrom: "home", at: [80, 172, 0],
        cast: { omyoussef: ["omyoussef", 72, 110, 1] },
        lines: [
          ["walk", "me", 108, 120, 1],
          ["cam", [88, 98], 2, 800],
          "جوّه بقالة عم حمدي: الراديو شغال على الواطي، واللمبة نازلة على الترابيزة. وأم يوسف واقفة قدامها، وظهرها {ليك|ليكي}.",
          "وعلى الترابيزة: بيض، وجبنة بيضا، وحتة حلاوة، وباكو شاي، وكيس سكر.",
          ["face", "hamdi", "omyoussef"],
          { who: "hamdi", name: "عم حمدي", t: "«سحور ملوكي يا أم يوسف! أكتبهم في الكشكول؟»" },
          { who: "omyoussef", t: "«بكرة أول صيام ليوسف… عايزاه يتسحّر زي الكبار.»" },
          ["prop", "ledger", 0], ["item", "hamdi", "ledger", 500],
          "عم حمدي فتح الكشكول الأزرق على صفحتها. وأم يوسف فضلت باصّة فيها… كتير.",
          ["emote", "omyoussef", "…", 900],
          { who: "omyoussef", t: "«لا… سيب البيض والجبنة والحلاوة يا عم حمدي. الشاي والسكر بس.»" },
          { who: "hamdi", name: "عم حمدي", t: "«يا ست أم يوسف، الحساب مش هيطير.»" },
          { who: "omyoussef", t: "«ولا هيخلص.»" },
          ["item", "hamdi", null], ["prop", "ledger", 1], ["prop", "counter", 2], ["item", "omyoussef", "smallBag", 400],
          ["face", "omyoussef", 3], ["emote", "omyoussef", "!"],
          { who: "omyoussef", t: "«{name}! القطايف وصلت؟»" },
          { who: "me", t: "«وصلت. وماما بتقول كده رمضان بقى رمضان.»" },
          ["emote", "omyoussef", "♪", 400],
          ["walk", "omyoussef", 86, 150, 0], ["gone", "omyoussef"],
          ["walk", "me", 94, 108, 1],
          ["cam", "hamdi+me", 2.3, 700],
          "عم حمدي بصّ للبيض والجبنة والحلاوة اللي فضلوا على الترابيزة.",
          { who: "hamdi", name: "عم حمدي", t: "«أول صيام لابنها بكرة…»" },
          ["wait", 500],
          { who: "hamdi", name: "عم حمدي", t: "«{اؤمر|اؤمري} يا {حبيبي|حبيبتي}؟»" },
          { who: "me", t: "«علبتين زبادي… لماما.»" }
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
        loc: "grocer", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        at: [94, 108, 1], cast: { hamdi: ["hamdi", 88, 84, 0], saad: ["saad", 155, 117, 2, "sit"] },
        lines: YOGHURT.concat([
          { who: "hamdi", name: "عم حمدي", t: "«{سلّملي|سلّميلي} على ماما.»" },
          "{خدت|خدتي} الزبادي. وفي دماغك فكرة: طبق أم يوسف لسه فاضي عند ماما… ومش لازم يرجع ببشاميل بس."
        ]),
        next: "plate"
      },

      g1_10: {
        loc: "grocer", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        at: [94, 108, 1], cast: { hamdi: ["hamdi", 88, 84, 0], saad: ["saad", 155, 117, 2, "sit"] },
        lines: [
          { who: "me", t: "«عم حمدي… البيض ده أنا هدفع تمنه. ويروح لأم يوسف، من غير ما تعرف مين.»" },
          ["emote", "hamdi", "!", 300],
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["emote", "hamdi", "♪", 300],
          { who: "hamdi", name: "عم حمدي", t: "«يا سعد! البيض ده لأم يوسف. قولّها: نسيتيه.»" },
          ["prop", "counter", 3]
        ].concat(saadRuns("eggs"), YOGHURT, [
          { who: "hamdi", name: "عم حمدي", t: "«وده الزبادي بتاع ماما. {سلّملي|سلّميلي} عليها.»" }
        ]),
        next: "plate"
      },

      g1_50: {
        loc: "grocer", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        at: [94, 108, 1], cast: { hamdi: ["hamdi", 88, 84, 0], saad: ["saad", 155, 117, 2, "sit"] },
        lines: [
          { who: "me", t: "«عم حمدي… كل اللي رجّعته أم يوسف، أنا هدفع تمنه. سحور أول صيام ليوسف… من غير ما تعرف مين.»" },
          ["emote", "hamdi", "!", 300],
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["prop", "counter", 0], ["sfx", "rustle"],
          "عم حمدي لمّ البيض والجبنة والحلاوة في شنطة.",
          { who: "hamdi", name: "عم حمدي", t: "«يا سعد! الشنطة دي لأم يوسف. قولّها: نسيتيها.»" }
        ].concat(saadRuns("fullBag"), YOGHURT),
        next: "plate"
      },

      g1_200: {
        loc: "grocer", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        at: [94, 108, 1], cast: { hamdi: ["hamdi", 88, 84, 0], saad: ["saad", 155, 117, 2, "sit"] },
        lines: [
          { who: "me", t: "«عم حمدي… كل اللي رجّعته أم يوسف يروح لها. وصفحتها في الكشكول… {عايز|عايزة} أخلّصها.»" },
          ["emote", "hamdi", "…", 800],
          { who: "hamdi", name: "عم حمدي", t: "«دي صفحة طويلة يا {ابني|بنتي}.»" },
          { who: "me", t: "«{عارف|عارفة}.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["prop", "ledger", 0], ["item", "hamdi", "ledger", 400], ["sfx", "rustle"], ["wait", 300], ["item", "hamdi", "ledgerPage", 600],
          "عم حمدي قطع الصفحة من الكشكول بالراحة، وطبّقها، وحطّها في جيبه.",
          ["item", "hamdi", null], ["prop", "ledger", 1], ["prop", "counter", 0],
          { who: "hamdi", name: "عم حمدي", t: "«يا سعد! الشنطة دي لأم يوسف. قولّها: نسيتيها. وقولّها: جدّو بيقولك الحساب خالص.»" }
        ].concat(saadRuns("fullBag"), YOGHURT),
        next: "plate"
      },

      g1_500: {
        loc: "grocer", place: "grocer", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        at: [94, 108, 1], cast: { hamdi: ["hamdi", 88, 84, 0], saad: ["saad", 155, 117, 2, "sit"] },
        lines: [
          { who: "me", t: "«عم حمدي… كل اللي رجّعته أم يوسف يروح لها. والكشكول ده… كل الصفحات اللي فيه، {عايز|عايزة} أخلّصها.»" },
          ["emote", "hamdi", "!"], ["jump", "hamdi"],
          { who: "hamdi", name: "عم حمدي", t: "«كله؟!»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["prop", "ledger", 0], ["item", "hamdi", "ledger", 400],
          ["sfx", "rustle"], ["wait", 260], ["sfx", "rustle"], ["wait", 260], ["sfx", "rustle"],
          "عم حمدي قلّب الصفحات واحدة واحدة: أسامي من الحارة كلها، وجنب كل اسم رقم. وقطّعها كلها، وقفل الكشكول على ورق أبيض.",
          ["emote", "hamdi", "♥", 600],
          { who: "hamdi", name: "عم حمدي", t: "«أول مرة يتقفل فاضي من عشرين سنة. ومحدش هيعرف… ولا أنا هقول.»" },
          ["item", "hamdi", null], ["prop", "ledger", 2], ["prop", "counter", 0],
          { who: "hamdi", name: "عم حمدي", t: "«يا سعد! الشنطة دي لأم يوسف. قولّها: نسيتيها. وقولّها: جدّو بيقولك الحساب خالص.»" }
        ].concat(saadRuns("fullBag"), YOGHURT),
        next: "plate"
      },

      // home: the plate for her. Free: our own suhoor on it (your idea). Paid: the béchamel, just out of the oven.
      plate: {
        loc: "home", place: "plate", time: "pre", clock: "فاضل ساعة وربع على المغرب",
        walk: { task: "{ارجع|ارجعي} بالزبادي لماما", to: { enter: "home" } },
        walkFrom: "grocer", at: [86, 138, 0],
        cast: { mama: ["mama", 19, 86, 1] },
        lines: [
          ["walk&", "mama", 19, 86, 3], ["walk", "me", 60, 122, 2],
          ["cam", "me+mama", 1.9, 700],
          { who: "me", t: "«الزبادي يا ماما. وعم حمدي بيسلّم عليكي.»" },
          // the free way: you ask for her plate to go back with suhoor on it
          { if: "gave_g1_free", who: "me", t: "«ماما… ينفع طبق أم يوسف يرجع لها بسحور؟ بيض وجبنة وحلاوة… يوسف صايم بكرة أول يوم.»" },
          { if: "gave_g1_free", do: [["emote", "mama", "!", 400], ["emote", "mama", "♥", 500]] },
          { if: "gave_g1_free", who: "mama", t: "«سحور أول صيام… دي أحلى من البشاميل كمان.»" },
          { if: "gave_g1_free", do: [["walk", "mama", 68, 86, 1], ["sfx", "clink"], ["wait", 500], ["item", "mama", "plateSuhoor", 600]] },
          { if: "gave_g1_free", t: "ماما فتحت التلاجة: بيض مسلوق، وحتة جبنة بيضا، وحلاوة من البرطمان الكبير. ورصّتهم في طبق أم يوسف." },
          { if: "gave_g1_free", do: [["walk", "mama", 48, 118, 3]] },
          { if: "gave_g1_free", who: "mama", t: "«والبشاميل لينا الليلة… والطبق ده سحورهم.»" },
          // the paid ways: the béchamel, out of the oven, and its first piece
          { if: "!gave_g1_free", do: [["walk", "mama", 19, 86, 1], ["face", "mama", 1], ["sfx", "creak"], ["wait", 400], ["item", "mama", "pastaTray", 500]] },
          { if: "!gave_g1_free", t: "ماما فتحت الفرن، وطلّعت صينية المكرونة بالبشاميل. وشّها محمّر، ولسه بتطشّ." },
          { if: "!gave_g1_free", do: [["walk", "mama", 48, 118, 3], ["sfx", "clink"], ["wait", 400], ["item", "mama", "platePasta", 500]] },
          { if: "!gave_g1_free", who: "mama", t: "«أول حتة لأم يوسف. دي الأصول.»" },
          ["item", "mama", null]
        ].concat(plate("me", 500), [
          { who: "mama", t: "«يلا، ودّيهولها قبل المدفع… وما {تتأخرش|تتأخريش}.»" }
        ]),
        next: "omdoor"
      },

      /* ---------- 3 · OM YOUSSEF'S DOOR ---------- */
      omdoor: {
        loc: "hara", place: "omdoor", time: "pre", clock: "فاضل ساعة على المغرب",
        walk: { task: "ودّي الطبق لأم يوسف. بيتها جنبنا على طول", to: { loc: "hara", spot: "omdoor" } },
        walkFrom: "home", at: [92, 176, 0],
        lines: [
          ["walk", "me", 30, 684, 1],
          ["cam", [30, 660], 2.4, 900],
          "قدام باب أم يوسف. وعلى الشباك علبة صفيح مزروع فيها نعناع."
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
        lines: plate("me", 300).concat([["sfx", "doorknock"], ["wait", 600]], OPEN, BAG, [
          { if: "!bag", who: "omyoussef", t: "«{name}؟ ده إيه ده؟»" },
          { if: "bag", who: "omyoussef", t: "«وده إيه كمان؟»" },
          { who: "me", t: "«الطبق ما يرجعش فاضي.»" },
          "{مدّيت|مدّيتي} الطبق بإيديك الاتنين، زي ما ماما بتعمل.",
          ["item", "me", null]
        ], plate("omyoussef", 400), LIFT, [
          { who: "omyoussef", t: "«{اتعلمت|اتعلمتي} الأصول دي منين؟»" },
          { who: "me", t: "«من ماما.»" },
          ["emote", "omyoussef", "♥", 400],
          { who: "omyoussef", t: "«{طالع|طالعة} لأمك.»" },
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"], ["prop", "omyDoor", 0],
          "والباب اتقفل بالراحة. والشمس بدأت تحمرّ."
        ]),
        next: "iftar"
      },

      o_run: {
        loc: "hara", place: "omdoor", time: "pre", clock: "فاضل ساعة على المغرب",
        at: [30, 684, 1],
        lines: plate("me", 300).concat([
          ["walk", "me", 20, 674, 1],
          ["item", "me", null], ["prop", "omyStep", 1],
          "{حطيت|حطيتي} الطبق على العتبة بالراحة…",
          ["sfx", "doorknock"],
          ["walk", "me", 144, 667, 3, 1.9], ["face", "me", 2],
          ["cam", [84, 664], 1, 700], // her door at the left edge, you flat against our wall at the right
          "…{وجريت|وجريتي} لحد باب بيتنا، قبل ما بابها يتفتح."
        ], OPEN, [
          ["emote", "omyoussef", "?", 500],
          { if: "bag", do: [["walk", "omyoussef", 19, 664, 1], ["item", "omyoussef", null], ["walk", "omyoussef", 20, 669, 0]] },
          ["prop", "omyStep", 0]
        ], plate("omyoussef", 400), [
          { if: "gave_g1_free", t: "ومن عند بابنا {شفتها|شفتيها} بتبص في الطبق… وبعدين بتحط إيدها على قلبها." },
          { if: "gave_g1_free", who: "omyoussef", t: "«سحور؟ تسلم إيدك يا جارتي.»" },
          { if: "bag", t: "ومن عند بابنا {سمعتها|سمعتيها} بتكلّم نفسها:" },
          { if: "bag", who: "omyoussef", t: "«سعد بيقول إني نسيت… وأنا ما نسيتش حاجة. وده كمان؟ هو الحاجات النهارده بتيجي لوحدها؟»" },
          ["face", "omyoussef", 3],
          { who: "omyoussef", t: "«يا {ابني|بنتي}! {تعالى|تعالي} هنا!»" },
          "{وإنت لازق|وإنتي لازقة} في الحيطة جنب بابنا، ولا كأنك هنا.",
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"], ["prop", "omyDoor", 0]
        ]),
        next: "iftar"
      },

      o_praise: {
        loc: "hara", place: "omdoor", time: "pre", clock: "فاضل ساعة على المغرب",
        at: [30, 684, 1],
        lines: plate("me", 300).concat([["sfx", "doorknock"], ["wait", 600]], OPEN, BAG, [
          { who: "me", t: "«ماما بتقول قطايفك ملهاش حل.»" },
          ["emote", "omyoussef", "♪", 400],
          "أم يوسف اتعدلت في وقفتها… زي حد افتكر حاجة حلوة.",
          { who: "omyoussef", t: "«القطايف دي كانت شغلانتي زمان… قبل العيال. كان ليّا ترابيزة، والطابور كان بيقف عندي.»" },
          ["item", "me", null]
        ], plate("omyoussef", 400), LIFT, [
          { who: "omyoussef", t: "«{سلّملي|سلّميلي} عليها… {وقولّها|وقوليلها} إن الكلمة دي عندي بالدنيا.»" },
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"], ["prop", "omyDoor", 0],
          "والباب اتقفل بالراحة. والشمس بدأت تحمرّ."
        ]),
        next: "iftar"
      },

      /* ---------- MAGHRIB ---------- */
      // the walk home under the orange sky (the mercy table on the square, if you like); nobody eats before the cannon
      iftar: {
        loc: "home", place: "iftar", time: "pre", clock: "فاضل ربع ساعة على المغرب",
        walk: { task: "{ارجع|ارجعي} البيت قبل المدفع", to: { enter: "home" } },
        walkFrom: "hara", at: [30, 684, 3],
        cast: { mama: ["mama", 66, 150, 3, "sit"] },
        lines: [
          ["walk", "me", 124, 150, 2], ["pose", "me", "sit"],
          ["cam", [96, 138], 1.8, 700],
          "الطبلية مليانة، وفي نصها طبق القطايف. وماما قاعدة، وعينها على الساعة.",
          ["time", "maghrib"],
          ["wait", 1400],
          ["cannon"],
          "ضرب المدفع. «اللهم لك صمت»… وتمرة، وبُق مية.",
          ["item", "me", "date", 500], ["item", "me", null],
          { who: "mama", ask: "«{قولّي|قوليلي} بقى… مين بيعمل أحسن قطايف في الحارة؟»", options: [
            { t: "«إنتي طبعًا يا ماما»", then: [
              ["emote", "mama", "♪", 300],
              { who: "mama", t: "«{بكّاش|بكّاشة}.»" },
              { who: "me", t: "«…أم يوسف.»" }
            ] },
            { t: "«أم يوسف»", then: [] }
          ] },
          ["emote", "mama", "♪", 400],
          { who: "mama", t: "«ما هي عارفة.»" },
          { who: "mama", t: "«ويوسف الليلة أول سحور ليه. ربنا يقويه بكرة.»" },
          { if: "bet", who: "me", t: "«وهينام قبل الفجر. أنا {مراهن|مراهنة}.»" },
          { if: "bet", who: "mama", t: "«على كورة نورة؟ ربنا يستر.»" },
          { if: "promise", who: "me", t: "«وأنا وعدته أصحّيه.»" },
          { if: "promise", who: "mama", t: "«يبقى {اصحى إنت|اصحي إنتي} الأول.»" },
          { who: "mama", t: "«{كُل|كُلي}. وبعد التراويح {ادخل|ادخلي} {نام|نامي} شوية… عشان {تصحى|تصحي} على طبلة عم زينهم.»" }
        ],
        next: "nap"
      },

      /* ---------- MY ROOM: THE NAP, AND 3:30 ---------- */
      nap: {
        loc: "bedroom", place: "nap", time: "night", clock: "بعد التراويح",
        walk: { task: "{ادخل|ادخلي} أوضتك {ونام|ونامي} شوية قبل السحور", to: { enter: "bedroom", label: "أوضتي" } },
        walkFrom: "home", at: [124, 150, 2],
        lines: [
          ["walk", "me", 82, 64, 3],
          ["cam", [96, 68], 1.6, 800],
          "أوضتي. والفانوس في الشباك لسه والع، والحارة برا لسه صاحية.",
          ["jump", "me"], ["walk", "me", 106, 60, 0, 1.6, "direct"], ["pose", "me", "lie"], ["prop", "inBed", 1],
          "{حطيت|حطيتي} راسك على المخدة… {ونمت|ونمتي} قبل ما {تعدّ|تعدّي} لعشرة.",
          ["time", "suhoor", false, true],
          ["wait", 3200],
          ["fn", function (C, M) { M.clock("السحور · ٣:٣٠"); }],
          ["sfxv", "baza", 0.2], ["wait", 900], ["sfxv", "baza", 0.3], ["wait", 700],
          ["prop", "glow", 1],
          { who: "mesa", t: "«اصحى يا نايم… وحّد الدايم! {اصحى|اصحي} يا {name}!»" },
          ["prop", "inBed", 0], ["pose", "me", "stand"], ["jump", "me"], ["walk", "me", 82, 70, 2, 1.6, "direct"], ["emote", "me", "!"],
          "الساعة تلاتة ونص. والطبلة تحت شباكنا على طول."
        ],
        choice: { walk: true, prompt: "عم زينهم في الزقاق… ويوسف؟",
          murmur: [
            { who: "mesa", drum: 0.6, t: "«اصحى يا نايم… وحّد الدايم!»" },
            { who: "mesa", drum: 0.6, t: "«{اصحى|اصحي} يا {name}!»" },
            { who: "jana", t: "«{name} {صحي|صحيت}!»" }
          ],
          options: [
            { t: "{تخبط|تخبطي} على شباك يوسف", walk: { loc: "hara", zone: [34, 664, 26, 22], stand: [48, 678], label: "شباك يوسف" }, set: { knocked: true }, log: "{خبطت|خبطتي} على شباك يوسف وقت السحور", next: "s_knock" },
            { t: "{تلحق|تلحقي} عم زينهم: «نادي يوسف!»", walk: { loc: "hara", zone: [148, 684, 26, 22], stand: [158, 700], label: "عم زينهم" }, set: { followed: true }, log: "{جريت|جريتي} ورا المسحراتي عشان ينادي يوسف", next: "s_follow" },
            { t: "{تتسحر|تتسحري} مع ماما الأول", walk: { loc: "home", at: [124, 150], label: "السحور مع ماما" }, set: { ate: true }, log: "{اتسحرت|اتسحرتي} مع ماما الأول", next: "s_eat" }
          ]
        }
      },

      s_knock: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٣٥",
        at: [48, 678, 1], cast: { mesa: ["mesa", 160, 694, 1], jana: ["k2+l", 172, 698, 1], adam: ["k8+l", 182, 700, 1] },
        lines: [
          ["walk", "me", 46, 676, 1],
          ["cam", [46, 644], 2.6, 700],
          { if: "promise", t: "والوعد وعد." },
          ["sfx", "tap"], ["wait", 350], ["sfx", "tap"], ["wait", 800],
          "ولا حس ولا خبر.",
          ["sfx", "tap"], ["wait", 200], ["sfx", "tap"], ["wait", 200], ["sfx", "tap"], ["wait", 600],
          ["prop", "omyLamp", 2], ["prop", "kidsWin", 1],
          "اللمبة نوّرت. ووشّين نعسانين لزقوا في حديد الشباك.",
          { who: "youssef", t: "«أنا صاحي! أنا صاحي!»" },
          { who: "nourah", t: "«هو بيتكلم وهو نايم. أنا اللي صاحية.»" },
          ["prop", "kidsWin", 0],
          ["cam", [80, 684], 1.7, 800],
          ["walk&", "jana", 70, 706, 2], ["walk&", "adam", 80, 708, 2], ["walk", "mesa", 52, 696, 1],
          ["drum", "mesa", 1, 4, 380],
          { who: "mesa", t: "«يا يوسف! يا صايم! اصحى يا بطل… أول سحور ليك!»" },
          { who: "mesa", t: "«{سبقتني|سبقتيني} على شباكه يا {name}؟ كده {هتاخد|هتاخدي} شغلانتي.»" },
          ["walk&", "jana", 214, 698, 3], ["walk&", "adam", 222, 700, 3]
        ],
        next: "awake"
      },

      s_follow: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٣٥",
        at: [158, 700, 3], cast: { mesa: ["mesa", 160, 694, 1], jana: ["k2+l", 172, 698, 1], adam: ["k8+l", 182, 700, 1] },
        lines: [
          ["walk", "me", 146, 700, 3],
          ["cam", [152, 686], 1.9, 700],
          { who: "me", t: "«عم زينهم! يوسف هيصوم أول يوم كامل… ناديه باسمه!»" },
          ["emote", "mesa", "♪", 300],
          { who: "mesa", t: "«أمه وصّتني من العصر. بس طالما {إنت|إنتي} كمان بتوصّي… يبقى نداء مخصوص.»" },
          ["track", "mesa", 1.7, 600],
          ["walk&", "jana", 70, 706, 2], ["walk&", "adam", 80, 708, 2], ["walk&", "me", 66, 690, 2], ["walk", "mesa", 52, 696, 1],
          ["drum", "mesa", 1, 4, 380],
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
        at: [124, 150, 2],
        lines: [
          ["walk", "me", 124, 150, 2], ["pose", "me", "sit"],
          ["cam", "me+mama", 1.7, 700],
          "السحور على الطبلية: فول، وبيض، وجبنة، والزبادي اللي {جبته|جبتيه} من عند عم حمدي.",
          { if: "gave_g1_free", t: "والبيض أقل من كل يوم بشوية… ومحدش جاب سيرة." },
          ["item", "me", "bread", 400],
          "{غمّست|غمّستي} العيش في الفول، وبعدين في البيض، وبعدين في الفول تاني.",
          { who: "mama", t: "«{إنت بتاكل كأنك صايم|إنتي بتاكلي كأنك صايمة} من سنة!»" },
          { who: "me", t: "«ده فول ماما… ده مش أكل، ده واجب.»" },
          ["item", "me", null], ["emote", "mama", "♪", 300],
          { who: "mama", t: "«{روح|روحي} {اطّمن|اطّمني} على يوسف. لو فاته السحور هيعيّط لحد المغرب.»" },
          ["pose", "me", "stand"]
        ],
        next: "s_eat_out"
      },

      s_eat_out: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٤٠",
        walk: { task: "{انزل|انزلي} {اطّمن|اطّمني} على يوسف", to: { loc: "hara", zone: [34, 664, 40, 30], stand: [54, 680], label: "بيت يوسف" },
          murmur: [{ who: "mesa", drum: 0.6, t: "«اصحى يا نايم… وحّد الدايم!»" }] },
        walkFrom: "home", at: [124, 150, 2],
        cast: { mesa: ["mesa", 160, 694, 1], jana: ["k2+l", 172, 698, 1], adam: ["k8+l", 182, 700, 1] },
        lines: [
          ["walk", "me", 120, 692, 3], ["cam", "me+mesa", 1.7, 700], ["face", "mesa", "me"],
          { who: "me", t: "«عم زينهم! يوسف!»" },
          { who: "mesa", t: "«عارف، عارف. أمه وصّتني من العصر.»" },
          ["track", "me+mesa", 1.7, 600], // follow them down to Youssef's window, so the call is on screen
          ["walk&", "jana", 70, 706, 2], ["walk&", "adam", 80, 708, 2], ["walk&", "me", 66, 690, 2], ["walk", "mesa", 52, 696, 1],
          ["drum", "mesa", 1, 4, 380],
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
        loc: "hara", place: "awake", time: "suhoor", clock: "السحور · ٣:٤٥",
        at: [66, 690, 2], cast: { mesa: ["mesa", 52, 696, 1] },
        lines: [
          ["walk", "me", 66, 690, 2],
          ["prop", "omyDoor", 1], ["spawn", "youssef", "youssef", 19, 664, 0], ["item", "youssef", "sandwich"],
          ["walk", "youssef", 24, 678, 0],
          ["cam", "youssef+me", 2.2, 700],
          ["gone", "jana"], ["gone", "adam"], // they walked off with their lanterns; out of sight now
          "والباب اتفتح، ويوسف طالع منه، شعره منكوش، وفي إيده سندوتش بيض.",
          ["jump", "youssef"],
          { if: "!gave_g1_10", who: "youssef", t: "«بيض! وجبنة! وحلاوة! سحور كبار!»" },
          { if: "gave_g1_10", who: "youssef", t: "«بيض! ماما عملتلي بيض في السحور… زي الكبار!»" },
          { if: "bet", who: "youssef", t: "«وأنا صاحي! يعني الكورة بتاعتي!»" },
          { if: "bet", t: "ونورة من جوّه البيت: «الكورة بتاعتي!»" },
          ["spawn", "omyoussef", "omyoussef", 19, 664, 0], ["walk", "omyoussef", 16, 670, 0],
          { who: "omyoussef", t: "«يوسف! كمّل سحورك جوّه، الفجر قرّب!»" },
          { who: "youssef", t: "«ماما، عايز ألف مع عم زينهم! مرة واحدة بس!»" },
          ["face", "mesa", "omyoussef"],
          { who: "mesa", t: "«يوسف و{name} ييجوا معايا اللفّة يا أم يوسف؟ وأرجّعهم لك قبل الفجر.»" },
          ["emote", "omyoussef", "…", 600],
          { who: "omyoussef", t: "«لفّة واحدة. ويشرب مية قبل الأذان.»" },
          ["cam", [84, 682], 1.6, 700],
          ["spawn", "mama", "mama", 133, 674, 0], ["walk", "mama", 128, 684, 2],
          { who: "mama", t: "«وأنا موافقة. بس خلّي بالك منهم يا عم زينهم.»" },
          { who: "mesa", t: "«في عينيّا يا ست الكل.»" },
          ["walk", "mama", 133, 674, 1], ["gone", "mama"],
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"], ["prop", "omyDoor", 0],
          // Zeinhom tells you about the dark windows
          ["cam", [50, 684], 1.8, 800],
          { who: "mesa", t: "«كل شباك في الحارة نوّر على السحور… إلا تلاتة.»" },
          { who: "mesa", t: "«تلاتين سنة بلف الحارة دي. الشباك اللي ما بينوّرش في السحور… يا صاحبه نايم، يا مفيش سحور.»" },
          ["wait", 400],
          { who: "mesa", t: "«وأنا عارف الفرق.»" },
          { who: "youssef", t: "«طب ما نسيب لهم سحور على الباب؟ من غير ما حد يعرف.»" }
        ],
        give: { prompt: "تلات شبابيك في الحارة لسه ظلمة… وعم زينهم بيعدّي على أبوابهم كل ليلة.", options: [
          { key: "z_free", price: 0, icon: "🥁", t: "{تخبط|تخبطي} مع عم زينهم على البيوت المنوّرة: كل بيت يطلّع حاجة للتلات أبواب", log: "{لمّيت|لمّيتي} سحور من الجيران للتلات أبواب", next: "z_free" },
          { key: "z_10", price: 10, icon: "🍞", t: "عيش سخن من فرن عم حسن، على الأبواب التلاتة", log: "{علّقت|علّقتي} عيش سخن على تلات أبواب", next: "z_10" },
          { key: "z_50", price: 50, icon: "🫘", t: "فول وعيش من خيمة عم سيد، على الأبواب التلاتة", log: "{علّقت|علّقتي} فول وعيش على تلات أبواب", next: "z_50" },
          { key: "z_200", price: 200, icon: "🛍️", t: "شنطة سحور كاملة على كل باب من التلاتة", log: "{علّقت|علّقتي} شنط سحور على تلات أبواب", next: "z_200" },
          { key: "z_500", price: 500, icon: "📦", t: "كرتونة رمضان لكل بيت منهم: رز وزيت وسكر ومكرونة، تكفي لآخر الشهر", log: "{سبت|سبتي} كراتين رمضان على تلات أبواب", next: "z_500" }
        ]}
      },

      // the free way: Nemat's basket, and two doors at the end of the lane
      z_free: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٥٠",
        at: [66, 690, 2], cast: { mesa: ["mesa", 52, 696, 1], youssef: ["youssef", 24, 678, 0] },
        lines: NEMAT.concat([
          { who: "me", t: "«عم زينهم… نخبط على البيوت المنوّرة؟ كل بيت يطلّع حاجة للتلات شبابيك.»" },
          ["emote", "mesa", "♪", 300],
          { who: "mesa", t: "«دي أحلى فكرة سمعتها من تلاتين سنة.»" },
          ["face", "mesa", 1],
          { who: "mesa", t: "«يا حاجة نعمات! عندك حاجة للي شبابيكهم ظلمة؟»" },
          { who: "nemat", t: "«عندي جبنة… ومش عايزة أعرف رايحة لمين!»" },
          ["sfx", "basket"], ["prop", "nbasketK", 1], ["tween", "nbasket", 0, 1, 1600],
          "والسبت نزل على الحبل… وفيه طبق جبنة.",
          ["walk", "me", 152, 674, 1], ["item", "me", "cheesePlate", 500], ["prop", "nbasketK", 0],
          ["tween&", "nbasket", 1, 0, 1200],
          ["cam", [140, 690], 1.6, 800],
          ["spawn", "n1", "w1", 214, 700, 2], ["spawn", "n3", "w3", 224, 698, 2],
          ["item", "n1", "pickles"], ["item", "n3", "breadBag"],
          ["walk&", "n1", 166, 706, 2], ["walk", "n3", 176, 702, 2],
          "وبابين في آخر الزقاق اتفتحوا: أم سعاد بطرشي، والحاجة فاطمة بعيش سخن.",
          { who: "n1", name: "أم سعاد", t: "«الطرشي ده من البلد. ومحدش يعرف إنه مني.»" },
          { who: "n3", name: "الحاجة فاطمة", t: "«والعيش ده لسه طالع من الفرن.»" },
          ["item", "n1", null], ["item", "n3", null], ["item", "me", null],
          "الجبنة والطرشي والعيش اتقسموا على تلات أكياس.",
          ["carry", "me", "breadBag"], ["carry", "youssef", "breadBag"], ["prop", "roundGift", 4],
          ["walk&", "n1", 214, 700, 3], ["walk", "n3", 224, 698, 3], ["wait", 200], ["gone", "n1"], ["gone", "n3"],
          { who: "mesa", t: "«يلا. أول شباك ظلمة: البيت البنفسجي اللي جنب القهوة.»" }
        ]),
        next: "r1"
      },

      // 10: hot bread from Hassan's oven, awake since two
      z_10: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٥٠",
        at: [66, 690, 2], cast: { mesa: ["mesa", 52, 696, 1], youssef: ["youssef", 24, 678, 0] },
        lines: NEMAT.concat([
          { who: "me", t: "«عيش سخن على الأبواب التلاتة… من أول خبزة عند عم حسن.»" },
          { who: "mesa", t: "«الفرن صاحي من الساعة اتنين. يلا، نعدّي عليه الأول.»" },
          ["prop", "roundGift", 1]
        ]),
        next: "z_10b"
      },
      z_10b: {
        loc: "hara", place: "bakery", time: "suhoor", clock: "السحور · ٣:٥٥",
        walk: { task: "{خد|خدي} العيش من فرن عم حسن", to: { loc: "hara", spot: "bakery" }, follow: CREW, beat: "mesa", murmur: CALLS },
        walkFrom: "hara", at: [144, 702, 1],
        cast: { hassan: ["hassan", 300, 506, 0] },
        lines: [
          ["cam", [296, 498], 2, 700],
          "فرن عم حسن والع، وريحة أول خبزة مالية الحارة.",
          { who: "me", t: "«عم حسن… تلات أكياس عيش سخن، لو سمحت.»" },
          { who: "hassan", t: "«لسه طالع من الفرن! بس تلاتة؟ عيش الخيمة راح مع شادي من بدري.»" },
          { who: "mesa", t: "«مش للخيمة يا حسن.»" },
          ["emote", "hassan", "…", 600],
          { who: "hassan", t: "«خلاص… أنا ما شفتش حاجة.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["item", "hassan", "breadBag", 400], ["item", "hassan", null],
          ["carry", "me", "breadBag"], ["carry", "youssef", "breadBag"], ["sfx", "rustle"],
          { who: "youssef", t: "«سخن! بيلسع!»" },
          ["stay", "hassan"]
        ],
        next: "r1"
      },

      // 50: ful and bread from Sayed's tent, for all three doors
      z_50: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٥٠",
        at: [66, 690, 2], cast: { mesa: ["mesa", 52, 696, 1], youssef: ["youssef", 24, 678, 0] },
        lines: NEMAT.concat([
          { who: "me", t: "«فول وعيش على الأبواب التلاتة.»" },
          { who: "mesa", t: "«يبقى على خيمة سيد الأول… قدرة الفول عنده.»" },
          ["prop", "roundGift", 5]
        ]),
        next: "z_50b"
      },
      z_50b: {
        loc: "hara", place: "tentdoor", time: "suhoor", clock: "السحور · ٣:٥٥",
        walk: { task: "{خد|خدي} الفول والعيش من خيمة عم سيد", to: { loc: "hara", spot: "tent" }, follow: CREW, beat: "mesa", murmur: CALLS },
        walkFrom: "hara", at: [144, 702, 1],
        lines: [
          ["cam", [70, 520], 2, 700],
          "خيمة عم سيد. الكهارب طالعة منها لحد السطوح، وصوت المزمار طالع من ورا القماش.",
          ["spawn", "sayed", "sayed", 62, 534, 0], ["walk", "sayed", 64, 544, 0],
          { who: "me", t: "«عم سيد… تلات أكياس فول وعيش، لو سمحت.»" },
          { who: "sayed", name: "عم سيد", t: "«من القدرة على طول! والعيش لسه جاي من الفرن.»" },
          ["walk", "sayed", 62, 534, 1], ["gone", "sayed"], ["wait", 900],
          ["spawn", "sayed", "sayed", 62, 534, 0], ["item", "sayed", "fulBag"], ["walk", "sayed", 64, 544, 0],
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["item", "sayed", null], ["carry", "me", "fulBag"], ["carry", "youssef", "fulBag"], ["sfx", "rustle"],
          { who: "sayed", name: "عم سيد", t: "«وما بسألش رايحين لمين… الطبلة عارفة.»" },
          ["walk", "sayed", 62, 534, 1], ["gone", "sayed"],
          { who: "youssef", t: "«والغوريلا؟»" },
          { who: "mesa", t: "«بعد اللفّة.»" }
        ],
        next: "r1"
      },

      // 200: three suhoor bags from Sayed; Hamo carries the third, and swears he won't eat from it
      z_200: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٥٠",
        at: [66, 690, 2], cast: { mesa: ["mesa", 52, 696, 1], youssef: ["youssef", 24, 678, 0] },
        lines: NEMAT.concat([
          { who: "me", t: "«شنطة سحور كاملة على كل باب من التلاتة.»" },
          { who: "mesa", t: "«يبقى على خيمة سيد الأول. شنطه أحسن شنط في الحارة.»" },
          ["prop", "roundGift", 2]
        ]),
        next: "z_200b"
      },
      z_200b: {
        loc: "hara", place: "tentdoor", time: "suhoor", clock: "السحور · ٣:٥٥",
        walk: { task: "{خد|خدي} شنط السحور من خيمة عم سيد", to: { loc: "hara", spot: "tent" }, follow: CREW, beat: "mesa", murmur: CALLS },
        walkFrom: "hara", at: [144, 702, 1],
        lines: [
          ["cam", [70, 520], 2, 700],
          "خيمة عم سيد. الكهارب طالعة منها لحد السطوح، وصوت المزمار طالع من ورا القماش.",
          ["spawn", "sayed", "sayed", 62, 532, 0], ["walk", "sayed", 44, 540, 3], ["face", "me", "sayed"],
          { who: "me", t: "«عم سيد… تلات شنط سحور، لو سمحت.»" },
          { who: "sayed", name: "عم سيد", t: "«تلاتة؟ يا حمو! هات الشنط اللي متجهّزة!»" },
          ["walk", "hamo", 54, 536, 1], ["gone", "hamo"], ["wait", 900],
          ["spawn", "hamo", "hamo", 54, 534, 0], ["item", "hamo", "suhoorBag"], ["walk", "hamo", 36, 550, 3],
          { who: "sayed", name: "عم سيد", t: "«فول وطعمية وبيض وجبنة وعيش… والطعمية لسه بتطشّ من الزيت. وما بسألش رايحين لمين.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["carry", "me", "suhoorBag"], ["carry", "youssef", "suhoorBag"], ["carry", "hamo", "suhoorBag"],
          { who: "hamo", name: "حمو", t: "«وأنا شايل التالتة… ومش هاكل منها. والله ما هاكل.»" },
          ["walk", "sayed", 62, 534, 1], ["gone", "sayed"],
          ["follow", "hamo"]
        ],
        next: "r1"
      },

      // 500: a Ramadan box for each house, from Hamdi's, open till suhoor; Hamdi and Saad carry two of them
      z_500: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٥٠",
        at: [66, 690, 2], cast: { mesa: ["mesa", 52, 696, 1], youssef: ["youssef", 24, 678, 0] },
        lines: NEMAT.concat([
          { who: "me", t: "«كرتونة رمضان لكل بيت من التلاتة. رز وزيت وسكر ومكرونة… تكفي لآخر الشهر.»" },
          ["emote", "mesa", "!", 300],
          { who: "mesa", t: "«كراتين؟ يبقى على عم حمدي. فاتح لحد السحور زي كل رمضان.»" },
          ["prop", "roundGift", 3]
        ]),
        next: "z_500b"
      },
      z_500b: {
        loc: "grocer", place: "grocerNight", time: "suhoor", clock: "السحور · ٣:٥٥",
        walk: { task: "{خد|خدي} الكراتين من بقالة عم حمدي", to: { enter: "grocer", label: "بقالة عم حمدي" }, follow: CREW, beat: "mesa", murmur: CALLS },
        walkFrom: "hara", at: [144, 702, 1],
        cast: { mesa: ["mesa", 70, 128, 1], youssef: ["youssef", 106, 130, 1], saad: ["saad", 150, 118, 2] },
        lines: [
          ["cam", [90, 100], 1.8, 700],
          "البقالة لسه فاتحة، والراديو شغال على الواطي.",
          { who: "hamdi", name: "عم حمدي", t: "«زينهم؟ إنت بتخبّط على البقالين كمان؟»" },
          { who: "mesa", t: "«جايبلك زبون يا حمدي.»" },
          { who: "me", t: "«عم حمدي… تلات كراتين رمضان.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          { who: "hamdi", name: "عم حمدي", t: "«الكراتين دي جاهزة من أول رمضان… مستنية حد.»" },
          ["walk", "saad", 124, 108, 1],
          ["item", "hamdi", "ramadanBox", 300], ["item", "hamdi", null], ["carry", "saad", "ramadanBox"], ["carry", "me", "ramadanBox"],
          { who: "saad", name: "سعد", t: "«وأنا شايل واحدة لوحدي!»" },
          { who: "youssef", t: "«وأنا أشيل إيه؟»" },
          { who: "mesa", t: "«إنت شايل أتقل حاجة فينا… أول يوم صيام.»" },
          { who: "hamdi", name: "عم حمدي", t: "«والتالتة عليّا. يا سعد، خلّي بالك من الدكان… لأ، تعالى معانا. الدكان مش هيطير.»" },
          ["walk&", "saad", 96, 146, 0], ["walk&", "mesa", 76, 146, 0], ["walk&", "youssef", 110, 146, 0], ["walk", "me", 86, 146, 0],
          ["fade", 1, 350], ["go", "hara", [500, 664, 1], true],
          ["spawn", "mesa", "mesa", 484, 662, 1], ["spawn", "youssef", "youssef", 490, 672, 1],
          ["spawn", "hamdi", "hamdi", 514, 662, 1], ["spawn", "saad", "saad", 522, 672, 1],
          ["carry", "hamdi", "ramadanBox"], ["carry", "saad", "ramadanBox"],
          ["cam", "me", 1.6, 0], ["fade", 0, 350],
          ["follow", "hamdi"], ["follow", "saad"]
        ],
        next: "r1"
      },

      /* ---------- the round: three doors, on foot ---------- */
      r1: {
        loc: "hara", place: "round1", time: "suhoor", clock: "السحور · ٤:٠٥",
        walk: { task: "أول شباك ظلمة: البيت البنفسجي اللي جنب القهوة", to: { loc: "hara", zone: [489, 452, 28, 24], stand: [503, 464], label: "البيت البنفسجي" },
          follow: CREW, beat: "mesa", murmur: CALLS.concat([{ who: "mesa", t: "«يا أهل القهوة… السحور قبل الدور الجاي!»" }]) },
        walkFrom: "hara", at: [144, 702, 1],
        lines: [
          ["cam", [500, 446], 2.2, 700],
          "البيت البنفسجي اللي جنب القهوة. والشباك اللي جنب الباب… ظلمة.",
          { who: "mesa", t: "«بالراحة… ومن غير كلام. الناس دي نايمة، أو عاملة نفسها نايمة.»" }
        ].concat(hangAt("roundC2", DOOR.c2, 0), [
          "{خبطت|خبطتي} خبطتين خفاف، زي خبطة عم زينهم. ودقّ هو دقتين واطيين على الطبلة… ومشيتوا على طول.",
          ["walk&", "mesa", 468, 474, 2], ["walk&", "youssef", 476, 482, 2], ["walk", "me", 486, 478, 2],
          ["cam", [500, 455], 1.8, 600], // the three of you, and the window by the door
          ["wait", 500], ["prop", "roundC2", 2], ["sfx", "tap"],
          ["face", "youssef", 3], ["emote", "youssef", "!", 300],
          "ووراكم… الشباك الظلمة نوّر.",
          { who: "youssef", t: "«نوّر!»" },
          { who: "mesa", t: "«ما تبصّش ورا يا يوسف. دي أصول المهنة.»" }
        ]),
        next: "r2"
      },

      r2: {
        loc: "hara", place: "round2", time: "suhoor", clock: "السحور · ٤:١٠",
        walk: { task: "الشباك التاني: البيت الأصفر اللي جنب الجامع", to: { loc: "hara", zone: [391, 236, 28, 24], stand: [405, 248], label: "البيت الأصفر" },
          follow: CREW, beat: "mesa", murmur: CALLS },
        walkFrom: "hara", at: [486, 478, 2],
        lines: [
          ["cam", [408, 232], 2.1, 700],
          "البيت الأصفر اللي جنب الجامع. ونفس الحكاية: الشباك اللي جنب الباب… ظلمة."
        ].concat(hangAt("roundN3", DOOR.n3, 1), [
          { if: "gave_z_500", who: "saad", name: "سعد", t: "«حطّيتها، ومحدش شافني!»" },
          { if: "gave_z_500", who: "hamdi", name: "عم حمدي", t: "«إحنا كلنا شايفينك يا سعد.»" },
          { if: "!gave_z_500", who: "youssef", t: "«{شفتني|شفتيني}؟ ولا الكيس خشخش!»" }
        ]),
        next: "r3"
      },

      r3: {
        loc: "hara", place: "round3", time: "suhoor", clock: "السحور · ٤:١٥",
        walk: { task: "الشباك التالت: البيت البمبي اللي قصاده", to: { loc: "hara", zone: [107, 236, 28, 24], stand: [121, 248], label: "البيت البمبي" },
          follow: CREW, beat: "mesa", murmur: CALLS.concat([{ who: "mesa", t: "«سحور يا شيخ عبد الله!»" }]) },
        walkFrom: "hara", at: [405, 248, 2],
        lines: [
          ["cam", [121, 230], 2.2, 700]
        ].concat(hangAt("roundN2", DOOR.n2, 2), [
          { if: "gave_z_200", who: "mesa", t: "«كاملة يا حمو؟»" },
          { if: "gave_z_200", who: "hamo", name: "حمو", t: "«كاملة!»" },
          { if: "gave_z_200", do: [["wait", 700]] },
          { if: "gave_z_200", who: "hamo", name: "حمو", t: "«…ناقصة طعمية واحدة.»" },
          { if: "gave_z_500", who: "hamdi", name: "عم حمدي", t: "«عشرين سنة بكتب في الكشكول… أول مرة أشيل كرتونة لحد باب.»" },
          { if: "gave_z_500", who: "hamdi", name: "عم حمدي", t: "«يلا يا سعد… البقالة.»" },
          { if: "gave_z_500", do: [["follow", "hamdi", false], ["follow", "saad", false], ["walk&", "hamdi", 300, 330, 3, 1.2], ["walk&", "saad", 312, 340, 3, 1.4]] },
          { if: "gave_z_200", who: "hamo", name: "حمو", t: "«أنا راجع الخيمة… قبل ما عم سيد يعدّ الطعمية.»" },
          { if: "gave_z_200", do: [["follow", "hamo", false], ["walk&", "hamo", 70, 430, 0, 1.6]] },
          // off toward the tent; at the corner of the square they look back
          ["walk&", "mesa", 226, 292, 1], ["walk&", "youssef", 214, 298, 1], ["walk", "me", 238, 298, 1],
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
          ["face", "youssef", "mesa"],
          { who: "youssef", t: "«أنا ما بصّيتش… أنا بعدّ.»" },
          { who: "mesa", t: "«كده اللفّة خلصت. وآخرها زي كل ليلة… الخيمة. طبق الفول مستنيني.»" },
          { if: "gave_z_500", do: [["gone", "hamdi"], ["gone", "saad"]] }, { if: "gave_z_200", do: [["gone", "hamo"]] } // long out of sight by now
        ]),
        next: "tent"
      },

      /* ---------- 6 · THE TENT, AND THE LAST CALL ---------- */
      tent: {
        loc: "tent", place: "tent", time: "suhoor", clock: "السحور · ٤:٢٠",
        walk: { task: "آخر اللفّة زي كل ليلة: خيمة عم سيد", to: { enter: "tent", label: "خيمة عم سيد" }, follow: CREW, beat: "mesa",
          murmur: [{ who: "youssef", t: "«الغوريلا! أنا جاي يا غوريلا!»" }] },
        walkFrom: "hara", at: [208, 298, 0],
        cast: { mesa: ["mesa", 166, 284, 1], youssef: ["youssef", 194, 286, 1] },
        lines: [
          ["follow", "mesa", false], ["follow", "youssef", false],
          ["prop", "hush", 0], ["prop", "micOff", 0],
          ["cam", [180, 150], 1.25, 900],
          "خيمة عم سيد من جوّه: الفرقة شغالة، والتنورتين بيلفّوا عكس بعض، والحارة كلها قاعدة على الطبالي.",
          "وقدام المسرح، وسط الناس… غوريلا بيرقص.",
          ["cam", [180, 250], 1.8, 700],
          ["jump", "youssef"], ["emote", "youssef", "!", 300],
          { who: "youssef", t: "«غوريلا!!! حمو ما كانش بيكذب!»" },
          { who: "mesa", t: "«أنا هقعد عند الأراجوز، لحد ما سيد يجيب طبق الفول. {لفّ|لفّي} الخيمة براحتك… وتعالوا لما تخلصوا.»" },
          ["walk&", "youssef", 182, 138, 0], ["walk", "mesa", 14, 286, 1], ["pose", "mesa", "sit"],
          ["wait", 400], ["pose", "youssef", "dance"],
          ["stay", "mesa"], ["stay", "youssef"]
        ],
        next: "tent_ful"
      },

      tent_ful: {
        loc: "tent", place: "tentful", time: "suhoor", clock: "السحور · ٤:٣٠",
        walk: { task: "{اقعد|اقعدي} مع عم زينهم عند الأراجوز، على طبق فول عم سيد", to: { loc: "tent", at: [30, 290], label: "عم زينهم" } },
        walkFrom: "tent", at: [180, 286, 1],
        lines: [
          ["walk", "me", 30, 290, 1], ["pose", "me", "sit"],
          ["cam", [44, 262], 2, 800],
          { who: "mesa", t: "«يا يوسف! الفول!»" },
          ["pose", "youssef", "stand"], ["walk", "youssef", 58, 292, 1], ["pose", "youssef", "sit"],
          ["item", "sayed", "fulPlate"], ["walk", "sayed", 52, 278, 2],
          { who: "sayed", name: "عم سيد", t: "«طبقك يا زينهم. خبّيته من حمو بالعافية.»" },
          ["item", "sayed", null], ["item", "mesa", "fulPlate", 400],
          { who: "mesa", t: "«تسلم إيدك يا سيد. ده أحلى طبق في اللفّة كلها.»" },
          { who: "sayed", name: "عم سيد", t: "«والعيال كمان. اللي يلف الحارة يتسحّر.»" },
          "وعم زينهم حط الطبق في النص… {وكلت إنت|وكلتي إنتي} ويوسف معاه من طبق واحد.",
          ["walk&", "sayed", 34, 140, 0],
          // the night's last call
          ["prop", "hush", 1], ["hush"],
          ["cam", [180, 130], 1.5, 900],
          "والفرقة سكتت. والتنورتين وقفوا. والغوريلا كمان.",
          ["cam", [44, 262], 2, 800],
          { who: "mesa", t: "«آخر نداء الليلة… مش بتاعي.»" },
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
        loc: "tent", place: "tentful", time: "suhoor", clock: "السحور · ٤:٣٥",
        at: [30, 290, 1], cast: TENT, props: { hush: 1 },
        lines: [
          ["prop", "hush", 1], ["hush"],
          ["item", "mesa", null], ["pose", "youssef", "stand"], ["item", "youssef", "baza", 500],
          "عم زينهم إدّى يوسف الطبلة والعصاية… ويوسف بصّ لها كأنها كأس العالم.",
          ["wait", 500], ["jump", "youssef"], ["sfx", "drum"], ["shake", 400, 1.4],
          "دقة واحدة… بكل قوته.",
          ["wait", 600],
          ["prop", "hush", 0], ["hush", false],
          ["cam", [180, 120], 1.5, 700],
          "وعم سلامة الطبّال رد عليه بدقة. وبعدين الرق… وبعدين المزمار. والتنورتين رجعوا يلفّوا.",
          ["crowd", [180, 200], 130, "jump"], ["sfx", "cheer"],
          ["cam", [44, 262], 2, 700],
          { who: "mesa", t: "«دي مش طبلة يا يوسف… دي مدفع.»" },
          { who: "youssef", t: "«يعني الحارة صحيت؟»" },
          { who: "mesa", t: "«الحارة… والحارة اللي جنبها.»" },
          ["item", "youssef", null]
        ].concat(OUT),
        next: "imsak"
      },

      y_call: {
        loc: "tent", place: "tentful", time: "suhoor", clock: "السحور · ٤:٣٥",
        at: [30, 290, 1], cast: TENT, props: { hush: 1 },
        lines: [
          ["prop", "hush", 1], ["hush"],
          ["pose", "youssef", "stand"],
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
          ["cam", [180, 150], 1.7, 700], ["wait", 500],
          ["cam", [44, 266], 1.9, 700],
          { who: "mesa", t: "«صوتك لسه فيه فول… بس ماشي.»" },
          ["cam", [180, 104], 2, 700],
          ["item", "youssef", null], ["item", "barakat", "mic", 300], ["item", "barakat", null], ["prop", "micOff", 0],
          ["walk", "barakat", 180, 78, 0, 1, "direct"],
          ["prop", "hush", 0], ["hush", false],
          "وعم بركات رجّع الميكروفون مكانه، والفرقة رجعت تعزف.",
          ["walk", "youssef", 58, 292, 1],
          ["cam", [44, 262], 2, 700]
        ].concat(OUT),
        next: "imsak"
      },

      y_knock: {
        loc: "tent", place: "tentful", time: "suhoor", clock: "السحور · ٤:٣٥",
        at: [30, 290, 1], cast: TENT, props: { hush: 1 },
        lines: [
          ["prop", "hush", 1], ["hush"],
          ["item", "mesa", null], ["item", "youssef", "baza", 400],
          "عم زينهم حط إيده على إيد يوسف، وخبطوا على الطبلة خبطتين على الخفيف.",
          ["sfxv", "baza", 0.5], ["wait", 320], ["sfxv", "baza", 0.5], ["wait", 600],
          "نفس الدقتين اللي بعد كل باب.",
          ["prop", "hush", 0], ["hush", false],
          "والفرقة رجعت تعزف.",
          ["item", "youssef", null],
          { who: "me", t: "«عم زينهم… الخبطتين دول ليه بالذات؟»" },
          { who: "mesa", t: "«دي خبطة أبويا. اللي يسمعها يعرف إن اللي على الباب ده من عند ربنا… مش من عند حد.»" },
          ["wait", 500],
          { who: "mesa", t: "«وعشان كده محدش بيبص ورا.»" },
          { who: "youssef", t: "«ده سر؟»" },
          { who: "mesa", t: "«سر المهنة. ما تقولوش لحد.»" },
          { who: "youssef", t: "«حتى نورة؟»" },
          { who: "mesa", t: "«نورة بالذات.»" }
        ].concat(OUT),
        next: "imsak"
      },

      /* ---------- IMSAK AND FAJR, AT HER DOOR · 7 ---------- */
      imsak: {
        loc: "hara", place: "imsak", time: "suhoor", clock: "السحور · ٤:٥٠",
        walk: { task: "{رجّع|رجّعي} يوسف لأمه قبل الفجر", to: { loc: "hara", spot: "omdoor" }, follow: ["youssef", "mesa"], beat: "mesa",
          murmur: [{ who: "mesa", t: "«رمضان كريم يا حارة… والله أكرم!»" }, { who: "youssef", t: "«أنا لسه مش جعان على فكرة.»" }] },
        walkFrom: "hara", at: [62, 548, 0],
        lines: [
          ["walk&", "mesa", 60, 698, 2], ["walk", "me", 42, 690, 2],
          ["prop", "omyDoor", 1], ["spawn", "omyoussef", "omyoussef", 19, 664, 0], ["item", "omyoussef", "qulla"], ["walk", "omyoussef", 20, 672, 0],
          ["walk", "youssef", 26, 682, 1],
          ["cam", [34, 672], 2.2, 800],
          { who: "omyoussef", t: "«الحمد لله على السلامة. اشرب يا يوسف، بسرعة.»" },
          ["item", "omyoussef", null], ["item", "youssef", "qulla", 400],
          "ويوسف شرب من القلة… وشرب… وشرب.",
          { who: "omyoussef", t: "«يا يوسف! هتفرقع!»" },
          { who: "youssef", t: "«أنا بخزّن.»" },
          ["item", "youssef", null],
          ["wait", 900],
          ["adhan"], ["time", "fajr", false, true],
          ["cam", [252, 132], 1.15, 4200],
          "ومن الجامع، أذان الفجر: «الله أكبر… الله أكبر». والحارة كلها سكتت تسمع.",
          ["wait", 1600],
          "وفوق السطوح، السما بقت رمادي… وبعدين بمبي.",
          ["cam", [34, 672], 2.2, 2600],
          { who: "youssef", t: "«كده… أنا صايم؟»" },
          ["emote", "omyoussef", "♥", 500],
          { who: "omyoussef", t: "«كده إنت صايم يا حبيبي.»" },
          { if: "knockSecret", who: "youssef", t: "«ماما… أنا عارف سر. بس مش هقوله.»" },
          { if: "drum", who: "omyoussef", t: "«وإنت اللي ضربت الطبلة في الخيمة؟ ده أنا قلت عم زينهم بيصحّي الحارة اللي جنبنا كمان!»" },
          { if: "called", who: "omyoussef", t: "«وإنت اللي كنت بتزعّق في الميكروفون؟ ده أنا قلت عم زينهم صوته راح!»" },
          ["face", "mesa", "omyoussef"],
          { who: "mesa", t: "«الواد ده هيطلع مسحراتي يا أم يوسف. وأنا قلت كلمتي.»" },
          ["follow", "mesa", false], ["follow", "youssef", false],
          ["walk&", "mesa", 206, 694, 3], ["beat", "mesa", 0.45]
        ],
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
          ["fade", 1, 350],
          ["go", "mosque", [104, 170, 1], true],
          ["spawn", "saber", "saber", 104, 124, 1], ["pose", "saber", "pray"],
          ["spawn", "youssef", "youssef", 118, 126, 1], ["pose", "youssef", "pray"],
          { if: "!fem", do: [["clearAt", [104, 148]], ["place", "me", 104, 148, 1]] },
          { if: "fem", do: [["clearAt", [106, 214]], ["place", "me", 106, 214, 1]] },
          ["pose", "me", "pray"],
          ["cam", [116, 156], 1.2, 0],
          ["fade", 0, 600],
          "الفجر في الجامع. صفين بس، وناس نعسانة… بس صاحية.",
          { if: "!fem", t: "وفي الصف اللي قدامك، يوسف واقف جنب عم صابر، على طراطيف صوابعه عشان يبان أطول." },
          { if: "fem", t: "ومن ورا المشربية، يوسف في الصف الأول جنب عم صابر، واقف على طراطيف صوابعه عشان يبان أطول." },
          ["wait", 2600],
          ["pray", "end"],
          ["wait", 800],
          { who: "youssef", t: "«عم صابر! أنا صايم!»" },
          ["emote", "saber", "♪", 300],
          { who: "saber", face: "saber_smile", t: "«وأنا كمان. نشوف مين فينا يوصل المغرب الأول.»" },
          { who: "youssef", t: "«أنا!»" }
        ],
        end: true
      },

      f_step: {
        loc: "hara", place: "lane", time: "fajr", clock: "الفجر",
        at: [42, 690, 2],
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
          ["fade", 1, 350],
          ["go", "roof", [108, 160, 1], true],
          ["gone", "youssef"], ["gone", "nourah"], ["gone", "omyoussef"], ["gone", "mesa"],
          ["cam", [104, 54], 1.35, 0],
          ["fade", 0, 700],
          "{طلعت|طلعتي} السطوح. الحارة تحتك لسه نايمة نص نومة، والفوانيس لسه والعة.",
          ["walk", "me", 108, 150, 1],
          "والسما فوق الجامع بقت بمبي… والنور نازل على الحارة شوية شوية.",
          ["spawn", "mama", "mama", 141, 82, 0], ["walk", "mama", 124, 152, 2],
          ["cam", "me+mama", 1.9, 900],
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
