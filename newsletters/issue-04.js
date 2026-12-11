/* The Memory Card, issue #4 (Dec 5 – Dec 11, 2026). */
(window.NEWS = window.NEWS || []).push(
{
  id:"issue-4", no:4, from:"2026-12-05", to:"2026-12-11", published:"2026-12-11",
  headline:"Everything, Everywhere, All Week",
  deck:"TimeSplitters 2 halves its CPU use and goes four-player online, Virtua Fighter 4 joins OpenKumite, Pokémon XD opens rooms for eight, and Gauntlet lands on Android.",
  lead:[
    "If last week belonged to fighting games, this one belonged to everyone. Almost every active project shipped something, and several shipped a lot: Astro Bot put out six releases, Legacy Unbound five, and Pokémon XD crossed from 0.8 to 0.9 with its biggest update yet.",
    "Two projects joined the tracker: Legacy Unbound, a native Gauntlet Dark Legacy, and TimeSplitters 2: Crystal Cut, which arrived on Wednesday and shipped a major performance update the next morning. Three of last issue's five watch items came true. Here's the week."
  ],
  stats:[["2","new projects on the tracker"],["58%","less CPU for TimeSplitters 2's game thread in NeoTokyo"],["6","Legacy Unbound releases in its first week"],["144","crates in Crash's Gauntlet, now that the phantoms are gone"]],
  stories:[
    {pid:"ts2-crystal-cut", kicker:"TimeSplitters", title:"TimeSplitters 2 arrives, and gets much lighter",
     body:`<p>Our newest addition is <b>Crystal Cut</b>, a native PC port of TimeSplitters 2 built from your own USA or PAL disc. It restores content cut before release (9 Arcade maps, 25 characters and more) and adds what the PS2 never had: online lobbies, a server browser and online Story co-op. A launcher switch plays it exactly as in 2002 if you'd rather.</p>
     <p>A day after it joined, <b>1.5.5</b> came out of five betas as the performance update. The thread that decides your frame rate now needs less than half the CPU time it did: <b>58% less in NeoTokyo and 54% less in Siberia</b>, with picture and sound checked bit for bit against the old version. Loading screens went from 1.15 to 0.37 seconds in the developer's test, and online co-op now works properly for 2 to 4 players, each with their own controls and settings.</p>
     <p>Weak PCs and the Steam Deck should feel it most. Everyone in an online lobby needs 1.5.5.</p>`},
    {pid:"openkumite", kicker:"Tekken", title:"OpenKumite adds Virtua Fighter 4 and Tekken 4",
     body:`<p>Last issue's top watch item came true on Sunday. <b>v0.7.6</b> made <b>Virtua Fighter 4 Evolution</b> a game of its own in alpha, with no Tekken disc needed: menus, Arcade, Versus and Free Training, ring-outs and breakable fences. You can convert your own disc and play it in the browser or on Android too. <b>Tekken 4</b> joined in beta at the same time, with Survival and a fuller Practice mode.</p>
     <p>The main branch hasn't slowed down. Tekken 4's extra modes are taking shape there: <b>TEKKEN FORCE</b>, with co-op for two to four players, and <b>TAG BRAWL</b>. There are also experimental Tekken vs. VF4 crossover matches. v0.7.7 is being prepared.</p>`},
    {pid:"tekken3-expanded", kicker:"Also Tekken", title:"Devil Jin joins Tekken 3 Expanded",
     body:`<p><b>1.6.0</b> opened a new page of the character select: <b>DARK RESURRECTION</b>, with Devil Jin as the first fighter from Tekken 5: Dark Resurrection, lasers and wings included, built from your own PSP disc. Paul gets his DR moveset as a third choice too, and a <b>DR BALANCE</b> option (on by default) brings those moves in line with Tekken Tag.</p>
     <p>The rest is arcade flavour: Ganryu's and Unknown's TTT endings (thirteen in all), the arcade's 2D art from your own ROM, music that moves to its next part each round, a screen shape for every display, and the announcer calling your fighter's name. Updating from 1.5.x takes about five minutes of rebuilding.</p>`},
    {pid:"pokemon-xd-pc", kicker:"Pokémon XD", title:"Pokémon XD hits 0.9: rooms for eight and couch battles",
     body:`<p>Four releases this week. <b>0.8.17</b> let the Gen 5-7 Pokémon into online rooms and gave every form its own look, from Alolan Vulpix to Mimikyu's Busted Form. Then <b>0.9.0</b> on Wednesday was the big one:</p>
     <ul><li><b>Online rooms for up to 4 or 8 people</b>, with their own rules (including five clauses from the GameCube games), records, and setups you can share as a code.</li><li><b>Battles on this PC:</b> two players, two controllers, the same rules and drafts as online.</li><li>Optional <b>auto save</b>, new key items for the Gen 5-7 Pokémon, and Linux and Android downloads.</li></ul>
     <p>0.9.1 and 0.9.2 followed with fixes for big battles, language packs and the walking Pokémon mod, which now sizes long Pokémon by their length instead of turning Wingull into a jumbo jet.</p>`},
    {pid:"legacy-unbound", kicker:"Gauntlet", title:"Legacy Unbound's first week: five updates and Android",
     body:`<p>Legacy Unbound, a native port of Gauntlet Dark Legacy from the Xbox, joined the tracker on release day and hasn't stopped. <b>0.9.2</b> gave every player all eight save slots online, <b>0.9.3</b> added portable mode and HD textures straight from your disc image, and <b>0.9.4</b> let you join a game already under way, with ping in the room list and invite links.</p>
     <p>Wednesday's <b>0.9.5</b> brought it to <b>Android</b> phones and handhelds, plus quick chat ("Need food!" is one press away) and a Detailed HD texture style. Android has no touch controls yet, so bring a controller.</p>`},
    {pid:"soulcalibur2-recomp", kicker:"Soulcalibur", title:"Soulcalibur II 1.1, and Soulcalibur III's stages on the way",
     body:`<p>Another watch item done: <b>1.1.0</b> (late on Dec 4) put <b>Link and Heihachi among Weapon Master's opponents</b>, added a cheat that opens all of Weapon Master, and gave the guests their places in the rankings. It also fixed squished pictures in widescreen and online matches that only connected one way, and can output to a real CRT TV.</p>
     <p>The next thing is already in testing: Linux-only test builds put <b>29 Soulcalibur III stages</b> on SC2's stage select, built from your own SC3 disc, with ring-outs, looping ambience and moving water and clouds. A few stages still draw white patches.</p>`},
    {pid:"crashwoc-nuworld", kicker:"Crash", title:"Crash: snow in the Warp Room and a minigame from 2001",
     body:`<p>Sunday's <b>v0.11.2</b> put Christmas in the Warp Room for December: falling snow, a frosty tint and presents everywhere (F1 > Debug turns it off). This morning's <b>v0.11.3</b> dug further back: the minigame from the <b>September 2001 prototype</b> now plays on loading screens, for as long as the load took on the PS2. It also replaces the Crunch minigame, which gains an Endless Mode with highscores.</p>
     <p>The Gauntlet's notorious <b>phantom crates are fixed</b>, for a true total of 144, and N. Hanced was retuned again. Next up is still the Time Trial beta, which will bring online leaderboards for times and Endless Mode scores.</p>`}
  ],
  newcomers:[
    ["legacy-unbound","A native port of Gauntlet Dark Legacy (Xbox) for Windows, Linux, Steam Deck, Mac, Switch and now Android, with four-player crossplay online. See the story above."],
    ["ts2-crystal-cut","TimeSplitters 2 recompiled from your own PS2 disc, with cut content restored, online lobbies and online Story co-op for up to 4 PCs. See the story above."]
  ],
  quick:[
    "<b>Astro Bot</b> shipped six releases (1.2.36 to 1.2.41): fixed 1080p and 4K render modes, an in-game Control Centre, FSR and XeSS back, and a launcher that can switch to an older build. One test release, 1.2.39, was held back for running slower.",
    "<b>TF2 Classified</b> had its first update since November: 3.2.6 moved to the latest Source engine with security hardening and brought back the Sniper's hold-to-zoom, and 3.2.7 fixed about twenty crashes the stricter engine turned up.",
    "<b>OpenSmash</b> 0.5.8 and 0.5.9 smoothed setup and updates, counted matches played on the game's own netcode, and fixed Pyra and Mythra matches giving no mastery points.",
    "<b>WipEout</b>'s weekly batch (v0.2.78 to v0.2.81) added per-team music, smoother race starts and a fix for the Intel Arc crash.",
    "<b>Mario Kart 64 Ultimate v0.975</b> added ZA WARUDO, a time-stop item, plus Shadow the Hedgehog and two modes from Amped Up.",
    "<b>Cubic.Heroes beta.7</b> added optional HDR that switches Windows' HDR on by itself, and new graphics settings.",
    "<b>Eidos</b> 0.2.8 and 0.2.9 brought ROM hack and fan translation support, unlimited save slots and smoother Windows play. 0.2.10 is being prepared.",
    "<b>WiiCompiled v0.9.7</b> added Discord friend room invites, and <b>MKW100</b> took online races past 12 players with a server you can host yourself.",
    "<b>KH 358/2 Days</b> put out its first 0.1.6 beta, with KH2 bosses playing as in KH2 and a choice of button icons.",
    "Also: <b>Retro Rewind</b>'s competitive mode is nearly done, <b>Tekken Tag 2</b> is working on Angel Jin, <b>2009scape</b> finished its Tramp NPCs, and two <b>Saphi</b> tracks were updated (Breeze Harbor and Frozen Depths 2.0)."
  ],
  quiet:"Quiet this week: TimeSplitters: Future Perfect (work on main only), Spyro's winter remake, MediEvil, Serious Sam: Next Encounter, CTR Nitro-Fueled, KH1 Combat in Re:CoM, Smash Remix, Akaneia, Project Reclaimer, Item Fever, Bravely Emerald, TimeSplitters Rewind, Mann Versus Zombies, Portal Reloaded, Better than Adventure and Crash: Back in Time.",
  watch:[
    "Crash's Time Trial beta and its online leaderboards.",
    "OpenKumite 0.7.7, and TEKKEN FORCE reaching a release.",
    "Soulcalibur III's stages beyond the Linux test builds.",
    "Retro Rewind's competitive mode going live.",
    "Touch controls for Legacy Unbound on Android."
  ],
  signoff:"Two new arrivals, three watch items ticked off, and snow in the Warp Room. See you next Friday."
}
);
