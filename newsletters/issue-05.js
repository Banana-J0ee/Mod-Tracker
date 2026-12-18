/* The Memory Card, issue #5 (Dec 12 – Dec 18, 2026). */
(window.NEWS = window.NEWS || []).push(
{
  id:"issue-5", no:5, from:"2026-12-12", to:"2026-12-18", published:"2026-12-18",
  headline:"Release Early, Release Daily",
  deck:"OpenKumite ships eight versions and lets fighters from different games meet, Tekken Tag 2 lands on Android phones, TimeSplitters 2 gets its own renderer, and Gauntlet saves follow you everywhere.",
  lead:[
    "Some weeks a project ships an update. This week several projects shipped one most days. OpenKumite went from 0.8.0 to 0.10.0 in eight releases, Pokémon XD put out ten, Smash T.V. eight, and Soulcalibur II three big ones in four days.",
    "Four projects joined the tracker on Monday: OpenPete, OpenXMB, Smash T.V. Enhanced and bros35. Only one of last issue's five watch items came true, but it was a big one. Here's the week."
  ],
  stats:[["4","new projects on the tracker"],["8","OpenKumite releases, from 0.8.0 to 0.10.0"],["10","Pokémon XD releases in seven days"],["32 → 58","fps at TimeSplitters 2's worst moments on the Steam Deck"]],
  stories:[
    {pid:"openkumite", kicker:"Fighting games", title:"OpenKumite's crossover week",
     body:`<p>Last issue asked whether co-op <b>TEKKEN FORCE</b> would reach a release. It did, and that was only Monday. <b>v0.9.2</b> took Tekken 4 and Tekken Tag Tournament out of beta and put Tekken 4 online with rollback: VS, Team Battle, co-op Tekken Force and both Tag Brawl modes, for two to four players.</p>
     <p>Around it, the engine kept adding games. <b>Dead or Alive 2 Hardcore</b> joined in alpha on Saturday, Tekken 4's EXTRA FIGHTERS followed, and <b>Bloody Roar 1, 2 and 3</b> arrived on Sunday. Then <b>v0.10.0</b> on Thursday did what a multi-game engine was always heading toward: <b>Cross-fight</b>, where you pick fighters from different games and fight in either game's arena, up to four players, with experimental online rollback. <b>Tobal 2</b> joined as the ninth game in the same release.</p>
     <p>The work on main points to a tenth. Since 0.10.0, <b>Soulcalibur II</b> has been coming together: eight-way movement measured against the PS2, air combos, Maxi's loop stance and Kilik's six-hit juggle. Online play needs everyone on v0.10.0.</p>`},
    {pid:"ttt2-ultimate", kicker:"Tekken", title:"Tekken Tag 2 fits in your pocket",
     body:`<p><b>Golden Fist Launcher 0.10.0</b> brought Tekken Tag Tournament 2 to <b>Android phones</b> (Android 13 or newer) and ARM64 Linux, such as Asahi Linux on Apple silicon Macs. The phone app builds the game from your own .wua, which can take up to an hour, then plays it with a controller or a new on-screen gamepad. Added fighters can now move between your devices in a file.</p>
     <p>The Angel Jin work we mentioned last week landed too: <b>Angel Jin</b> from Tekken 8 joins, and Jin, Devil Jin and Angel Jin can <b>transform instead of tagging</b>. The game fills screens that aren't 16:9, and Akuma, Eliza and Geese play much more like Tekken 7.</p>
     <p>0.10.0 broke building the game on Windows. <b>0.10.1</b> fixed that this morning, so Windows players should click UPDATE on Home.</p>`},
    {pid:"ts2-crystal-cut", kicker:"TimeSplitters", title:"TimeSplitters 2 draws its own pictures",
     body:`<p>Until now every frame of Crystal Cut was drawn by PCSX2's graphics code. <b>1.6 Beta 1</b> on Thursday replaced it with the team's own renderer, written for TimeSplitters 2 and, by their account, rewritten once already. The developers report 4x resolution at a locked 60 fps on their test PC, with the graphics card doing 69 to 89% less work for the same picture.</p>
     <p><b>Beta 2c</b> followed the same night with the Steam Deck numbers: an average of <b>59.9 fps</b>, worst moments up from 32 to 58 fps, and 25% less GPU load. It also removes a slowdown on NVIDIA cards that Beta 1 had. A native Wayland window for Linux is on main.</p>
     <p>These are pre-releases: the launcher won't offer them, and the tracker's build stays on 1.5.5 until 1.6 is final.</p>`},
    {pid:"soulcalibur2-recomp", kicker:"Soulcalibur", title:"Soulcalibur II settles in on the Steam Deck",
     body:`<p>Three releases in four days. <b>v1.2.0</b> on Sunday steadied the shadows and added anti-aliasing and a borderless window. <b>v1.3.0</b> on Tuesday got the Steam Deck to a steady 60. <b>v1.4.0</b> on Wednesday added shader settings, save states on a button, the reverb back, and PAL discs on Android.</p>
     <p>Last week's watch item, the <b>Soulcalibur III stages</b>, is still in testing, so it stays on the list.</p>`},
    {pid:"legacy-unbound", kicker:"Gauntlet", title:"Gauntlet saves go everywhere",
     body:`<p><b>Legacy Unbound 0.9.6</b> added <b>cross-save</b> between PC, Mac, Linux, Steam Deck, Switch and Android. You can upload saves with a short code, keep two devices in sync, or move them as a file. Enemies also fight back properly now on Mac, Linux, Steam Deck, Switch and Android.</p>
     <p><b>0.9.7</b> followed the same day, fixing flicker on 120 Hz Android phones and adding the Android Back button. Android touch controls, our watch item, haven't arrived yet. Note that 0.9.6 doesn't play online with 0.9.5 or older.</p>`}
  ],
  newcomers:[
    ["openpete","The original PlayStation Spyro trilogy recompiled for PC from your own US discs, with a native Vulkan renderer. v0.5.0 put all three games in one launcher, and 0.5.1 made the renderer faster."],
    ["openxmb","The PS3's XrossMediaBar rebuilt as a PC front end that gathers your Steam, RPCS3, PCSX2, DuckStation and RetroArch games into one menu. It only ships betas so far (Beta 4.1)."],
    ["smashport","Smash T.V. recompiled from your own arcade ROMs: the arcade-exact original, or a widescreen campaign with hundreds of new weapons, AI companions and online play. It shipped eight releases this week alone."],
    ["bros35","Super Mario Bros. 35 recompiled from your own Switch copy, bringing back 35-player battles years after Nintendo shut the servers: against real players on a bros35 server, against bots, or both."]
  ],
  quick:[
    "<b>Pokémon XD</b> went from 0.9.5 to 0.9.14: held items at Mt. Battle, every Gen 4–7 move, modding tools, battle rules that match the games, and this morning a slow-motion key and a free camera that doesn't pause the game.",
    "<b>OpenSmash</b> 0.6.0 brought a new PLAY page, HDR from the launcher and forced updates (online needs 0.6.0 or newer). 0.6.1 to 0.6.3 fixed Linux, the Battle Arena, and Quickplay's -989 error after rollback matches.",
    "<b>Project Reclaimer</b> put every game's characters on every map with Flood Horde (0.10.13), then added custom Firefight for Reach and ODST this morning (0.10.15).",
    "<b>Smash T.V.</b> 1.0.30 made NORMAL much easier and stopped bosses being bullet sponges, and 1.0.31 gives back the roughly 450 MB that each earlier update left behind.",
    "<b>WiiCompiled</b> shipped 0.9.8 to 0.9.12 with crash reports, faster racing and setup fixes. <b>MKW100</b> added automatic input delay and live spectating for online races.",
    "<b>Mario Kart 64 Ultimate v0.976</b> added Medusa, Yo and a Balloon Race Grand Prix.",
    "<b>Eidos</b> is building a battle gimmicks framework on main, with Mega Evolution, Z-Moves, Dynamax and Terastallization as mod tables.",
    "Also: <b>2009scape</b> rewrote Telegrab and added In Search of the Myreque, <b>Saphi</b> got two new tracks (Gameboy Hills and Phantom Port), and <b>Retro Rewind</b> added holo character skins while its competitive mode is still being reworked."
  ],
  quiet:"Quiet this week: Crash: NuWorld (build tooling only), TimeSplitters: Future Perfect, Astro Bot, KH 358/2 Days, Tekken 3 Expanded, Cubic.Heroes, WipEout, Black, TF2 Classified, Spyro's winter remake, MediEvil, Serious Sam: Next Encounter, CTR Nitro-Fueled, KH1 Combat in Re:CoM, Smash Remix, Akaneia, Item Fever, Bravely Emerald, TimeSplitters Rewind, Mann Versus Zombies, Portal Reloaded, Better than Adventure and Crash: Back in Time.",
  watch:[
    "Soulcalibur II becoming OpenKumite's tenth game.",
    "TimeSplitters 2: Crystal Cut 1.6 leaving beta.",
    "Crash's Time Trial beta and its online leaderboards.",
    "Retro Rewind's competitive mode going live.",
    "Soulcalibur III's stages, and touch controls for Legacy Unbound on Android."
  ],
  signoff:"Four new arrivals, one big watch item ticked off, and a lot of version numbers. See you next Friday, the day after Christmas."
}
);
