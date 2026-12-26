/* The Memory Card, issue #6 (Dec 19 – Dec 25, 2026): the Christmas edition. */
(window.NEWS = window.NEWS || []).push(
{
  id:"issue-6", no:6, from:"2026-12-19", to:"2026-12-25", published:"2026-12-26",
  style:"festive",
  labels:{
    kick:"🎅 The Christmas edition 🎅",
    sub:"Everything worth saving from the most wonderful week of the year",
    stories:"Under the tree",
    also:"Stocking stuffers",
    newc:"New faces by the fire",
    quiet:"Silent night",
    watch:"Wish list for next week",
    sign:"Save complete · Merry Christmas"
  },
  headline:"🎁 All Wrapped Up: The Christmas Issue",
  deck:"Santa came early for fan ports. TimeSplitters 2 unwrapped its own renderer and a Christmas update, Soulcalibur II arrived in OpenKumite, Crash got a mod store, NuWorld went to Android and Mac, and four new ports came in from the snow.",
  lead:[
    "Twas the week before Christmas, and all through the repos, every developer was stirring. Last issue's watch list was a letter to Santa, and he delivered the two biggest wishes. TimeSplitters 2's new renderer left beta on Sunday, and OpenKumite unwrapped Soulcalibur II as its tenth game on Monday.",
    "Then Christmas came down the chimney with a sackful of releases: a mod store for Crash Bandicoot, Crash: NuWorld on Android and Mac, and TimeSplitters 2's own Christmas update. Four new projects joined the tracker on Tuesday, and MediEvil's port moved into a new home for the holidays. Pour a mug of cocoa. Here's the week."
  ],
  stats:[["4","new ports under the tree"],["5","TimeSplitters 2 releases, 1.6.3 to 1.6.7"],["6","OpenKumite releases, 0.11.0 to 0.13.3"],["2 of 5","wishes granted from last week's list"]],
  stories:[
    {pid:"ts2-crystal-cut", kicker:"🎄 Gift #1 · TimeSplitters", title:"TimeSplitters 2's renderer goes final, then gets a Christmas present",
     body:`<p>The wish at the top of last week's list was Crystal Cut 1.6 leaving beta. It arrived on Sunday as <b>1.6.3</b>, after seven betas: every frame is now drawn by the port's own renderer instead of PCSX2's graphics code, and the Steam Deck holds 60 fps at default settings.</p>
     <p>Two quick fix rounds followed. <b>1.6.4</b> stopped Nvidia cards freezing mid-match, and <b>1.6.5</b> stopped a crash on some AMD cards under Windows. Then on Christmas Eve came <b>1.6.6</b>, which the developers themselves called the Christmas update. An old GTX 1050 laptop and the Steam Deck now run at about 60 fps, with the Deck 28 to 55% faster than 1.6.5. There's no more waiting for shaders, and 144, 165 and 240 Hz screens are smooth. The best present is online: <b>story co-op finally stays in sync</b>, checked on all ten story levels.</p>
     <p><b>1.6.7</b> fixed a Windows setup that could get stuck at 93%. Online story co-op needs everyone on 1.6.6 or newer, so make sure your friends unwrap theirs too.</p>`},
    {pid:"openkumite", kicker:"⭐ Gift #2 · Fighting games", title:"OpenKumite reaches ten games, then rebuilds itself",
     body:`<p>The second wish: Soulcalibur II arrived in <b>v0.11.0</b> on Monday as OpenKumite's tenth game. It's still a prototype, but it comes with Arcade, online Versus, Practice, Time Attack, Survival and Weapon Master, and it adds 24 roster slots and 41 arenas to Cross-fight.</p>
     <p>Two days later <b>v0.12.0</b> rebuilt how the whole engine works. Every game is now a separate <b>pak</b>, one neatly wrapped file holding that game's data and logic, built on your PC from your own disc. The engine itself no longer contains any game. Then <b>0.13.0</b> moved the pak builders inside the app, so OpenKumite now downloads and updates each one by itself.</p>
     <p>One lump of coal: <b>games converted before 0.12.0 have to be added again from their discs.</b> Saves are kept. The developer also squashed the repository's whole history into a single commit on Monday.</p>`},
    {pid:"crash-recompiled", kicker:"🎁 Gift #3 · Crash Bandicoot", title:"Two Crash ports open their presents on Christmas Day",
     body:`<p><b>Crash Bandicoot Recompiled</b>, one of this week's newcomers, released <b>3.0</b> on Christmas Day, its biggest update yet. Inside the launcher there's now a <b>mod store</b> on Windows, Linux, macOS and Android: search, install, update and uninstall, with every download checked and mods that run code clearly marked. There's also a page to make and submit your own mods, HD texture packs, a free camera on F4, and mouse buttons you can bind.</p>
     <p>The same Christmas evening, <b>Crash: NuWorld v0.12.0</b> came to <b>Android and Apple-silicon Macs</b>. It also got its own pause menu, options and level select in all six languages, frames that take less than half the time to draw in heavy levels, and a working blue gem platform. NuWorld's Time Trial beta, on our wish list since early December, is still in Santa's workshop.</p>`},
    {pid:"mann-vs-zombies", kicker:"🔔 Gift #4 · Team Fortress", title:"Mann Versus Zombies sends a Christmas card",
     body:`<p>Quiet since November's trailer, <b>Mann Versus Zombies</b> posted a Christmas development update, signed off with "Merry Smissmas". The team moved the whole game off Source to their own engine, <b>BreadSource</b>, which they say looks better, runs smoother and is faster to build in. They showed a new level editor, and added full controller support, global leaderboards, new weapons and a revamped lobby.</p>
     <p>It's still aimed at <b>Q1 2027</b>, with an exact date promised soon and more playtesters invited after New Year's.</p>`},
    {pid:"medievil-pc", kicker:"🏠 Home for the holidays · MediEvil", title:"MediEvil moves house",
     body:`<p>On Monday the original MediEvil PC port pointed to <b>MediEvil: Dan's Revival</b>, BevelTipDrip's continuation, and the tracker followed it to its new home. The fork has been releasing since November 3 and adds DLSS, HDR, mouse aiming and a settings menu in the game's own style. Its latest stable version is 2.5.3, with a 2.5.4 test build fixing stretched pictures on the Steam Deck.</p>`}
  ],
  newcomers:[
    ["mgs-twin-snakes","Metal Gear Solid: The Twin Snakes recompiled for PC, with Direct3D 12 or Vulkan, eight languages and graphics presets. Snake sneaked in with eleven releases in eleven days, the latest adding over-the-shoulder FAMAS aiming."],
    ["crash-recompiled","The original 1996 Crash Bandicoot recompiled with real widescreen, up to 240 FPS and 4K, on PC, Mac and Android. It arrived Tuesday and unwrapped its mod store on Christmas Day."],
    ["pt-pc","Kojima Productions' P.T. rebuilt on its own engine from your PS4 copy, with path tracing, DLSS and FSR, photo mode and a museum. Not one for a cosy Christmas night in."],
    ["order-1886","The Order: 1886 ported to Windows and Linux on Vulkan, with native mouse aiming, HDR and near-daily releases. Skip 0.2.83: its cache cleanup could delete your files."]
  ],
  quick:[
    "<b>Pokémon XD</b> filled six stockings, 0.9.16 to 0.9.21: Gen 7 tutors, spread moves in doubles, game modes from mods on the title screen, new games starting with Gen 1–7 Pokémon, form-change items for legendaries, and Megas no longer drawn smaller than their base forms.",
    "<b>Eidos</b> released its battle gimmicks framework in 0.2.10, then <b>0.3.0</b> with reworked touch controls, wide-screen cutscenes and custom battle code for mods.",
    "<b>Smash T.V.</b> brought the whole family together with four-player Widescreen co-op (1.0.32), then a full balance pass measured over thousands of automated rooms (1.0.34).",
    "<b>Tekken 3 Expanded 1.6.5</b> gave King his Tekken 5: Dark Resurrection moveset, with DR win poses and PS2 hit effects. <b>Legacy Unbound 0.9.8</b> rescues online games from desyncs instead of ending them.",
    "<b>TF2 Classified 3.2.8</b> handed out Santa hats for every class (the chickens got them too) and reworked afterburn. <b>OpenXMB Beta 4.2</b> added PSP games through PPSSPP.",
    "<b>OpenSmash 0.6.4</b> is in release-candidate testing: setup in minutes instead of about an hour, and installs of about 6 GB.",
    "Still being wrapped on main branches: Tekken Tag 2's ray-traced lighting and DLSS 5, and MKW100's races of up to 10,240 racers.",
    "Also: <b>2009scape</b> fixed several quests, <b>Saphi</b> added Crow Forest and Goofy Galaxy and updated Yoshi Circuit, and <b>WiiCompiled</b> shipped 0.9.13 and 0.9.14."
  ],
  quiet:"All is calm, all is bright: Spyro's winter remake, TimeSplitters: Future Perfect, KH1 Combat in Re:CoM, Smash Remix, Akaneia, TimeSplitters Rewind, Project Reclaimer, Item Fever, Cubic.Heroes, Black, Serious Sam: Next Encounter, Mario Kart 64 Ultimate, Portal Reloaded, Better than Adventure, Crash: Back in Time, CTR Nitro-Fueled and P.T. for PC took the week off.",
  watch:[
    "OpenSmash 0.6.4 going final.",
    "Mann Versus Zombies' release date.",
    "Crash: NuWorld's Time Trial beta and its online leaderboards.",
    "Tekken Tag 2's ray-traced lighting and DLSS 5 reaching a release.",
    "Retro Rewind's competitive mode going live."
  ],
  signoff:"Two wishes granted, four new friends by the fire, and presents for nearly everyone. Merry Christmas from The Memory Card. The next issue covers the last week of 2026, and the year in review follows in the new year."
}
);
