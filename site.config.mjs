// The one place for the address and the fixed facts. Names, prices and store countries per language: content/i18n/markets.json
export const SITE = "https://migracue.app";
export const APP_ID = "6762401552";
export const MAIL = "support@getswiftbill.app";
export const PRIVACY = "https://sheboftek.github.io/migrainepal/privacy.html";
export const TERMS = "https://sheboftek.github.io/migrainepal/terms.html";
// Visitor counter (static/count.js): the key of the Mixpanel project "MigraCue Website", given by GitHub as the secret COUNTER when the site is published.
// Empty = no counter, and the about page says so. The text about it: content/i18n/counter.json
export const COUNTER = process.env.COUNTER ?? "";
// The live numbers of /barometric-pressure-today/ (repo chat-tool, src/web.js). For a try on this computer: PRESSURE_API=http://localhost:8080
export const PRESSURE_API = process.env.PRESSURE_API || "https://tools.migracue.app";
export const PUBLISHED = "2026-12-29";
export const PILLAR = { weather: "barometric-pressure-migraine", triggers: "migraine-triggers-list", diary: "how-to-keep-a-migraine-diary", symptoms: "migraine-phases", relief: "what-to-do-during-a-migraine" };
export const PRINTS = [["migraine-diary", 2], ["migraine-log", 2], ["migraine-triggers", 1], ["migraine-action-plan", 1], ["doctor-visit", 1]];
export const US_ONLY = ["migraine-log-for-va-claim", "fmla-for-migraine", "migraine-tracker-apps-compared"]; // English only: two about US law, one with US App Store prices
