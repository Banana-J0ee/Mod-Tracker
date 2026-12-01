/* Where each project's updates come from. Projects not listed here use their GitHub repo (repo field) or their link.
   type: github | gitlab | itch | steam | gamebanana | web | discord
   Discord entries mark places the tracker can't read, so cards can lag behind them. */
const SOURCE_TYPES = {
  github:     {label:"GitHub"},
  gitlab:     {label:"GitLab"},
  itch:       {label:"itch.io"},
  steam:      {label:"Steam"},
  gamebanana: {label:"GameBanana"},
  web:        {label:"Website"},
  discord:    {label:"Discord"}
};
const SOURCES = {
  "better-than-adventure": [
    {type:"web", note:"Blog posts and the Latest Stable Release on the downloads page", url:"https://www.betterthanadventure.net/posts/"},
    {type:"discord", note:"Pre-releases and day-to-day news"}
  ],
  "saphi": [
    {type:"github", note:"Client releases", url:"https://github.com/Project-Saphi/Saphi/releases"},
    {type:"web", note:"New and updated tracks (track activity page)", url:"https://www.projectsaphi.com/tracks/activity"},
    {type:"discord", note:"Community news"}
  ],
  "crash-back-in-time": [
    {type:"itch", note:"Game page and devlog", url:"https://gembit.itch.io/crash-back-in-time/devlog"},
    {type:"discord", note:"Progress posts on The Warp Room server"}
  ],
  "2009scape": [
    {type:"gitlab", note:"Server code commits (singleplayer is built from it)", url:"https://gitlab.com/2009scape/2009scape/-/commits/master"},
    {type:"web", note:"News posts", url:"https://2009scape.org/"}
  ],
  "ts-rewind": [
    {type:"web", note:"Official website", url:"https://www.timesplittersrewind.com/"},
    {type:"discord", note:"Patch news"}
  ],
  "spyro-soi-3d": [
    {type:"itch", note:"Game page (updates listed in the description)", url:"https://redandblack64.itch.io/spyro-season-of-ice-autumn-fairy-home"}
  ],
  "item-fever": [
    {type:"gamebanana", note:"Mod page update log", url:"https://gamebanana.com/mods/731930"}
  ],
  "tf2-classified": [{type:"steam", note:"Steam news and update posts", url:"https://store.steampowered.com/news/app/3545060"}],
  "mann-vs-zombies": [{type:"steam", note:"Steam page and news", url:"https://store.steampowered.com/app/3557890/"}],
  "portal-reloaded": [{type:"steam", note:"Steam news and update posts", url:"https://store.steampowered.com/news/app/1255980"}],
  "retro-rewind": [{type:"github", note:"Commits (no tagged releases)", url:"https://github.com/Retro-Rewind-Team/rr-pulsar/commits"}],
  "mkw100": [{type:"github", note:"Commits and releases", url:"https://github.com/vinichenzo279-wq/mkw100"}]
};
/* Every project's source list: the explicit one above, or one derived from its repo or link. */
function sourcesFor(p){
  if (SOURCES[p.id]) return SOURCES[p.id];
  if (p.repo) return [{type:"github", note:"Releases and commits", url:"https://github.com/"+p.repo+"/releases"}];
  const h = (p.link||"").toLowerCase();
  const type = h.includes("itch.io")?"itch":h.includes("steampowered")?"steam":h.includes("gamebanana")?"gamebanana":h.includes("gitlab")?"gitlab":"web";
  return [{type, note:"Project page", url:p.link}];
}
