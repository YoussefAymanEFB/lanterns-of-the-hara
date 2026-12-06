# The month ahead · فوانيس الحارة

A draft plan for the 30 days, for review. Day 1 stays simple and straight on purpose: one neighbour, one afternoon, one night. Everything below grows out of it.

## What every day has

- **One neighbour who needs you.** The story is about ten minutes long, with 7 choices, and 2 of them are giving moments (real donations through COH, always with a free option).
- **Errands that get done on screen.** If someone asks for something, you deliver it and see them get it, as with Day 1's bread, kunafa and Saber's two loaves.
- **Three small good deeds** around the hara, with a sparkle and **فين؟** to find them.
- **Something new in the hara**: a stall opens, a person comes back, a place unlocks. A red "جديد في الحارة" sign says what on the first visit.
- **One more lantern** in درب الفوانيس, the dark covered lane under the houses below the kids' lot: it lights over a tile the kids paint of whoever you helped that day, and pushes the dark one frame back. A page of your day.

## Two kinds of days: iftar days and suhoor days

Most days run from the afternoon (asr) through iftar and taraweeh. Every week or so, a day happens at **suhoor** instead (2–4 AM), because suhoor is where Ramadan gets quiet and close:

- **The musaharati** walks the hara with his drum, calling people by name, kids hanging out of windows to hear their own names.
- Neighbours on rooftops and doorsteps eating **ful, eggs, cheese and yoghurt**; tea; the bakery's first batch at 2 AM.
- **The imsak** call, the last sip of water, then the **fajr adhan** and the hara going quiet, a blue sky over the minaret.
- The light is its own time of day: deep blue night turning grey-pink at the end of the scene.

Suhoor days: **2, 9, 16, 23, and 27** (Laylat al-Qadr, when the whole hara stays up until fajr).

**On every suhoor night, Sayed's ful corner becomes a party: خيمة عم سيد** (built, `js/hara-sahra.js`). A big khayamiya tent with three striped peaks, music and confetti coming out of the door, and inside (bigger than the screen, you walk through it) a band and a singer, two tanoura dancers whose skirts light up when the house lights go down, a man in a gorilla suit dancing round the floor (nobody knows who), the aragoz puppet show, a drinks bar, a photo crescent, and the whole hara on floor cushions eating ful. Stand on the dance floor and you dance too. Day 2's story ends its round there. Preview: `walk.html?day=2&time=suhoor`.

## Gatherings that make people care

These are the days that build attachment between the player and the hara's people:

| Day | Gathering |
|---|---|
| 2 | Youssef's first fast: at Hamdi's grocery his mother quietly puts back his suhoor; at suhoor Zeinhom's round, which starts and ends at Sayed's tent, leaves suhoor on the windows that stay dark (DAY2.md) |
| 5 | The first Friday: a family iftar on your roof, with the cousins, and Nemat coming up from her flat with a tray |
| 12 | Saber's workshop reopens; kids watch him make the first wooden lantern |
| 16 | Suhoor on the roofs: three rooftops share one pot of ful across the parapets |
| 20 | Iftar in the new garden for the whole hara, on the lot you all cleared |
| 25 | Kahk baking day (خبيز الكحك) at Nemat's: the women of the hara, trays everywhere, kids stealing dough |
| 27 | Laylat al-Qadr: the mosque full until fajr, suhoor on the mosque steps |
| 29 | The khatma: Hagg Suleiman finishes the Quran (he tells you on Day 1 he reads a juz' a day), and the hara shares sweets |
| 30 | Eid: prayer in the square, eidiya from the elders, swings and balloons, everyone in new clothes |

## درب الفوانيس: the thirty lanterns

The covered lane under the houses below the kids' lot is dark on Day 1. Each finished day hangs and lights one lantern over one of its thirty numbered frames, above a tile the kids paint (Nourah paints them) of the neighbour you helped that day, so the wall slowly fills with the month you lived. Nemat remembers the old tradition: every night of Ramadan the hara hung a lantern there, until the lane was lit to its end on Eid night; the last time, her late husband Hagg Abdo was holding her hand. Nobody remembers what's at the end. On Day 30, when the thirtieth lantern lights, the dark lifts off the end of the lane: an old carved gate under the hara's great brass lantern. What's behind the gate is the Eid payoff (to be written with Day 30: the whole hara you helped, gathered on the other side).

Each day's story adds its tile (`H.darb.TILES[n]`: an 8x8 kid's drawing and a line when you tap it) and stages its lighting (who hangs it, a line or two).

## Places that open during the month

Some of these are already built into the game's calendar (`DAYS` in `js/hara-world.js`):

| Day | What opens | Status |
|---|---|---|
| 1 | Zaki's kunafa griddle inside Hassan's bakery (all of Ramadan) | built |
| 3 | The lantern stall by the arch | planned |
| 4 | The licorice seller (عرقسوس) with his brass jug, at maghrib | planned |
| 7 | Om Youssef's qatayef table by the bakery (Day 2 was her son's first fast) | built |
| 10 | The empty lot becomes the garden; kids start planting | built |
| 12 | Saber's workshop, now making wooden lanterns | built |
| 14 | The tailor (الترزي) for Ramadan and Eid clothes | planned |
| 20 | The garden turns green, with benches and a lantern | built |
| 22 | The Eid kahk corner at Hassan's bakery | planned |
| 26 | The Eid toy and balloon stall | planned |
| 30 | Eid swings in the square | built |

### Locked places: curiosity all month

Some places sit in the hara from Day 1 with their doors shut, so people keep wondering what's behind them (built, `js/hara-places.js` and one file each). Three ways in:

| Opens | Place | The story behind it |
|---|---|---|
| Key, day 4 (again day 9) | برج الحمام, Hagg Abdo's pigeon tower | Take the key to Nemat; she climbs up for the first time since he died and gives you a pigeon that follows you all month |
| Errand, from day 6 | بيت الأستاذ نبيل, the plain lilac house | Return his keys; inside is a pool and a beach. His letters show he's the hara's secret giver (the mercy table, the hung bread). You keep his secret |
| Night 15 | ملاهي ليالي رمضان, the fair | Games for tickets, rides, the big wheel over the whole hara; 60 tickets buy the paper cone hat you wear all month |
| Night 22 | سينما النصر, the cinema | الحارة زمان, Morsy's film of Ramadan 1999: the neighbours see their young selves, and the first mercy table, laid by Nabil's mother |
| Key, day 18 (again day 24) | دكان عم شوقي, the toy shop | Mend three old toys with Shawky and take them to three kids who'd have nothing for Eid |

Each player's key hides in one of a few spots on its day; the errands list gives a riddle, not a marker. Missing a key is told plainly when you next come out, with its second-chance day; missing both keeps that place shut (and on Eid the toy shop's three kids stand at its window). When the daily stories are written, a day's story can point at these (Day 4's neighbour mentions the old tower, Day 22's ends at the cinema), but none of them depends on a story.

## Things you buy that stay with you

Items you buy stay yours for the rest of the month: you wear them, carry them, or see them on your house.

| From day | Item | Where it shows |
|---|---|---|
| 3 | Your own tin fanoos, in colours you pick | In your hand every night |
| 8 | A string of lights and a khayamiya cloth for your balcony | On your house in the hara, every night after |
| 8 | Saber's wooden cart, your name carved on the handle (a gift, not bought) | Parked by your door; you push it on errands (Day 8's boxes, Day 25's kahk trays) |
| 10 | Seeds for the garden | Your plant grows a little every day until Eid |
| 12 | A wooden lantern from Saber, with your name carved on it | Replaces your tin fanoos |
| 14 | A new Ramadan galabeya (boy) or abaya and hijab (girl) | What you wear from then on |
| 19 | A misbaha or a prayer rug | Your spot in the mosque, and at home |
| 22 | A tray of kahk for mama | On the iftar table, and mama's line changes |
| 28 | Eid clothes | You wear them on Eid morning |
| 15 | The fair's paper cone hat (won with fair tickets, built) | On your head everywhere but the mosque |
| 4 | Your pigeon from Abdo's tower (a gift, built) | Following you round the hara, on your shoulder at night |

**How you pay for them (decided).** You earn coins from the good deeds around the hara, and spend them on these things in the game. Coins are never bought with real money: real money in this game only ever goes to EFB's campaigns through the giving moments, so giving never feels like a shop.

## People you helped come back

Every person you help returns later in a new role, so the month feels like one story:

- Saber (Day 1) mends the mosque's chairs from Day 2, pays you back his own way on Day 8, reopens his workshop on Day 12 and makes the lanterns for Eid, and opens the lane's gate on Eid night (his story, below).
- Om Youssef (Day 2, Youssef's first fast) runs her qatayef table from Day 7, and gives you your first plate free. Hamdi's grocery in Saber's yard is open every day; on Day 2 it's where you see what she needs.
- Rizq, who tried to buy Saber's tools, gets his own day (around Day 11) when his shop floods, and you decide how he's treated.
- Hassan's board of hung bread fills up across the month, one paper for every bread someone paid for.

## Saber's month: one story across the days

Day 1 ends on a promise. Whatever you give, you treat Saber to iftar as thanks for all he's done for the hara; he asks if you're sure, gives in, and swears he'll pay you back once he's working; you tell him not to say that, the hara has never left anyone hungry. That night Sheikh Abdallah gives him the mosque's chairs to mend for the month, paid from the mosque's box, and Saber tells you quietly that now he has something to pay you back with, "and it won't be money." The rest of the month keeps that promise:

| Day | What happens |
|---|---|
| 1 | The treat, the promise, the sheikh's offer (built) |
| 2–11 | Every afternoon he works in front of the mosque: a sawhorse, his open toolbox (the one he nearly sold), the mended chairs lining up by the wall. Hagg Suleiman prays on the first one. On days 5–7 he keeps the old chairs' wood stacked by the wall and won't say what for: "you'll see" (built: tap him or the wood) |
| 8 | **The payback.** The hara's Ramadan box day: a truck leaves boxes of food (كراتين رمضان) at the mosque, and you're sent to take them to the homes that need them before maghrib, quietly (leave it at the door, knock, walk on). One box is all you can carry. Saber rolls out a wooden cart he built from the old chairs' wood, with your name carved on the handle: «قلتلك هردّهالك. و{إنت اللي قلت|إنتي اللي قلتي}: عمرنا ما سبنا حد جعان… يبقى {لِف|لِفّي} بأكل الحارة على دي.» The day's giving moments can be EFB's own Ramadan boxes. The cart stays yours. |
| 12 | The mosque's wage bought wood, and the sheikh's word brought orders: the workshop reopens, making wooden lanterns (built) |
| 25 | Kahk day: you push the cart with Nemat's kahk trays to Hassan's oven and back, the trays under cloths, kids running behind for the broken ones |
| 30 | Eid night, the gate at the end of درب الفوانيس: Nemat's key turns the old lock, but the door has swollen shut over the years. Saber knows the carving on it (his father's), kneels with his father's plane (the one Rizq wanted for 200 on Day 1), takes three long shavings off the edge, and the gate swings open. |

## What the engine needs for this (not built yet)

- **Suhoor as a time of day**: the lighting, the musaharati walking with his drum and calling names, the tent, the imsak cannon, the fajr call and the sky turning grey then pink (`fajr`, Day 2) are built. Still to do: people on the rooftops.
- **What you own**: a list saved with your progress (`S.owned`), and what you're wearing changing your sprite and what you carry.
- **Coins**: earned from each good deed and saved with your progress, with a small counter on the errands card.
- **A small shop card**: the same style as the giving card, but clearly paid in coins.
- **Your house changing**: lights and cloth on your balcony once bought.
