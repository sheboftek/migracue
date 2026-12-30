// Visitor counter. No cookies, nothing stored on the device, no id that lasts longer than one open page.
// Sends small messages to Mixpanel (project "MigraCue Website"); Mixpanel turns the IP address into a country and city and drops it.
// Nothing is sent when the browser asks not to be tracked. Own visits: open migracue.app/#nocount once in each browser (#count = on again).
(() => {
  const S = document.currentScript, D = S.dataset, N = navigator, L = location, W = window;
  try { if (L.hash === "#nocount") localStorage.setItem("nocount", 1); if (L.hash === "#count") localStorage.removeItem("nocount"); if (localStorage.getItem("nocount")) return; } catch (e) {}
  if (N.globalPrivacyControl || N.doNotTrack === "1" || N.webdriver) return;
  const id = () => (W.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)), view = id(), ua = N.userAgent, q = new URLSearchParams(L.search);
  const nav = (performance.getEntriesByType("navigation")[0] || {}).type || "navigate";
  let ref = null; try { ref = new URL(document.referrer); } catch (e) {}
  const host = ref ? ref.hostname.replace(/^(www|m|l|lm|out)\./, "") : "", inside = host === L.hostname.replace(/^www\./, ""), from = (q.get("utm_source") || host).toLowerCase();
  const KIND = [["AI assistant", /chatgpt|openai|perplexity|gemini\.google|copilot|claude\.ai|deepseek|you\.com|meta\.ai/], ["Search", /google|bing\.|yahoo|duckduckgo|ecosia|naver|yandex|baidu|brave|qwant|startpage|seznam|daum|kagi/], ["Social", /tiktok|instagram|facebook|fb\.|reddit|pinterest|youtube|youtu\.be|twitter|t\.co$|x\.com$|threads|linkedin|whatsapp|telegram|line\.me|quora|bsky/]];
  const kind = inside ? "Inside the site" : from ? (KIND.find(([, r]) => r.test(from)) || ["Other website"])[0] : "Direct or unknown";
  const os = /iPhone|iPod/.test(ua) ? "iOS" : /iPad/.test(ua) || (/Macintosh/.test(ua) && N.maxTouchPoints > 1) ? "iPadOS" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS/.test(ua) ? "macOS" : /CrOS/.test(ua) ? "ChromeOS" : /Linux/.test(ua) ? "Linux" : "Other";
  const browser = (/FBAN|FBAV|Instagram|musical_ly|BytedanceWebview|TikTok|Line\//.test(ua) && "In-app browser") || (/Edg/.test(ua) && "Edge") || (/OPR|Opera/.test(ua) && "Opera") || (/SamsungBrowser/.test(ua) && "Samsung Internet") || (/Firefox|FxiOS/.test(ua) && "Firefox") || (/GSA\//.test(ua) && "Google app") || (/Chrome|CriOS/.test(ua) && "Chrome") || (/Safari/.test(ua) && "Safari") || "Other";
  const base = { token: D.t, distinct_id: view, page: D.page, page_type: D.type, topic: D.topic || undefined, language: D.lang, path: L.pathname, source_type: kind, source: inside ? undefined : from || "direct", from_page: inside ? ref.pathname : undefined,
    device: os === "iPadOS" || (os === "Android" && !/Mobile/.test(ua)) ? "Tablet" : os === "iOS" || os === "Android" ? "Phone" : "Computer", $os: os, $browser: browser, browser_language: N.language, screen_width: screen.width };
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) if (q.get(k)) base[k] = q.get(k).slice(0, 80);
  const send = (event, p) => { const body = new URLSearchParams({ data: JSON.stringify([{ event, properties: { ...base, ...p, time: Date.now(), $insert_id: id() } }]) }); try { fetch("https://api-js.mixpanel.com/track/?ip=1", { method: "POST", body, keepalive: true, credentials: "omit", referrerPolicy: "no-referrer" }).catch(() => {}); } catch (e) {} };

  let far = 0, secs = 0, since = 0, taps = 0, done = false; const main = document.getElementById("main");
  const look = () => { const r = main.getBoundingClientRect(); far = Math.max(far, Math.min(100, Math.max(0, Math.round(((innerHeight - r.top) / Math.max(1, r.height)) * 100)))); };
  const start = () => { send("page_viewed", { visit_start: !inside && nav === "navigate", opened_by: nav }); if (!document.hidden) since = Date.now(); look(); addEventListener("scroll", look, { passive: true }); };
  // reading time and depth, once, when the reader leaves the page or puts it in the background after at least 1 second
  const leave = () => { if (since) secs += (Date.now() - since) / 1000; since = 0; if (done || secs < 1) return; done = true; send("page_read", { seconds: Math.min(3600, Math.round(secs)), read_percent: far, taps }); };
  document.addEventListener("visibilitychange", () => { if (document.hidden) leave(); else since = Date.now(); }); addEventListener("pagehide", leave);

  const place = (e) => (e.closest(".bar") ? "iPhone banner" : e.closest("header") ? "Top of page" : e.closest("footer") ? "Footer" : e.closest(".pc") ? "Pressure card" : e.closest(".cta") ? "Box in the guide" : e.closest(".hero") ? "First screen" : "Text");
  addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]"), b = e.target.closest && e.target.closest("button"); if (!a && !b) return; taps++;
    if (b) { if (b.classList.contains("lights")) send("lights_changed", { to: document.documentElement.dataset.lights === "dim" ? "on" : "dim" }); else if (b.closest(".bar")) send("banner_closed"); return; }
    const u = new URL(a.href, L.href), lang = a.closest(".lang,.langs");
    if (u.hostname === "apps.apple.com") send("app_store_tapped", { place: place(a), seconds: Math.round(secs + (since ? (Date.now() - since) / 1000 : 0)), read_percent: far });
    else if (/\.pdf$/.test(u.pathname)) send("printable_opened", { printable: u.pathname.split("/").pop().replace(".pdf", ""), place: place(a) });
    else if (lang) send("language_changed", { to: a.hreflang });
    else if (u.protocol === "mailto:") send("contact_tapped");
    else if (u.origin === L.origin && u.pathname === L.pathname && u.hash) { if (a.closest(".toc")) send("contents_tapped", { section: decodeURIComponent(u.hash.slice(1)).slice(0, 80) }); }
    else if (u.origin !== L.origin) send("outside_link_opened", { website: u.hostname.replace(/^www\./, "") });
  }, true);
  document.querySelectorAll(".faq details").forEach((d, i) => d.addEventListener("toggle", () => { if (d.open) send("question_opened", { number: i + 1, question: d.querySelector("summary").textContent.trim().slice(0, 100) }); }));
  document.addEventListener("pressure", (e) => send("pressure_checked", { how: e.detail.how, result: e.detail.result })); // never which town
  if (document.prerendering) document.addEventListener("prerenderingchange", start, { once: true }); else start();
})();
