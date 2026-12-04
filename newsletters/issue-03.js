/* The Memory Card, issue #3 (Nov 29 – Dec 4, 2026). */
(window.NEWS = window.NEWS || []).push(
{
  id:"issue-3", no:3, from:"2026-11-29", to:"2026-12-04", published:"2026-12-04",
  headline:"One Point Oh, and a Lot of Tekken",
  deck:"Soulcalibur II leaves beta, Tekken Tag 2 speaks six more languages and welcomes Gon, and OpenKumite gives every fighter a shadow.",
  lead:[
    "The first week of December belonged to fighting games. Soulcalibur II's recompilation shipped its first release out of beta, Tekken Tag 2 Ultimate came back from a week off with a brand-new launcher, and OpenKumite, one of our newest additions, put out a string of releases while quietly starting work on Tekken 4. OpenSmash rounded it out with a new Play page and ranked matches.",
    "The tracker grew too: twelve projects joined since the last issue, from Mario Kart Wii recompiled to a Minecraft Beta fork, a CTR custom track client and a 2009 RuneScape you can play alone. Here's the week."
  ],
  stats:[["12","new projects on the tracker"],["1.0","Soulcalibur II's first release out of beta"],["6","new game languages in Tekken Tag 2"],["53 → 60","fps in an OpenSmash offline test after the 0.5.6 hotfix"]],
  stories:[
    {pid:"soulcalibur2-recomp", kicker:"Soulcalibur", title:"Soulcalibur II hits 1.0",
     body:`<p>After weeks of betas, the Soulcalibur II recompilation reached <b>1.0</b> on Sunday, bringing out everything that had been waiting in the code. There's a new tabbed in-game menu, <b>5.1 surround sound</b> and a Direct3D 11 renderer on Windows. The picture now fills the screen's height, and the select and versus screens keep their shape in widescreen.</p>
     <p>Link and Heihachi, who joined Survival and Arcade last issue, now also show up in Records, Team Battle and Weapon Master's shops, and Link gets his own Zelda theme. Builds are out for macOS, Linux and Steam Deck, Windows and Android. Two notes: rebuild the guest characters after updating (the launcher asks), and the developer says the Windows build hasn't been tried on a Windows PC yet. Work since then has gone into Weapon Master's guest opponents and Link's item weapons.</p>`},
    {pid:"ttt2-ultimate", kicker:"Tekken", title:"Tekken Tag 2 gets the Golden Fist Launcher, and Gon",
     body:`<p>Tekken Tag 2 Ultimate came back from its rest with <b>0.9.0</b>, and the biggest change is around the game rather than in it. The new <b>Golden Fist Launcher</b> replaces Ultimate Launcher: one program for Linux and Windows, styled like the game's menus and fully usable with a controller, Steam Deck included. One button now updates the launcher, the game and your added fighters together.</p>
     <ul><li>The game can be played in <b>French, German, Italian, Spanish, Russian and Polish</b>, and the launcher itself comes in seven languages.</li><li><b>Gon</b> from Tekken 3 joins the added fighters, taken from your own Tekken 3 disc. That answers last issue's watch item about the next fighter.</li><li>You can set your own player name, added fighters get subtitles, and the Fighters page gains Add All Owned and a separate group for Tekken 8 DLC fighters.</li></ul>
     <p>0.9.1 followed the same day to fix a crash after the title screen on Linux with AMD graphics and Mesa 26.3. If that's you, update the launcher and let it rebuild the game.</p>`},
    {pid:"openkumite", kicker:"Also Tekken", title:"OpenKumite: shadows everywhere, and Tekken 4 on the way",
     body:`<p>OpenKumite joined the tracker on Sunday and immediately got busy. The early-week releases brought the browser version back (it had shown only a black screen since 0.6.0) and added <b>A NEW CHALLENGER</b>: in Tekken 3 and Tekken Tag, player 2 can press START to jump into an Arcade run, and the winner carries on.</p>
     <p>Then came a big look-and-feel pass. Every fighter now casts a shadow on every arena of every game, and Tekken 3's arcade stages and Tekken 2's floors are lit like the originals, so Hong Kong's neon tints the fighters red and green. King's helicopter flies by after the round, just as in the arcade.</p>
     <p>The real news is on the main branch, though: <b>Tekken 4</b> is being added, with Survival and Practice checked frame by frame against the PS2, and <b>Virtua Fighter 4 Evolution</b> has arrived as a fourth game in alpha. Neither is in a release yet.</p>`},
    {pid:"opensmash-ultimate", kicker:"Smash", title:"OpenSmash adds a Play page and ranked 1v1",
     body:`<p>Three releases this week. <b>0.5.5</b> fixed online matches ending as a disconnection, with no results and a leaver penalty, whenever the other player's game finished first. It also fixed the most common offline crash, but brought in offline stutter, so <b>0.5.6</b> came out the same day and took one test from 53 back to a steady 60 fps.</p>
     <p>Today's <b>0.5.7</b> gives the launcher a proper Play page: Play Vanilla, Play Modded, or host and join a private room by code. A new Ranked card installs and updates <b>SSBU Arena</b> alongside OpenSmash for ranked 1v1, using the same game files and account. The launcher also explains Arena's error codes now. We haven't seen a fix yet for last issue's Joker and Sephiroth Final Smash freeze.</p>`},
    {pid:"astrobot-pc", kicker:"Astro Bot", title:"Astro Bot adds trophies and a cheats menu",
     body:`<p>Astro Bot's week opened with a redesigned black and blue launcher and twenty community fixes aimed at 4 to 6-core CPUs and AMD graphics. Today's <b>1.2.35</b> is the fun one: local PlayStation-style <b>trophies</b>, with a Trophies tab in the launcher and pop-ups in game, and an <b>F10 cheats menu</b> with jump height, infinite glide, invincibility, movement speed and a coin multiplier. You can also set the window size separately from the render resolution now.</p>`},
    {pid:"pokemon-xd-pc", kicker:"Pokémon XD", title:"Pokémon XD makes saves power-cut proof",
     body:`<p>The release counter kept going, with 0.8.11 to 0.8.14 since Tuesday. Every save is now written in one step, so a power cut can't leave half a file, and backups restore all or nothing. The Ultra Sun and Ultra Moon packs were remade (twice) so Kyogre, Ho-Oh and shiny Gen 4 Pokémon look right and Gen 5-7 Pokémon learn their proper TMs. Remake those packs in the launcher to get the fixes.</p>
     <p>Earlier in the week, two PCs on the same Wi-Fi gained the ability to battle and trade without the internet. Android picked up texture pack support and fixes, which is a good sign for last issue's watch item.</p>`},
    {pid:"crashwoc-nuworld", kicker:"Crash", title:"Crash's jetpack lands, and N. Hanced gets retuned",
     body:`<p>Last issue's watch list said the jetpack was "still teased, still coming". It arrived later that same day in <b>v0.11.0</b>: quicker acceleration and braking in Fahrenheit Frenzy and Ice Station Bandicoot, and a rotor that breaks crates above Crash. That release also added subtitles and new Warp Room previews.</p>
     <p>Thursday's <b>v0.11.1</b> retunes N. Hanced movement with a lower jump, longer but slower slides and no double jump. Your saved settings keep the old values, so press N. Hanced at the top of the panel to take the new ones. Next up: more fixes from player reports, then the Time Trial beta.</p>`}
  ],
  newcomers:[
    ["wiicompiled","Mario Kart Wii recompiled to run natively on PC from your own disc, no emulator. This week's 0.9.6 cuts input lag and smooths frame pacing."],
    ["mkw100","A WiiCompiled fork for giant offline races of up to 255 racers. This week Thunder Cloud started working past 12 racers, and CPUs can wear custom character skins."],
    ["retro-rewind","The code behind Retro Rewind, the huge retro track pack. A Time Trial practice mode landed with slow-motion ghost replays and frozen hazards."],
    ["bravely-emerald","Pokémon Emerald rebuilt natively in an HD-2D style. A fix this week for very low frame rates on Linux with NVIDIA."],
    ["eidos","A native port of Pokémon Black and White from the decompilation. Version 0.2.8 is being prepared, with one-screen menus and wide story scenes."],
    ["openkumite","An open-source engine that plays Tekken 3 (and Tekken Tag) natively or in a browser, with rollback netcode. See the story above."],
    ["mann-vs-zombies","Call of Duty Zombies-style horde survival as a free Team Fortress 2 mod."],
    ["portal-reloaded","A Portal 2 campaign with a third portal that links the present to the same lab 20 years later."],
    ["better-than-adventure","Minecraft Beta 1.7.3 kept alive and expanded, with seasons, dungeons and a reworked Nether."],
    ["saphi","A Crash Team Racing client for custom tracks and leaderboards. New this week: Crop Circles, plus Cortex Vortex updated to v1.2.0."],
    ["crash-back-in-time","A free fan-made Crash platformer with its own Mario Maker-style level editor."],
    ["2009scape","RuneScape as it was in 2009, tracked here as the singleplayer version. This week brought more Treasure Trails clues and armour block sounds."]
  ],
  quick:[
    "<b>TimeSplitters</b> put out an opt-in MapMaker Preview with bigger maps and custom maps (with music) in online matches, plus launchers 1.8.2 to 1.8.4. The stable game is still 0.7.2.",
    "<b>Project Reclaimer 0.10.12</b> makes first starts much faster and lets each Halo's weapons and vehicles keep their own rules on any game's map.",
    "<b>BLACK</b> had no release, but custom missions (with a guide), a HUD that keeps its shape on wide screens and a sturdier Linux installer were merged on Tuesday."
  ],
  quiet:"Quiet this week: TF2 Classified, Tekken 3 Expanded, MediEvil, Serious Sam: Next Encounter, Cubic.Heroes, TimeSplitters Rewind, CTR Nitro-Fueled, both Kingdom Hearts projects, Smash Remix, Akaneia, WipEout, Item Fever and Mario Kart 64 Ultimate. Spyro's winter remake is resting after last week's Update 5.",
  watch:[
    "Tekken 4 and Virtua Fighter 4 Evolution reaching an OpenKumite release.",
    "Crash's Time Trial beta, now next in line.",
    "Eidos 0.2.8.",
    "Soulcalibur II's Weapon Master guest opponents.",
    "A fix for OpenSmash's Joker and Sephiroth Final Smash freeze."
  ],
  signoff:"A week of fighters and a dozen new faces. See you next Friday."
}
);
