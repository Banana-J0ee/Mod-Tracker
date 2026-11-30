# Mod Tracker

A personal tracker for fan PC ports and mods, with plain-language update notes and a weekly newsletter, *The Memory Card*.

**Live page:** https://banana-j0ee.github.io/Mod-Tracker/

## Layout

```
index.html             the page
assets/css/style.css   look and feel (the default PS2 theme)
assets/css/themes.css  theme picker and the seasonal / dashboard themes
assets/js/app.js       renders the tracker and the newsletter
assets/js/themes.js    theme picker, snow, leaves, bats, fireworks and other effects
assets/img/            card images
data/projects.js       every tracked project and its update notes
newsletters/           one file per weekly issue (issue-01.js, issue-02.js, ...)
```

A new newsletter issue is a new file in `newsletters/`, plus one `<script>` line in `index.html`. Past issues are never removed.

No game files are hosted here; every project linked needs your own copy of its game.

## Seasonal themes

New visitors get **Auto (seasonal)**, which picks a theme from the date. Picking any theme in the menu overrides it.

| Month | Theme |
|---|---|
| Jan | Wii (also Dec 27–31) |
| Feb | Valentine's (8-bit) |
| Mar | Xbox |
| Apr | Easter (follows the real Easter date: the two weeks before Easter Sunday through Easter Monday) |
| May | Frutiger Aero |
| Jun | Banana Bay |
| Jul | Fourth of July |
| Aug | PS3 |
| Sep | PS2 / GameCube |
| Oct | Halloween |
| Nov | Thanksgiving |
| Dec | Christmas (Dec 1–26) |

The date logic lives in `window.mtSeason` in the `<head>` of `index.html`. Add `?theme=<id>` to the URL to preview any theme.
