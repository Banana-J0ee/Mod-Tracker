# Mod Tracker

A personal tracker for fan PC ports and mods, with plain-language update notes and a newsletter, *The Memory Card* (weekly issues plus monthly and yearly roundups).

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
newsletters/           one file per issue: weekly (issue-01.js, ...), monthly (monthly-2026-11.js, ...), yearly (yearly-2026.js)
```

A new newsletter issue is a new file in `newsletters/`, plus one `<script>` line in `index.html`. Past issues are never removed. Each issue has a `type` (`weekly`, the default, `monthly` or `yearly`); monthly and yearly issues set a `period` label and can add an `awards` list. Links: `#news-2` for weekly issue 2, `#news-monthly-2026-11` for a roundup.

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

## Calendar and update sources

- **Calendar** (`#calendar`, or `#calendar-2026-11` / `#calendar-2026-11-30`): a month grid of every recorded release. Several releases from one project on the same day are combined into one entry.
- **Where updates come from**: `data/sources.js` lists where each project is tracked (GitHub, GitLab, itch.io, Steam, GameBanana, website) and flags projects that also post news on Discord. Projects not listed fall back to their repo or link.
- **Dead link check**: during each refresh every project link, update source and card image is checked. Broken ones go in `data/linkcheck.js`, which puts a DEAD LINK badge on the card and a note in its "Where updates come from" box. Projects with working links show nothing. Moved links (such as a renamed repo) are fixed in the project data instead.
- **Sort**: the Tracker's Sort switch (right of the tabs) orders cards by Recent (default) or groups them by Franchise, using `data/franchises.js`. Each visitor's choice is remembered in their browser. New projects need a franchise entry.
