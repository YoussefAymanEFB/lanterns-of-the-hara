# فوانيس الحارة · Lanterns of the Hara

A 30-episode interactive Ramadan series for EFB's COH app. Each day of Ramadan, the player walks through one hara, meets a neighbor who needs help, and makes at least five choices. Each episode sets how many of those choices are donation moments (`gives`, which defaults to 1). Each donation moment offers a free option and four amounts of real money.

This folder holds the **Day 1 prototype** (عم صابر) and the engine the other 29 episodes will use.

## Run it

- Quickest option: open `index.html` in a browser (it opens `walk.html`, the world version). Fonts load from Google, so you need internet.
- Local server, which also lets you test on a phone on the same Wi-Fi:

```powershell
node tools/serve.js
```

  Then open http://localhost:5173. The server also prints a link for phones on the same Wi-Fi, such as `http://192.168.1.20:5173`. If the phone can't load that link, Windows Firewall is blocking port 5173 on that network.

## Put it online

The live link (GitHub Pages, from `main`) doesn't load the source files. It loads two built files, `dist/walk.js` and `dist/walk.css`: the same code minified and joined, about a third smaller and two downloads instead of twenty-three. While they arrive, `walk.html` shows a loading screen (a string of Ramadan lights that light up with the real progress, and a lantern that brightens with them), so a slow connection never looks like a blank page.

After changing anything in `js/`, `css/` or `episodes/`, build before pushing:

```powershell
npm install
```

(once, for the minifier), then:

```powershell
npm run build
```

`node tools/check-episode.js` fails if `dist/` is older than the sources. On this computer, on a phone on the same Wi-Fi, and when `walk.html` is opened as a file, the game loads the source files as they are, so editing needs no build. Add `?min` to a local link to try the built files, or `?src` to the live link to load the sources. The list of the game's files and their order is in `walk.html` (`SRC` and `CSS` in its loader); add a new file there.

## The world version (prototype)

`walk.html` is the game as a world. There are no story screens: the whole day happens inside a pixel-art hara in a three-quarter view (every building faces south, and you see its roof above the front wall), and in the rooms you can walk into.

**Scenes, the way Stardew Valley tells its stories.** When the story needs you, a scene starts where you are: black bars slide in, the camera moves in close, and the people act it out. They walk in, turn to each other, jump, shiver, sit, hold things up (a basket, two loaves, a date) and show little bubbles (!, ?, a heart, a sweat drop, anger). The words come in a dialogue box with the speaker's portrait in a wooden frame and their name under it: painted portraits for the main characters, pixel portraits for everyone else and for you. Questions are asked in the same box. Nobody pops into place: people who are already in view walk to their marks, the next scene's people wait at their places while you're still on your way (as you get close to the mosque steps you overhear Rizq haggling), and anyone who has to appear does it behind a fade or out of sight. A few choices are made by walking: after iftar you walk to the mosque, the roof or Saber's workshop, and Saber walks along with you. Giving opens a small card that rises over the scene; press and hold an option to confirm it, and COH handles the money.

Day 1, staged this way (`episodes/w01.js`): Mama's kitchen, Nemat calling your name from her balcony right over your flat and her basket coming down outside the open window (mama answers her: «أنا سامعاكي يا نعمات!»); the football frozen in mid-air in front of your face while you choose (a header sends it over Youssef's hands, between the two bricks of the goal and on into Saber's shutter in one flight); the queue inside Hassan's bakery and the empty board that fills with paper notes if you give; twenty loaves for home and Nemat's two for Saber, which Hassan picks from the oven himself and wraps on their own; Nemat's kunafa from Zaki's griddle; home again with the bread, the kunafa going up to Nemat on her rope, and mama sending you to sit with Saber until the cannon ("nobody sits alone on the first day of Ramadan"); Rizq over Saber and his open toolbox on the mosque steps. Saber's need is never spelled out: you hear it in small things (Hassan misses his haggling, he never picked up when Nemat called because he didn't know what to tell her, his stomach answers for him when he says he's fine). The hush a minute before maghrib: Saber gets up to go and eat alone, and you stop him. Every way of giving is the same story at a different size: you invite him to iftar and it's on you, as thanks for all he's done for the hara; he asks if you're sure, then gives in; and at iftar he promises to pay you back once he finds work, and you tell him not to say that: "what's the hara for? we've never left anyone hungry." For free, you sit beside him at the mercy table as your guest (the table wobbles, his hand goes looking for a hammer, and he stops: "not today, today I'm a guest"); for 10, dates and too-sweet juice on the steps, and the first date is yours; for 50, Sayed's ful cart (you slip Sayed the money, and when Saber asks for the bill it's your first treat ever); for 200, koshari and a suhoor box with his name on it ("tomorrow I won't fast on an empty stomach"); for 500, kebab for the whole mercy table with Saber beside you in the middle (Youssef asks who's paying, Saber nearly says your name, you give him a look, and he says "the hara is treating the hara"). After iftar, mama and Nemat stop by on their way to taraweeh (Nemat says "don't tell your mom" a third time, with mama standing right next to her), and then Sheikh Abdallah comes down the mosque steps with work for Saber: the chairs the old men pray on are wobbling (one dropped Hagg Suleiman on the floor at the first taraweeh), and he wants Saber to mend them all Ramadan, paid from the mosque's box. You tell Saber to say yes; he does, and tells you quietly that now he has something to pay you back with, and it won't be money (the payback comes on Day 8, see [MONTH.md](MONTH.md)). Then taraweeh in a full mosque, with mama and Nemat in the women's front row (afterwards the men come one by one to greet Saber: "where have you been, Hajj?"), the roof with the kids' lanterns, or Saber opening his dusty workshop, lighting the lamp and taking down the "for sale" note ("tomorrow I have work"). Every errand someone gives you is done on screen: the bread reaches the iftar table, Nemat gets her kunafa, Saber gets his two loaves. The day ends in درب الفوانيس, the covered lane under the houses below the kids' lot: Nourah sets the tile she painted of Saber in frame number 1, you hang the month's first lantern over it, she lights it, the dark goes back one frame, and the camera follows the lane on into the dark, to an end nobody remembers. Then a page of your day. Afterwards the hara at night is yours to walk (Nemat, outside her door, remembers the last time the lane was lit all the way).

Day 2, أول صيام ليوسف (`episodes/w02.js`, the story of [DAY2.md](DAY2.md)): Youssef fasts his first full day tomorrow, and wants a real suhoor and the musaharati to call his name. Nourah brings her mother's qatayef; mama keeps the plate to fill ("it never goes back empty") and sends you to Hamdi's grocery in Saber's yard for yoghurt. There Om Youssef looks at her page in his credit book and quietly puts back the eggs, the cheese and the halawa she wanted for Youssef's suhoor ("when God makes it easy"). Free, you get mama to send her plate back with our own eggs, cheese and halawa; paid, Hamdi's grandson Saad runs after her with what she put back ("tell her she forgot it"), and at 200 or 500 Hamdi tears her page, or every page, out of the book; she never learns who. You hand back the plate with both hands, leave it and run, or tell her mama says her qatayef are unbeatable ("they were my trade once"). At 3:30 AM you knock on Youssef's window, ask Zeinhom to call his name, or eat first; his window lights up and he comes out with an egg sandwich. Zeinhom shows you the windows that stay dark at suhoor ("either asleep, or no suhoor, and I know the difference"), and his round, walked on screen behind his drum from the door of Sayed's tent to the café and across the mosque square while he calls up at the lit windows and the baker, the café and the sheikh call back, leaves something on their doors: plates from the neighbours, hot bread from Shady at the tent door, a suhoor bag from Sayed's cart on one door or all three, or a Ramadan box each from Hamdi's grocery, carried by Hamdi and Saad; two soft knocks, nobody looks back, and the windows light up behind you. The round ends inside the tent: the two tanouras, the gorilla dancing with Youssef, Sayed's plate of ful for Zeinhom. Then the band stops, and Youssef gets the last call before imsak (the drum, which the band answers; the singer's mic, which the whole tent answers; or the secret of the two knocks), runs home, drinks a whole jug at imsak, and fasts. Then fajr at the mosque, her doorstep, or the roof. Frame 2 of درب الفوانيس gets Nourah's tile of Youssef with the drum. The street things of this day (her window, Hamdi's counter, the round's windows and doors) are `js/hara-lane.js`.

**Rooms you can walk into** (`js/hara-rooms.js`). Tap a door to go in; a small sign shows near doors. Each room is painted in code and changes with the hour:

| Room | What's in it |
|---|---|
| بيتنا, home | Mama's kitchen with the soup on the stove, the open window (lace curtains, the house across the lane and the zeena outside, the sky changing with the hour) where Nemat's basket comes down, a canary, the glass niche with the good plates and a fanous on top, the TV on its cabinet with the kanaba facing it (a cooking show in the afternoon, the mosque before maghrib and the adhan at sunset, the series at night, cutting between its shots; at night mama watches from the kanaba, her back to you), the kilim, the iftar tabliya that gets laid as maghrib nears, a door up to the roof |
| فرن عم حسن, the bakery | The brick dome oven with its fire and Sobhy's peel going in and out, bread trays, the queue, the "suspended bread" board, flour in the light, a cat asleep on the sacks, and by the door, only in Ramadan, Zaki pouring kunafa in circles on his round griddle |
| جامع الحارة, the mosque | The tiled mihrab and its lamp, the minbar, stained glass that throws colours on the carpet in the afternoon, the chandelier, hanging lamps, slow ceiling fans, the prayer-times board, a water cooler on each side; at night taraweeh, with rows that stand, bow and prostrate after the imam's takbeer, each person a moment behind him. Men and women have their own halves: the women's rows are behind a closed mashrabiya screen with their own door in the middle; men come in by the door on the right and walk up a side passage to the front. A boy only ever enters the men's side and a girl the women's side, and tapping the other half says whose it is instead of walking there |
| كشري أبو ياسر, koshari | White tiles, the neon sign, the menu, the steel counter with the pots and the mountain of fried onions, marble tables |
| الكبابجي, kebab | The charcoal grill and its embers, the meat fridge, checked tablecloths, copper pans |
| ورشة عم صابر, the workshop | Dusty and shut on Day 1, with outlines on the pegboard where tools were sold and his father's photo; bright and full of wooden lanterns once it reopens |
| السطوح, the roof | The whole hara's skyline behind you, the minaret lit, the moon, lantern strings, kids with lanterns at night and a kite in the afternoon |
| خيمة عم سيد, the suhoor tent (suhoor nights only) | Bigger than the screen: you walk in at the door, up between four tables, to the dance floor and the stage. Khayamiya walls, a big gold crescent behind the stage, curtains of fairy lights, hanging lanterns, two spotlights sweeping the floor. On the stage, the band (tabla, riq, mizmar), Am Barakat the singer at his mic, and two tanoura dancers, Medhat and his nephew Raafat, turning in opposite directions: the skirts spin, go up over their heads like wheels, then the house lights go down and they glow in neon, and they bow to confetti and applause (a 40-second show that starts when you walk in). On the floor, a gorilla (a man from the hara in the suit; nobody knows who) shuffles, beats his chest, raises the roof, spins and claps, and the kids shriek. Stand still on the floor and you dance too. Sayed's ful cart with his wife frying ta'meya, Mandour's drinks bar, the aragoz booth, a photo crescent where a mother photographs her kids for their father abroad, families on floor cushions, the tea boy going round, Abu Yasser and the kebab man dancing. A scene can stop the music (`["prop", "hush", 1]`) |

**Suhoor nights** (`js/hara-sahra.js`). Suhoor is its own time of day (from about 2 AM to imsak, just before five in a February Ramadan): the deepest blue of the night, every lamp still on, the whole city's windows lit. The ful corner becomes خيمة عم سيد: a striped tent with loudspeakers at the door, bulbs running from its lantern pole to the rooftops, music notes and confetti coming out, and the band heard through the cloth as you get close. Hamo stands at the door, a kid waves a sparkler, the cotton-candy man has his pole, and Shady the bread boy runs hot bread from the oven to the tent. The musaharati, Zeinhom, walks the whole hara with his baza (a small copper kettle drum beaten with a leather strap: a low dum, a dry tak, and the walls answering) and two kids behind him, stops under windows and calls people by name: Nemat, Hassan, Saber, and you. The café is still up, the bakery's oven is lit again, and people who are in the tent aren't anywhere else. To see it: `walk.html?day=2&time=suhoor`, then **ليلة سحور في الحارة** on the title. Scenes in `episodes/wNN.js` can use `time: "suhoor"`.

**Places that open later** (`js/hara-places.js` and one file per place). Some doors in the hara stay shut so you keep wondering what's behind them. Their fronts are there from Day 1; each opens one of three ways: on a set day (with a countdown on the front), with a key hidden somewhere in the hara on one day (and once more on a second-chance day), or through an errand. Each player's key hides in one of a few spots, so friends can't just copy each other, and the errands list gives a riddle instead of a marker. Miss a key and the hara tells you when you next come out ("فاتك…"), with the day it shows up again. Progress is saved on the phone in `hara.places.v1`.

| Place | How it opens | What's inside |
|---|---|---|
| برج الحمام, Hagg Abdo's pigeon tower (on the roof by the mosque) | Key on day 4, again on day 9 ("by something with water in it"). Take it to Hagga Nemat. | She climbs up with you for the first time since her husband died, opens the cage, and the flock wheels round the minaret and comes home. She gives you a pigeon (white, grey or speckled); you let it go and it comes back to your shoulder. From then on it follows you all over the hara: flies after you, lands by your feet, rides on your shoulder indoors and sleeps there at night. Up on the roof you can scatter grain and wave Abdo's red flag to send the flock up. |
| بيت الأستاذ نبيل, the plain lilac house by the café | From day 6 he drops his keys by the bakery in the afternoon. Ask Hassan whose they are, take them back. | Behind the plain front: a pool, a beach of real sand with palm trees and a parasol, a wall painted as the sea with moving waves, an aquarium, a wall-sized TV. He made money abroad, came home and wouldn't leave the hara, so he brought the sea to it. Four letters lie about the house; read them and you learn he has paid for the mercy table and Hassan's hung bread in secret for twenty years. He asks you to keep it; after that you see him at the mercy table at sunset, a guest like everyone else. |
| ملاهي ليالي رمضان, the Ramadan fair (an alley past the minaret) | Night 15, after iftar (shut before suhoor). The big wheel stands over the roofs from Day 1, dark and still, and the ticket booth counts the days. | A fairground in lights: the big wheel (ride it to the top and see the whole hara lit below), a carousel you can ride, boat swings, the shooting stall, ring toss, duck fishing, the strongman's bell, popcorn, roasted corn, cotton candy, fireworks, and the fair's own band. Every stall is a game (`js/hara-games.js`); points become tickets; 60 tickets buy the paper cone hat, which you then wear everywhere (never in the mosque). A balloon costs 30. |
| سينما النصر, the cinema (the stone house on the square) | Night 22, after taraweeh. From day 17 Am Morsy is outside scrubbing the posters. | One film: الحارة زمان, the reels Morsy shot in Ramadan 1999 and kept under his bed. Young Saber with black hair carving a lantern, Hassan as thin as a stick running bread from his father's oven, Nemat with Abdo and his pigeons, and a woman laying the very first mercy table with her small son, Nabil. Saber, Hassan and Nemat sit in the seats and call out when they see themselves (they're not out in the hara those nights). Morsy's hands shake, so you turn the crank: too slow and the film drags, too fast and everyone runs. |
| دكان عم شوقي, the toy shop (corner of the square) | Key on day 18, again on day 24 ("where the kids play"). | Shawky comes down from his balcony. Eid is coming and three children in the hara have no toy for it; his eyes still work but his hands don't, so you mend them together (a horse that lost a wheel, a drum with a split skin, a doll missing an eye), then take each toy to its child and watch them play with it. Miss both keys and on Eid the three of them stand at the dusty window. |

To try them: `walk.html?day=4&time=asr` (the pigeon key), `?day=6&time=asr` (Nabil's keys), `?day=15&time=night` (the fair), `?day=22&time=night` (the cinema), `?day=18&time=asr` (the toy shop key). Any `?day=` or `?time=` link adds **امشي في الحارة · يوم N** to the title, and the book menu gets **غيّر الوقت** to move the clock. Progress carries between days. To start over from the browser console: `HARA.places._reset()`.

**Food places follow the fast.** In the afternoon the koshari and kebab shops are empty except for the cooks getting ready; before maghrib there's a takeaway queue; at iftar and after it every table is full and the sound fills up with it. Outside, the street is quiet in the afternoon, busy before iftar, empty at maghrib while everyone eats, and full at night with lines out of the food places.

The hara is a ring of small places. Each has its own ground, people, sound and light at night, and its name swings down on a painted sign when you walk in:

| Place | What makes it itself |
|---|---|
| ساحة الجامع, the mosque square | Limestone slabs and an inlaid star, the striped mosque (a carved zigzag dome, a stone step along its front where people sit) and minaret with strings of lights fanning from its top, palms, the sabil, the mercy-table tent with its banner, volunteers laying the first mercy table of the month (and worrying about its wobbly leg), the lantern seller, the drinks cart |
| سوق الحارة, the market lane | Worn cobbles under bunting: Sayed's ful cart (Sayed ladling from the copper pot, his son Hamo frying ta'meya, a table and two plastic chairs, a queue with pots before iftar, a taxi driver and a delivery rider at suhoor), koshari, kebab smoke, fruit, dates and qamar el-din, spices |
| فرن عم حسن, the bakery | The oven's glow, bread cooling in palm trays, the queue, the "suspended bread" board, flour on the ground |
| قهوة الحارة, the café | Under a huge old sycamore whose crown you can see through when you walk beneath it: tiled terrace, backgammon, the TV, the kiosk on the corner |
| ملعب العيال, the kids' lot | Dirt, stone goals, hopscotch, the mural wall; kids with lanterns at night |
| درب الفوانيس, the lane of the lanterns | Under an old arch at the bottom of the kids' lot, stairs go down under the houses into a covered lane that runs west into the dark: thirty numbered frames like a Ramadan calendar, one lantern a day, and the end you only see when all thirty are lit (below) |
| زقاق البيت, home | A narrow lane of plants, Hagga Nemat's balcony and basket, the water jar, her bench |
| ورشة عم صابر, Saber's yard | Shut, rusting and "for sale" at first; full of wooden lanterns once it reopens |
| جنينة الحارة, the garden lot | A locked lot of rubble and an old car that the neighbours turn into a garden |

Beyond the places, the flat concrete roofs of the houses to the south fill the bottom edge, the way Cairo's look from above: a low parapet around each one, painted like its house, with a row of breeze-block holes and a shadow on the roof; tar patches and cracks; column stubs with their rebar still sticking up; water tanks, satellite dishes, old TV aerials, pigeon towers, a room for the stairs, laundry, a pile of bricks, and kids flying kites. The street at their feet lies in their shade.

**The hara changes with the days of Ramadan.** The plan for the whole month (suhoor nights, gatherings, places that open, things you buy and keep) is in [MONTH.md](MONTH.md). `DAYS` at the top of `js/hara-world.js` says what happens when; change the numbers there:

- Day 7: Om Youssef (helped on Day 2) sells qatayef by the bakery.
- Day 10: the garden lot opens and the kids start planting. Day 20: it's green, with benches and a lantern.
- Days 2–11: Saber mends the mosque's chairs out front every afternoon (his sawhorse and open toolbox, the mended chairs lined up by the wall, the old chairs' wood he won't throw away), and sits at the mercy table at maghrib.
- Day 12: Saber's workshop reopens. He works at his bench making wooden lanterns, and kids watch.
- Day 30: Eid swings and balloons.
- **درب الفوانيس** (`js/hara-darb.js`) holds the month's thirty lanterns. It's a place of its own: tap the arch at the bottom of the kids' lot and you go down the stairs into a covered lane under the houses (a ساباط, so it's dark even at noon). Its wall has a row of thirty numbered frames, each with an iron bracket over it. Every finished day hangs a lantern on one bracket, over a tile the kids paint of whoever was helped that day (Day 1: Saber, by Nourah), and its light pushes the dark one frame further down the lane; you can always just make out the next empty frame and its number. Tap a lit tile to read it, or the next empty frame; walk into the dark and it stops you ("the one who lights all thirty will see the end"). The end, an old carved gate with a padlocked chain under the hara's great brass lantern, is only seen when all thirty are lit; until then something brass glints far off in the dark now and then. On the hara, the more lanterns are lit, the more light comes up the stairs at night. The count is the days you've finished; it's on the arch, in the 📖 menu, on the title and on the day's page. Later days add their tile to `H.darb.TILES` and stage their lighting in the episode (`lanternStage`, `lantern` with `["darbLight"]`).
- The moon in the night sky follows the month too, from a thin crescent to full and back.
- The first time you open the map on a day with news, a red sign says what's new.

Add `?day=12` (any day from 1 to 30) to the link to see the hara on that day. In the real game the day comes from the episode number.

**Things to do besides the story:**

- Tap a person to walk up and talk. Story characters answer with their painted portrait in a dialogue box; neighbours say a short line.
- Tap things to look at them: the sabil, the water jar, the tree, the mural, the kiosk, the gate, the drinks cart. Tap a cat to pet it.
- Every day has three small good deeds (water Nemat's plants, greet Uncle Bashir at the kiosk, find the kitten asleep on the flour sacks by the bakery...). They're in **مهامك** under the story's errands, and a small gold sparkle hangs over each one in the hara. **فين؟** next to a deed glides the camera over to show you where it is, then walks you there if auto-walk is on (out of a room first if you need to); the edge arrow turns gold and points at it until you've done it. Doing one shows what you did (you water the plants with a can, you drink from a brass cup) and a green sign. Drinking from the sabil or the zeer waits until after iftar: you're fasting. The list folds away as soon as you tap the map, and has its own × to close it.
- Whatever you tap lights up with four small gold corners, so you know what you're walking to.
- Eight secrets are hidden around the hara, twinkling faintly. Finding one opens a gold "new memory" note; they stay found all month.
- A lantern floats over today's errand, and a gold arrow at the edge points to it when it's off screen. **مهامك** shows one goal at a time, with its small steps under it, so it never looks like a pile of chores; small deeds sit below it as "if you feel like it" and don't count on the badge. Reaching the goal starts the next scene.
- **المشي التلقائي** (off by default) is for players who want the story without wandering. The first time you're sent somewhere, a card explains the arrow and offers to switch it on; it's also in the menu (📖). With it on, the arrow stays on screen with «خدني» under it, and pressing it (or **يلا** on the errand card) walks you there, through doors too; deeds' **فين؟** walk you to them. With it off, pressing the arrow glides the camera over to show the place, and you walk there yourself. Saved in `hara.world.v1` (`prefs.autoWalk`).
- After iftar, you choose where to spend the night by walking to the mosque, the roof or Saber's workshop. Reading the "for sale" note on Saber's workshop door unlocks the option to expose Rizq at the mosque steps.

The hara lives on its own while you walk: neighbours run errands and stop to chat, shopkeepers stand at their stalls, men play backgammon, kids play football, Saber hammers, cats nap and beg, pigeons scatter, leaves fall from the sycamore, steam and smoke rise, laundry and lanterns sway, moths circle the lamps at night. The light follows the story's clock: a warm afternoon, a golden hour with low sun rays, a purple sunset with everyone at the mercy tables, and a blue night of lit windows and lantern strings. Each place has its own sound bed (market chatter, dice at the café, sparrows in the garden).

Everything is painted in code, with no image files:

| File | What it holds |
|---|---|
| `js/hara-art.js` | The pixel painter: palette, people (4 directions, walking, blinking, sitting), cats, pigeons, basic props |
| `js/hara-props.js` | Each place's own things: kiosk, lantern stall, fruit and date stalls, the sycamore, Saber's bench and lanterns, garden stages, mural, arch, Eid swings |
| `js/hara-world.js` | The hara: the calendar of days, places, buildings, ground, sky and moon, people and what they say, secrets and small deeds |
| `js/hara-rooms.js` | The rooms you can walk into, their furniture, who is in them at each hour, and which door opens which room |
| `js/hara-sahra.js` | Suhoor nights: the tent outside and in, the dancer, band and puppets, the musaharati's round, and who is where at suhoor |
| `js/hara-lane.js` | The street things of Day 2: Om Youssef's window (her lamp, her kids at the bars, the mint tin) and door, what's on Hamdi's counter and his credit book, the three windows the musaharati's round lights up and what it leaves on their doors, Nemat's basket, the things people carry, and Day 2's tile |
| `js/hara-darb.js` | درب الفوانيس: the arch and stairs on the hara, and the covered lane itself (a room): its thirty frames and lanterns, the dark and the light that pushes it back, the kids' tiles, the gate, what you can tap there |
| `js/hara-places.js` | The places that open later: saved progress, keys and where they hide, the locked doors and their countdowns, each place's front on the hara, the fair's alley and its wheel over the roofs, the riddles in the errands list |
| `js/hara-games.js` | The fair's games in their own frame: duck fishing, the shooting stall, ring toss, the strongman's bell, the boat swing |
| `js/hara-pigeons.js`, `js/hara-villa.js`, `js/hara-fair.js`, `js/hara-cinema.js`, `js/hara-toys.js` | Each place's inside, its people and its story |
| `js/map.js` | Runs it: camera and zoom, tap-to-walk and pathfinding, doors, routines, place signs and sounds, days, secrets, lighting, dialogue, and the scene controls (`H.map.cut`) |
| `js/world.js` | The director: title screen, your name, scenes, choices, the giving card, the end of the day, saving |
| `episodes/w01.js`, `episodes/w02.js` | Each day staged in the world: where each scene happens, who stands where, and its stage directions. After a day's page, the next written day opens (in COH, it should open with the calendar) |
| `css/map.css`, `css/world.css` | The panels: errand card, day and clock tabs, place signs, the dialogue box and its portrait frame, scene bars, title, giving card, the day's page |

To look at the art on its own, open http://localhost:5173/tools/sprites.html (every person, animal and prop, enlarged) or http://localhost:5173/tools/world.html (the whole hara without its lighting). world.html takes `?t=night` for the sky, `?d=12` for the day, `?grid` to show where you can walk and `?places` to outline the places.

The world version saves its progress separately from `classic.html` (it picks up from the scene you left), and keeps found secrets and deeds in the browser. For testing, add `?fast` to the link to walk six times faster; `?turbo` also lets the game take big steps when the tab is in the background.

`episodes/w01.js` is the world version of `episodes/ep01.js`: the same choices, plus staging and one more scene (coming home with the bread before going to Saber), so it has 32 scenes. A line can be words (narration), `{ who, t }` (someone speaks; `"me"` is the player), or a stage direction such as `["walk", "saber", 56, 292, 0]`, `["emote", "nourah", "♥"]`, `["cam", "saber+me", 2, 900]`, `["item", "me", "bread"]` or `["cannon"]`; `["flag", "name"]` remembers something mid-scene (for the errands list). The full list is in `js/world.js` (`run`). `classic.html`, the older story-screen version, still plays `episodes/ep01.js`. `node tools/check-episode.js` checks both.

## Check an episode before it ships

```powershell
node tools/check-episode.js
```

It checks every file in `episodes/`. It fails when:

- a scene is missing or can't be reached;
- the episode loops;
- any path has fewer than 5 choices;
- any path has a different number of donation moments than the episode's `gives`;
- a donation moment doesn't have 5 options, the first free and the prices rising;
- a `{m|f}` template is broken;
- in the walking version, a place doesn't exist on the map, a choice mixes walked and tapped options, or an errand is malformed.

Day 1 has 2,700 possible paths (31 scenes in `ep01.js`, 32 in the world version). Every path has 7 choices, and 2 of them are donation moments:

1. Hagga Nemat's basket
2. the football flying at you
3. **the empty "suspended bread" board at the bakery** (first donation)
4. Rizq buying Saber's tools
5. what you say to Saber
6. **what you treat Saber to at iftar** (second donation)
7. where you go after iftar

## What's where

| Path | What it is |
|---|---|
| `episodes/ep01.js` | Day 1 story: text, choices, flags, places. Writers work here. |
| `js/engine.js` | Story engine: scenes, speaker faces, text reveal, choices, press-and-hold donation, recap, hub, saving progress |
| `js/scenes.js` | Living scenes: each painting plus flickering lantern light, sun glow, steam, smoke, embers, dust, pigeons, stars, passers-by, and the football |
| `js/audio.js` | Sound: ambience for each place, story sound effects, the iftar cannon, and three short music cues |
| `js/coh-bridge.js` | The only place that talks to the COH app (donate, share, analytics, haptics, user profile) |
| `js/hara-art.js`, `js/hara-props.js`, `js/hara-world.js`, `js/hara-rooms.js`, `js/hara-sahra.js`, `js/map.js`, `js/world.js`, `episodes/w01.js`, `css/map.css`, `css/world.css`, `walk.html` | World version: the pixel-art hara and its rooms, people, days and light, and the story played as scenes inside it |
| `css/game.css` | Layout and motion |
| `assets/scenes/` | 12 painted places (WebP, about 80–130 KB each) |
| `assets/faces/` | 9 character portraits; Saber has two (sad and smiling) |
| `assets/sfx/` | Three generated sound clips: stairs, kids playing football, bakery chatter |
| `assets/raw/` | The original generated sheets. Kept locally and not published. |
| `dist/` | The built files the live link loads (`npm run build` makes them from the sources; don't edit them) |
| `tools/` | Validator, local server, the build (`build-walk.js`), asset cutter, artifact builder, previews of the walking version's pixel art |
| `package.json` | Only the build's minifier (terser). The game itself has no dependencies. |

### Art and sound sources

- The faces and scenes were generated with Higgsfield (Nano Banana) as sheets: one 3×3 sheet of faces, then three 2×2 sheets of scenes that used the face sheet as a reference, so the same people appear in the places.
- `tools/assets.html` cuts the sheets into single images and compresses them. Open http://localhost:5173/tools/assets.html while `tools/serve.js` is running and press **Run**.
- The stairs, kids and bakery clips were generated with Mirelo through Higgsfield.
- Everything else is synthesized in `js/audio.js`: the crowd beds (built from the bakery clip), oven, grill, cutlery, coins, pigeons' wings, door, plane, pouring juice, cannon, drum, and a short theme in maqam Bayati on a qanun-like string.

## Writing an episode

Each episode is one file, `episodes/epNN.js`. A scene ("node") looks like this:

```js
steps: {
  place: "steps", time: "pre", clock: "فاضل نص ساعة على المغرب",
  lines: [
    "وعلى السلم… عم صابر. وجنبه صندوق العِدّة بتاعه، مفتوح.",
    { who: "rizq", t: "«ميتين جنيه في العدة كلها يا حاج.»" },
    { who: "saber", face: "saber_smile", t: "a line where Saber smiles" },
    { if: "sign", t: "a line that only shows if the player saw the 'for sale' sign" }
  ],
  choice: { prompt: "{هتعمل|هتعملي} إيه؟", options: [
    { t: "{تتدخل|تتدخلي}", set: { stood: true }, log: "{وقفت|وقفتي} قدام المعلم رزق", next: "st_stand" }
  ]}
}
```

- `{m|f}` picks the masculine or feminine form. `{name}` is the player's name.
- `who` shows the speaker's name and face. Speakers: saber, nemat, hassan, mama, omyoussef, youssef, nourah, rizq, sheikh, abuyasser. Use `face` to change the expression, for example `saber_smile`.
- `set` remembers a flag. `if: "flag"` or `if: "!flag"` shows a line or option only when the flag is (or isn't) set.
- `log` is what appears in the player's recap at the end.
- `give` is a donation moment. Each option needs a `key` and a `price`. The first option is free, and the prices rise.
- `fx` options:
  - sounds: `stairs`, `kids`, `bakery`, `street`, `basket`, `coins`, `thud`, `pour`, `clink`, `door`, `plane`, `chime`, `drum`;
  - sound plus a moment drawn on the picture: `ball`, `kick`, `catch`, `hush`, `cannon`.
- `go` switches the picture in the middle of a node.
- Places: home, alley, bakery, steps, table, steps_iftar, fulcart, koshari, kebab, mosque, roof, workshop.
- Times: asr, pre, maghrib, night. A place painted in daylight that is used at `night` is darkened automatically, and its lanterns glow brighter.
- Episode fields:
  - `gives`: the number of donation moments on every path;
  - `cover`: the painting behind the title card;
  - `endFace`: the portrait on the end screen;
  - `next.face`: the portrait in the teaser for the next episode.

## COH integration (for the app team)

The game runs as a web page inside a COH WebView. It never touches money or card details.

The game posts JSON messages to COH:

```
{ type: "donate", id, episode, option, amount, currency: "EGP" }
{ type: "share",  id, episode, title, text }
{ type: "user",   id }                      // optional: COH returns { name, gender: "m" | "f" }
{ type: "track",  name, props }             // analytics events
{ type: "haptic", kind: "light" | "heavy" }
```

COH replies with `window.COH.receive({ id, status: "paid" | "cancelled" | "failed" | "shared" | "ok" })`.

The bridge detects React Native, Flutter InAppWebView, an iOS `WKScriptMessageHandler` named `coh`, or an Android JS interface named `CohAndroid`. Outside COH, the game shows a mock donation screen, and no money moves.

Analytics events:

- `episode_start`, `episode_resume`
- `choice`
- `give`, sent for each donation moment with its status
- `episode_complete`, with every option chosen and the total paid
- `share`

## Still placeholder in this prototype

- **Art:** AI-generated paintings, good enough for a pitch. For launch, an illustrator should paint or retouch them in the same style. One example: the boy's shirt shows a small sports-brand-like logo.
- **Sound:** three generated clips plus synthesized effects. Recorded Cairo ambience and a composed theme would be the next step up.
- **Campaign names:** the start notice still shows "[اسم الحملة]".
- **Counter:** the "players helped tonight" number is a sample.
- **Daily unlock:** each episode opens 2 hours before Maghrib (Cairo time), with one notification. That isn't wired yet. On the test link every written day is open: **اختار يوم من الأيام** on the title lists them, so any day can be played without the days before it. Each day is its own story, so it plays the same either way; only a few words assume yesterday happened (Day 2's end page says «تاني فانوس نوّر» even if Day 1 wasn't played).
- **Fonts:** load from Google Fonts. For production, host them alongside the game.

## Shareable links

**Public link (any phone, no sign-in):** https://youssefaymanefb.github.io/lanterns-of-the-hara/

- It opens the world version (`index.html` forwards to `walk.html`). The older story-screen version is still at https://youssefaymanefb.github.io/lanterns-of-the-hara/classic.html.
- To jump to a day (Day 2, say) without playing the ones before it: **اختار يوم من الأيام** under the start button. If another day is half way, it asks first, because that day would start over.
- A suhoor night, with Sayed's tent: https://youssefaymanefb.github.io/lanterns-of-the-hara/walk.html?day=2&time=suhoor
- The places that open later: the pigeon key `walk.html?day=4&time=asr`, Nabil's keys `?day=6&time=asr`, the fair `?day=15&time=night`, the toy shop key `?day=18&time=asr`, the cinema `?day=22&time=night`

- It's hosted on GitHub Pages from the `main` branch of [YoussefAymanEFB/lanterns-of-the-hara](https://github.com/YoussefAymanEFB/lanterns-of-the-hara).
- Anyone with the link can play it, and the repository is public. The page asks search engines not to list it.
- To update the live game, commit and push to `main`. The site refreshes in about a minute.

**claude.ai link (private, older version):** `artifact.html` is generated from `classic.html` and was used for the first code-drawn prototype.
