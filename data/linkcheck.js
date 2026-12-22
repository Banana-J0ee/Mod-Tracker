/* Dead link check, run during each refresh.
   dead: project id -> list of links that stopped working. Projects with no entry show nothing.
   Each entry: {url, reason, since}. Moved links are fixed in the project data instead of listed here. */
const LINKCHECK = {
  checked: "2026-12-22",
  links: 112,
  dead: {}
};
