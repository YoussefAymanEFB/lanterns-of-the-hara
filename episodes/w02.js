/*
  Day 2 · سحور أم يوسف · played in the world (walk.html, js/world.js). The story of DAY2.md.
  ------------------------------------------------------------
  Om Youssef sends the whole lane her qatayef and keeps none for herself. At 3 AM hers is the only window the
  musaharati walks past. You turn her doorstep into the lane's suhoor, so her window lights up and he finally
  calls her kids' names. Her need is never said out loud: you see it in small things (every qatayef sent away,
  her kids asleep through suhoor, a glass of tea and three loaves on her table), and nobody pities her: the plate
  goes back full because that's the custom, and at the table the tea and the bread are hers.
    1. door      asr, at home: Nourah and Youssef bring Om Youssef's qatayef            (choice)
    2. dish      the plate is empty in your hands; it never goes back empty              (GIVE 1)
                 free: mama's béchamel, cut in half since the morning; paid: Sayed's ful cart in the market
    3. omdoor    before maghrib, at her door: how you give the plate back                (choice)
       iftar     maghrib at home: the cannon, and the plate comes back again (mint, and Nourah's drawing)
    4. suhoor    2:45 AM: the drum under our window; then out in the lane                (choice)
       window    every path: through her bars, a small lamp and her alone; mama: our table goes out,
                 then Nemat's, then Om Sameh's
    5. (window)  one table becomes three                                                 (GIVE 2)
    6. out       she can hear the laughing, and doesn't come down                        (choice)
       teapot    her low round table, her teapot, her three loaves on every plate; Zeinhom's second round
                 calls her kids by name; Saber's wedges; the seed for Day 7; imsak; the fajr adhan
    7. (teapot)  after fajr: the mosque, the tables with Youssef, or the roof            (choice)
  Running jokes, two or three times a path: the plate that never goes back empty; Youssef swearing he'll stay up.
  The street things (her window, the tables, the pressure lamp, Nemat's basket) are js/hara-lane.js.
  A node: see episodes/w01.js. dir: 0 down, 1 up, 2 left, 3 right.
*/
window.HARA = window.HARA || {}; HARA.worldEpisodes = HARA.worldEpisodes || {};
(function () {
  // what's on Om Youssef's plate, by what you chose at the plate (GIVE 1)
  function plate(who, ms) {
    return [
      { if: "gave_g1_free", do: [["item", who, "platePasta", ms || 0]] },
      { if: "gave_g1_10", do: [["item", who, "plateFul", ms || 0]] },
      { if: "gave_g1_50", do: [["item", who, "plateBig", ms || 0]] },
      { if: "gave_g1_200", do: [["item", who, "plateFul", ms || 0]] },
      { if: "gave_g1_500", do: [["item", who, "plateBig", ms || 0]] }
    ];
  }
  // the market's opening beat, the same at every paid plate
  var CART = [
    ["walk", "me", 24, 527, 1],
    ["cam", "sayed+me", 2, 800],
    { fx: "ladle", t: "عربية عم سيد قبل المغرب: طابور الحلل واصل للفكهاني، والقدرة النحاس بتطقطق." },
    ["item", "me", "plateEmpty", 300]
  ];
  // the lane, set: who sits where at the three tables (for a game resumed in the middle of the night)
  var SEATED = {
    mama: ["mama", 70, 690, 0, "sit"], nemat: ["nemat", 98, 690, 0, "sit"],
    omsameh: ["w6", 54, 690, 0, "sit"], salma: ["k6", 40, 690, 0, "sit"]
  };
  // running back from the bakery or the tent: a short cut, then what you paid for arrives in the lane
  function fetch(where) {
    return [
      { who: "me", t: "«ثواني!»" },
      ["walk", "me", 186, 706, 3, 1.7],
      ["fade", 1, 500],
      where
    ];
  }

  HARA.worldEpisodes[2] = {
    id: 2, day: 2, dayLabel: "تاني يوم رمضان", title: "سحور أم يوسف", start: "door", gives: 2,
    endTitle: "تاني فانوس نوّر",
    endTime: "fajr", // the lane of the lanterns, after fajr
    freeLine: "{رجّعت|رجّعتي} الطبق بمكرونة ماما، {ولفّيت|ولفّيتي} الحتة مع عم زينهم.",
    shareText: "تاني يوم رمضان، أم يوسف بعتت القطايف للزقاق كله وقعدت هي على الشاي… مين هينزّل السحور للزقاق؟ العب الحلقة ٢ من فوانيس الحارة على COH.",
    after: { teaOut: true },
    // after the story, the hara in the first light, and her window lit
    roam: { time: "fajr", label: "امشي في الحارة مع أول النهار", clock: "الفجر", street: { omyLamp: 2 },
      task: "أول النهار في الحارة. {اتمشى|اتمشي} {وسلّم|وسلّمي} على اللي لسه صاحيين." },

    quests: [
      { from: "mama", t: "{رجّع|رجّعي} طبق أم يوسف ليها، قبل المغرب", done: "at_omdoor", subs: [
        { if: "market", t: "عربية عم سيد في السوق", done: "at_market" }] },
      { from: "mama", if: "at_omdoor", t: "{ارجع|ارجعي} البيت قبل المدفع", done: "at_iftar" }
    ],

    // Frame 2 of درب الفوانيس: Nourah's tile of her mother pouring tea over the tables (js/hara-lane.js)
    lanternStage: [["spawn", "nourah", "nourah+l", 500, 88, 2]],
    lantern: [
      ["wait", 400],
      "{نزلت|نزلتي} درب الفوانيس تاني، ونور الفجر الرمادي نازل وراك على السلالم.",
      ["walk&", "me", 498, 84, 2, 1, "direct"], ["walk", "nourah", 474, 84, 3, 1, "direct"], ["face", "nourah", "me"],
      "الفانوس الأول منوّر فوق بلاطة عم صابر. وجنبه البرواز التاني… لسه فاضي.",
      ["face", "nourah", 1], ["face", "me", 1],
      "نورة حطّت في البرواز رقم ٢ بلاطة جديدة، ملفوفة في ورق جرنال زي اللي قبلها.",
      ["face", "nourah", "me"], ["item", "me", "lantern", 600],
      { who: "nourah", t: "«{علّقه|علّقيه}… وأنا أولّعه. زي امبارح.»" },
      ["face", "me", 1], ["jump", "me", 260], ["item", "me", null], ["sfx", "tap"],
      ["darbLight"],
      ["cam", "nourah+me", 2.3, 700], ["face", "nourah", "me"], ["emote", "nourah", "♪", 400],
      { who: "nourah", t: "«رسمت ماما وهي بتصب الشاي للزقاق كله. رسمتها على الترابيزة وإنتو بتاكلوا.»" },
      { who: "me", t: "«وإنتي فين في الرسمة؟»" },
      { who: "nourah", t: "«أنا اللي راسمة. اللي بيرسم ما بيرسمش نفسه.»" },
      ["wait", 400], ["face", "nourah", 1],
      { who: "nourah", t: "«ما {تقولش|تقوليش} لها… هي بتتكسف.»" },
      "فانوسين. والضلمة رجعت لورا برواز كمان."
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
          "نورة شايلة طبق مغطي بفوطة بيضا بإيديها الاتنين، كأنه كنز. ويوسف وراها، وعينه على الطبق.",
          { who: "nourah", t: "«ماما بتقولكم رمضان كريم… ودي قطايف.»" },
          ["face", "mama", 0], ["emote", "mama", "!"], ["jump", "mama", 200],
          { who: "mama", t: "«قطايف أم يوسف؟! أيوه بقى… كده رمضان بقى رمضان.»" },
          ["face", "mama", 1],
          ["emote", "youssef", "angry", 300],
          { who: "youssef", t: "«عملتهم من الصبح، وبعتتهم كلهم للجيران. ولا واحدة لينا على الفطار!»" },
          ["face", "nourah", "youssef"],
          { who: "nourah", t: "«أنا ما دقتش ولا واحدة… أنا شمّيتهم بس. كتير.»" },
          ["face", "nourah", 1], ["face", "youssef", 1],
          { who: "youssef", t: "«والليلة مش هنام. عم زينهم المسحراتي بينادي على كل عيال الحارة بأساميهم… إلا إحنا.»" },
          { who: "nourah", t: "«عشان إحنا بننام يا يوسف.»" },
          ["jump", "youssef"],
          { who: "youssef", t: "«السنة دي لأ!»" }
        ],
        choice: { prompt: "يوسف لسه باصص للطبق…", options: [
          { t: "{تشيل|تشيلي} أربع قطايف ليهم على جنب", set: { saved: true }, log: "{شلت|شلتي} أربع قطايف ليوسف ونورة", next: "c_saved" },
          { t: "{تسأل|تسألي} نورة: «إيه سر القطايف دي؟»", set: { secret: true }, log: "{عرفت|عرفتي} سر قطايف أم يوسف", next: "c_secret" },
          { t: "{توعد|توعدي} يوسف تصحّيه على السحور", set: { promise: true }, log: "{وعدت|وعدتي} يوسف تصحّيه على السحور", next: "c_promise" }
        ]}
      },

      c_saved: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [74, 170, 3], cast: { mama: ["mama", 19, 84, 1], nourah: ["nourah", 100, 172, 2], youssef: ["youssef", 116, 176, 2] },
        lines: [
          ["item", "nourah", null], ["item", "me", "plateCov", 400],
          { who: "me", t: "«استنوا…»" },
          "{رفعت|رفعتي} الفوطة. قطايف مقفولة زي الهلال، ولسه دافية.",
          ["item", "me", "plateQat", 500],
          { who: "me", t: "«أربعة من دول ليكم، على الفطار. هيرجعوا لكم في الطبق.»" },
          ["emote", "youssef", "!"], ["jump", "youssef"],
          { who: "youssef", t: "«بجد؟! أربعة؟!»" },
          ["face", "nourah", "youssef"],
          { who: "nourah", t: "«اتنين ليّا واتنين ليك… وأنا اللي هختار.»" },
          ["emote", "youssef", "angry", 300]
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
          { who: "nourah", t: "«…أوبس. ما {تقولش|تقوليش} لحد.»" },
          ["face", "youssef", "nourah"],
          { who: "youssef", t: "«خلاص. كده الحارة كلها عرفت.»" },
          ["item", "nourah", null], ["item", "me", "plateCov", 500]
        ],
        next: "dish"
      },

      c_promise: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [74, 170, 3], cast: { mama: ["mama", 19, 84, 1], nourah: ["nourah", 100, 172, 2], youssef: ["youssef", 116, 176, 2] },
        lines: [
          ["face", "me", "youssef"],
          { who: "me", t: "«لو نمت… أنا هخبّط لك على الشباك وقت السحور. وعد.»" },
          ["emote", "youssef", "!"],
          { who: "youssef", t: "«وعد؟ بس {خبّط|خبّطي} جامد. ماما بتقول نومي زي الحجر.»" },
          { who: "nourah", t: "«زي الحجر اللي بيشخر.»" },
          ["emote", "youssef", "angry", 300],
          ["item", "nourah", null], ["item", "me", "plateCov", 500]
        ],
        next: "dish"
      },

      /* ---------- 2 · THE PLATE · GIVE 1 ---------- */
      // The plate goes back full as a custom, not as charity, so she can't refuse it.
      dish: {
        loc: "home", place: "home", time: "asr", clock: "فاضل ساعتين على المغرب",
        me: [74, 170, 3], cast: { mama: ["mama", 19, 84, 1], nourah: ["nourah", 100, 172, 2], youssef: ["youssef", 116, 176, 2] },
        lines: [
          ["walk", "mama", 58, 166, 3],
          ["cam", "me+mama", 1.9, 700],
          { who: "mama", t: "«{هات|هاتي} يا {name}.»" },
          ["item", "me", null], ["item", "mama", "plateQat", 400],
          ["walk", "mama", 95, 136, 0],
          "ماما قلبت القطايف في طبقنا الأزرق، وحطّته على الطبلية.",
          { if: "saved", do: [["prop", "qat", 1]] }, { if: "!saved", do: [["prop", "qat", 2]] },
          { if: "saved", t: "والأربع قطايف بتوع يوسف ونورة فضلوا في طبق أم يوسف، ملفوفين في ورقة." },
          ["item", "mama", "plateEmpty"], ["walk", "mama", 58, 166, 3],
          ["item", "mama", null], ["item", "me", "plateEmpty", 500],
          { who: "mama", t: "«والطبق ده… ما يرجعش فاضي. ده أصول.»" },
          ["face", "nourah", "youssef"],
          { who: "nourah", t: "«يلا يا يوسف! الماتش هيبدأ من غيرنا!»" },
          ["walk&", "youssef", 112, 242, 0, 1.4], ["walk", "nourah", 98, 238, 0, 1.4],
          ["gone", "youssef"], ["gone", "nourah"],
          ["face", "me", 3], ["cam", "me", 2.2, 700],
          "وقفت والطبق الفاضي في إيدك. طبق صيني أبيض، وحرفه أزرق."
        ],
        give: { prompt: "الطبق فاضي في إيدك. {هترجّعه|هترجّعيه} بإيه؟", options: [
          { key: "g1_free", price: 0, icon: "🍝", t: "نص صينية المكرونة بالبشاميل بتاعة ماما", log: "{رجّعت|رجّعتي} الطبق بمكرونة ماما", next: "g1_free" },
          { key: "g1_10", price: 10, icon: "🫘", t: "فول وطعمية سخنة من عربية عم سيد", set: { market: true }, log: "{رجّعت|رجّعتي} الطبق فول وطعمية", next: "g1_10" },
          { key: "g1_50", price: 50, icon: "🧺", t: "فطار البيت كله: فول وطعمية وبيض وجبنة وبلح", set: { market: true }, log: "{رجّعت|رجّعتي} الطبق فطار بيت كامل", next: "g1_50" },
          { key: "g1_200", price: 200, icon: "🗓️", t: "الطبق يرجع لها مليان كل يوم لحد آخر الأسبوع", set: { market: true }, log: "{خليت|خليتي} الطبق يرجع لها مليان كل يوم", next: "g1_200" },
          { key: "g1_500", price: 500, icon: "🌙", t: "طبق لكل بيت في الحتة… وطبقها واحد منهم", set: { market: true, trays: true }, log: "{بعت|بعتي} طبق لكل بيت في الحتة", next: "g1_500" }
        ]}
      },

      g1_free: {
        loc: "home", place: "home", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        me: [74, 170, 3], cast: { mama: ["mama", 58, 166, 3] },
        lines: [
          ["walk", "mama", 19, 86, 1], ["walk", "me", 36, 94, 2],
          ["cam", "me+mama", 2, 700],
          ["item", "mama", "pastaTray", 500],
          "ماما فتحت الفرن وطلّعت صينية مكرونة بالبشاميل… متقسومة نصين من الصبح.",
          ["face", "mama", "me"],
          { who: "mama", t: "«أنا عاملاها حسابهم من الصبح.»" },
          { who: "me", t: "«إنتي كنتي عارفة إن الطبق جاي؟»" },
          ["emote", "mama", "♪", 300],
          { who: "mama", t: "«طبق أم يوسف بييجي كل سنة تاني يوم رمضان. والمكرونة بتستناه.»" },
          ["item", "mama", null], ["item", "me", "platePasta", 500],
          "نص الصينية نزل في الطبق، ولسه بيطلّع بخار.",
          { who: "mama", t: "«{روح|روحي} قبل ما تبرد.»" }
        ],
        next: "omdoor"
      },

      g1_10: {
        loc: "hara", place: "market", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        walk: { task: "{ودّي|ودّي} الطبق لعربية عم سيد في السوق", to: { loc: "hara", spot: "fulcart" } },
        walkFrom: "home", at: [74, 170, 0],
        lines: CART.concat([
          { who: "me", t: "«عم سيد! فول وطعمية في الطبق ده… لأم يوسف.»" },
          ["face", "sayed", "me"], ["emote", "sayed", "♪", 300],
          { who: "sayed", t: "«لأم يوسف؟ يبقى الطعمية من أول الطاسة.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"],
          "{حطيت|حطيتي} الفلوس على حرف العربية، وعم سيد ملا الطبق بالكبشة.",
          ["item", "me", null], ["sfx", "ladle"],
          ["face", "hamo", "me"],
          "حمو مدّ إيده لإزازة الشطة…",
          ["emote", "hamo", "!", 300],
          { who: "hamo", t: "«…لا لا، فيه عيال.»" },
          ["item", "me", "plateFul", 600],
          { who: "sayed", t: "«{قولّها|قوليلها}: رمضان كريم من عم سيد.»" }
        ]),
        next: "omdoor"
      },

      g1_50: {
        loc: "hara", place: "market", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        walk: { task: "{ودّي|ودّي} الطبق لعربية عم سيد في السوق", to: { loc: "hara", spot: "fulcart" } },
        walkFrom: "home", at: [74, 170, 0],
        lines: CART.concat([
          { who: "me", t: "«عم سيد، الطبق ده {عايزه|عايزاه} فطار بيت كامل: فول وطعمية وبيض وجبنة.»" },
          ["face", "sayed", "me"],
          { who: "sayed", t: "«بيت مين؟»" },
          { who: "me", t: "«بيت أم يوسف.»" },
          ["emote", "sayed", "♥", 300],
          { who: "sayed", t: "«يبقى الطعمية من أول الطاسة… والبيض بلدي.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["sfx", "ladle"], ["wait", 300], ["sfx", "clink"],
          ["item", "me", "plateBig", 500],
          ["walk", "me", 102, 542, 3], ["cam", "w4+me", 2.2, 700], ["face", "w4", "me"],
          { who: "me", t: "«وشوية بلح يا أم هاني… للطبق ده.»" },
          { who: "w4", name: "أم هاني", t: "«ده طبق أم يوسف؟ ده أنا أعرفه من حرفه الأزرق.»" },
          ["item", "w4", "date", 500], ["item", "w4", null],
          "حطّت كبشة بلح… وزوّدت كبشة كمان.",
          { who: "w4", name: "أم هاني", t: "«البلح ده للعيال، مش للحساب.»" },
          "الطبق بقى تقيل في إيدك. فطار بيت كامل، ومحدش قال كلمة زيادة."
        ]),
        next: "omdoor"
      },

      g1_200: {
        loc: "hara", place: "market", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        walk: { task: "{ودّي|ودّي} الطبق لعربية عم سيد في السوق", to: { loc: "hara", spot: "fulcart" } },
        walkFrom: "home", at: [74, 170, 0],
        lines: CART.concat([
          { who: "me", t: "«عم سيد… {عايز|عايزة} الطبق ده يرجع لأم يوسف مليان. النهارده، وبكرة، ولحد آخر الأسبوع.»" },
          ["face", "sayed", "me"], ["emote", "sayed", "!", 300],
          { who: "sayed", t: "«كل يوم؟»" },
          { who: "me", t: "«كل يوم قبل المغرب.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["face", "sayed", 0], ["emote", "sayed", "…", 400],
          { who: "sayed", t: "«{سيب|سيبي} الحساب عندي. كل يوم قبل المغرب، حمو هيخبط عليها بطبق ويقولها: ده من الطبق.»" },
          ["face", "hamo", "sayed"], ["emote", "hamo", "?", 300],
          { who: "hamo", t: "«يعني الطبق هو اللي بيعزم؟»" },
          ["face", "sayed", "hamo"],
          { who: "sayed", t: "«أيوه. الطبق.»" },
          ["sfx", "ladle"], ["item", "me", "plateFul", 500],
          "وملا طبق النهارده من أول الطاسة."
        ]),
        next: "omdoor"
      },

      g1_500: {
        loc: "hara", place: "market", time: "pre", clock: "فاضل ساعة ونص على المغرب",
        walk: { task: "{ودّي|ودّي} الطبق لعربية عم سيد في السوق", to: { loc: "hara", spot: "fulcart" } },
        walkFrom: "home", at: [74, 170, 0],
        lines: CART.concat([
          { who: "me", t: "«عم سيد… {عايز|عايزة} طبق لكل بيت في الحتة. وطبق أم يوسف ده واحد منهم.»" },
          ["face", "sayed", "me"], ["emote", "sayed", "!", 300], ["jump", "sayed"],
          { who: "sayed", t: "«كل بيت؟ كام بيت يا حمو؟»" },
          ["face", "hamo", "sayed"],
          { who: "hamo", t: "«بيتهم، وبيت أم يوسف، والحاجة نعمات… وبيوت الملعب كلها! أنا هعدّهم وأنا ماشي.»" },
          ["item", "me", "coins", 300], ["sfx", "coins"], ["item", "me", null],
          ["face", "sayed", "me"],
          { who: "sayed", t: "«يبقى محدش هيعرف الطبق مين اللي بدأه. والطبق يرجع زي أي طبق.»" },
          ["sfx", "ladle"], ["item", "me", "plateBig", 500],
          ["item", "sayed", "doorTray", 300], ["item", "hamo", "doorTray", 300],
          "عم سيد شال صينية، وحمو شال صينية، وقفلوا العربية عشر دقايق. أول مرة من عشرين سنة."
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
          // on the biggest plate, Sayed and Hamo come round the lane with trays, a plate for every house, ours too
          { if: "trays", do: [
            ["spawn", "sayed", "sayed", 200, 690, 2], ["spawn", "hamo", "hamo", 210, 698, 2],
            ["item", "sayed", "doorTray"], ["item", "hamo", "doorTray"],
            ["cam", [110, 676], 1.4, 900],
            ["walk&", "hamo", 152, 686, 2], ["walk", "sayed", 140, 680, 1],
            ["sfx", "doorknock"], ["wait", 500],
            ["spawn", "mama", "mama", 133, 666, 0], ["walk", "mama", 133, 672, 0]] },
          { if: "trays", who: "sayed", t: "«رمضان كريم يا ست الكل! ده طبق البيت.»" },
          { if: "trays", do: [["emote", "mama", "!"], ["jump", "mama"]] },
          { if: "trays", who: "mama", t: "«لينا إحنا كمان؟!»" },
          { if: "trays", do: [["item", "sayed", null], ["item", "mama", "doorTray", 400], ["face", "mama", "me"], ["emote", "mama", "♥", 500]] },
          { if: "trays", t: "ماما بصّت لك من آخر الزقاق. ما قالتش حاجة… بس فهمت." },
          { if: "trays", do: [["walk&", "mama", 133, 664, 1], ["walk&", "sayed", 200, 690, 3], ["walk", "hamo", 196, 698, 3], ["gone", "mama"], ["gone", "sayed"], ["gone", "hamo"]] },
          { if: "trays", t: "وعم سيد وحمو كمّلوا على بيوت الحتة، باب باب. وطبق أم يوسف بقى واحد من عشرة… محدش يعرف مين اللي بدأ." },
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
          "الباب اتفتح. أم يوسف، وطرحتها متلفّة على السريع.",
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
          "{إنت|إنتي} خلاص عند الناصية، {ولازق|ولازقة} في الحيطة.",
          ["emote", "omyoussef", "♪", 400],
          { who: "omyoussef", t: "«ماشي… الطبق ده هيرجعلك.»" }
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
          "أم يوسف وقفت مفرودة كده… زي حد افتكر حاجة حلوة.",
          { who: "omyoussef", t: "«القطايف دي كانت شغلانتي زمان… قبل العيال. كان ليّا ترابيزة، والطابور كان بيقف عندي.»" },
          ["item", "me", null]
        ], plate("omyoussef", 400), [
          ["emote", "omyoussef", "…", 500],
          { who: "omyoussef", t: "«{سلّم|سلّمي} لي عليها… {وقولها|وقوليلها} إن الكلمة دي عندي بالدنيا.»" }
        ]),
        next: "omdoor_end"
      },

      omdoor_end: {
        loc: "hara", place: "omdoor", time: "pre", clock: "فاضل ساعة على المغرب",
        at: [30, 684, 1],
        lines: [
          { if: "saved", t: "أم يوسف رفعت الفوطة… ولقت فوق الأكل أربع قطايف من بتوعها، ملفوفين في ورقة." },
          { if: "saved", do: [["emote", "omyoussef", "!", 400]] },
          { if: "saved", who: "omyoussef", t: "«دول بتوعنا!»" },
          { if: "saved&!ran", who: "me", t: "«دول بتوع يوسف ونورة… على الفطار.»" },
          { if: "saved", who: "omyoussef", t: "«يوسف هيطير من الفرحة.»" },
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"], ["prop", "omyDoor", 0],
          ["cam", "me", 1.8, 900],
          "والباب اتقفل بالراحة. والشمس بدأت تحمر."
        ],
        next: "iftar"
      },

      /* ---------- MAGHRIB: the plate comes back again ---------- */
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
          ["wait", 600],
          ["sfx", "doorknock"], ["emote", "me", "?", 400],
          ["pose", "me", "stand"], ["walk", "me", 74, 170, 3],
          ["cam", [94, 152], 1.9, 700],
          ["spawn", "nourah", "nourah", 98, 238, 1], ["item", "nourah", "plateMint"], ["walk", "nourah", 100, 172, 2],
          "نورة تاني. ومعاها الطبق.",
          { who: "nourah", t: "«ماما قالت ما ينفعش يرجع فاضي… فأنا رسمت فيه.»" },
          ["item", "nourah", null], ["item", "me", "plateMint", 500],
          "في الطبق ربطة نعناع من شباكهم… وورقة متطبّقة.",
          ["item", "me", "drawing", 600],
          "{فتحت|فتحتي} الورقة. رسمة بالألوان الخشب: {إنت شايل|إنتي شايلة} طبق أكبر منك.",
          ["face", "mama", "me"], ["emote", "mama", "♪", 300],
          { who: "mama", t: "«يا نهار أبيض… الطبق ده هيلف الحارة لحد العيد.»" },
          { if: "saved", who: "nourah", t: "«والقطايف الأربعة… يوسف كل اتنين قبل ما أقول بسم الله.»" },
          { if: "promise", who: "nourah", t: "«ويوسف بيقولك: ما {تنساش|تنسيش} الوعد.»" },
          ["walk", "nourah", 98, 238, 0, 1.4], ["gone", "nourah"],
          ["item", "me", null],
          ["fade", 1, 1200],
          "فطرنا، وصلّينا التراويح، والحارة نامت بدري… عشان تصحى."
        ],
        next: "suhoor"
      },

      /* ---------- 4 · SUHOOR ---------- */
      suhoor: {
        loc: "home", place: "suhoor", time: "suhoor", clock: "السحور · ٢:٤٥",
        me: [124, 150, 2],
        lines: [
          ["time", "suhoor", true], ["prop", "qat", 0], ["repop"],
          ["place", "me", 124, 150, 2], ["pose", "me", "sit"],
          ["cam", "me+mama", 1.7, 0],
          ["fade", 0, 1200],
          "الساعة تلاتة إلا ربع. ماما صاحية من بدري، والسحور على الطبلية: فول وبيض وجبنة وزبادي.",
          ["sfxv", "baza", 0.25], ["wait", 900], ["sfxv", "baza", 0.4], ["wait", 700],
          ["face", "me", 1], ["emote", "me", "!"],
          "طبلة. في الزقاق، تحت شباكنا على طول.",
          ["sfxv", "baza", 0.6],
          { who: "mesa", t: "«{اصحى|اصحي} يا {name}! السحور يا {حبيب|حبيبة} أمك!»" },
          ["emote", "mama", "♪", 300],
          { who: "mama", t: "«عم زينهم عمره ما فوّت شباك.»" }
        ],
        choice: { prompt: "الطبلة لسه في الزقاق…", options: [
          { t: "تجري ورا عم زينهم مع العيال", set: { followed: true }, log: "{جريت|جريتي} ورا المسحراتي", next: "s_follow" },
          { t: "{تخبط|تخبطي} على شباك يوسف", set: { knocked: true }, log: "{خبطت|خبطتي} على شباك يوسف وقت السحور", next: "s_knock" },
          { t: "{تتسحر|تتسحري} مع ماما الأول", set: { ate: true }, log: "{اتسحرت|اتسحرتي} مع ماما الأول", next: "s_eat" }
        ]}
      },

      s_follow: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٢:٥٠",
        at: [134, 676, 0],
        lines: [
          ["fade", 1, 400],
          ["go", "hara", [134, 676, 0], true], ["calm"],
          ["spawn", "mesa", "mesa", 158, 694, 1], ["spawn", "jana", "k2+l", 170, 698, 1], ["spawn", "adam", "k8+l", 180, 700, 1],
          ["cam", [120, 682], 1.6, 0],
          ["fade", 0, 600],
          "{خرجت|خرجتي} الزقاق جري. عم زينهم بالجلابية والطبلة، ووراه جنى وآدم بالفوانيس.",
          ["walk", "mesa", 128, 694, 2], ["face", "mesa", 1], ["drum", "mesa", 0.8, 2, 500],
          { who: "mesa", t: "«يا حاجة نعمات… اصحي يا ست الكل! الزرع سهران معاكي!»" },
          { who: "nemat", t: "«صاحية يا زينهم! أنا صاحية من قبلك!»" },
          ["emote", "jana", "♪"],
          ["track", "mesa", 1.6, 600],
          ["walk&", "jana", 72, 708, 2], ["walk&", "adam", 62, 714, 2], ["walk&", "me", 98, 684, 2], ["walk", "mesa", 48, 694, 2],
          ["face", "mesa", 1], ["drum", "mesa", 0.15, 2, 700],
          "وقدام شباك أم يوسف… الطبلة وطّت. دقتين على الخفيف، كأنها ماشية على طراطيف صوابعها.",
          ["walk", "mesa", 20, 708, 2],
          ["cam", "me+mesa", 1.8, 600],
          ["jump", "me"],
          { who: "me", t: "«عم زينهم! نسيت بيت يوسف!»" },
          ["face", "mesa", "me"],
          { who: "mesa", t: "«ما نسيتش يا {ابني|بنتي}.»" },
          ["wait", 800],
          { who: "mesa", t: "«أمهم طلبت. من أول ليلة: سيب العيال نايمين.»" },
          ["walk&", "jana", 204, 698, 3], ["walk&", "adam", 212, 700, 3], ["drum&", "mesa", 0.6, 4, 600], ["walk", "mesa", 196, 694, 3],
          ["gone", "mesa"], ["gone", "jana"], ["gone", "adam"]
        ],
        next: "window"
      },

      s_knock: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٢:٥٠",
        at: [134, 676, 0],
        lines: [
          ["fade", 1, 400],
          ["go", "hara", [134, 676, 0], true], ["calm"],
          ["spawn", "mesa", "mesa", 12, 712, 3], ["spawn", "jana", "k2+l", 6, 706, 3], ["spawn", "adam", "k8+l", 4, 716, 3],
          ["cam", [96, 672], 1.8, 0],
          ["fade", 0, 600],
          "{خرجت|خرجتي} الزقاق على طراطيف صوابعك. شباك يوسف هو الشباك اللي جنب باب أم يوسف.",
          { if: "promise", t: "وعد هو وعد." },
          ["walk", "me", 46, 678, 1],
          ["cam", [46, 640], 3, 800],
          ["sfx", "tap"], ["wait", 350], ["sfx", "tap"], ["wait", 700],
          "الستارة اتحركت… بس مش يوسف.",
          { who: "omyoussef", t: "«ششش… العيال نايمين.»" },
          { who: "omyoussef", t: "«{سيبه|سيبيه}، بكرة يبقى يسهر.»" },
          "والستارة نزلت تاني.",
          ["cam", [60, 676], 1.8, 700],
          ["walk", "me", 60, 682, 3],
          ["walk&", "jana", 30, 702, 3], ["walk&", "adam", 22, 706, 3], ["walk", "mesa", 46, 696, 3],
          ["face", "mesa", 1], ["drum", "mesa", 0.15, 2, 700],
          "وبعد لحظة، عم زينهم عدّى من تحت شباكها، والطبلة واطية… ولا اسم.",
          ["walk&", "jana", 204, 698, 3], ["walk&", "adam", 212, 700, 3], ["drum&", "mesa", 0.6, 4, 600], ["walk", "mesa", 196, 694, 3],
          ["gone", "mesa"], ["gone", "jana"], ["gone", "adam"]
        ],
        next: "window"
      },

      s_eat: {
        loc: "home", place: "suhoor", time: "suhoor", clock: "السحور · ٢:٥٠",
        me: [124, 150, 2],
        lines: [
          ["item", "me", "bread", 400],
          "{غمّست|غمّستي} العيش في الفول، وبعدين في البيض، وبعدين في الفول تاني.",
          ["face", "mama", "me"], ["emote", "mama", "!", 300],
          { who: "mama", t: "«{إنت بتاكل كأنك صايم|إنتي بتاكلي كأنك صايمة} من سنة!»" },
          { who: "me", t: "«ده فول ماما… ده مش أكل، ده واجب.»" },
          ["item", "me", null], ["emote", "mama", "♪", 300],
          ["sfxv", "baza", 0.35],
          "الطبلة لسه في الزقاق.",
          ["pose", "me", "stand"],
          ["fade", 1, 400],
          ["go", "hara", [134, 676, 0], true], ["calm"],
          ["spawn", "mesa", "mesa", 66, 694, 2], ["spawn", "jana", "k2+l", 80, 698, 2], ["spawn", "adam", "k8+l", 90, 700, 2],
          ["cam", [96, 676], 1.6, 0],
          ["fade", 0, 600],
          ["emote", "me", "♪"],
          "{خرجت|خرجتي} {تسلّم|تسلّمي} على عم زينهم. لحقته وهو بيعدّي من قدام شباك أم يوسف…",
          ["walk&", "jana", 62, 700, 2], ["walk&", "adam", 70, 703, 2], ["walk", "mesa", 48, 694, 2],
          ["face", "mesa", 1], ["drum", "mesa", 0.15, 2, 700],
          "…والطبلة وطّت فجأة. دقتين على الخفيف، ولا اسم.",
          ["walk", "mesa", 20, 708, 2],
          ["walk&", "jana", 204, 698, 3], ["walk&", "adam", 212, 700, 3], ["drum&", "mesa", 0.6, 4, 600], ["walk", "mesa", 196, 694, 3],
          ["gone", "mesa"], ["gone", "jana"], ["gone", "adam"]
        ],
        next: "window"
      },

      /* ---------- 5 · HER WINDOW, AND THE TABLES · GIVE 2 ---------- */
      window: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٠٠",
        at: [60, 684, 1],
        lines: [
          ["calm"],
          ["walk", "me", 46, 682, 1],
          ["cam", [46, 639], 3.4, 1200],
          "{قرّبت|قرّبتي} من الشباك. من ورا الحديد، لمبة صغيرة… وأم يوسف قاعدة لوحدها.",
          "قدامها كوباية شاي، وتلات أرغفة في فوطة. ومش بتاكل.",
          ["wait", 900],
          ["spawn", "mama", "mama", 133, 668, 0], ["walk", "mama", 60, 684, 2],
          ["cam", "me+mama", 2.2, 900],
          "ماما خرجت وراك، ووقفت جنبك من غير صوت.",
          { who: "mama", t: "«عملت القطايف للزقاق كله… وقعدت هي على الشاي.»" },
          ["face", "mama", "me"], ["face", "me", "mama"],
          { who: "mama", t: "«سحورنا ده كتير علينا. {شيل|شيلي} معايا الترابيزة.»" },
          // our kitchen table, mama's suhoor on a tray, and the pressure lamp
          ["walk&", "mama", 140, 668, 1], ["walk", "me", 128, 668, 1],
          ["fade", 1, 400],
          ["item", "me", "tableC"], ["item", "mama", "suhoorTray"], ["place", "me", 126, 674, 0], ["place", "mama", 140, 674, 0],
          ["cam", [92, 688], 1.5, 0],
          ["fade", 0, 500],
          ["walk&", "mama", 70, 690, 2], ["walk", "me", 76, 712, 1],
          ["item", "me", null], ["sfx", "thud"], ["prop", "lane", 1], ["prop", "wobble", 1],
          ["item", "mama", null], ["sfx", "clink"], ["prop", "fOurs", 1],
          "{حطيت|حطيتي} ترابيزة المطبخ في نص الزقاق، بين بابنا وبابها. وماما رصّت عليها السحور.",
          ["walk", "mama", 133, 667, 1], ["item", "mama", "klob", 400], ["walk", "mama", 92, 668, 1],
          ["item", "mama", null], ["sfx", "tap"], ["prop", "klob", 1], ["walk&", "mama", 70, 690, 0],
          "وعلّقت الكلوب على مسمار في الحيطة. الكلوب شهق… والزقاق كله نوّر.",
          // Nemat, up on her balcony with the radio
          ["cam", [140, 628], 2, 900],
          { who: "nemat", t: "«سحور في الزقاق؟ وأنا فوق بتسحّر مع الراديو؟»" },
          ["sfx", "basket"], ["prop", "nbasketK", 1], ["tween", "nbasket", 0, 1, 1600],
          "والسبت نزل على الحبل… وفيه طبق جبنة.",
          ["walk", "me", 152, 674, 1], ["item", "me", "cheesePlate", 500], ["prop", "nbasketK", 0],
          { who: "nemat", t: "«لا لا، كده مش نافع. أنا نازلة!»" },
          ["tween&", "nbasket", 1, 0, 1200],
          { who: "nemat", t: "«{استنى|استني}… {شيل|شيلي} ترابيزتي!»" },
          ["walk", "me", 133, 668, 1],
          ["fade", 1, 400],
          ["item", "me", "tableN"], ["spawn", "nemat", "nemat", 142, 674, 0], ["place", "me", 128, 674, 0],
          ["cam", [100, 690], 1.5, 0],
          ["fade", 0, 500],
          ["walk&", "nemat", 98, 690, 0], ["walk", "me", 104, 712, 1],
          ["item", "me", null], ["sfx", "thud"], ["prop", "lane", 2], ["prop", "fCheese", 1],
          ["pose", "nemat", "sit"], ["pose", "mama", "sit"],
          "ترابيزة الحاجة نعمات، بمفرش الكروشيه بتاعها، لزقت في ترابيزتنا.",
          // Om Sameh and Salma, from the tent, with a third
          ["gone", "w6"], ["gone", "k6"],
          ["spawn", "omsameh", "w6", 206, 700, 2], ["spawn", "salma", "k6", 216, 708, 2], ["item", "omsameh", "tableS"],
          ["cam", [98, 694], 1.1, 900],
          ["walk", "me", 84, 714, 1],
          ["walk&", "salma", 38, 716, 1], ["walk", "omsameh", 48, 714, 1],
          ["item", "omsameh", null], ["sfx", "thud"], ["prop", "lane", 3], ["prop", "fSameh", 1],
          { who: "omsameh", name: "أم سامح", t: "«سمعنا الضحك من عند الخيمة! قلت: الزقاق أولى… وجبت ترابيزتنا.»" },
          ["jump", "salma"],
          { who: "salma", name: "سلمى", t: "«وأنا لابسة جزمة العيد! ماما قالت الليلة بس!»" },
          ["walk&", "omsameh", 54, 690, 0], ["walk", "salma", 40, 690, 0], ["pose", "omsameh", "sit"], ["pose", "salma", "sit"],
          ["cam", [92, 690], 1.25, 800],
          "تلات ترابيزات من تلات بيوت، ورا بعض في نص الزقاق."
        ],
        give: { prompt: "تلات ترابيزات في الزقاق، والضحك بيعلى… وشباك أم يوسف لسه عليه اللمبة الصغيرة.", options: [
          { key: "z_free", price: 0, icon: "🥁", t: "{تلف|تلفي} مع عم زينهم على بيوت الحتة، باب باب", log: "{لفّيت|لفّيتي} على البيوت مع عم زينهم", next: "z_free" },
          { key: "z_10", price: 10, icon: "🍞", t: "عيش سخن من أول خبزة عند عم حسن", log: "{جبت|جبتي} للزقاق عيش سحور سخن", next: "z_10" },
          { key: "z_50", price: 50, icon: "🫘", t: "قدرة فول عم سيد على الترابيزات", log: "{جبت|جبتي} للزقاق قدرة فول", next: "z_50" },
          { key: "z_200", price: 200, icon: "🏮", t: "سحور الزقاق في كل ليلة خيمة لحد العيد", set: { laneNights: true }, log: "{خليت|خليتي} سحور الزقاق في كل ليلة خيمة", next: "z_200" },
          { key: "z_500", price: 500, icon: "🎶", t: "الخيمة كلها تيجي الزقاق: الفول والفرقة والتنورة", log: "{جبت|جبتي} الخيمة كلها للزقاق", next: "z_500" }
        ]}
      },

      z_free: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:١٠",
        at: [84, 714, 1], cast: SEATED,
        lines: [
          ["spawn", "mesa", "mesa", 206, 694, 2], ["walk", "mesa", 150, 700, 2],
          ["face", "me", "mesa"],
          { who: "me", t: "«عم زينهم! تيجي نلف على البيوت؟ كل بيت بطبق!»" },
          ["emote", "mesa", "♪", 300],
          { who: "mesa", t: "«كل بيت بطبق؟ دي أحلى نوبة سمعتها من تلاتين سنة.»" },
          ["walk&", "mesa", 196, 700, 3], ["walk", "me", 186, 706, 3],
          ["drum", "mesa", 1, 3, 450],
          ["fade", 1, 600],
          "{لفّيت|لفّيتي} وراه على البيوت اللي حوالين الملعب. وعند كل باب، الطبلة تعلى، وهو يزعّق:",
          { who: "mesa", t: "«سحور في الزقاق يا جماعة! كل بيت بطبق!»" },
          ["spawn", "n1", "w1", 196, 700, 2], ["spawn", "n2", "m2", 206, 706, 2], ["spawn", "n3", "w3", 216, 698, 2],
          ["item", "n1", "pickles"], ["item", "n2", "honey"], ["item", "n3", "eggPan"],
          ["place", "me", 160, 712, 2], ["spawn", "mesa", "mesa", 170, 704, 2], ["cam", [100, 700], 1.15, 0],
          ["fade", 0, 600],
          ["walk&", "n1", 48, 714, 1], ["walk&", "n2", 104, 716, 1], ["walk", "n3", 76, 716, 1],
          ["item", "n1", null], ["item", "n2", null], ["item", "n3", null], ["sfx", "clink"], ["prop", "fDoors", 1],
          "والبيبان اتفتحت: طرشي، وعسل، وطاسة بيض لسه بتطشطش.",
          { who: "n1", name: "أم سعاد", t: "«الطرشي ده من البلد. اللي ما ياكلوش يفوته نص عمره.»" },
          { who: "n3", name: "الحاجة فاطمة", t: "«والبيض بالسمنة البلدي… محدش يسألني عن الكوليسترول.»" },
          ["crowd", [76, 676], 60, "emote", "♪"],
          ["walk&", "n1", 206, 700, 3], ["walk&", "n2", 214, 706, 3], ["walk&", "n3", 222, 698, 3], ["walk&", "mesa", 230, 702, 3],
          "وكل واحد ساب طبقه ورجع يتسحّر مع بيته. وطبلة عم زينهم بعدت.",
          ["walk", "me", 84, 714, 1]
        ],
        next: "out"
      },

      z_10: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:١٠",
        at: [84, 714, 1], cast: SEATED,
        lines: fetch("{جريت|جريتي} على فرن عم حسن. الفرن والع من الساعة اتنين، وأول خبزة للسحور طالعة. {ودفعت|ودفعتي} لعم حسن تمن الخبزة كلها.").concat([
          ["gone", "breadboy"],
          ["place", "me", 120, 714, 2], ["spawn", "shady", "breadboy", 206, 702, 2], ["item", "shady", "breadBoard"],
          ["cam", [100, 700], 1.15, 0],
          ["fade", 0, 500],
          ["walk", "shady", 80, 716, 1, 1.6],
          { who: "shady", name: "شادي صبي الفرن", t: "«عم حسن قال: الليلة الزقاق قبل الخيمة.»" },
          ["item", "shady", null], ["sfx", "rustle"], ["prop", "fBread", 1],
          "عيش سخن لسه نافخ، والبخار طالع منه في برد الليل.",
          ["crowd", [76, 676], 60, "emote", "♥"],
          { who: "nemat", t: "«ريحة عيش حسن الساعة تلاتة بالليل… ده حلم ولا علم؟»" },
          ["walk&", "shady", 206, 702, 3, 1.6],
          ["walk", "me", 84, 714, 1]
        ]),
        next: "out"
      },

      z_50: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:١٠",
        at: [84, 714, 1], cast: SEATED,
        lines: fetch("{جريت|جريتي} على خيمة عم سيد. الفرقة شغالة، والتنورة بتلف، والقدرة النحاس على النار. {ودفعت|ودفعتي} لعم سيد تمن قدرة كاملة.").concat([
          ["gone", "hamo"],
          ["place", "me", 120, 714, 2], ["spawn", "hamo", "hamo", 206, 702, 2], ["item", "hamo", "fulPot"],
          ["cam", [100, 700], 1.15, 0],
          ["fade", 0, 500],
          ["walk", "hamo", 76, 716, 1, 0.8],
          "وحمو جاي بالقدرة على راسه، وماشي ولا كأنه شايل الكورة الأرضية.",
          { who: "hamo", t: "«أبويا قال: اللي ياكل من القدرة دي ما يجوعش لحد المغرب.»" },
          ["item", "hamo", null], ["sfx", "ladle"], ["prop", "fFul", 1],
          ["wait", 400],
          { who: "hamo", t: "«أنا مش ضامن.»" },
          ["crowd", [76, 676], 60, "emote", "♪"],
          ["walk&", "hamo", 206, 702, 3],
          ["walk", "me", 84, 714, 1]
        ]),
        next: "out"
      },

      z_200: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:١٠",
        at: [84, 714, 1], cast: SEATED,
        lines: fetch("{جريت|جريتي} على خيمة عم سيد، {وقلتله|وقلتيله} على الزقاق. {ودفعت|ودفعتي} له تمن قدرة… في كل ليلة خيمة لحد العيد.").concat([
          ["gone", "hamo"],
          ["place", "me", 120, 714, 2], ["spawn", "sayed", "sayed", 206, 700, 2], ["spawn", "hamo", "hamo", 216, 706, 2], ["item", "hamo", "fulPot"],
          ["cam", [100, 700], 1.15, 0],
          ["fade", 0, 500],
          ["walk&", "hamo", 76, 718, 1, 0.8], ["walk", "sayed", 96, 716, 1],
          "وعم سيد جه بنفسه، وحمو وراه بالقدرة على راسه.",
          ["item", "hamo", null], ["sfx", "ladle"], ["prop", "fFul", 1],
          ["face", "sayed", 1],
          { who: "sayed", t: "«الخيمة ليها ليلتها… والزقاق ليه ليلته.»" },
          "ومن هنا لحد العيد: في كل ليلة خيمة، الترابيزات دي تنزل الزقاق، وقدرة عم سيد تيجي لوحدها.",
          ["face", "hamo", "sayed"],
          { who: "hamo", t: "«يعني أنا هشيل القدرة دي كل أسبوع؟»" },
          { who: "sayed", t: "«لحد ما رقبتك تطول.»" },
          ["emote", "hamo", "sweat", 300], ["crowd", [76, 676], 60, "emote", "♪"],
          ["walk&", "sayed", 206, 700, 3], ["walk&", "hamo", 214, 706, 3],
          ["walk", "me", 84, 714, 1]
        ]),
        next: "out"
      },

      z_500: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:١٠",
        at: [84, 714, 1], cast: SEATED,
        lines: fetch("{جريت|جريتي} على الخيمة {وكلّمت|وكلّمتي} عم سيد. وعم سيد كلّم الفرقة. والفرقة كلّمت مدحت.").concat([
          ["gone", "hamo"], ["gone", "breadboy"],
          ["place", "me", 120, 714, 2],
          ["spawn", "tabla", "tablaP", 206, 712, 2], ["spawn", "zamar", "zamarP", 218, 720, 2], ["spawn", "medhat", "tanoura", 230, 726, 2],
          ["spawn", "hamo", "hamo", 214, 702, 2], ["item", "hamo", "fulPot"], ["spawn", "shady", "breadboy", 224, 704, 2], ["item", "shady", "breadBoard"],
          ["spawn", "k1x", "k1", 240, 716, 2], ["spawn", "k3x", "k3", 248, 722, 2], ["spawn", "m6x", "m6", 252, 710, 2],
          ["cam", [100, 704], 1.1, 0],
          ["bed", "tentOut"],
          ["fade", 0, 500],
          ["sfx", "drum"],
          ["walk", "tabla", 150, 726, 2],
          "الطبلة الأول…",
          ["sfx", "drum"],
          ["walk", "zamar", 136, 730, 2],
          "…وبعدين المزمار…",
          ["walk&", "hamo", 76, 718, 1], ["walk&", "shady", 100, 718, 1],
          ["walk", "medhat", 76, 730, 0],
          ["dancer", "medhat"], ["burst", "confetti", [76, 712], 18],
          "…وبعدين مدحت بالتنورة بين الترابيزات، ونص الحارة ماشي ورا المزيكا.",
          ["walk&", "k1x", 168, 712, 2], ["walk&", "k3x", 160, 724, 2], ["walk&", "m6x", 172, 720, 2],
          ["item", "hamo", null], ["item", "shady", null], ["sfx", "ladle"], ["prop", "fFul", 1], ["prop", "fBread", 1],
          ["crowd", [76, 676], 70, "emote", "♥"],
          ["cam", "nemat", 2, 700],
          { who: "nemat", t: "«أنا عمري ما اتسحّرت على تنورة.»" },
          ["cam", [92, 700], 1.2, 700],
          ["walk&", "hamo", 214, 702, 3], ["walk&", "shady", 224, 704, 3],
          ["walk", "me", 84, 714, 1]
        ]),
        next: "out"
      },

      /* ---------- 6 · GETTING HER TO COME OUT ---------- */
      out: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٢٠",
        at: [84, 714, 1], cast: SEATED,
        lines: [
          ["cam", [92, 688], 1.4, 900],
          ["walk", "me", 84, 690, 0], ["pose", "me", "sit"],
          "الزقاق بقى سحور بجد. أطباق رايحة وجاية، وضحك.",
          ["face", "nemat", 2],
          { who: "nemat", t: "«فول وعيش وجبنة… ومفيش كوباية شاي؟ ده سحور ده؟»" },
          ["crowd", [76, 676], 60, "face", 2], ["face", "salma", 1], ["face", "me", 2],
          "وكل اللي على الترابيزات بصّوا لنفس الشباك.",
          ["cam", [46, 639], 3, 900],
          "الزقاق كله عارف: أحلى شاي بالنعناع في الحارة بيطلع من الشباك ده.",
          ["wait", 600],
          ["cam", [60, 676], 1.8, 800]
        ],
        choice: { prompt: "هي سامعة الضحك… ومش نازلة.", options: [
          { t: "{تخبط|تخبطي} عليها: «ناقصنا شاي… وماحدش بيعمله زيك»", set: { askedTea: true }, log: "{طلبت|طلبتي} الشاي من أم يوسف", next: "h_knock" },
          { t: "{تسيب|تسيبي} ماما تدخل لها", set: { mamaWent: true }, log: "ماما دخلت لأم يوسف", next: "h_mama" },
          { t: "{تحط|تحطي} كرسي فاضي قدام بابها {وتستنى|وتستني}", set: { chair: true }, log: "{حطيت|حطيتي} لأم يوسف كرسي {واستنيت|واستنيتي}", next: "h_chair" }
        ]}
      },

      h_knock: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٢٠",
        at: [84, 690, 0], cast: SEATED,
        lines: [
          ["pose", "me", "stand"], ["walk", "me", 26, 680, 1],
          ["cam", [30, 664], 2.4, 700],
          ["sfx", "doorknock"], ["wait", 600],
          ["prop", "omyIn", 0], ["prop", "omyDoor", 1], ["spawn", "omyoussef", "omyoussef", 19, 664, 0], ["walk", "omyoussef", 19, 669, 0],
          "الباب اتفتح فتحة صغيرة.",
          { who: "me", t: "«ناقصنا شاي… وماحدش بيعمله زيك.»" },
          ["emote", "omyoussef", "?", 400],
          { who: "omyoussef", t: "«شاي؟ بس كده؟»" },
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"],
          ["wait", 900],
          ["prop", "omyLamp", 2], ["sfx", "tap"],
          "وبعد دقيقة… اللمبة الكبيرة نوّرت."
        ],
        next: "teapot"
      },

      h_mama: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٢٠",
        at: [84, 690, 0], cast: SEATED,
        lines: [
          ["face", "mama", "me"],
          { who: "mama", t: "«{سيبها|سيبيها} عليّا.»" },
          ["walk", "mama", 22, 680, 1],
          ["cam", [30, 664], 2.2, 700],
          ["sfx", "doorknock"], ["wait", 500], ["prop", "omyDoor", 1],
          ["walk", "mama", 19, 664, 1], ["gone", "mama"], ["prop", "omyDoor", 0],
          "ماما دخلت. والباب اتقفل.",
          ["wait", 1200],
          "ولا صوت… وبعدين ضحكة ماما. ضحكتها اللي بتضحكها في التليفون مع خالتك.",
          ["wait", 900],
          "وبعدين… ضحكة تانية. أم يوسف.",
          ["prop", "omyIn", 0], ["prop", "omyLamp", 2],
          ["cam", [70, 680], 1.8, 700],
          ["emote", "nemat", "♪", 300],
          { who: "nemat", t: "«أهو. أم يوسف ضحكت… يبقى الشاي جاي.»" }
        ],
        next: "teapot"
      },

      h_chair: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٢٠",
        at: [84, 690, 0], cast: SEATED,
        lines: [
          ["pose", "me", "stand"], ["walk", "me", 30, 694, 1],
          ["cam", [30, 668], 2.2, 700],
          ["prop", "chair", 1], ["sfx", "tap"],
          "{شلت|شلتي} كرسي بلاستيك {وحطيته|وحطيتيه} قدام بابها. {ورجعت|ورجعتي} خطوتين، {واستنيت|واستنيتي}.",
          ["walk", "me", 44, 706, 1],
          ["wait", 1400],
          ["prop", "omyIn", 0], ["prop", "omyDoor", 1], ["spawn", "omyoussef", "omyoussef", 19, 664, 0], ["walk", "omyoussef", 19, 667, 0],
          "الباب اتفتح فتحة صغيرة. وأم يوسف بصّت للكرسي… كتير.",
          ["emote", "omyoussef", "…", 900],
          { who: "omyoussef", t: "«ده ليّا؟»" },
          ["emote", "me", "♪", 300],
          "{هزّيت|هزّيتي} راسك.",
          ["wait", 500],
          { who: "omyoussef", t: "«بس ما ينفعش أقعد وإيدي فاضية.»" },
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"],
          ["prop", "omyLamp", 2],
          "ودخلت. واللمبة الكبيرة نوّرت."
        ],
        next: "teapot"
      },

      /* ---------- HER TEA, HER BREAD, AND HER KIDS' NAMES · 7 ---------- */
      teapot: {
        loc: "hara", place: "lane", time: "suhoor", clock: "السحور · ٣:٣٠",
        at: [60, 700, 1], cast: SEATED,
        lines: [
          ["cam", [44, 676], 2, 800],
          ["prop", "omyDoor", 1],
          ["spawn", "omyoussef", "omyoussef", 19, 664, 0], ["item", "omyoussef", "tabliyaC"],
          { if: "mamaWent", do: [["spawn", "mama", "mama", 24, 664, 0], ["item", "mama", "teapot"]] },
          ["walk", "omyoussef", 28, 682, 0],
          { if: "mamaWent", do: [["walk", "mama", 42, 684, 3]] },
          { if: "mamaWent", t: "وخرجوا الاتنين سوا، دراع في دراع: أم يوسف شايلة الطبلية بتاعتها، وماما شايلة البراد." },
          { if: "!mamaWent", t: "وخرجت أم يوسف، شايلة الطبلية بتاعتها." },
          ["cam", [96, 694], 1.3, 900],
          ["walk", "omyoussef", 137, 716, 3], ["item", "omyoussef", null], ["sfx", "thud"], ["prop", "lane", 4],
          "طبليتها الواطية، والمخدات حواليها: ترابيزة للعيال.",
          { if: "!mamaWent", do: [["walk", "omyoussef", 19, 669, 1], ["item", "omyoussef", "teapot", 500]] },
          { if: "mamaWent", do: [["walk", "mama", 84, 712, 1], ["item", "mama", null], ["item", "omyoussef", "teapot", 500], ["walk", "mama", 70, 690, 0], ["pose", "mama", "sit"]] },
          ["walk&", "me", 84, 690, 0], ["walk", "omyoussef", 84, 712, 1], ["pose", "me", "sit"],
          ["cam", "omyoussef+me", 2.2, 700],
          ["sfx", "pour"],
          "البراد الكبير بتاعها، والنعناع من علبة الشباك. صبّت الشاي من فوق، عالي، والرغوة طلعت.",
          ["prop", "fTea", 1], ["sfx", "glass"],
          ["item", "omyoussef", "loaves", 500],
          "وطلّعت التلات أرغفة، وقطّعت كل رغيف أربع حتت، وحطّت حتة في كل طبق.",
          ["item", "omyoussef", null], ["prop", "fLoaves", 1], ["prop", "fKids", 1],
          { who: "omyoussef", t: "«ده عيشي. ما ينفعش آكل من عيشكم وعيشي جوّه.»" },
          ["face", "omyoussef", 1],
          { who: "omyoussef", t: "«{إنت فاكر|إنتي فاكرة} إني ما خدتش بالي من الطبق؟»" },
          ["emote", "omyoussef", "♪", 400],
          "وابتسمت.",
          { who: "omyoussef", t: "«ماشي. بس الشاي ده عليّا… وده مش هيرجعلك.»" },
          ["walk", "omyoussef", 112, 690, 0], ["pose", "omyoussef", "sit"],
          // Zeinhom's second round: her window is the brightest in the hara now
          ["spawn", "mesa", "mesa", 206, 694, 2], ["spawn", "jana", "k2+l", 216, 698, 2], ["spawn", "adam", "k8+l", 224, 700, 2],
          ["cam", [84, 682], 1.3, 900],
          ["drum", "mesa", 0.6, 2, 500],
          ["walk&", "jana", 66, 704, 2], ["walk&", "adam", 58, 706, 2], ["walk", "mesa", 48, 696, 2],
          "عم زينهم رجع في لفّته التانية. والمرة دي، شباك أم يوسف أنور شباك في الحارة.",
          ["face", "mesa", 1], ["drum", "mesa", 1, 4, 380],
          { who: "mesa", t: "«يا يوسف! يا نورة! اصحوا يا حبايب أمكم… السحور على باب بيتكم!»" },
          ["prop", "kidsWin", 1], ["cam", [46, 639], 3.2, 700],
          "ووشّين نعسانين لزقوا في حديد الشباك.",
          { who: "youssef", t: "«قال اسمي!!! {سمعت|سمعتي}؟ قال اسمي!»" },
          { who: "nourah", t: "«وأنا كمان على فكرة.»" },
          ["prop", "kidsWin", 0],
          ["cam", [96, 690], 1.5, 700],
          ["spawn", "youssef", "youssef", 16, 664, 0], ["spawn", "nourah", "nourah", 22, 664, 0],
          ["walk&", "nourah", 154, 708, 2, 1.5], ["walk", "youssef", 121, 708, 3, 1.5],
          ["pose", "youssef", "sit"], ["pose", "nourah", "sit"],
          ["item", "youssef", "bread", 400],
          "ونزلوا جري على الطبلية. ويوسف مسك عيش في الإيدين الاتنين.",
          { if: "saved", who: "youssef", t: "«{name}! القطايف اللي {خبيتها|خبيتيها} لنا كانت أحلى أربعة في الدنيا!»" },
          { if: "promise&!knocked", who: "youssef", t: "«{إنت|إنتي} ما {خبطتش|خبطتيش}!»" },
          { if: "promise&!knocked", who: "me", t: "«ما هو عم زينهم خبط… أحسن مني.»" },
          { if: "knocked", who: "youssef", t: "«ماما قالت إنك {خبطت|خبطتي} على الشباك! ليه ما {صحّتنيش|صحّتينيش}؟»" },
          { if: "knocked", who: "omyoussef", t: "«أنا اللي قلت يسيبوك نايم.» وبصّت للترابيزات. «بس الليلة غير.»" },
          ["face", "omyoussef", "mesa"],
          { who: "omyoussef", t: "«كوباية شاي يا عم زينهم؟»" },
          ["item", "mesa", "teaGlass", 600],
          { who: "mesa", t: "«تسلم إيدك يا أم يوسف. من بكرة… الشباك ده عليه اسمين.»" },
          ["item", "mesa", null],
          ["walk&", "jana", 214, 698, 3], ["walk&", "adam", 222, 700, 3], ["drum&", "mesa", 0.7, 4, 500], ["walk", "mesa", 206, 694, 3],
          ["gone", "mesa"], ["gone", "jana"], ["gone", "adam"],
          // Saber, with his toolbox, on his way to fajr and his first morning's work
          ["spawn", "saber", "saber", 206, 712, 2], ["item", "saber", "toolbox"],
          ["walk", "saber", 76, 716, 1],
          ["cam", [76, 700], 1.9, 800],
          "وعم صابر عدّى، شايل صندوق العدة… رايح الجامع على الفجر. أول يوم شغل.",
          ["face", "saber", 1],
          { who: "saber", t: "«تلات ترابيزات من تلات بيوت… ولا واحدة في طول التانية.»" },
          ["item", "saber", "wedge", 500],
          "طلّع من جيبه خوابير خشب رفيعة، وزق واحد تحت كل رجل قصيرة.",
          ["walk", "saber", 48, 716, 1], ["sfx", "knock"], ["walk", "saber", 76, 716, 1], ["sfx", "knock"], ["walk", "saber", 104, 716, 1], ["sfx", "knock"],
          ["prop", "wedges", 1], ["item", "saber", null],
          "طق، طق. ثابتة.",
          ["face", "nemat", "saber"],
          { who: "nemat", t: "«قصدك إيه يا صابر؟»" },
          ["emote", "saber", "♪", 300],
          { who: "saber", face: "saber_smile", t: "«ولا حاجة يا حاجة. كُلوا.»" },
          ["item", "saber", "toolbox", 300],
          { who: "saber", t: "«الجامع مستنيني بعد الفجر.»" },
          ["walk&", "saber", 206, 712, 3],
          // the seed for Day 7: her qatayef by the bakery
          ["cam", [92, 686], 1.5, 800],
          { who: "nemat", t: "«يا أم يوسف… القطايف اللي بعتيها العصر، لو اتباعت جنب الفرن، الطابور يبقى عندك مش عند حسن.»" },
          ["face", "omyoussef", "nemat"],
          { who: "omyoussef", t: "«قطايف إيه بس يا حاجة.»" },
          { if: "secret", do: [["jump", "nourah"]] },
          { if: "secret", who: "nourah", t: "«فيها ماية ورد!»" },
          { if: "secret", do: [["emote", "nourah", "!", 300], ["face", "omyoussef", "nourah"]] },
          { if: "secret", who: "omyoussef", t: "«نورة!!»" },
          { if: "secret", who: "nemat", t: "«ماية ورد؟ يبقى وصفة أمك الله يرحمها.»" },
          { if: "secret", do: [["emote", "omyoussef", "…", 600]] },
          // the band goes quiet before imsak
          { if: "gave_z_500", do: [["dancer", "medhat", false], ["face", "medhat", 0], ["bed", "home"]] },
          { if: "gave_z_500", t: "والفرقة سكتت، ومدحت وقّف التنورة، وقعد على الأرض ياخد نفسه." },
          // imsak, then the fajr adhan, and the sky over the roofs going grey, then pink
          ["imsak"],
          "ومن بعيد… مدفع الإمساك.",
          ["crowd", [80, 680], 80, "emote", "!"],
          "الكل شرب آخر شربة مية.",
          ["item", "youssef", "qulla", 500],
          "ويوسف شرب القلة كلها… لوحده.",
          { who: "omyoussef", t: "«يا يوسف! هتفرقع!»" },
          { who: "youssef", t: "«أنا بخزّن.»" },
          ["item", "youssef", null],
          ["wait", 900],
          ["adhan"], ["time", "fajr", false, true],
          ["cam", [252, 132], 1.15, 4200],
          "وبعدين… أذان الفجر. والزقاق سكت.",
          ["wait", 2600],
          "وفوق السطوح، السما بقت رمادي… وبعدين بمبي.",
          ["cam", [92, 688], 1.4, 2600]
        ],
        choice: { prompt: "الفجر أذّن…", options: [
          { t: "تصلي الفجر في الجامع", log: "{صليت|صليتي} الفجر في الجامع", next: "f_mosque" },
          { t: "{تشيل|تشيلي} الترابيزات مع يوسف", log: "{شلت|شلتي} الترابيزات مع يوسف", next: "f_clear" },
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
          { if: "!fem", do: [["clearAt", [104, 148]], ["place", "me", 104, 148, 1]] },
          { if: "fem", do: [["clearAt", [106, 214]], ["place", "me", 106, 214, 1]] },
          ["pose", "me", "pray"],
          ["cam", [116, 156], 1.2, 0],
          ["fade", 0, 900],
          "الفجر في الجامع. صفين بس، وناس نعسانة… بس صاحية.",
          { if: "!fem", t: "وفي الصف اللي قدامك، عم صابر. وصندوق العدة مستنيه جنب الباب." },
          { if: "fem", t: "ومن ورا المشربية، عم صابر في الصف الأول. وصندوق العدة مستنيه جنب الباب." },
          ["wait", 3600],
          ["fade", 1, 600], ["pray", "end"],
          ["go", "hara", [262, 262, 3], true],
          ["place", "me", 262, 290, 1], ["spawn", "saber", "saberWork", 282, 263, 0, "work"], ["spawn", "suleiman", "m7", 304, 270, 2],
          ["cam", [286, 256], 1.9, 0], ["fade", 0, 900],
          "بعد الصلاة، عم صابر فرد الحمار الخشب قدام الجامع في أول النور، وحط عليه أول كرسي.",
          ["sfx", "hammer"], ["wait", 800], ["sfx", "plane"],
          { who: "suleiman", name: "الحاج سليمان", t: "«أنا أول واحد هيجرّبه.»" },
          ["emote", "saber", "♪", 300],
          { who: "saber", face: "saber_smile", t: "«استنى يا حاج… لسه الغرا ما نشفش.»" },
          ["emote", "suleiman", "sweat", 400]
        ],
        end: true
      },

      f_clear: {
        loc: "hara", place: "lane", time: "fajr", clock: "الفجر",
        at: [84, 690, 0],
        lines: [
          ["cam", [136, 700], 2.2, 900],
          ["pose", "youssef", "doze"], ["item", "youssef", "bread"],
          "يوسف نام على الطبلية… والعيش لسه في إيده.",
          ["emote", "nourah", "♪", 300],
          { who: "nourah", t: "«قال إيه… مش هينام.»" },
          ["pose", "omyoussef", "stand"], ["walk", "omyoussef", 128, 716, 1],
          "أم يوسف صحّته نص صحوة، وسندته لحد الباب، وهو ماشي نايم.",
          ["pose", "youssef", "stand"], ["item", "youssef", null],
          ["cam", [60, 684], 1.6, 900],
          ["walk&", "youssef", 19, 668, 1, 0.6], ["walk", "omyoussef", 30, 672, 1, 0.6],
          ["gone", "youssef"],
          ["pose", "me", "stand"], ["walk", "me", 44, 690, 2],
          ["face", "omyoussef", "me"],
          { who: "omyoussef", t: "«بكرة الطبق هيرجعلك… ومليان.»" },
          ["walk", "omyoussef", 19, 664, 1], ["gone", "omyoussef"],
          ["walk", "nourah", 60, 712, 2],
          { who: "nourah", t: "«أنا أشيل مكانه. أنا صاحية… على فكرة.»" },
          ["walk", "me", 48, 712, 1], ["item", "me", "tableS", 400],
          ["fade", 1, 700],
          ["gone", "omsameh"], ["gone", "salma"], ["gone", "nemat"], ["gone", "mama"], ["gone", "tabla"], ["gone", "zamar"], ["gone", "medhat"],
          ["gone", "k1x"], ["gone", "k3x"], ["gone", "m6x"], ["gone", "saber"], ["gone", "sayed"], ["gone", "hamo"], ["gone", "shady"],
          ["prop", "lane", 0], ["prop", "klob", 0], ["prop", "chair", 0], ["item", "me", null],
          ["place", "me", 42, 694, 1], ["place", "nourah", 28, 688, 1], ["cam", [44, 668], 2, 0],
          ["fade", 0, 900],
          "{شلت|شلتي} الترابيزات مع نورة، وكل بيت رجّع ترابيزته، وماما شالت الكلوب.",
          ["face", "nourah", "me"], ["emote", "nourah", "♪", 300],
          ["walk", "nourah", 19, 664, 1], ["gone", "nourah"], ["prop", "omyDoor", 0],
          "والزقاق فضي… وفضل فيه نور واحد: شباك أم يوسف.",
          ["cam", [46, 646], 2.4, 1200]
        ],
        end: true
      },

      f_roof: {
        loc: "roof", place: "roof", time: "fajr", clock: "الفجر",
        lines: [
          ["fade", 1, 700],
          ["go", "roof", [108, 160, 1], true],
          ["gone", "youssef"], ["gone", "nourah"],
          ["cam", [104, 54], 1.35, 0],
          ["fade", 0, 1200],
          "{طلعت|طلعتي} السطوح. الحارة تحتك لسه نايمة نص نومة، والفوانيس لسه والعة.",
          ["walk", "me", 108, 150, 1],
          "والسما فوق الجامع بقت بمبي… والنور نازل على الحارة شوية شوية.",
          ["spawn", "mama", "mama", 141, 82, 0], ["walk", "mama", 124, 152, 2],
          ["cam", "me+mama", 1.9, 900], ["face", "me", "mama"],
          { who: "mama", t: "«أول سحور في الزقاق من سنين.»" },
          ["emote", "me", "♥", 300],
          { who: "mama", t: "«وأم يوسف ضحكت. أنا ما سمعتش ضحكتها دي من زمان.»" },
          ["face", "mama", 1], ["face", "me", 1],
          "ووقفتوا سوا، وإنتو بتبصّوا على الحارة وهي بتصحى."
        ],
        end: true
      }
    }
  };
})();
