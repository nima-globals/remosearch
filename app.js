const KEY = {
  engine: "start_engine",
  sites: "start_sites_v1",
  notes: "start_notes_v1",
  todos: "start_todos_v1",
  showDone: "start_show_done",
  widgets: "start_widgets_v1",
  stats: "start_stats_v1",
};

const DEFAULT_SITES = [
  { id: crypto.randomUUID(), name: "Remotrol", url: "https://remotrol.com", tint: "#7C3AED" },
  { id: crypto.randomUUID(), name: "GitHub", url: "https://github.com", tint: "#111827" },
  { id: crypto.randomUUID(), name: "YouTube", url: "https://youtube.com", tint: "#EF4444" },
  { id: crypto.randomUUID(), name: "Google", url: "https://google.com", tint: "#22C55E" },
  { id: crypto.randomUUID(), name: "Gmail", url: "https://mail.google.com", tint: "#60A5FA" },
  { id: crypto.randomUUID(), name: "ChatGPT", url: "https://chat.openai.com", tint: "#10A37F" },
  { id: crypto.randomUUID(), name: "Vercel", url: "https://vercel.com", tint: "#000000" },
  { id: crypto.randomUUID(), name: "NPM", url: "https://npmjs.com", tint: "#CB3837" },
];

const ENGINES = [
  {
    key: "Google",
    icon: "google.svg",
    label: "Google",
    build: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`,
  },
  {
    key: "DuckDuckGo",
    icon: "duckduckgo.svg",
    label: "DuckDuckGo",
    build: (q) => `https://duckduckgo.com/?q=${encodeURIComponent(q)}`,
  },
  {
    key: "Bing",
    icon: "bing.svg",
    label: "Bing",
    build: (q) => `https://www.bing.com/search?q=${encodeURIComponent(q)}`,
  },
  {
    key: "GitHub",
    icon: "github.svg",
    label: "GitHub",
    build: (q) => `https://github.com/search?q=${encodeURIComponent(q)}`,
  },
  {
    key: "NPM",
    icon: "npm.svg",
    label: "NPM",
    build: (q) => `https://www.npmjs.com/search?q=${encodeURIComponent(q)}`,
  },
  {
    key: "ZareBin",
    icon: "zarebin.png",
    label: "ذره‌بین",
    build: (q) => `https://zarebin.ir/search?q=${encodeURIComponent(q)}`,
  },
];

const WORLD_CLOCKS = [
  { city: "تهران", tz: "Asia/Tehran", flag: "🇮🇷" },
  { city: "UTC", tz: "UTC", flag: "🌐" },
  { city: "New York", tz: "America/New_York", flag: "🇺🇸" },
  { city: "London", tz: "Europe/London", flag: "🇬🇧" },
  { city: "Berlin", tz: "Europe/Berlin", flag: "🇩🇪" },
  { city: "Dubai", tz: "Asia/Dubai", flag: "🇦🇪" },
  { city: "Singapore", tz: "Asia/Singapore", flag: "🇸🇬" },
  { city: "Tokyo", tz: "Asia/Tokyo", flag: "🇯🇵" },
];

const QUICK_LINKS = [
  { name: "MDN", url: "https://developer.mozilla.org", icon: "📘" },
  { name: "DevDocs", url: "https://devdocs.io", icon: "📚" },
  { name: "CanIUse", url: "https://caniuse.com", icon: "🌐" },
  { name: "regex101", url: "https://regex101.com", icon: "🔍" },
  { name: "npm", url: "https://npmjs.com", icon: "📦" },
  { name: "Bundlephobia", url: "https://bundlephobia.com", icon: "⚖️" },
  { name: "TS Play", url: "https://www.typescriptlang.org/play", icon: "🔷" },
  { name: "JSON Lint", url: "https://jsonlint.com", icon: "{}" },
  { name: "JWT.io", url: "https://jwt.io", icon: "🔑" },
  { name: "Excalidraw", url: "https://excalidraw.com", icon: "✏️" },
  { name: "Ray.so", url: "https://ray.so", icon: "✨" },
  { name: "GitHub", url: "https://github.com", icon: "🐙" },
  { name: "CSS Grid", url: "https://grid.layoutit.com", icon: "⬛" },
  { name: "web.dev", url: "https://web.dev", icon: "💡" },
  { name: "Stack", url: "https://stackoverflow.com", icon: "🧱" },
  { name: "HN", url: "https://news.ycombinator.com", icon: "🔶" },
  { name: "CodePen", url: "https://codepen.io", icon: "✒️" },
  { name: "TLDraw", url: "https://www.tldraw.com", icon: "🖊️" },
];

const DEFAULT_WIDGETS = {
  notes: true,
  worldclock: true,
  todo: true,
  devtools: true,
  dockpanel: true,
  quicklinks: true,
};
const DEFAULT_STATS = { time: true, date: true, ping: true, ip: true };

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}
function save(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function formatPersianDate(d, tz = "Asia/Tehran") {
  const parts = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    timeZone: tz,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).formatToParts(d);
  const { weekday, day, month, year } = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return weekday + "، " + day + " " + month + " " + year;
}
function formatGregorianDate(d, tz = "Asia/Tehran") {
  return new Intl.DateTimeFormat("fa-IR-u-ca-gregory", {
    timeZone: tz,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(d);
}
function formatTime(d, tz) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(d);
}
function formatTimeShort(d, tz) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(d);
}
function formatDateShort(d, tz) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(d);
}
function isProbablyUrl(s) {
  const t = s.trim();
  if (!t) return false;
  if (/^https?:\/\//i.test(t)) return true;
  if (/^[\w-]+\.[\w.-]+(\/.*)?$/i.test(t)) return true;
  return false;
}
function normalizeUrl(s) {
  const t = s.trim();
  return /^https?:\/\//i.test(t) ? t : `https://${t}`;
}
function domainFromUrl(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url.replace(/^https?:\/\//i, "").split("/")[0];
  }
}

function copyText(text) {
  navigator.clipboard?.writeText(text).catch(() => {});
}
function flashCopied(el) {
  el.classList.add("copied");
  setTimeout(() => el.classList.remove("copied"), 1000);
}

function simpleIconSlug(domain) {
  const d = domain.toLowerCase().replace(/^www\./, "");
  const parts = d.split(".");
  let base = parts.length >= 2 ? parts[parts.length - 2] : parts[0];
  const aliases = {
    googleusercontent: "google",
    ytimg: "youtube",
    googleapis: "google",
    gstatic: "google",
    t: "twitter",
    x: "twitter",
    fbcdn: "facebook",
    fb: "facebook",
  };
  if (aliases[base]) base = aliases[base];
  return base.replace(/[^a-z0-9]+/g, "");
}

function iconCandidates(url) {
  const domain = domainFromUrl(url);
  const local = {
    "github.com": "github",
    "mail.google.com": "gmail",
    "google.com": "google",
    "chat.openai.com": "openai",
    "chatgpt.com": "openai",
    "vercel.com": "vercel",
    "npmjs.com": "npm",
    "youtube.com": "youtube",
    "remotrol.com": "logo",
  }[domain.replace(/^www\./, "")];
  if (local) return ["./assets/" + local + ".svg"];
  const origin = `https://${domain}`;
  const slug = simpleIconSlug(domain);
  const encD = encodeURIComponent(domain);
  return [
    `${origin}/favicon.png`,
    `${origin}/favicon.ico`,
    `https://www.google.com/s2/favicons?domain=${encD}&sz=64`,
    `https://www.google.com/s2/favicons?domain=${encD}&sz=32`,
    `https://icons.duckduckgo.com/ip3/${domain}.ico`,
    `https://icon.horse/icon/${domain}`,
    `https://favicon.yandex.net/favicon/${domain}`,
    `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${encodeURIComponent(origin)}&size=64`,
    `${origin}/apple-touch-icon.png`,
    `${origin}/apple-touch-icon-precomposed.png`,
    `${origin}/favicon-96x96.png`,
    `${origin}/favicon-32x32.png`,
    `${origin}/favicon-16x16.png`,
    `https://logo.clearbit.com/${domain}`,
    `https://cdn.simpleicons.org/${slug}`,
    `https://cdn.simpleicons.org/${slug}/ffffff`,
  ];
}

function tryLoadImage(src, minPx = 8, ms = 5000) {
  return new Promise((res) => {
    const t = setTimeout(() => {
      probe.removeAttribute("src");
      res(false);
    }, ms);
    const probe = new Image();
    probe.referrerPolicy = "no-referrer";
    probe.onload = () => {
      clearTimeout(t);
      res(probe.naturalWidth >= minPx && probe.naturalHeight >= minPx);
    };
    probe.onerror = () => {
      clearTimeout(t);
      res(false);
    };
    probe.src = src;
  });
}

async function loadIconWithFallback(img, url, parentEl) {
  if (parentEl) parentEl.classList.add("noIcon");
  img.classList.add("isPlaceholder");
  img.style.opacity = "0";
  const sources = iconCandidates(url);
  if (!sources[0].startsWith("./") && document.readyState !== "complete") {
    await new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));
  }
  for (const src of sources) {
    const ok = await tryLoadImage(src, 8, 5000);
    if (ok) {
      img.src = src;
      img.classList.remove("isPlaceholder");
      if (parentEl) parentEl.classList.remove("noIcon");
      img.style.transition = "opacity 0.25s ease";
      img.style.opacity = "1";
      return;
    }
  }
  img.classList.add("isPlaceholder");
  img.style.opacity = "0";
  if (parentEl) parentEl.classList.add("noIcon");
}

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

const greetEl = $("#greet");
const timeIR = $("#timeIR");
const timeUTC = $("#timeUTC");
const dateShamsi = $("#dateShamsi");
const dateGreg = $("#dateGreg");
const ipVal = $("#ipVal");
const ipCountry = $("#ipCountry");
const pingIR = $("#pingIR");
const pingGoogle = $("#pingGoogle");

const searchForm = $("#searchForm");
const searchInput = $("#searchInput");
const engineBtn = $("#engineBtn");

const notesList = $("#notesList");
const noteForm = $("#noteForm");
const noteInput = $("#noteInput");
const clearNotesBtn = $("#clearNotesBtn");
const exportNotesBtn = $("#exportNotesBtn");
const importNotesFile = $("#importNotesFile");

const todoList = $("#todoList");
const todoForm = $("#todoForm");
const todoInput = $("#todoInput");
const todoCount = $("#todoCount");
const clearDoneBtn = $("#clearDoneBtn");
const toggleDoneBtn = $("#toggleDoneBtn");

const dockEl = $("#dock");
const sitesListEl = $("#sitesList");
const addSiteBtn = $("#addSiteBtn");
const resetSitesBtn = $("#resetSitesBtn");

const modalWrap = $("#modalWrap");
const modalClose = $("#modalClose");
const siteForm = $("#siteForm");
const siteId = $("#siteId");
const siteName = $("#siteName");
const siteUrl = $("#siteUrl");
const siteTint = $("#siteTint");
const siteCancel = $("#siteCancel");

const settingsBtn = $("#settingsBtn");
const settingsWrap = $("#settingsWrap");
const settingsClose = $("#settingsClose");

const clockGrid = $("#clockGrid");
const quickGrid = $("#quickGrid");
const sysGrid = $("#sysGrid");

let engine = load(KEY.engine, "Google");
let sites = load(KEY.sites, null);
let notes = load(KEY.notes, []);
let todos = load(KEY.todos, []);
let showDone = load(KEY.showDone, true);
let widgets = load(KEY.widgets, DEFAULT_WIDGETS);
let stats = load(KEY.stats, DEFAULT_STATS);

widgets = Object.assign({ ...DEFAULT_WIDGETS }, widgets);
stats = Object.assign({ ...DEFAULT_STATS }, stats);

setInterval(() => {
  if ($("#pane-status").matches(".active") && $("#panel").open && stats.ping) tickPings();
}, 30000);

function applyWidgets() {
  $$("[data-open]").forEach((b) => (b.hidden = !widgets[b.dataset.open]));
  $(".toolbar").hidden = !Object.values(widgets).some(Boolean);
}
function applyStats() {
  $("#statusBtn").hidden = !Object.keys(DEFAULT_STATS).some((k) => stats[k]);
  $$(".statGroup").forEach((g) => {
    const k = g.dataset.stat;
    g.classList.toggle("hidden", !stats[k]);
  });
}

settingsBtn.onclick = () => settingsWrap.showModal();
settingsClose.onclick = () => settingsWrap.close();

function syncSettingsUI() {
  $$("[data-widget]").forEach((cb) => {
    cb.checked = !!widgets[cb.dataset.widget];
  });
  $$("input[data-stat]").forEach((cb) => {
    cb.checked = !!stats[cb.dataset.stat];
  });
}

$$("[data-widget]").forEach((cb) => {
  cb.addEventListener("change", () => {
    widgets[cb.dataset.widget] = cb.checked;
    save(KEY.widgets, widgets);
    applyWidgets();
  });
});

$$("input[data-stat]").forEach((cb) => {
  cb.addEventListener("change", () => {
    stats[cb.dataset.stat] = cb.checked;
    save(KEY.stats, stats);
    applyStats();
  });
});

function updateGreeting() {
  const h = Number(formatTimeShort(new Date(), "Asia/Tehran").slice(0, 2));
  greetEl.textContent = h < 5 ? "شب بخیر" : h < 12 ? "صبح بخیر" : h < 18 ? "روز بخیر" : "عصر بخیر";
}
function tick() {
  const now = new Date();
  updateGreeting();
  $("#clock").textContent = formatTimeShort(now, "Asia/Tehran");
  $("#today").textContent = formatPersianDate(now);
  $("#english").textContent = now.toLocaleDateString("en-GB", {
    timeZone: "Asia/Tehran",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  timeIR.textContent = formatTime(now, "Asia/Tehran");
  timeUTC.textContent = formatTime(now, "UTC");
  dateShamsi.textContent = formatPersianDate(now, "Asia/Tehran");
  dateGreg.textContent = formatGregorianDate(now, "Asia/Tehran");
  updateClocks(now);
  updateEpochNow(now);
}
updateGreeting();
tick();
setInterval(tick, 1000);

async function fetchIP() {
  const apis = [
    async () => {
      const r = await fetch("https://freeipapi.com/api/json", { cache: "no-store" });
      const d = await r.json();
      if (!d.ipAddress) throw 0;
      return { ip: d.ipAddress, country: d.countryName || d.countryCode || "" };
    },
    async () => {
      const r = await fetch("https://ipwho.is/", { cache: "no-store" });
      const d = await r.json();
      if (!d.ip || d.success === false) throw 0;
      return { ip: d.ip, country: d.country || d.country_code || "" };
    },
    async () => {
      const r = await fetch("https://ipapi.co/json/", { cache: "no-store" });
      const d = await r.json();
      if (!d.ip || d.error) throw 0;
      return { ip: d.ip, country: d.country_name || d.country || "" };
    },
    async () => {
      const r = await fetch("https://api.ipify.org?format=json", { cache: "no-store" });
      const d = await r.json();
      return { ip: d.ip || "", country: "" };
    },
  ];
  for (const api of apis) {
    try {
      const { ip, country } = await api();
      if (ip) {
        ipVal.textContent = ip;
        ipCountry.textContent = country || "—";
        return;
      }
    } catch {}
  }
  ipVal.textContent = "offline";
  ipCountry.textContent = "—";
}

async function pingUrl(url, ms = 2500) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms);
  const t0 = performance.now();
  try {
    await fetch(url, { method: "GET", mode: "no-cors", cache: "no-store", signal: c.signal });
    const dt = Math.round(performance.now() - t0);
    clearTimeout(t);
    return { ok: true, ms: dt };
  } catch {
    clearTimeout(t);
    return { ok: false, ms: null };
  }
}
function setPing(el, res) {
  if (!el) return;
  if (res.ok) {
    el.textContent = `${res.ms}ms`;
    el.className = "statValue mono ok";
  } else {
    el.textContent = "—";
    el.className = "statValue mono bad";
  }
}
async function tickPings() {
  const irTargets = ["https://iran.ir/favicon.ico", "https://iran.ir/", "https://www.iran.ir/"];
  let ir = { ok: false, ms: null };
  for (const u of irTargets) {
    ir = await pingUrl(u);
    if (ir.ok) break;
  }
  const gg = await pingUrl("https://www.google.com/generate_204");
  setPing(pingIR, ir);
  setPing(pingGoogle, gg);
}

function getEngine() {
  return ENGINES.find((e) => e.key === engine) || ENGINES[0];
}
const engineMenu = $("#engines");
const chevron = $("#engineBtn svg");
function engineContent(entry) {
  const logo = document.createElement("img");
  logo.src = "./assets/" + entry.icon;
  logo.alt = "";
  return [logo, entry.label];
}
function syncEngineUI() {
  const selected = getEngine();
  engineBtn.replaceChildren(...engineContent(selected), chevron);
  engineBtn.setAttribute("aria-label", "تغییر موتور جستجو، " + selected.label);
  save(KEY.engine, selected.key);
  for (const b of engineMenu.children) {
    const active = b.value === selected.key;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  }
}
function showEngines(open) {
  engineMenu.hidden = !open;
  engineBtn.setAttribute("aria-expanded", String(open));
}
for (const e of ENGINES) {
  const b = document.createElement("button");
  b.type = "button";
  b.value = e.key;
  b.append(...engineContent(e));
  b.onclick = () => {
    engine = e.key;
    syncEngineUI();
    showEngines(false);
    searchInput.focus();
  };
  engineMenu.append(b);
}
syncEngineUI();
engineBtn.onclick = () => showEngines(engineMenu.hidden);
document.addEventListener("click", (e) => {
  if (!engineBtn.contains(e.target)) showEngines(false);
});
searchForm.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const q = searchInput.value.trim();
  if (!q) return;
  const cmd = q.match(/^\/(note|todo|yt|tr)\s+(.+)$/i);
  if (cmd) {
    const [, key, value] = cmd;
    const action = key.toLowerCase();
    if (action === "yt" || action === "tr") {
      location.href =
        (action === "yt"
          ? "https://www.youtube.com/results?search_query="
          : "https://translate.google.com/?sl=auto&tl=fa&text=") + encodeURIComponent(value);
      return;
    }
    const pane = action === "note" ? "notes" : "todo";
    if (!widgets[pane]) {
      settingsWrap.showModal();
      return;
    }
    (pane === "notes" ? addNote : addTodo)(value);
    searchInput.value = "";
    openPanel(pane);
    return;
  }
  const m = q.match(/^(\w+)\s+(.+)$/);
  if (m) {
    const kmap = {
      z: "ZareBin",
      g: "Google",
      google: "Google",
      ddg: "DuckDuckGo",
      duck: "DuckDuckGo",
      bing: "Bing",
      gh: "GitHub",
      github: "GitHub",
      npm: "NPM",
    };
    if (kmap[m[1].toLowerCase()]) {
      const e = ENGINES.find((x) => x.key === kmap[m[1].toLowerCase()]) || getEngine();
      window.location.href = isProbablyUrl(m[2]) ? normalizeUrl(m[2]) : e.build(m[2]);
      return;
    }
  }
  const e = getEngine();
  window.location.href = isProbablyUrl(q) ? normalizeUrl(q) : e.build(q);
});

function renderNotes() {
  notesList.innerHTML = "";
  if (!notes.length) {
    notesList.innerHTML = `<div class="muted small">نوتی نیست.</div>`;
    return;
  }
  for (const n of notes) {
    const card = document.createElement("div");
    card.className = "card";
    const grow = document.createElement("div");
    grow.className = "grow";
    const head = document.createElement("div");
    head.className = "titleRow";
    const ts = document.createElement("div");
    ts.className = "mono muted small";
    ts.textContent = new Date(n.createdAt || Date.now()).toLocaleString("fa-IR", {
      dateStyle: "short",
      timeStyle: "short",
    });
    const acts = document.createElement("div");
    acts.className = "actions";
    const eb = document.createElement("button");
    eb.className = "iconBtn";
    eb.type = "button";
    eb.textContent = "✎";
    eb.onclick = () => editNote(n.id);
    const db = document.createElement("button");
    db.className = "iconBtn";
    db.type = "button";
    db.textContent = "🗑";
    db.onclick = () => deleteNote(n.id);
    acts.append(eb, db);
    head.append(ts, acts);
    const txt = document.createElement("div");
    txt.className = "text";
    txt.textContent = n.text;
    grow.append(head, txt);
    card.append(grow);
    notesList.append(card);
  }
}
function addNote(t) {
  if (!t.trim()) return;
  notes.unshift({ id: crypto.randomUUID(), text: t.trim(), createdAt: Date.now() });
  save(KEY.notes, notes);
  renderNotes();
}
function editNote(id) {
  const n = notes.find((x) => x.id === id);
  if (!n) return;
  const v = prompt("ویرایش نوت:", n.text);
  if (v === null) return;
  n.text = v.trim();
  save(KEY.notes, notes);
  renderNotes();
}
function deleteNote(id) {
  notes = notes.filter((x) => x.id !== id);
  save(KEY.notes, notes);
  renderNotes();
}
noteForm.addEventListener("submit", (ev) => {
  ev.preventDefault();
  addNote(noteInput.value);
  noteInput.value = "";
});
clearNotesBtn.addEventListener("click", () => {
  if (!notes.length) return;
  if (confirm("همه نوت‌ها پاک بشن؟")) {
    notes = [];
    save(KEY.notes, notes);
    renderNotes();
  }
});
exportNotesBtn.addEventListener("click", () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(notes, null, 2)], { type: "application/json" }));
  a.download = "notes.json";
  a.click();
});
importNotesFile.addEventListener("change", async (ev) => {
  const f = ev.target.files?.[0];
  if (!f) return;
  try {
    const arr = JSON.parse(await f.text());
    if (!Array.isArray(arr)) throw 0;
    notes = arr
      .filter((x) => x && typeof x.text === "string")
      .map((x) => ({ id: x.id || crypto.randomUUID(), text: x.text, createdAt: x.createdAt || Date.now() }));
    save(KEY.notes, notes);
    renderNotes();
  } catch {
    alert("فایل JSON معتبر نیست.");
  } finally {
    importNotesFile.value = "";
  }
});

function renderTodos() {
  todoList.innerHTML = "";
  todoCount.textContent = todos.length;
  const visible = todos.filter((t) => (showDone ? true : !t.done));
  if (!visible.length) {
    todoList.innerHTML = `<div class="muted small">چیزی اینجا نیست.</div>`;
    return;
  }
  for (const t of visible) {
    const card = document.createElement("div");
    card.className = "card";
    const chk = document.createElement("button");
    chk.setAttribute("aria-label", t.text);
    chk.setAttribute("aria-pressed", t.done);
    chk.className = "check" + (t.done ? " done" : "");
    chk.textContent = t.done ? "✓" : "";
    chk.onclick = () => toggleTodo(t.id);
    const grow = document.createElement("div");
    grow.className = "grow";
    const head = document.createElement("div");
    head.className = "titleRow";
    const txt = document.createElement("div");
    txt.className = "text";
    txt.textContent = t.text;
    const acts = document.createElement("div");
    acts.className = "actions";
    const eb = document.createElement("button");
    eb.className = "iconBtn";
    eb.type = "button";
    eb.textContent = "✎";
    eb.onclick = () => editTodo(t.id);
    const db = document.createElement("button");
    db.className = "iconBtn";
    db.type = "button";
    db.textContent = "🗑";
    db.onclick = () => deleteTodo(t.id);
    acts.append(eb, db);
    head.append(txt, acts);
    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = new Date(t.createdAt || Date.now()).toLocaleString("fa-IR", {
      dateStyle: "short",
      timeStyle: "short",
    });
    grow.append(head, meta);
    card.append(chk, grow);
    todoList.append(card);
  }
}
function addTodo(t) {
  if (!t.trim()) return;
  todos.unshift({ id: crypto.randomUUID(), text: t.trim(), done: false, createdAt: Date.now() });
  save(KEY.todos, todos);
  renderTodos();
}
function toggleTodo(id) {
  const t = todos.find((x) => x.id === id);
  if (!t) return;
  t.done = !t.done;
  save(KEY.todos, todos);
  renderTodos();
}
function editTodo(id) {
  const t = todos.find((x) => x.id === id);
  if (!t) return;
  const v = prompt("ویرایش:", t.text);
  if (v === null) return;
  t.text = v.trim();
  save(KEY.todos, todos);
  renderTodos();
}
function deleteTodo(id) {
  todos = todos.filter((x) => x.id !== id);
  save(KEY.todos, todos);
  renderTodos();
}
todoForm.addEventListener("submit", (ev) => {
  ev.preventDefault();
  addTodo(todoInput.value);
  todoInput.value = "";
});
clearDoneBtn.addEventListener("click", () => {
  const b = todos.length;
  todos = todos.filter((x) => !x.done);
  if (todos.length !== b) {
    save(KEY.todos, todos);
    renderTodos();
  }
});
toggleDoneBtn.addEventListener("click", () => {
  showDone = !showDone;
  save(KEY.showDone, showDone);
  renderTodos();
});

function renderClockGrid() {
  clockGrid.innerHTML = "";
  for (const c of WORLD_CLOCKS) {
    const row = document.createElement("div");
    row.className = "clockCard";
    const left = document.createElement("div");
    const city = document.createElement("div");
    city.className = "clockCity";
    city.textContent = `${c.flag} ${c.city}`;
    left.append(city);
    const right = document.createElement("div");
    right.className = "clockRight";
    const time = document.createElement("div");
    time.className = "clockTime";
    time.dataset.tz = c.tz;
    const date = document.createElement("div");
    date.className = "clockDate";
    date.dataset.tzd = c.tz;
    right.append(time, date);
    row.append(left, right);
    clockGrid.append(row);
  }
}
function updateClocks(now) {
  $$("[data-tz]").forEach((el) => {
    el.textContent = formatTimeShort(now, el.dataset.tz);
  });
  $$("[data-tzd]").forEach((el) => {
    el.textContent = formatDateShort(now, el.dataset.tzd);
  });
}

function renderQuickLinks() {
  quickGrid.innerHTML = "";
  for (const l of QUICK_LINKS) {
    const a = document.createElement("a");
    a.className = "quickLink";
    a.href = l.url;
    a.target = "_blank";
    a.rel = "noopener";
    const ic = document.createElement("span");
    ic.className = "ql-icon";
    ic.textContent = l.icon;
    const nm = document.createElement("span");
    nm.className = "ql-name";
    nm.textContent = l.name;
    a.append(ic, nm);
    quickGrid.append(a);
  }
}

function updateEpochNow(now) {
  const el = $("#epochNow");
  if (el) el.textContent = Math.floor(now.getTime() / 1000).toString();
}

$("#epochNow")?.addEventListener("click", () => {
  copyText($("#epochNow").textContent);
  flashCopied($("#epochNow"));
});

$("#epochConvertBtn")?.addEventListener("click", () => {
  const v = $("#epochIn").value.trim();
  const res = $("#epochResult");
  if (!v) {
    res.textContent = "";
    return;
  }
  let d;
  if (/^\d{9,13}$/.test(v)) {
    const ms = v.length === 13 ? parseInt(v) : parseInt(v) * 1000;
    d = new Date(ms);
  } else {
    d = new Date(v);
  }
  if (isNaN(d)) {
    res.textContent = "❌ تاریخ معتبر نیست";
    return;
  }
  const unix = Math.floor(d.getTime() / 1000);
  res.textContent = `Unix:  ${unix}\nMS:    ${d.getTime()}\nUTC:   ${d.toUTCString()}\nIR:    ${d.toLocaleString("fa-IR", { timeZone: "Asia/Tehran" })}\nISO:   ${d.toISOString()}`;
});
$("#epochResult")?.addEventListener("click", () => {
  copyText($("#epochResult").textContent);
  flashCopied($("#epochResult"));
});

function b64Encode(s) {
  try {
    return btoa(unescape(encodeURIComponent(s)));
  } catch (e) {
    return "❌ " + e.message;
  }
}
function b64Decode(s) {
  try {
    return decodeURIComponent(escape(atob(s)));
  } catch (e) {
    return "❌ " + e.message;
  }
}
$("#b64EncBtn")?.addEventListener("click", () => {
  const v = $("#b64Input").value;
  const r = $("#b64Result");
  r.textContent = b64Encode(v);
});
$("#b64DecBtn")?.addEventListener("click", () => {
  const v = $("#b64Input").value;
  const r = $("#b64Result");
  r.textContent = b64Decode(v.trim());
});
$("#b64Result")?.addEventListener("click", () => {
  copyText($("#b64Result").textContent);
  flashCopied($("#b64Result"));
});

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16),
    g = parseInt(hex.slice(3, 5), 16),
    b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}
function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const mx = Math.max(r, g, b),
    mn = Math.min(r, g, b);
  let h,
    s,
    l = (mx + mn) / 2;
  if (mx === mn) {
    h = s = 0;
  } else {
    const d = mx - mn;
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    switch (mx) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      default:
        h = ((r - g) / d + 4) / 6;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function updateColor(hex) {
  const picker = $("#colorPicker");
  const hexIn = $("#colorHexIn");
  const res = $("#colorResult");
  if (!hex.match(/^#[0-9a-f]{6}$/i)) return;
  picker.value = hex;
  hexIn.value = hex;
  const { r, g, b } = hexToRgb(hex);
  const { h, s, l } = rgbToHsl(r, g, b);
  const swatch = `<span class="colorSwatch" style="background:${hex}"></span>`;
  res.innerHTML = `${swatch}<br>HEX: ${hex.toUpperCase()}<br>RGB: rgb(${r}, ${g}, ${b})<br>HSL: hsl(${h}, ${s}%, ${l}%)<br>R:${r} G:${g} B:${b}`;
}
updateColor("#06ffa5");

$("#colorPicker")?.addEventListener("input", (e) => updateColor(e.target.value));
$("#colorHexIn")?.addEventListener("input", (e) => {
  const v = e.target.value;
  if (v.match(/^#[0-9a-f]{6}$/i)) updateColor(v);
});
$("#colorResult")?.addEventListener("click", () => {
  copyText($("#colorHexIn").value);
  flashCopied($("#colorResult"));
});

function decodeJWT(token) {
  try {
    const parts = token.split(".");
    if (parts.length < 2) throw new Error("فرمت JWT معتبر نیست");
    const decode = (s) =>
      JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/")))));
    const header = decode(parts[0]);
    const payload = decode(parts[1]);
    const now = Math.floor(Date.now() / 1000);
    const expInfo = payload.exp
      ? payload.exp > now
        ? `✅ Valid (${Math.floor((payload.exp - now) / 60)}m left)`
        : `❌ Expired ${Math.floor((now - payload.exp) / 60)}m ago`
      : "no exp";
    return `── Header ──\n${JSON.stringify(header, null, 2)}\n\n── Payload ──\n${JSON.stringify(payload, null, 2)}\n\n── Status ──\n${expInfo}`;
  } catch (e) {
    return "❌ " + e.message;
  }
}
$("#jwtDecBtn")?.addEventListener("click", () => {
  const v = $("#jwtInput").value.trim();
  const r = $("#jwtResult");
  r.textContent = v ? decodeJWT(v) : "";
});
$("#jwtResult")?.addEventListener("click", () => {
  copyText($("#jwtResult").textContent);
  flashCopied($("#jwtResult"));
});

$("#urlEncBtn")?.addEventListener("click", () => {
  const v = $("#urlEncInput").value;
  $("#urlEncResult").textContent = encodeURIComponent(v);
});
$("#urlDecBtn")?.addEventListener("click", () => {
  try {
    $("#urlEncResult").textContent = decodeURIComponent($("#urlEncInput").value);
  } catch (e) {
    $("#urlEncResult").textContent = "❌ " + e.message;
  }
});
$("#urlEncResult")?.addEventListener("click", () => {
  copyText($("#urlEncResult").textContent);
  flashCopied($("#urlEncResult"));
});

function renderSysInfo() {
  if (!sysGrid) return;
  const nav = navigator;
  const items = [
    [
      "Browser",
      nav.userAgent.match(/(Chrome|Firefox|Safari|Edge|Opera)\/[\d.]+/)?.[0] || nav.userAgent.slice(0, 30),
    ],
    ["Platform", nav.platform || nav.userAgentData?.platform || "—"],
    ["Screen", `${screen.width}×${screen.height}`],
    ["Viewport", `${window.innerWidth}×${window.innerHeight}`],
    ["DPR", window.devicePixelRatio + "x"],
    ["Timezone", Intl.DateTimeFormat().resolvedOptions().timeZone],
    ["Language", nav.language],
    ["CPU", (nav.hardwareConcurrency || "?") + "-core"],
    ["Memory", nav.deviceMemory ? nav.deviceMemory + "GB" : "—"],
    ["Online", nav.onLine ? "✅ Online" : "❌ Offline"],
    ["Cookies", nav.cookieEnabled ? "on" : "off"],
    ["Touch", "ontouchstart" in window ? "✅" : "❌"],
  ];
  sysGrid.innerHTML = "";
  for (const [k, v] of items) {
    const el = document.createElement("div");
    el.className = "sysItem";
    el.innerHTML = `<span class="sysKey">${k}</span><span class="sysVal" title="${v}">${v}</span>`;
    sysGrid.append(el);
  }
}

function saveSites() {
  save(KEY.sites, sites);
}
function openSite(url) {
  window.location.href = url;
}

function renderDock() {
  dockEl.innerHTML = "";
  const add = document.createElement("button");
  add.className = "dockItem add";
  add.title = "افزودن سایت";
  add.innerHTML = '<span aria-hidden="true">+</span><div class="dockTooltip">افزودن</div>';
  add.onclick = () => openModal(null);
  for (const s of sites) {
    const item = document.createElement("button");
    item.className = "dockItem";
    item.type = "button";
    item.style.setProperty("--tint", s.tint || "#2652ad");
    item.title = s.name || s.url;
    item.addEventListener("click", () => openSite(s.url));
    const img = document.createElement("img");
    img.className = "dockImg isPlaceholder";
    img.alt = s.name || "site";
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.dataset.url = s.url;
    img.style.opacity = "0";
    const letter = document.createElement("span");
    letter.className = "letterAvatar";
    letter.textContent = (s.name || "?").trim().slice(0, 1).toUpperCase();
    item.classList.add("noIcon");
    const tip = document.createElement("div");
    tip.className = "dockTooltip";
    tip.textContent = s.name || s.url;
    const tile = document.createElement("span");
    tile.append(img, letter);
    item.append(tile, tip);
    dockEl.append(item);
    loadIconWithFallback(img, s.url, item);
  }
  dockEl.append(add);
}

function renderSitesList() {
  sitesListEl.innerHTML = "";
  if (!sites.length) {
    sitesListEl.innerHTML = `<div class="muted small">Dock خالیه.</div>`;
    return;
  }
  for (const s of sites) {
    const card = document.createElement("div");
    card.className = "siteCard";
    card.title = "باز کردن";
    card.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      openSite(s.url);
    });
    const badge = document.createElement("div");
    badge.className = "siteBadge";
    const img = document.createElement("img");
    img.alt = s.name || "site";
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.dataset.url = s.url;
    img.style.opacity = "0";
    const letter = document.createElement("span");
    letter.className = "letterAvatar";
    letter.textContent = (s.name || "?").trim().slice(0, 1).toUpperCase();
    badge.classList.add("noIcon");
    badge.append(img, letter);
    const main = document.createElement("div");
    main.className = "siteMain";
    const nm = document.createElement("div");
    nm.className = "siteName";
    nm.textContent = s.name;
    const ur = document.createElement("div");
    ur.className = "siteUrl";
    ur.textContent = s.url;
    main.append(nm, ur);
    const acts = document.createElement("div");
    acts.className = "siteActions";

    const ob = document.createElement("button");
    ob.className = "iconBtn miniIcon";
    ob.type = "button";
    ob.title = "باز کردن";
    ob.textContent = "↗";
    ob.onclick = (e) => {
      e.stopPropagation();
      openSite(s.url);
    };
    const eb = document.createElement("button");
    eb.className = "iconBtn miniIcon";
    eb.type = "button";
    eb.title = "ویرایش";
    eb.textContent = "✎";
    eb.onclick = (e) => {
      e.stopPropagation();
      openModal(s);
    };
    const db = document.createElement("button");
    db.className = "iconBtn miniIcon dangerIcon";
    db.type = "button";
    db.title = "حذف";
    db.textContent = "🗑";
    db.onclick = (e) => {
      e.stopPropagation();
      if (confirm(`"${s.name}" حذف بشه؟`)) {
        sites = sites.filter((x) => x.id !== s.id);
        saveSites();
        renderDock();
        renderSitesList();
      }
    };

    acts.append(ob, eb, db);
    card.append(badge, main, acts);
    sitesListEl.append(card);
    loadIconWithFallback(img, s.url, badge);
  }
}

function resetSites() {
  sites = DEFAULT_SITES.map((x) => ({ ...x, id: crypto.randomUUID() }));
  saveSites();
  renderDock();
  renderSitesList();
}

function openModal(site) {
  modalWrap.showModal();
  if (site) {
    $("#modalTitle").textContent = "ویرایش سایت";
    siteId.value = site.id;
    siteName.value = site.name;
    siteUrl.value = site.url;
    siteTint.value = site.tint || "";
  } else {
    $("#modalTitle").textContent = "افزودن سایت";
    siteId.value = "";
    siteName.value = "";
    siteUrl.value = "";
    siteTint.value = "";
  }
  setTimeout(() => siteName.focus(), 60);
}
function closeModal() {
  modalWrap.close();
}
modalClose.addEventListener("click", closeModal);
siteCancel.addEventListener("click", closeModal);
siteForm.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const id = siteId.value || crypto.randomUUID();
  const name = siteName.value.trim(),
    url = normalizeUrl(siteUrl.value.trim()),
    tint = siteTint.value.trim();
  const ex = sites.find((x) => x.id === id);
  if (ex) {
    ex.name = name;
    ex.url = url;
    ex.tint = tint;
  } else sites.unshift({ id, name, url, tint });
  saveSites();
  renderDock();
  renderSitesList();
  closeModal();
});

addSiteBtn.addEventListener("click", () => openModal(null));
resetSitesBtn.addEventListener("click", () => {
  if (confirm("Dock ریست بشه؟")) resetSites();
});
function init() {
  if (!Array.isArray(sites)) {
    sites = DEFAULT_SITES.map((site) => ({ ...site }));
    saveSites();
  }

  applyWidgets();
  applyStats();
  syncSettingsUI();

  renderDock();
  renderSitesList();
  renderNotes();
  renderTodos();
  renderClockGrid();
  renderQuickLinks();
  renderSysInfo();
}

const calModal = $("#calendarModal");
const calBtn = $("#calendarBtn");
const calClose = $("#calClose");
const calDays = $("#calDays");
const calWeekdays = $("#calWeekdays");
const calMonthYear = $("#calMonthYear");
const calTypeSwitch = $("#calTypeSwitch");
const calPrev = $("#calPrevMonth");
const calNext = $("#calNextMonth");
const calToday = $("#calToday");

let calType = "shamsi";
let calCurrentDate = new Date();

function gregorianToJalali(gy, gm, gd) {
  const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  let jy = gy <= 1600 ? 0 : 979;
  gy -= gy <= 1600 ? 621 : 1600;
  let gy2 = gm > 2 ? gy + 1 : gy;
  let days =
    365 * gy +
    Math.floor((gy2 + 3) / 4) -
    Math.floor((gy2 + 99) / 100) +
    Math.floor((gy2 + 399) / 400) -
    80 +
    gd +
    g_d_m[gm - 1];
  jy += 33 * Math.floor(days / 12053);
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  const jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
  const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
  return [jy, jm, jd];
}

function jalaliToGregorian(jy, jm, jd) {
  let gy = jy <= 979 ? 621 : 1600;
  jy -= jy <= 979 ? 0 : 979;
  let days =
    365 * jy +
    Math.floor(jy / 33) * 8 +
    Math.floor(((jy % 33) + 3) / 4) +
    78 +
    jd +
    (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
  gy += 400 * Math.floor(days / 146097);
  days %= 146097;
  let leap = true;
  if (days >= 36525) {
    days--;
    gy += 100 * Math.floor(days / 36524);
    days %= 36524;
    if (days >= 365) days++;
    else leap = false;
  }
  gy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days >= 366) {
    leap = false;
    days--;
    gy += Math.floor(days / 365);
    days %= 365;
  }
  const sal_a = [
    0,
    31,
    leap || (gy % 100 == 0 && gy % 400 != 0) ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];
  let gm = 0;
  for (gm = 0; gm < 13 && days >= sal_a[gm]; gm++) days -= sal_a[gm];
  const gd = days + 1;
  return [gy, gm, gd];
}

function renderCalendar() {
  const year = calCurrentDate.getFullYear();
  const month = calCurrentDate.getMonth();

  if (calType === "shamsi") {
    const [jy, jm, jd] = gregorianToJalali(year, month + 1, calCurrentDate.getDate());
    const shamsiMonths = [
      "فروردین",
      "اردیبهشت",
      "خرداد",
      "تیر",
      "مرداد",
      "شهریور",
      "مهر",
      "آبان",
      "آذر",
      "دی",
      "بهمن",
      "اسفند",
    ];
    calMonthYear.textContent = `${shamsiMonths[jm - 1]} ${jy}`;

    const firstDayOfMonth = new Date(...jalaliToGregorian(jy, jm, 1).map((v, i) => (i === 1 ? v - 1 : v)));
    const daysInMonth =
      jm <= 6
        ? 31
        : jm <= 11
          ? 30
          : jy % 33 === 1 ||
              jy % 33 === 5 ||
              jy % 33 === 9 ||
              jy % 33 === 13 ||
              jy % 33 === 17 ||
              jy % 33 === 22 ||
              jy % 33 === 26 ||
              jy % 33 === 30
            ? 30
            : 29;

    renderDays(firstDayOfMonth, daysInMonth, jy, jm, "shamsi");
  } else {
    const gregMonths = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    calMonthYear.textContent = `${gregMonths[month]} ${year}`;

    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    renderDays(firstDayOfMonth, daysInMonth, year, month + 1, "gregorian");
  }
}

function renderDays(firstDay, daysInMonth, year, month, type) {
  calDays.innerHTML = "";
  const startDay = (firstDay.getDay() + (type === "shamsi" ? 1 : 0)) % 7;

  for (let i = 0; i < startDay; i++) {
    const div = document.createElement("div");
    div.className = "calDay otherMonth";
    calDays.appendChild(div);
  }

  const today = new Date();
  const [todayJy, todayJm, todayJd] = gregorianToJalali(
    today.getFullYear(),
    today.getMonth() + 1,
    today.getDate(),
  );

  for (let day = 1; day <= daysInMonth; day++) {
    const div = document.createElement("div");
    div.className = "calDay";

    let isToday = false;
    if (type === "shamsi") {
      isToday = year === todayJy && month === todayJm && day === todayJd;
      const [gy, gm, gd] = jalaliToGregorian(year, month, day);
      div.innerHTML = `<span class="calDayMain">${day}</span><span class="calDayAlt">${gd}</span>`;
      div.onclick = () => selectDate(new Date(gy, gm - 1, gd));
    } else {
      isToday = year === today.getFullYear() && month === today.getMonth() + 1 && day === today.getDate();
      const [jy, jm, jd] = gregorianToJalali(year, month, day);
      div.innerHTML = `<span class="calDayMain">${day}</span><span class="calDayAlt">${jd}</span>`;
      div.onclick = () => selectDate(new Date(year, month - 1, day));
    }

    if (isToday) div.classList.add("today");
    calDays.appendChild(div);
  }
}

let selectedDate = null;

function selectDate(date) {
  selectedDate = date;
  calCurrentDate = new Date(date);
  calModal.close();
  tick();
}

calPrev.onclick = () => {
  if (calType === "shamsi") {
    const [jy, jm] = gregorianToJalali(
      calCurrentDate.getFullYear(),
      calCurrentDate.getMonth() + 1,
      calCurrentDate.getDate(),
    );
    const newJm = jm === 1 ? 12 : jm - 1;
    const newJy = jm === 1 ? jy - 1 : jy;
    const [gy, gm, gd] = jalaliToGregorian(newJy, newJm, 1);
    calCurrentDate = new Date(gy, gm - 1, gd);
  } else {
    calCurrentDate.setMonth(calCurrentDate.getMonth() - 1, 1);
  }
  renderCalendar();
};

calNext.onclick = () => {
  if (calType === "shamsi") {
    const [jy, jm] = gregorianToJalali(
      calCurrentDate.getFullYear(),
      calCurrentDate.getMonth() + 1,
      calCurrentDate.getDate(),
    );
    const newJm = jm === 12 ? 1 : jm + 1;
    const newJy = jm === 12 ? jy + 1 : jy;
    const [gy, gm, gd] = jalaliToGregorian(newJy, newJm, 1);
    calCurrentDate = new Date(gy, gm - 1, gd);
  } else {
    calCurrentDate.setMonth(calCurrentDate.getMonth() + 1, 1);
  }
  renderCalendar();
};

calTypeSwitch.onchange = () => {
  calType = calTypeSwitch.value;

  if (calType === "shamsi") {
    calWeekdays.innerHTML = ["ش", "ی", "د", "س", "چ", "پ", "ج"]
      .map((d) => `<div class="calWeekday">${d}</div>`)
      .join("");
  } else {
    calWeekdays.innerHTML = ["S", "M", "T", "W", "T", "F", "S"]
      .map((d) => `<div class="calWeekday">${d}</div>`)
      .join("");
  }

  renderCalendar();
};

calToday.onclick = () => {
  selectedDate = null;
  calCurrentDate = new Date();
  renderCalendar();
  tick();
};

calBtn.onclick = () => {
  calModal.showModal();
  calCurrentDate = selectedDate ? new Date(selectedDate) : new Date();
  renderCalendar();
};

calClose.onclick = () => calModal.close();
calModal.onclick = (e) => {
  if (e.target === calModal) calModal.close();
};

if (calWeekdays) {
  calWeekdays.innerHTML = ["ش", "ی", "د", "س", "چ", "پ", "ج"]
    .map((d) => `<div class="calWeekday">${d}</div>`)
    .join("");
}

const panel = $("#panel");
for (const dialog of $$("dialog")) {
  dialog.onclick = (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close();
  };
}
function openPanel(key) {
  const opener = $('[data-open="' + key + '"]');
  if (opener?.hidden) return;
  $("#heading").textContent = opener?.title || (key === "focus" ? "تایمر تمرکز" : "وضعیت شبکه و زمان");
  $$(".tabPane").forEach((el) => el.classList.toggle("active", el.id === "pane-" + key));
  if (key === "focus") refreshTasks();
  if (key === "status") {
    if (stats.ip) fetchIP();
    if (stats.ping) tickPings();
  }
  panel.showModal();
  panel.scrollTop = 0;
  if (key === "notes") noteInput.focus();
  if (key === "todo") todoInput.focus();
}
$("#dismiss").onclick = () => panel.close();
$$("[data-open]").forEach((b) => (b.onclick = () => openPanel(b.dataset.open)));
$("#date").onclick = () => calBtn.click();
$("#statusBtn").onclick = () => openPanel("status");
$("#focusBtn").onclick = () => openPanel("focus");
document.body.classList.toggle("sunset", load("start_sunset", false));
$("#sceneBtn").onclick = () => save("start_sunset", document.body.classList.toggle("sunset"));

const timerKey = "start_focus_v1";
const freshTimer = () => ({ minutes: 25, left: 1500, end: 0, task: "", day: "", total: 0 });
let timer = load(timerKey, freshTimer());
const task = $("#task");
function refreshTasks() {
  task.hidden = !widgets.todo;
  task.replaceChildren(new Option("بدون انتخاب کار", ""));
  for (const t of todos.filter((t) => !t.done)) task.add(new Option(t.text, t.id));
  task.value = timer.task;
  if (task.selectedIndex < 0) task.selectedIndex = 0;
  $("#finishTask").hidden = !widgets.todo || !task.value;
}
function persistTimer() {
  save(timerKey, timer);
  drawTimer();
}
function drawTimer() {
  const day = formatPersianDate(new Date());
  let left = timer.end ? Math.max(0, Math.ceil((timer.end - Date.now()) / 1000)) : timer.left;
  if (timer.end && !left) {
    const finishedDay = formatPersianDate(new Date(timer.end));
    timer.end = 0;
    timer.left = 0;
    timer.total = (timer.day === finishedDay ? timer.total : 0) + (timer.minutes === 5 ? 0 : timer.minutes);
    timer.day = finishedDay;
    save(timerKey, timer);
  }
  const stamp = [Math.floor(left / 60), left % 60].map((x) => String(x).padStart(2, "0")).join(":");
  const active = timer.end || left !== timer.minutes * 60;
  $("#remaining").textContent = stamp;
  $("#ring").style.setProperty("--progress", (left / (timer.minutes * 60)) * 360 + "deg");
  $("#run").textContent = timer.end ? "مکث" : left && active ? "ادامه" : "شروع";
  $("#focusStatus").textContent = !left ? "تمام شد" : active ? stamp : "تمرکز";
  document.title = (!left ? "پایان زمان · " : active ? stamp + " · " : "") + "Remosearch";
  $("#summary").textContent =
    (left ? "" : "زمان تمام شد. ") +
    "تمرکز امروز " +
    (timer.day === day ? timer.total : 0).toLocaleString("fa-IR") +
    " دقیقه";
  $$("[data-min]").forEach((b) => b.classList.toggle("active", Number(b.dataset.min) === timer.minutes));
}
task.onchange = () => {
  timer.task = task.value;
  persistTimer();
  refreshTasks();
};
$("#finishTask").onclick = () => {
  if (todos.some((t) => t.id === task.value && !t.done)) toggleTodo(task.value);
  timer.task = "";
  persistTimer();
  refreshTasks();
};
$("#run").onclick = () => {
  if (timer.end) {
    timer.left = Math.max(0, Math.ceil((timer.end - Date.now()) / 1000));
    timer.end = 0;
  } else timer.end = Date.now() + (timer.left || timer.minutes * 60) * 1000;
  persistTimer();
};
function resetTimer(minutes) {
  timer.minutes = minutes;
  timer.left = minutes * 60;
  timer.end = 0;
  persistTimer();
}
$("#reset").onclick = () => resetTimer(timer.minutes);
$$("[data-min]").forEach(
  (b) =>
    (b.onclick = () => {
      if (!timer.end || confirm("زمان‌سنج فعلی متوقف و از اول تنظیم شود؟")) resetTimer(Number(b.dataset.min));
    }),
);
window.addEventListener("storage", (e) => {
  if (e.key === KEY.todos) {
    todos = load(KEY.todos, []);
    renderTodos();
    refreshTasks();
  }
  if (e.key === timerKey) {
    timer = load(timerKey, freshTimer());
    refreshTasks();
    drawTimer();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") showEngines(false);
  if ($("dialog[open]") || e.isComposing) return;
  if (e.altKey && !e.ctrlKey && !e.metaKey) {
    const key = { KeyN: "notes", KeyT: "todo", KeyF: "focus", KeyD: "devtools", KeyL: "quicklinks" }[e.code];
    if (key) {
      e.preventDefault();
      openPanel(key);
    } else if (e.code === "KeyC") {
      e.preventDefault();
      calBtn.click();
    } else if (/^Digit[1-9]$/.test(e.code)) {
      e.preventDefault();
      const site = sites[Number(e.code.slice(-1)) - 1];
      if (site) openSite(site.url);
    }
  } else if ((e.key === "/" && e.target !== searchInput) || ((e.metaKey || e.ctrlKey) && e.code === "KeyK")) {
    e.preventDefault();
    searchInput.select();
    searchInput.focus();
  }
});
init();
drawTimer();
setInterval(drawTimer, 1000);

const motion = matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)");
const landscape = $(".landscape");
document.addEventListener("pointermove", (e) => {
  if (!motion.matches) return;
  landscape.style.setProperty("--x", (0.5 - e.clientX / innerWidth) * 12 + "px");
  landscape.style.setProperty("--y", (0.5 - e.clientY / innerHeight) * 10 + "px");
  const tile = e.target.closest(".dockItem");
  if (!tile) return;
  const box = tile.getBoundingClientRect();
  tile.style.setProperty("--ry", ((e.clientX - box.left) / box.width - 0.5) * 28 + "deg");
  tile.style.setProperty("--rx", (0.5 - (e.clientY - box.top) / box.height) * 28 + "deg");
});
if (matchMedia("(pointer:fine)").matches) searchInput.focus();
