// The live pressure card of /barometric-pressure-today/. Same rule and same drawing as in the chat tool (chat-tool/card/view.js).
// A typed town is sent in the body of the request, never in an address, and is not counted or stored.
(() => {
  const API = document.currentScript.dataset.api, box = document.getElementById("card"), form = document.querySelector(".town"), D = box.dataset, NS = "http://www.w3.org/2000/svg";
  const el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k.filter((x) => x != null)); return e; };
  const s = (t, a, text) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (text) e.textContent = text; return e; };
  const time = (i, tz) => new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(new Date(i)).replace(":00", "").replace(/\u202f/g, " ");
  const date = (i, tz) => new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(i));
  const weekday = (d) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long" }).format(new Date(d + "T12:00:00Z")), signed = (n) => (n < 0 ? "\u2212" : "+") + Math.round(Math.abs(n)), inch = (h) => (h * 0.0295299830714).toFixed(2);
  const STORE = document.querySelector("header a.btn").href, count = (how, result) => document.dispatchEvent(new CustomEvent("pressure", { detail: { how, result } }));

  function chart(o, tz) {
    const W = 560, H = 124, p = o.hours.map((h) => h.pressure), last = p.length - 1, mid = (Math.max(...p) + Math.min(...p)) / 2, half = Math.max((Math.max(...p) - Math.min(...p)) / 2, 1.8);
    const x = (i) => 10 + (i * (W - 20)) / last, Y = p.map((v) => 62 - ((v - mid) / half) * 44), dx = (W - 20) / last;
    const slope = (i) => { if (!i || i === last) return 0; const a = Y[i] - Y[i - 1], b = Y[i + 1] - Y[i]; return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
    const line = (a, b) => { let d = `M${x(a)} ${Y[a]}`; for (let i = a; i < b; i++) d += `C${x(i) + dx / 3} ${Y[i] + slope(i) / 3} ${x(i + 1) - dx / 3} ${Y[i + 1] - slope(i + 1) / 3} ${x(i + 1)} ${Y[i + 1]}`; return d; };
    const at = (i) => o.hours.findIndex((h) => h.time === i), a = at(o.changeStarts), b = at(o.changeEnds), svg = s("svg", { viewBox: `0 0 ${W} ${H + 22}`, "aria-hidden": "true" }), moving = o.kind !== "steady" && a >= 0 && b > a;
    if (moving) svg.append(s("path", { d: `${line(a, b)}L${x(b)} ${H - 2}L${x(a)} ${H - 2}Z`, class: "fill" }));
    svg.append(s("path", { d: line(0, last), class: "line" })); if (moving) svg.append(s("path", { d: line(a, b), class: "line move" }));
    svg.append(s("circle", { cx: x(0), cy: Y[0], r: 6.5, class: moving && a === 0 ? "dot move" : "dot" }));
    const marks = [0]; for (const i of [...(moving ? [a, b] : []), last, Math.round(last / 2), 3, 9]) if (i >= 0 && i <= last && marks.every((m) => Math.abs(m - i) >= 3)) marks.push(i);
    for (const i of marks) svg.append(s("text", { x: Math.min(Math.max(x(i), 2), W - 2), y: H + 17, "text-anchor": i === 0 ? "start" : i === last ? "end" : "middle" }, i ? time(o.hours[i].time, tz) : "Now"));
    return svg;
  }

  function show(d, example) {
    const o = d.next12Hours, tz = d.place.timeZone, end = time(o.changeEnds, tz), start = time(o.changeStarts, tz), late = date(o.changeEnds, tz) !== date(o.hours[0].time, tz), word = o.kind === "drop" ? "drops" : "climbs";
    const title = o.kind === "steady" ? "Pressure holds steady" : `Pressure ${word} ${o.startsNow ? `until ${end}` : `after ${start}`}`;
    const days = d.days.map((x) => el("li", {}, el("b", { textContent: weekday(x.date) }), ...(x.kind === "steady" ? ["Steady"] : [`${x.kind === "drop" ? "Drops" : "Climbs"} ${Math.round(Math.abs(x.change))} hPa`, `${time(x.from, tz)} to ${time(x.to, tz)}`]).map((t) => el("span", { textContent: t }))));
    const list = el("ul", {}, ...days); list.style.setProperty("--days", days.length || 1);
    box.classList.remove("off");
    box.replaceChildren(
      el("div", { className: "pc-top" }, el("p", { textContent: example ? `Example: ${d.place.name}` : d.place.label.replace(", United States", "") }), el("h2", { textContent: title }), el("img", { src: o.kind === "drop" ? "/img/storm.webp" : "/img/calm-s.webp", alt: "" })),
      el("div", { className: "pc-in" },
        el("div", { className: "n" }, el("div", {}, el("b", { textContent: `${Math.round(o.pressureNow)} hPa` }), el("span", { textContent: `Now, ${inch(o.pressureNow)} inHg` })),
          o.kind === "steady" ? el("div", {}, el("b", { textContent: "Steady" }), el("span", { textContent: "next 12 hours" })) : el("div", { className: "move" }, el("b", { textContent: `${signed(o.change)} hPa` }), el("span", { textContent: `${o.startsNow ? "by" : `${start} to`} ${end}${late && (o.startsNow || date(o.changeStarts, tz) !== date(o.hours[0].time, tz)) ? " tomorrow" : ""}` }))),
        chart(o, tz), days.length ? list : null,
        el("a", { className: "app", href: STORE }, el("span", {}, el("b", { textContent: "See the pressure at your place every day" }), "MigraCue, the migraine diary for iPhone"), el("i", { textContent: "App Store" })),
        el("p", { className: "foot" }, el("span", { textContent: `Times in ${d.place.name}` }), d.sample ? el("span", { textContent: "Sample numbers" }) : el("a", { href: "#sources", textContent: "Data: MET Norway" }))));
    if (D.usual && !example && show.own) {
      const m = +date(o.hours[0].time, tz).slice(5, 7), [lo, hi] = D.usual.split(",")[m - 1].split("-").map(Number), p = Math.round(o.pressureNow), month = new Intl.DateTimeFormat("en-US", { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2026, m - 1, 15)));
      document.querySelector(".verdict").textContent = `${p} hPa is ${p < lo ? "low" : p > hi ? "high" : "normal"} for ${D.name} in ${month}. The usual range is ${lo} to ${hi} hPa, or ${inch(lo)} to ${inch(hi)} inHg.`;
      document.querySelectorAll("rect[data-m]").forEach((r) => r.setAttribute("class", +r.dataset.m === m ? "f-key" : "f-pale"));
    }
  }
  const off = (title, text) => { box.classList.add("off"); box.replaceChildren(el("div", { className: "pc-top" }, el("p", { textContent: "\u00a0" }), el("h2", { textContent: title }), el("img", { src: "/img/calm-s.webp", alt: "" })), el("div", { className: "pc-in" }, el("p", { textContent: text }))); };
  const get = async (path, body, again = true) => { const r = await fetch(API + path, { ...(body && { method: "POST", body: JSON.stringify(body) }), credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(15000) }); if (r.status === 503 && again) { await new Promise((k) => setTimeout(k, 1500)); return get(path, body, false); } if (!r.ok) throw Error(r.status === 404 ? "unknown" : r.status === 429 ? "busy" : "down"); return r.json(); };

  let asked = null, at = 0, turn = 0; // the last question, so that a page left open can ask again
  async function load(path, body, own) {
    const mine = ++turn, d = await get(path, body); if (mine !== turn) return null;
    show.own = own; asked = [path, body, own]; at = Date.now(); show(d, own && D.example); return d;
  }
  const first = () => load(`/outlook/${D.city}`, null, true).catch(() => { if (!asked) off("No answer right now", "The weather service is not answering. Please try again in a few minutes."); });
  first();
  document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - at > 15 * 60e3) asked ? load(...asked).catch(() => {}) : first(); });

  const note = form.querySelector(".say"), go = form.querySelector(".btn"), near = form.querySelector(".near");
  const MSG = { unknown: "We could not find that town. Check the spelling, try a larger town nearby, or add the state or country, such as Springfield, Illinois.", busy: "A lot of people are asking right now. Please try again in a minute.", down: "No answer from the weather service. Please try again in a few minutes." };
  async function ask(body, how) {
    note.textContent = "Checking\u2026"; go.disabled = true; if (near) near.disabled = true; box.setAttribute("aria-busy", "true");
    try {
      const d = await load("/outlook", body, false); if (!d) return;
      const o = d.next12Hours, w = o.kind === "steady" ? "holds steady for the next 12 hours" : `${o.kind === "drop" ? "drops" : "climbs"} by ${Math.round(Math.abs(o.change))} hPa ${o.startsNow ? "" : `after ${time(o.changeStarts, d.place.timeZone)} `}until ${time(o.changeEnds, d.place.timeZone)}`;
      note.textContent = `${d.place.label}: ${w}.${d.otherPlaces.length ? ` Did you mean ${d.otherPlaces.join("; ")}? Type it with its state or country.` : ""}`; count(how, "found");
      const r = box.getBoundingClientRect(); if (r.top > innerHeight - 160) box.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    } catch (e) { const k = MSG[e.message] ? e.message : "down"; note.textContent = MSG[k]; count(how, k); }
    finally { go.disabled = false; if (near) near.disabled = false; box.removeAttribute("aria-busy"); }
  }
  form.addEventListener("submit", (e) => { e.preventDefault(); const place = form.town.value.trim(); if (place) { form.town.blur(); ask({ place }, "typed"); } });
  if (near) { if (!navigator.geolocation) near.remove(); else near.onclick = () => { note.textContent = "Your browser asks you first\u2026"; const r = (n) => Math.round(n * 10) / 10; navigator.geolocation.getCurrentPosition((p) => ask({ lat: r(p.coords.latitude), lon: r(p.coords.longitude) }, "location"), () => { note.textContent = "Your browser did not share the location. Type your town instead."; }, { maximumAge: 6e5, timeout: 15000 }); }; }

  // the board: a line for each city, biggest drops first
  const ul = document.querySelector(".towns");
  const fill = () => get("/outlook/cities").then(({ cities }) => {
    const li = [...ul.children].map((e) => [e, cities[e.firstElementChild.dataset.k]]), rank = (c) => (!c ? 99 : c.kind === "drop" ? c.change : c.kind === "steady" ? 50 : 60 + c.change);
    li.sort((a, b) => rank(a[1]) - rank(b[1])).forEach(([e, c]) => { ul.append(e); const a = e.firstElementChild; a.querySelector("span")?.remove(); if (c) a.append(el("span", { className: c.kind, textContent: c.kind === "steady" ? "Steady" : `${c.kind === "drop" ? "Drops" : "Climbs"} ${Math.round(Math.abs(c.change))} hPa` })); });
  }).catch(() => {});
  if ("IntersectionObserver" in window) { const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); fill(); } }, { rootMargin: "500px" }); io.observe(ul); } else fill();
})();
