const KEY = {
  engine:  "start_engine",
  sites:   "start_sites_v1",
  notes:   "start_notes_v1",
  todos:   "start_todos_v1",
  showDone:"start_show_done",
  widgets: "start_widgets_v1",
  stats:   "start_stats_v1",
  leftTab: "start_left_tab",
  rightTab:"start_right_tab",
  centerTab:"start_center_tab",
};

const DEFAULT_SITES = [
  { id: crypto.randomUUID(), name:"Remotrol",  url:"https://remotrol.com",        tint:"#7C3AED" },
  { id: crypto.randomUUID(), name:"GitHub",    url:"https://github.com",           tint:"#111827" },
  { id: crypto.randomUUID(), name:"YouTube",   url:"https://youtube.com",          tint:"#EF4444" },
  { id: crypto.randomUUID(), name:"Google",    url:"https://google.com",           tint:"#22C55E" },
  { id: crypto.randomUUID(), name:"Gmail",     url:"https://mail.google.com",      tint:"#60A5FA" },
  { id: crypto.randomUUID(), name:"ChatGPT",   url:"https://chat.openai.com",      tint:"#10A37F" },
  { id: crypto.randomUUID(), name:"Vercel",    url:"https://vercel.com",           tint:"#000000" },
  { id: crypto.randomUUID(), name:"NPM",       url:"https://npmjs.com",            tint:"#CB3837" },
];

const ENGINES = [
  { key:"ZareBin",   label:"Zarebin",   build: q=>`https://zarebin.ir/search?q=${encodeURIComponent(q)}` },
  { key:"Google",    label:"Google",    build: q=>`https://www.google.com/search?q=${encodeURIComponent(q)}` },
  { key:"DuckDuckGo",label:"DDG",       build: q=>`https://duckduckgo.com/?q=${encodeURIComponent(q)}` },
  { key:"Bing",      label:"Bing",      build: q=>`https://www.bing.com/search?q=${encodeURIComponent(q)}` },
  { key:"GitHub",    label:"GitHub",    build: q=>`https://github.com/search?q=${encodeURIComponent(q)}` },
  { key:"NPM",       label:"NPM",       build: q=>`https://www.npmjs.com/search?q=${encodeURIComponent(q)}` },
];

const WORLD_CLOCKS = [
  { city:"تهران",        tz:"Asia/Tehran",         flag:"🇮🇷" },
  { city:"UTC",          tz:"UTC",                  flag:"🌐" },
  { city:"New York",     tz:"America/New_York",     flag:"🇺🇸" },
  { city:"London",       tz:"Europe/London",        flag:"🇬🇧" },
  { city:"Berlin",       tz:"Europe/Berlin",        flag:"🇩🇪" },
  { city:"Dubai",        tz:"Asia/Dubai",           flag:"🇦🇪" },
  { city:"Singapore",    tz:"Asia/Singapore",       flag:"🇸🇬" },
  { city:"Tokyo",        tz:"Asia/Tokyo",           flag:"🇯🇵" },
];

const QUICK_LINKS = [
  { name:"MDN",         url:"https://developer.mozilla.org", icon:"📘" },
  { name:"DevDocs",     url:"https://devdocs.io",            icon:"📚" },
  { name:"CanIUse",     url:"https://caniuse.com",           icon:"🌐" },
  { name:"regex101",    url:"https://regex101.com",          icon:"🔍" },
  { name:"npm",         url:"https://npmjs.com",             icon:"📦" },
  { name:"Bundlephobia",url:"https://bundlephobia.com",      icon:"⚖️" },
  { name:"TS Play",     url:"https://www.typescriptlang.org/play", icon:"🔷" },
  { name:"JSON Lint",   url:"https://jsonlint.com",          icon:"{}"},
  { name:"JWT.io",      url:"https://jwt.io",                icon:"🔑" },
  { name:"Excalidraw",  url:"https://excalidraw.com",        icon:"✏️" },
  { name:"Ray.so",      url:"https://ray.so",                icon:"✨" },
  { name:"GitHub",      url:"https://github.com",            icon:"🐙" },
  { name:"CSS Grid",    url:"https://grid.layoutit.com",     icon:"⬛" },
  { name:"web.dev",     url:"https://web.dev",               icon:"💡" },
  { name:"Stack",       url:"https://stackoverflow.com",     icon:"🧱" },
  { name:"HN",          url:"https://news.ycombinator.com",  icon:"🔶" },
  { name:"CodePen",     url:"https://codepen.io",            icon:"✒️" },
  { name:"TLDraw",      url:"https://www.tldraw.com",        icon:"🖊️" },
];

const DEFAULT_WIDGETS = { notes:true, worldclock:true, todo:true, devtools:true, dockpanel:true, quicklinks:true };
const DEFAULT_STATS   = { market:true, time:true, date:true, ping:true, ip:true };

function load(key, fallback){
  try{ const v=localStorage.getItem(key); return v?JSON.parse(v):fallback; }
  catch{ return fallback; }
}
function save(key,val){ localStorage.setItem(key,JSON.stringify(val)); }

function formatPersianDate(d,tz="Asia/Tehran"){
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian",{timeZone:tz,weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(d);
}
function formatGregorianDate(d,tz="Asia/Tehran"){
  return new Intl.DateTimeFormat("fa-IR-u-ca-gregory",{timeZone:tz,weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(d);
}
function formatTime(d,tz){
  return new Intl.DateTimeFormat("en-GB",{timeZone:tz,hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(d);
}
function formatTimeShort(d,tz){
  return new Intl.DateTimeFormat("en-GB",{timeZone:tz,hour:"2-digit",minute:"2-digit",hour12:false}).format(d);
}
function formatDateShort(d,tz){
  return new Intl.DateTimeFormat("en-GB",{timeZone:tz,weekday:"short",month:"short",day:"numeric"}).format(d);
}
function isProbablyUrl(s){
  const t=s.trim(); if(!t) return false;
  if(/^https?:\/\//i.test(t)) return true;
  if(/^[\w-]+\.[\w.-]+(\/.*)?$/i.test(t)) return true;
  return false;
}
function normalizeUrl(s){
  const t=s.trim();
  return /^https?:\/\//i.test(t)?t:`https://${t}`;
}
function domainFromUrl(url){
  try{ return new URL(url).hostname; }
  catch{ return url.replace(/^https?:\/\//i,"").split("/")[0]; }
}

function copyText(text){
  navigator.clipboard?.writeText(text).catch(()=>{});
}
function flashCopied(el){
  el.classList.add("copied");
  setTimeout(()=>el.classList.remove("copied"),1000);
}

function simpleIconSlug(domain){
  const d=domain.toLowerCase().replace(/^www\./,"");
  const parts=d.split(".");
  let base=parts.length>=2?parts[parts.length-2]:parts[0];
  const aliases={googleusercontent:"google",ytimg:"youtube",googleapis:"google",
    gstatic:"google",t:"twitter",x:"twitter",fbcdn:"facebook",fb:"facebook"};
  if(aliases[base]) base=aliases[base];
  return base.replace(/[^a-z0-9]+/g,"");
}

function iconCandidates(url){
  const domain=domainFromUrl(url);
  const origin=`https://${domain}`;
  const slug=simpleIconSlug(domain);
  const encD=encodeURIComponent(domain);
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

function tryLoadImage(src,minPx=8,ms=5000){
  return new Promise(res=>{
    const t=setTimeout(()=>{probe.src="";res(false);},ms);
    const probe=new Image();
    probe.referrerPolicy="no-referrer";
    probe.onload=()=>{ clearTimeout(t); res(probe.naturalWidth>=minPx&&probe.naturalHeight>=minPx); };
    probe.onerror=()=>{ clearTimeout(t); res(false); };
    probe.src=src;
  });
}

async function loadIconWithFallback(img,url,parentEl){
  if(parentEl) parentEl.classList.add("noIcon");
  img.classList.add("isPlaceholder");
  img.style.opacity="0";
  for(const src of iconCandidates(url)){
    const ok=await tryLoadImage(src,8,5000);
    if(ok){
      img.src=src;
      img.classList.remove("isPlaceholder");
      if(parentEl) parentEl.classList.remove("noIcon");
      img.style.transition="opacity 0.25s ease";
      img.style.opacity="1";
      return;
    }
  }
  img.classList.add("isPlaceholder");
  img.style.opacity="0";
  if(parentEl) parentEl.classList.add("noIcon");
}

const $=sel=>document.querySelector(sel);
const $$=sel=>[...document.querySelectorAll(sel)];

const greetEl    = $("#greet");
const timeIR     = $("#timeIR");
const timeUTC    = $("#timeUTC");
const dateShamsi = $("#dateShamsi");
const dateGreg   = $("#dateGreg");
const ipVal      = $("#ipVal");
const ipCountry  = $("#ipCountry");
const pingIR     = $("#pingIR");
const pingGoogle = $("#pingGoogle");

const searchForm  = $("#searchForm");
const searchInput = $("#searchInput");
const engineBtn   = $("#engineBtn");

const notesList     = $("#notesList");
const noteForm      = $("#noteForm");
const noteInput     = $("#noteInput");
const clearNotesBtn = $("#clearNotesBtn");
const exportNotesBtn= $("#exportNotesBtn");
const importNotesFile=$("#importNotesFile");

const todoList     = $("#todoList");
const todoForm     = $("#todoForm");
const todoInput    = $("#todoInput");
const todoCount    = $("#todoCount");
const clearDoneBtn = $("#clearDoneBtn");
const toggleDoneBtn= $("#toggleDoneBtn");

const dockEl      = $("#dock");
const sitesListEl = $("#sitesList");
const addSiteBtn  = $("#addSiteBtn");
const resetSitesBtn=$("#resetSitesBtn");

const modalWrap = $("#modalWrap");
const modalClose= $("#modalClose");
const siteForm  = $("#siteForm");
const siteId    = $("#siteId");
const siteName  = $("#siteName");
const siteUrl   = $("#siteUrl");
const siteTint  = $("#siteTint");
const siteCancel= $("#siteCancel");

const settingsBtn  = $("#settingsBtn");
const settingsWrap = $("#settingsWrap");
const settingsClose= $("#settingsClose");

const clockGrid = $("#clockGrid");
const quickGrid = $("#quickGrid");
const sysGrid   = $("#sysGrid");

let engine   = load(KEY.engine,   ENGINES[0].key);
let sites    = load(KEY.sites,    DEFAULT_SITES);
let notes    = load(KEY.notes,    []);
let todos    = load(KEY.todos,    []);
let showDone = load(KEY.showDone, true);
let widgets  = load(KEY.widgets,  DEFAULT_WIDGETS);
let stats    = load(KEY.stats,    DEFAULT_STATS);

widgets = Object.assign({...DEFAULT_WIDGETS}, widgets);
stats   = Object.assign({...DEFAULT_STATS},   stats);

let enableFavicons=false;

function idle(fn,timeout=1000){
  if("requestIdleCallback" in window) requestIdleCallback(fn,{timeout});
  else setTimeout(fn,1);
}

function startBackgroundTasks(){
  enableFavicons=true;
  idle(()=>hydrateFavicons(),1500);
  idle(()=>fetchIP(),2000);
  idle(()=>{ tickPings(); setInterval(tickPings,30000); },2500);
  idle(()=>{ fetchMarket(); },3000);
}

window.addEventListener("load",()=>{
  requestAnimationFrame(()=>requestAnimationFrame(startBackgroundTasks));
});

function initTabs(tabBarId, defaultPane){
  const bar=$("#"+tabBarId);
  if(!bar) return;
  const tabs=[...bar.querySelectorAll(".tab")];
  tabs.forEach(tab=>{
    tab.addEventListener("click",()=>{
      const pane=tab.dataset.pane;
      switchTab(tabBarId, pane);
    });
  });

  const saved = tabBarId==="leftTabs"   ? load(KEY.leftTab,   defaultPane)
              : tabBarId==="rightTabs"  ? load(KEY.rightTab,  defaultPane)
              : load(KEY.centerTab, defaultPane);

  const visibleTabs=tabs.filter(t=>!t.classList.contains("hidden"));
  const target = visibleTabs.find(t=>t.dataset.pane===saved) ? saved
               : (visibleTabs[0]?.dataset.pane ?? defaultPane);
  switchTab(tabBarId, target, true);
}

function switchTab(tabBarId, pane, silent=false){
  const bar=$("#"+tabBarId);
  if(!bar) return;
  bar.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active", t.dataset.pane===pane));

  const container=bar.closest(".rail")||bar.closest(".mini");
  if(container){
    container.querySelectorAll(".tabPane").forEach(p=>p.classList.toggle("active", p.id==="pane-"+pane));
  }
  if(!silent){
    const k=tabBarId==="leftTabs"?"start_left_tab":tabBarId==="rightTabs"?"start_right_tab":"start_center_tab";
    save(k, pane);
  }
}

function applyWidgets(){

  const leftBar=$("#leftTabs");
  if(leftBar){
    leftBar.querySelectorAll(".tab").forEach(t=>{
      const w=t.dataset.pane;
      t.classList.toggle("hidden", !widgets[w]);
    });

    const activePaneId = leftBar.querySelector(".tab.active")?.dataset.pane;
    if(!activePaneId || !widgets[activePaneId]){
      const first=leftBar.querySelector(".tab:not(.hidden)");
      if(first) switchTab("leftTabs", first.dataset.pane, true);
    }
  }

  const rightBar=$("#rightTabs");
  if(rightBar){
    rightBar.querySelectorAll(".tab").forEach(t=>{
      const w=t.dataset.pane;
      t.classList.toggle("hidden", !widgets[w]);
    });
    const activePaneId = rightBar.querySelector(".tab.active")?.dataset.pane;
    if(!activePaneId || !widgets[activePaneId]){
      const first=rightBar.querySelector(".tab:not(.hidden)");
      if(first) switchTab("rightTabs", first.dataset.pane, true);
    }
  }

  const centerBar=$("#centerTabs");
  if(centerBar){
    centerBar.querySelectorAll(".tab").forEach(t=>{
      const w=t.dataset.pane;
      t.classList.toggle("hidden", !widgets[w]);
    });
    const activePaneId = centerBar.querySelector(".tab.active")?.dataset.pane;
    if(!activePaneId || !widgets[activePaneId]){
      const first=centerBar.querySelector(".tab:not(.hidden)");
      if(first) switchTab("centerTabs", first.dataset.pane, true);
    }
  }
}

function applyStats(){
  $$(".statGroup").forEach(g=>{
    const k=g.dataset.stat;
    g.classList.toggle("hidden", !stats[k]);
  });
}

settingsBtn.addEventListener("click",()=>{
  settingsWrap.classList.toggle("show");
});
settingsClose.addEventListener("click",()=>settingsWrap.classList.remove("show"));
settingsWrap.addEventListener("click",e=>{ if(e.target===settingsWrap) settingsWrap.classList.remove("show"); });

function syncSettingsUI(){
  $$("[data-widget]").forEach(cb=>{
    cb.checked = !!widgets[cb.dataset.widget];
  });
  $$("[data-stat]").forEach(cb=>{
    cb.checked = !!stats[cb.dataset.stat];
  });
}

$$("[data-widget]").forEach(cb=>{
  cb.addEventListener("change",()=>{
    widgets[cb.dataset.widget]=cb.checked;
    save(KEY.widgets, widgets);
    applyWidgets();
  });
});

$$("[data-stat]").forEach(cb=>{
  cb.addEventListener("change",()=>{
    stats[cb.dataset.stat]=cb.checked;
    save(KEY.stats, stats);
    applyStats();
  });
});

function updateGreeting(){
  const h=new Date().getHours();
  greetEl.textContent = h<5?"شب بخیر (انسان‌ها چرا بیدارن؟)":h<12?"صبح بخیر":h<18?"روز بخیر":"عصر بخیر";
}
function tick(){
  const now=new Date();
  timeIR.textContent    = formatTime(now,"Asia/Tehran");
  timeUTC.textContent   = formatTime(now,"UTC");
  dateShamsi.textContent= formatPersianDate(now,"Asia/Tehran");
  dateGreg.textContent  = formatGregorianDate(now,"Asia/Tehran");
  updateClocks(now);
  updateEpochNow(now);
}
updateGreeting(); tick(); setInterval(tick,1000);

async function fetchIP(){
  const apis=[
    async()=>{
      const r=await fetch("https://freeipapi.com/api/json",{cache:"no-store"});
      const d=await r.json();
      if(!d.ipAddress) throw 0;
      return {ip:d.ipAddress, country:d.countryName||d.countryCode||""};
    },
    async()=>{
      const r=await fetch("https://ipwho.is/",{cache:"no-store"});
      const d=await r.json();
      if(!d.ip||d.success===false) throw 0;
      return {ip:d.ip, country:d.country||d.country_code||""};
    },
    async()=>{
      const r=await fetch("https://ipapi.co/json/",{cache:"no-store"});
      const d=await r.json();
      if(!d.ip||d.error) throw 0;
      return {ip:d.ip, country:d.country_name||d.country||""};
    },
    async()=>{
      const r=await fetch("https://api.ipify.org?format=json",{cache:"no-store"});
      const d=await r.json();
      return {ip:d.ip||"", country:""};
    },
  ];
  for(const api of apis){
    try{
      const {ip,country}=await api();
      if(ip){ ipVal.textContent=ip; ipCountry.textContent=country||"—"; return; }
    }catch{}
  }
  ipVal.textContent="offline"; ipCountry.textContent="—";
}

async function pingUrl(url,ms=2500){
  const c=new AbortController();
  const t=setTimeout(()=>c.abort(),ms);
  const t0=performance.now();
  try{
    await fetch(url,{method:"GET",mode:"no-cors",cache:"no-store",signal:c.signal});
    const dt=Math.round(performance.now()-t0);
    clearTimeout(t); return {ok:true,ms:dt};
  }catch{ clearTimeout(t); return {ok:false,ms:null}; }
}
function setPing(el,res){
  if(!el) return;
  if(res.ok){ el.textContent=`${res.ms}ms`; el.className="statValue mono ok"; }
  else      { el.textContent="—";           el.className="statValue mono bad"; }
}
async function tickPings(){
  const irTargets=["https://iran.ir/favicon.ico","https://iran.ir/","https://www.iran.ir/"];
  let ir={ok:false,ms:null};
  for(const u of irTargets){ ir=await pingUrl(u); if(ir.ok) break; }
  const gg=await pingUrl("https://www.google.com/generate_204");
  setPing(pingIR,ir); setPing(pingGoogle,gg);
}

function getEngine(){ return ENGINES.find(e=>e.key===engine)||ENGINES[0]; }
function syncEngineUI(){ engineBtn.textContent=getEngine().label; save(KEY.engine,engine); }
syncEngineUI();

engineBtn.addEventListener("click",()=>{
  const i=ENGINES.findIndex(e=>e.key===engine);
  engine=ENGINES[(i+1)%ENGINES.length].key;
  syncEngineUI();
});
searchForm.addEventListener("submit",ev=>{
  ev.preventDefault();
  const q=searchInput.value.trim(); if(!q) return;
  const m=q.match(/^(\w+)\s+(.+)$/);
  if(m){
    const kmap={g:"Google",google:"Google",ddg:"DuckDuckGo",duck:"DuckDuckGo",bing:"Bing",gh:"GitHub",github:"GitHub",npm:"NPM"};
    if(kmap[m[1].toLowerCase()]){
      const e=ENGINES.find(x=>x.key===kmap[m[1].toLowerCase()])||getEngine();
      window.location.href=isProbablyUrl(m[2])?normalizeUrl(m[2]):e.build(m[2]); return;
    }
  }
  const e=getEngine();
  window.location.href=isProbablyUrl(q)?normalizeUrl(q):e.build(q);
});

function renderNotes(){
  notesList.innerHTML="";
  if(!notes.length){ notesList.innerHTML=`<div class="muted small">نوتی نیست.</div>`; return; }
  for(const n of notes){
    const card=document.createElement("div"); card.className="card";
    const grow=document.createElement("div"); grow.className="grow";
    const head=document.createElement("div"); head.className="titleRow";
    const ts=document.createElement("div"); ts.className="mono muted small";
    ts.textContent=new Date(n.createdAt||Date.now()).toLocaleString("fa-IR",{dateStyle:"short",timeStyle:"short"});
    const acts=document.createElement("div"); acts.className="actions";
    const eb=document.createElement("button"); eb.className="iconBtn"; eb.type="button"; eb.textContent="✎"; eb.onclick=()=>editNote(n.id);
    const db=document.createElement("button"); db.className="iconBtn"; db.type="button"; db.textContent="🗑"; db.onclick=()=>deleteNote(n.id);
    acts.append(eb,db); head.append(ts,acts);
    const txt=document.createElement("div"); txt.className="text"; txt.textContent=n.text;
    grow.append(head,txt); card.append(grow); notesList.append(card);
  }
}
function addNote(t){ if(!t.trim()) return; notes.unshift({id:crypto.randomUUID(),text:t.trim(),createdAt:Date.now()}); save(KEY.notes,notes); renderNotes(); }
function editNote(id){ const n=notes.find(x=>x.id===id); if(!n) return; const v=prompt("ویرایش نوت:",n.text); if(v===null) return; n.text=v.trim(); save(KEY.notes,notes); renderNotes(); }
function deleteNote(id){ notes=notes.filter(x=>x.id!==id); save(KEY.notes,notes); renderNotes(); }
noteForm.addEventListener("submit",ev=>{ ev.preventDefault(); addNote(noteInput.value); noteInput.value=""; });
clearNotesBtn.addEventListener("click",()=>{ if(!notes.length) return; if(confirm("همه نوت‌ها پاک بشن؟")){ notes=[]; save(KEY.notes,notes); renderNotes(); } });
exportNotesBtn.addEventListener("click",()=>{
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([JSON.stringify(notes,null,2)],{type:"application/json"})); a.download="notes.json"; a.click();
});
importNotesFile.addEventListener("change",async ev=>{
  const f=ev.target.files?.[0]; if(!f) return;
  try{
    const arr=JSON.parse(await f.text());
    if(!Array.isArray(arr)) throw 0;
    notes=arr.filter(x=>x&&typeof x.text==="string").map(x=>({id:x.id||crypto.randomUUID(),text:x.text,createdAt:x.createdAt||Date.now()}));
    save(KEY.notes,notes); renderNotes();
  }catch{ alert("فایل JSON معتبر نیست."); }
  finally{ importNotesFile.value=""; }
});

function renderTodos(){
  todoList.innerHTML="";
  todoCount.textContent=todos.length;
  const visible=todos.filter(t=>showDone?true:!t.done);
  if(!visible.length){ todoList.innerHTML=`<div class="muted small">چیزی اینجا نیست.</div>`; return; }
  for(const t of visible){
    const card=document.createElement("div"); card.className="card";
    const chk=document.createElement("div"); chk.className="check"+(t.done?" done":""); chk.textContent=t.done?"✓":""; chk.onclick=()=>toggleTodo(t.id);
    const grow=document.createElement("div"); grow.className="grow";
    const head=document.createElement("div"); head.className="titleRow";
    const txt=document.createElement("div"); txt.className="text"; txt.textContent=t.text;
    const acts=document.createElement("div"); acts.className="actions";
    const eb=document.createElement("button"); eb.className="iconBtn"; eb.type="button"; eb.textContent="✎"; eb.onclick=()=>editTodo(t.id);
    const db=document.createElement("button"); db.className="iconBtn"; db.type="button"; db.textContent="🗑"; db.onclick=()=>deleteTodo(t.id);
    acts.append(eb,db); head.append(txt,acts);
    const meta=document.createElement("div"); meta.className="meta"; meta.textContent=new Date(t.createdAt||Date.now()).toLocaleString("fa-IR",{dateStyle:"short",timeStyle:"short"});
    grow.append(head,meta); card.append(chk,grow); todoList.append(card);
  }
}
function addTodo(t){ if(!t.trim()) return; todos.unshift({id:crypto.randomUUID(),text:t.trim(),done:false,createdAt:Date.now()}); save(KEY.todos,todos); renderTodos(); }
function toggleTodo(id){ const t=todos.find(x=>x.id===id); if(!t) return; t.done=!t.done; save(KEY.todos,todos); renderTodos(); }
function editTodo(id){ const t=todos.find(x=>x.id===id); if(!t) return; const v=prompt("ویرایش:",t.text); if(v===null) return; t.text=v.trim(); save(KEY.todos,todos); renderTodos(); }
function deleteTodo(id){ todos=todos.filter(x=>x.id!==id); save(KEY.todos,todos); renderTodos(); }
todoForm.addEventListener("submit",ev=>{ ev.preventDefault(); addTodo(todoInput.value); todoInput.value=""; });
clearDoneBtn.addEventListener("click",()=>{ const b=todos.length; todos=todos.filter(x=>!x.done); if(todos.length!==b){ save(KEY.todos,todos); renderTodos(); } });
toggleDoneBtn.addEventListener("click",()=>{ showDone=!showDone; save(KEY.showDone,showDone); renderTodos(); });

function renderClockGrid(){
  clockGrid.innerHTML="";
  for(const c of WORLD_CLOCKS){
    const row=document.createElement("div"); row.className="clockCard";
    const left=document.createElement("div");
    const city=document.createElement("div"); city.className="clockCity"; city.textContent=`${c.flag} ${c.city}`;
    left.append(city);
    const right=document.createElement("div"); right.className="clockRight";
    const time=document.createElement("div"); time.className="clockTime"; time.dataset.tz=c.tz;
    const date=document.createElement("div"); date.className="clockDate"; date.dataset.tzd=c.tz;
    right.append(time,date); row.append(left,right); clockGrid.append(row);
  }
}
function updateClocks(now){
  $$("[data-tz]").forEach(el=>{
    el.textContent=formatTimeShort(now,el.dataset.tz);
  });
  $$("[data-tzd]").forEach(el=>{
    el.textContent=formatDateShort(now,el.dataset.tzd);
  });
}

function renderQuickLinks(){
  quickGrid.innerHTML="";
  for(const l of QUICK_LINKS){
    const a=document.createElement("a"); a.className="quickLink"; a.href=l.url; a.target="_blank"; a.rel="noopener";
    const ic=document.createElement("span"); ic.className="ql-icon"; ic.textContent=l.icon;
    const nm=document.createElement("span"); nm.className="ql-name"; nm.textContent=l.name;
    a.append(ic,nm); quickGrid.append(a);
  }
}

function updateEpochNow(now){
  const el=$("#epochNow");
  if(el) el.textContent=Math.floor(now.getTime()/1000).toString();
}

$("#epochNow")?.addEventListener("click",()=>{ copyText($("#epochNow").textContent); flashCopied($("#epochNow")); });

$("#epochConvertBtn")?.addEventListener("click",()=>{
  const v=$("#epochIn").value.trim();
  const res=$("#epochResult");
  if(!v){ res.textContent=""; return; }
  let d;
  if(/^\d{9,13}$/.test(v)){
    const ms=v.length===13?parseInt(v):parseInt(v)*1000;
    d=new Date(ms);
  } else {
    d=new Date(v);
  }
  if(isNaN(d)){ res.textContent="❌ تاریخ معتبر نیست"; return; }
  const unix=Math.floor(d.getTime()/1000);
  res.textContent=
    `Unix:  ${unix}\nMS:    ${d.getTime()}\nUTC:   ${d.toUTCString()}\nIR:    ${d.toLocaleString("fa-IR",{timeZone:"Asia/Tehran"})}\nISO:   ${d.toISOString()}`;
});
$("#epochResult")?.addEventListener("click",()=>{ copyText($("#epochResult").textContent); flashCopied($("#epochResult")); });

function b64Encode(s){ try{ return btoa(unescape(encodeURIComponent(s))); }catch(e){ return "❌ "+e.message; } }
function b64Decode(s){ try{ return decodeURIComponent(escape(atob(s))); }catch(e){ return "❌ "+e.message; } }
$("#b64EncBtn")?.addEventListener("click",()=>{
  const v=$("#b64Input").value; const r=$("#b64Result");
  r.textContent=b64Encode(v);
});
$("#b64DecBtn")?.addEventListener("click",()=>{
  const v=$("#b64Input").value; const r=$("#b64Result");
  r.textContent=b64Decode(v.trim());
});
$("#b64Result")?.addEventListener("click",()=>{ copyText($("#b64Result").textContent); flashCopied($("#b64Result")); });

function hexToRgb(hex){ const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16); return {r,g,b}; }
function rgbToHsl(r,g,b){ r/=255;g/=255;b/=255; const mx=Math.max(r,g,b),mn=Math.min(r,g,b); let h,s,l=(mx+mn)/2; if(mx===mn){h=s=0;}else{const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);switch(mx){case r:h=((g-b)/d+(g<b?6:0))/6;break;case g:h=((b-r)/d+2)/6;break;default:h=((r-g)/d+4)/6;}} return{h:Math.round(h*360),s:Math.round(s*100),l:Math.round(l*100)}; }

function updateColor(hex){
  const picker=$("#colorPicker"); const hexIn=$("#colorHexIn"); const res=$("#colorResult");
  if(!hex.match(/^#[0-9a-f]{6}$/i)) return;
  picker.value=hex; hexIn.value=hex;
  const {r,g,b}=hexToRgb(hex);
  const {h,s,l}=rgbToHsl(r,g,b);
  const swatch=`<span class="colorSwatch" style="background:${hex}"></span>`;
  res.innerHTML=`${swatch}<br>HEX: ${hex.toUpperCase()}<br>RGB: rgb(${r}, ${g}, ${b})<br>HSL: hsl(${h}, ${s}%, ${l}%)<br>R:${r} G:${g} B:${b}`;
}
updateColor("#06ffa5");

$("#colorPicker")?.addEventListener("input",e=>updateColor(e.target.value));
$("#colorHexIn")?.addEventListener("input",e=>{ const v=e.target.value; if(v.match(/^#[0-9a-f]{6}$/i)) updateColor(v); });
$("#colorResult")?.addEventListener("click",()=>{ copyText($("#colorHexIn").value); flashCopied($("#colorResult")); });

function decodeJWT(token){
  try{
    const parts=token.split(".");
    if(parts.length<2) throw new Error("فرمت JWT معتبر نیست");
    const decode=s=>JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/")))));
    const header=decode(parts[0]);
    const payload=decode(parts[1]);
    const now=Math.floor(Date.now()/1000);
    const expInfo=payload.exp?(payload.exp>now?`✅ Valid (${Math.floor((payload.exp-now)/60)}m left)`:`❌ Expired ${Math.floor((now-payload.exp)/60)}m ago`):"no exp";
    return `── Header ──\n${JSON.stringify(header,null,2)}\n\n── Payload ──\n${JSON.stringify(payload,null,2)}\n\n── Status ──\n${expInfo}`;
  }catch(e){ return "❌ "+e.message; }
}
$("#jwtDecBtn")?.addEventListener("click",()=>{
  const v=$("#jwtInput").value.trim(); const r=$("#jwtResult");
  r.textContent=v?decodeJWT(v):"";
});
$("#jwtResult")?.addEventListener("click",()=>{ copyText($("#jwtResult").textContent); flashCopied($("#jwtResult")); });

$("#urlEncBtn")?.addEventListener("click",()=>{ const v=$("#urlEncInput").value; $("#urlEncResult").textContent=encodeURIComponent(v); });
$("#urlDecBtn")?.addEventListener("click",()=>{ try{ $("#urlEncResult").textContent=decodeURIComponent($("#urlEncInput").value); }catch(e){ $("#urlEncResult").textContent="❌ "+e.message; } });
$("#urlEncResult")?.addEventListener("click",()=>{ copyText($("#urlEncResult").textContent); flashCopied($("#urlEncResult")); });

function renderSysInfo(){
  if(!sysGrid) return;
  const nav=navigator;
  const items=[
    ["Browser",  nav.userAgent.match(/(Chrome|Firefox|Safari|Edge|Opera)\/[\d.]+/)?.[0]||nav.userAgent.slice(0,30)],
    ["Platform", nav.platform||nav.userAgentData?.platform||"—"],
    ["Screen",   `${screen.width}×${screen.height}`],
    ["Viewport", `${window.innerWidth}×${window.innerHeight}`],
    ["DPR",      window.devicePixelRatio+"x"],
    ["Timezone", Intl.DateTimeFormat().resolvedOptions().timeZone],
    ["Language", nav.language],
    ["CPU",      (nav.hardwareConcurrency||"?")+"-core"],
    ["Memory",   nav.deviceMemory?(nav.deviceMemory+"GB"):"—"],
    ["Online",   nav.onLine?"✅ Online":"❌ Offline"],
    ["Cookies",  nav.cookieEnabled?"on":"off"],
    ["Touch",    ("ontouchstart" in window)?"✅":"❌"],
  ];
  sysGrid.innerHTML="";
  for(const [k,v] of items){
    const el=document.createElement("div"); el.className="sysItem";
    el.innerHTML=`<span class="sysKey">${k}</span><span class="sysVal" title="${v}">${v}</span>`;
    sysGrid.append(el);
  }
}

function saveSites(){ save(KEY.sites,sites); }
function openSite(url){ window.location.href=url; }

function closeAllDropdowns(){
  document.querySelectorAll(".siteActionsDropdown.show").forEach(d=>d.classList.remove("show"));
  document.querySelectorAll(".siteMenuBtn.open").forEach(b=>b.classList.remove("open"));
}

document.addEventListener("click", closeAllDropdowns);

function renderDock(){
  dockEl.innerHTML="";
  for(const s of sites){
    const item=document.createElement("button"); item.className="dockItem"; item.type="button";
    item.title=s.name||s.url; item.addEventListener("click",()=>openSite(s.url));
    const img=document.createElement("img"); img.className="dockImg isPlaceholder"; img.alt=s.name||"site"; img.loading="lazy"; img.referrerPolicy="no-referrer"; img.dataset.url=s.url; img.style.opacity="0";
    const letter=document.createElement("span"); letter.className="letterAvatar"; letter.textContent=(s.name||"?").trim().slice(0,1).toUpperCase();
    item.classList.add("noIcon");
    const tip=document.createElement("div"); tip.className="dockTooltip"; tip.textContent=s.name||s.url;
    item.append(img,letter,tip); dockEl.append(item);
    if(enableFavicons) loadIconWithFallback(img,s.url,item);
  }
  attachDockMagnify();
}

function hydrateFavicons(){
  $$("img.dockImg").forEach(img=>{
    const url=img.dataset.url; if(!url) return;
    loadIconWithFallback(img,url,img.closest(".dockItem")||img.parentElement);
  });
  $$(".siteBadge img").forEach(img=>{
    const url=img.dataset.url; if(!url) return;
    loadIconWithFallback(img,url,img.closest(".siteBadge")||img.parentElement);
  });
}

function renderSitesList(){
  sitesListEl.innerHTML="";
  if(!sites.length){ sitesListEl.innerHTML=`<div class="muted small">Dock خالیه.</div>`; return; }
  for(const s of sites){
    const card=document.createElement("div"); card.className="siteCard"; card.title="باز کردن";
    card.addEventListener("click",e=>{ if(e.target.closest("button")) return; openSite(s.url); });
    const badge=document.createElement("div"); badge.className="siteBadge";
    const img=document.createElement("img"); img.alt=s.name||"site"; img.loading="lazy"; img.referrerPolicy="no-referrer"; img.dataset.url=s.url; img.style.opacity="0";
    const letter=document.createElement("span"); letter.className="letterAvatar"; letter.textContent=(s.name||"?").trim().slice(0,1).toUpperCase();
    badge.classList.add("noIcon");
    badge.append(img,letter);
    const main=document.createElement("div"); main.className="siteMain";
    const nm=document.createElement("div"); nm.className="siteName"; nm.textContent=s.name;
    const ur=document.createElement("div"); ur.className="siteUrl"; ur.textContent=s.url;
    main.append(nm,ur);
    const acts=document.createElement("div"); acts.className="siteActions";

    const ob=document.createElement("button"); ob.className="iconBtn miniIcon"; ob.type="button"; ob.title="باز کردن"; ob.textContent="↗"; ob.onclick=(e)=>{e.stopPropagation();openSite(s.url);};
    const eb=document.createElement("button"); eb.className="iconBtn miniIcon"; eb.type="button"; eb.title="ویرایش"; eb.textContent="✎"; eb.onclick=(e)=>{e.stopPropagation();openModal(s);};
    const db=document.createElement("button"); db.className="iconBtn miniIcon dangerIcon"; db.type="button"; db.title="حذف"; db.textContent="🗑"; db.onclick=(e)=>{
      e.stopPropagation();
      if(confirm(`"${s.name}" حذف بشه؟`)){ sites=sites.filter(x=>x.id!==s.id); saveSites(); renderDock(); renderSitesList(); }
    };

    const hb=document.createElement("button"); hb.className="siteMenuBtn"; hb.type="button"; hb.title="گزینه‌ها";
    hb.innerHTML='<span></span><span></span><span></span>';

    const dd=document.createElement("div"); dd.className="siteActionsDropdown";
    dd.innerHTML=`
      <button class="siteDropdownItem" data-action="open" type="button"><span class="dropIcon">↗</span>باز کردن</button>
      <button class="siteDropdownItem" data-action="edit" type="button"><span class="dropIcon">✎</span>ویرایش</button>
      <div class="dropDivider"></div>
      <button class="siteDropdownItem danger" data-action="delete" type="button"><span class="dropIcon">🗑</span>حذف</button>
    `;
    dd.querySelector('[data-action="open"]').onclick=(e)=>{e.stopPropagation();closeAllDropdowns();openSite(s.url);};
    dd.querySelector('[data-action="edit"]').onclick=(e)=>{e.stopPropagation();closeAllDropdowns();openModal(s);};
    dd.querySelector('[data-action="delete"]').onclick=(e)=>{
      e.stopPropagation();closeAllDropdowns();
      if(confirm(`"${s.name}" حذف بشه؟`)){ sites=sites.filter(x=>x.id!==s.id); saveSites(); renderDock(); renderSitesList(); }
    };
    hb.onclick=(e)=>{
      e.stopPropagation();
      const isOpen=dd.classList.contains("show");
      closeAllDropdowns();
      if(!isOpen){
        const rect=hb.getBoundingClientRect();

        dd.style.top = (rect.bottom + 6) + "px";

        if(document.documentElement.dir==="rtl"){
          dd.style.left = rect.left + "px";
          dd.style.right = "auto";
        } else {
          dd.style.right = (window.innerWidth - rect.right) + "px";
          dd.style.left = "auto";
        }
        dd.classList.add("show");
        hb.classList.add("open");
      }
    };
    acts.append(ob,eb,db,hb,dd); card.append(badge,main,acts); sitesListEl.append(card);
    if(enableFavicons) loadIconWithFallback(img,s.url,badge);
  }
}

function resetSites(){
  sites=DEFAULT_SITES.map(x=>({...x,id:crypto.randomUUID()})); saveSites(); renderDock(); renderSitesList();
  if(enableFavicons) hydrateFavicons();
}

function attachDockMagnify(){
  const baseW=44,gap=8;
  const items=()=>[...dockEl.querySelectorAll(".dockItem")];
  function compute(arr,idx,cx){
    const scales=[],bumps=[];
    for(let i=0;i<arr.length;i++){
      const abs=Math.abs(i-idx);
      let w=Math.exp(-(abs*abs)/2.2);
      if(i===idx){ const r=arr[i].getBoundingClientRect(); const dx=Math.min(90,Math.abs(cx-r.left-r.width/2)); w*=.65+.35*(1-dx/90); } else w*=.55;
      const bump=.54*w; scales.push((.88-(.06*(1-w)))+bump); bumps.push(bump);
    }
    return {scales,bumps};
  }
  function apply(idx,cx){
    const arr=items(); if(!arr.length) return;
    const {scales,bumps}=compute(arr,idx,cx);
    const bc=arr.map((_,i)=>i*(baseW+gap)+baseW/2);
    let x=0; const ic=[];
    for(let i=0;i<arr.length;i++){ const w=baseW*scales[i]; ic.push(x+w/2); x+=w+gap; }
    for(let i=0;i<arr.length;i++){
      arr[i].style.transform=`translate3d(${(ic[i]-bc[i]).toFixed(2)}px,0,0) scale(${Math.max(.84,Math.min(1.18,scales[i])).toFixed(3)})`;
      arr[i].dataset.hot=(i===idx)?"1":"0";
      arr[i].style.zIndex=String(1000+Math.round(bumps[i]*100));
    }
  }
  function reset(){ items().forEach(it=>{ it.style.transform=""; it.dataset.hot="0"; it.style.zIndex=""; }); }
  let raf=false,li=-1,lx=0;
  dockEl.addEventListener("mousemove",e=>{
    const t=e.target.closest(".dockItem"); if(!t) return;
    const arr=items(); const idx=arr.indexOf(t); if(idx<0) return;
    li=idx; lx=e.clientX;
    if(raf) return; raf=true;
    requestAnimationFrame(()=>{ raf=false; apply(li,lx); });
  });
  dockEl.addEventListener("mouseleave",reset);
}

function openModal(site){
  modalWrap.classList.add("show"); modalWrap.setAttribute("aria-hidden","false");
  if(site){ $("#modalTitle").textContent="ویرایش سایت"; siteId.value=site.id; siteName.value=site.name; siteUrl.value=site.url; siteTint.value=site.tint||""; }
  else     { $("#modalTitle").textContent="افزودن سایت"; siteId.value=""; siteName.value=""; siteUrl.value=""; siteTint.value=""; }
  setTimeout(()=>siteName.focus(),60);
}
function closeModal(){ modalWrap.classList.remove("show"); modalWrap.setAttribute("aria-hidden","true"); }
modalClose.addEventListener("click",closeModal);
siteCancel.addEventListener("click",closeModal);
modalWrap.addEventListener("click",e=>{ if(e.target===modalWrap) closeModal(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeModal(); });

siteForm.addEventListener("submit",ev=>{
  ev.preventDefault();
  const id=siteId.value||crypto.randomUUID();
  const name=siteName.value.trim(), url=normalizeUrl(siteUrl.value.trim()), tint=siteTint.value.trim();
  const ex=sites.find(x=>x.id===id);
  if(ex){ ex.name=name; ex.url=url; ex.tint=tint; }
  else   sites.unshift({id,name,url,tint});
  saveSites(); renderDock(); renderSitesList(); closeModal();
  if(enableFavicons) hydrateFavicons();
});

addSiteBtn.addEventListener("click",()=>openModal(null));
resetSitesBtn.addEventListener("click",()=>{ if(confirm("Dock ریست بشه؟")) resetSites(); });
$("#openManageSites")?.addEventListener("click",()=>{ sitesListEl.scrollTo({top:0,behavior:"smooth"}); });

const mobileMenuBtn = $("#mobileMenuBtn");
const mobileDrawer  = $("#mobileDrawer");
const drawerClose   = $("#drawerClose");
const drawerPanels  = $("#drawerPanels");

function populateDrawer(){
  if(!drawerPanels) return;
  drawerPanels.innerHTML = "";

  const panelDefs = [
    { label:"نوت‌ها",      pane:"pane-notes"      },
    { label:"ساعت‌ها",     pane:"pane-worldclock"  },
    { label:"چک‌لیست",    pane:"pane-todo"        },
    { label:"Dev Tools",   pane:"pane-devtools"    },
    { label:"Dock",        pane:"pane-dockpanel"   },
    { label:"Quick Links", pane:"pane-quicklinks"  },
  ];

  panelDefs.forEach(({ label, pane })=>{
    const src = document.getElementById(pane);
    if(!src) return;

    const wrap = document.createElement("div");
    wrap.className = "drawerPanel";

    const head = document.createElement("div");
    head.className = "drawerPanelHead";
    head.textContent = label;

    const body = document.createElement("div");
    body.className = "drawerPanelBody";

    const clone = src.cloneNode(true);
    clone.removeAttribute("id");
    clone.classList.add("active");
    body.appendChild(clone);

    wrap.appendChild(head);
    wrap.appendChild(body);
    drawerPanels.appendChild(wrap);
  });
}

function openDrawer(){
  populateDrawer();
  mobileDrawer.classList.add("show");
  mobileDrawer.setAttribute("aria-hidden","false");
  mobileMenuBtn.setAttribute("aria-expanded","true");
  document.body.style.overflow="hidden";
}
function closeDrawer(){
  mobileDrawer.classList.remove("show");
  mobileDrawer.setAttribute("aria-hidden","true");
  mobileMenuBtn.setAttribute("aria-expanded","false");
  document.body.style.overflow="";
}

if(mobileMenuBtn) mobileMenuBtn.addEventListener("click", openDrawer);
if(drawerClose)   drawerClose.addEventListener("click", closeDrawer);
if(mobileDrawer)  mobileDrawer.addEventListener("click", e=>{ if(e.target===mobileDrawer) closeDrawer(); });

function init(){
  if(!Array.isArray(sites)||!sites.length){ sites=DEFAULT_SITES; saveSites(); }

  applyWidgets();
  applyStats();
  syncSettingsUI();

  initTabs("leftTabs",   "notes");
  initTabs("rightTabs",  "todo");
  initTabs("centerTabs", "dockpanel");

  renderDock();
  renderSitesList();
  renderNotes();
  renderTodos();
  renderClockGrid();
  renderQuickLinks();
  renderSysInfo();
  attachDockMagnify();

  if(window.innerWidth > 640) setTimeout(()=>searchInput.focus(),120);

  window.addEventListener("keydown",e=>{
    const ae=document.activeElement;
    const typing=(ae&&(ae.tagName==="INPUT"||ae.tagName==="TEXTAREA"||ae.isContentEditable))||modalWrap.classList.contains("show");
    if(e.key==="/"&&!typing&&ae!==searchInput){ e.preventDefault(); searchInput.focus(); }

    if(e.key==="Escape"){ closeDrawer(); }
  });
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
  let jy = (gy <= 1600) ? 0 : 979;
  gy -= (gy <= 1600) ? 621 : 1600;
  let gy2 = (gm > 2) ? (gy + 1) : gy;
  let days = (365 * gy) + (Math.floor((gy2 + 3) / 4)) - (Math.floor((gy2 + 99) / 100)) + (Math.floor((gy2 + 399) / 400)) - 80 + gd + g_d_m[gm - 1];
  jy += 33 * Math.floor(days / 12053);
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  const jm = (days < 186) ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
  const jd = 1 + ((days < 186) ? (days % 31) : ((days - 186) % 30));
  return [jy, jm, jd];
}

function jalaliToGregorian(jy, jm, jd) {
  let gy = (jy <= 979) ? 621 : 1600;
  jy -= (jy <= 979) ? 0 : 979;
  let days = (365 * jy) + ((Math.floor(jy / 33)) * 8) + (Math.floor(((jy % 33) + 3) / 4)) + 78 + jd +
             ((jm < 7) ? (jm - 1) * 31 : ((jm - 7) * 30) + 186);gy += 400 * Math.floor(days / 146097);
  days %= 146097;
  let leap = true;
  if (days >= 36525) {
    days--;
    gy += 100 * Math.floor(days / 36524);
    days %= 36524;
    if (days >= 365) days++;
    else leap = false;
  }gy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days >= 366) {
    leap = false;
    days--;gy += Math.floor(days / 365);
    days %= 365;
  }
  const sal_a = [0, 31, ((leap || ((gy % 100 == 0) && (gy % 400 != 0))) ? 29 : 28), 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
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
    const shamsiMonths = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];
    calMonthYear.textContent = `${shamsiMonths[jm - 1]} ${jy}`;

    const firstDayOfMonth = new Date(jalaliToGregorian(jy, jm, 1).join("/"));
    const daysInMonth = jm <= 6 ? 31 : (jm <= 11 ? 30 : ((jy % 33 === 1 || jy % 33 === 5 || jy % 33 === 9 || jy % 33 === 13 || jy % 33 === 17 || jy % 33 === 22 || jy % 33 === 26 || jy % 33 === 30) ? 30 : 29));

    renderDays(firstDayOfMonth, daysInMonth, jy, jm, "shamsi");
  } else {
    const gregMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    calMonthYear.textContent = `${gregMonths[month]} ${year}`;

    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    renderDays(firstDayOfMonth, daysInMonth, year, month + 1, "gregorian");
  }
}

function renderDays(firstDay, daysInMonth, year, month, type) {
  calDays.innerHTML = "";
  const startDay = (firstDay.getDay() + 1) % 7;

  for (let i = 0; i < startDay; i++) {
    const div = document.createElement("div");
    div.className = "calDay otherMonth";
    calDays.appendChild(div);
  }

  const today = new Date();
  const [todayJy, todayJm, todayJd] = gregorianToJalali(today.getFullYear(), today.getMonth() + 1, today.getDate());

  for (let day = 1; day <= daysInMonth; day++) {
    const div = document.createElement("div");
    div.className = "calDay";

    let isToday = false;
    if (type === "shamsi") {
      isToday = (year === todayJy && month === todayJm && day === todayJd);
      const [gy, gm, gd] = jalaliToGregorian(year, month, day);
      div.innerHTML = `<span class="calDayMain">${day}</span><span class="calDayAlt">${gd}</span>`;
      div.onclick = () => selectDate(new Date(gy, gm - 1, gd));
    } else {
      isToday = (year === today.getFullYear() && month === today.getMonth() + 1 && day === today.getDate());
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
  calModal.classList.remove("show");
  tick();
}

calPrev.onclick = () => {
  if (calType === "shamsi") {
    const [jy, jm] = gregorianToJalali(calCurrentDate.getFullYear(), calCurrentDate.getMonth() + 1, 1);
    const newJm = jm === 1 ? 12 : jm - 1;
    const newJy = jm === 1 ? jy - 1 : jy;
    const [gy, gm, gd] = jalaliToGregorian(newJy, newJm, 1);
    calCurrentDate = new Date(gy, gm - 1, gd);} else {
    calCurrentDate.setMonth(calCurrentDate.getMonth() - 1);
  }
  renderCalendar();
};

calNext.onclick = () => {
  if (calType === "shamsi") {
    const [jy, jm] = gregorianToJalali(calCurrentDate.getFullYear(), calCurrentDate.getMonth() + 1, 1);
    const newJm = jm === 12 ? 1 : jm + 1;
    const newJy = jm === 12 ? jy + 1 : jy;
    const [gy, gm, gd] = jalaliToGregorian(newJy, newJm, 1);
    calCurrentDate = new Date(gy, gm - 1, gd);
  } else {
    calCurrentDate.setMonth(calCurrentDate.getMonth() + 1);
  }
  renderCalendar();
};

calTypeSwitch.onchange = () => {
  calType = calTypeSwitch.value;

  if (calType === "shamsi") {
    calWeekdays.innerHTML = ["ش", "ی", "د", "س", "چ", "پ", "ج"].map(d => `<div class="calWeekday">${d}</div>`).join("");
  } else {
    calWeekdays.innerHTML = ["S", "M", "T", "W", "T", "F", "S"].map(d => `<div class="calWeekday">${d}</div>`).join("");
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
  calModal.classList.add("show");
  calCurrentDate = selectedDate || new Date();
  renderCalendar();
};

calClose.onclick = () => calModal.classList.remove("show");
calModal.onclick = (e) => {
  if (e.target === calModal) calModal.classList.remove("show");
};

if (calWeekdays) {
  calWeekdays.innerHTML = ["ش", "ی", "د", "س", "چ", "پ", "ج"].map(d => `<div class="calWeekday">${d}</div>`).join("");
}

const MARKET_API = "https://nimaebrahimi.ir/marketapi/market.php";
const MARKET_POLL_MS     = 20000;
const MARKET_PINNED      = ["usdt", "btc", "eth", "doge"];
const MARKET_HISTORY_MAX = 40;
const KEY_MARKET_MODE    = "start_market_mode";
const MARKET_LIST_LIMIT  = 150;

let marketCoins          = [];
let marketBySymbol       = {};
let marketUpdatedAt      = 0;
let marketMode           = load(KEY_MARKET_MODE, "irt");
let marketFilter         = "all";
let marketSearchTerm     = "";
let marketSelectedSymbol = null;
let marketHistory        = {};
let marketFetchTimer     = null;
let marketFetching       = false;
let marketHasData        = false;

const marketModal        = $("#marketModal");
const marketBtn          = $("#marketBtn");
const marketCloseBtn     = $("#marketClose");
const marketBodyEl       = $("#marketBody");
const marketListEl       = $("#marketList");
const marketLoadingEl    = $("#marketLoading");
const marketEmptyEl      = $("#marketEmpty");
const marketErrorBox     = $("#marketErrorBox");
const marketRetryBtn     = $("#marketRetryBtn");
const marketPinnedRow    = $("#marketPinnedRow");
const marketSearchInput  = $("#marketSearch");
const marketFilterChips  = $("#marketFilterChips");
const marketModeSwitch   = $("#marketModeSwitch");
const marketUpdatedEl    = $("#marketUpdated");
const marketDetailBackEl = $("#marketDetailBack");
const marketDetailEmptyEl= $("#marketDetailEmpty");
const marketDetailContentEl = $("#marketDetailContent");
const statUsdtEl         = $("#statUsdt");
const statBtcEl          = $("#statBtc");

const sideMarketPinned      = $("#sideMarketPinned");
const sideMarketList        = $("#sideMarketList");
const sideMarketListWrap    = $("#sideMarketListWrap");
const sideMarketLoadingEl   = $("#sideMarketLoading");
const sideMarketEmptyEl     = $("#sideMarketEmpty");
const sideMarketErrorBox    = $("#sideMarketErrorBox");
const sideMarketRetryBtn    = $("#sideMarketRetryBtn");
const sideMarketSearchInput = $("#sideMarketSearch");
const sideMarketModeSwitch  = $("#sideMarketModeSwitch");
const sideMarketUpdatedEl   = $("#sideMarketUpdated");
const sideMarketExpandBtn   = $("#sideMarketExpand");
let sideMarketSearchTerm    = "";

function escHtml(s){
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}

function marketFieldFor(coin, mode){
  if(!coin) return null;
  if(mode === "rls")  return coin.priceRls;
  if(mode === "usdt") return coin.priceUsdt;
  if(coin.priceIrt !== null && coin.priceIrt !== undefined) return coin.priceIrt;

  if(coin.priceRls !== null && coin.priceRls !== undefined) return Number(coin.priceRls) / 10;
  return null;
}
function marketUnitLabel(mode){
  return mode === "rls" ? "ریال" : mode === "usdt" ? "تتر" : "تومان";
}
function formatMarketNumber(v){
  if(v === null || v === undefined || v === "" || isNaN(Number(v))) return "—";
  const n = Number(v);
  const abs = Math.abs(n);
  let digits;
  if(abs === 0)        digits = 0;
  else if(abs >= 1000)  digits = 0;
  else if(abs >= 1)     digits = 2;
  else if(abs >= 0.01)  digits = 4;
  else                  digits = 6;
  return n.toLocaleString("en-US", { maximumFractionDigits: digits });
}
function formatPrice(coin, mode){
  return formatMarketNumber(marketFieldFor(coin, mode));
}
function formatChangePct(change){
  const n = Number(change || 0);
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(2)}%`;
}
function rangePercent(price, low, high){
  price = Number(price); low = Number(low); high = Number(high);
  if(!isFinite(price) || !isFinite(low) || !isFinite(high) || high <= low) return 50;
  const pct = ((price - low) / (high - low)) * 100;
  return Math.max(2, Math.min(98, pct));
}

function buildSparkSvg(history, { w = 160, h = 28, positive = true } = {}){
  const color = positive ? "#05EFAA" : "#F04460";
  if(!history || history.length < 2){
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><line x1="0" y1="${h/2}" x2="${w}" y2="${h/2}" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/></svg>`;
  }
  const prices = history.map(p => p.price);
  const min = Math.min(...prices), max = Math.max(...prices);
  const range = (max - min) || (min || 1) * 0.001 || 1;
  const stepX = w / (history.length - 1);
  const pts = history.map((p,i) => [ (i*stepX), h - ((p.price - min)/range)*h ]);
  const path = pts.map((p,i) => (i===0?"M":"L") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  const areaPath = `${path} L${w},${h} L0,${h} Z`;
  const gid = "sg" + Math.random().toString(36).slice(2,9);
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${color}" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
    </linearGradient></defs>
    <path d="${areaPath}" fill="url(#${gid})" stroke="none"/>
    <path d="${path}" fill="none" stroke="${color}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`;
}
function buildDetailChartSvg(history, { w = 600, h = 150, positive = true } = {}){
  const color = positive ? "#05EFAA" : "#F04460";
  if(!history || history.length < 2){
    return `<svg viewBox="0 0 ${w} ${h}">
      <line x1="0" y1="${h*0.25}" x2="${w}" y2="${h*0.25}" stroke="rgba(255,255,255,0.06)"/>
      <line x1="0" y1="${h*0.5}"  x2="${w}" y2="${h*0.5}"  stroke="rgba(255,255,255,0.06)"/>
      <line x1="0" y1="${h*0.75}" x2="${w}" y2="${h*0.75}" stroke="rgba(255,255,255,0.06)"/>
      <text x="${w/2}" y="${h/2}" fill="rgba(255,255,255,0.35)" font-size="11" text-anchor="middle" font-family="Vazirmatn, sans-serif">در حال جمع‌آوری نمودار زنده…</text>
    </svg>`;
  }
  const prices = history.map(p => p.price);
  const min = Math.min(...prices), max = Math.max(...prices);
  const range = (max - min) || (min || 1) * 0.001 || 1;
  const pad = 10;
  const stepX = (w - pad*2) / (history.length - 1);
  const pts = history.map((p,i) => [ pad + (i*stepX), pad + (h - pad*2) - ((p.price - min)/range)*(h - pad*2) ]);
  const path = pts.map((p,i) => (i===0?"M":"L") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
  const areaPath = `${path} L${pts[pts.length-1][0]},${h-pad} L${pts[0][0]},${h-pad} Z`;
  const last = pts[pts.length-1];
  const gid = "dg" + Math.random().toString(36).slice(2,9);
  return `<svg viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${color}" stop-opacity="0.30"/>
      <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
    </linearGradient></defs>
    <line x1="0" y1="${h*0.25}" x2="${w}" y2="${h*0.25}" stroke="rgba(255,255,255,0.05)"/>
    <line x1="0" y1="${h*0.5}"  x2="${w}" y2="${h*0.5}"  stroke="rgba(255,255,255,0.05)"/>
    <line x1="0" y1="${h*0.75}" x2="${w}" y2="${h*0.75}" stroke="rgba(255,255,255,0.05)"/>
    <path d="${areaPath}" fill="url(#${gid})" stroke="none"/>
    <path d="${path}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="3.2" fill="${color}" stroke="rgba(5,9,20,1)" stroke-width="1.5"/>
  </svg>`;
}

async function fetchMarket(){
  if(marketFetching) return;
  marketFetching = true;
  try{
    const res = await fetch(MARKET_API, { cache: "no-store" });
    if(!res.ok) throw new Error("http " + res.status);
    const data = await res.json();
    if(!data || data.ok !== true || !Array.isArray(data.coins)) throw new Error("bad payload");

    marketCoins = data.coins;
    marketBySymbol = {};
    for(const c of marketCoins) marketBySymbol[c.symbol] = c;
    marketUpdatedAt = data.updatedAt ? data.updatedAt * 1000 : Date.now();
    marketHasData = true;

    pushHistoryForTrackedCoins();
    marketLoadingEl.classList.add("hidden");
    marketErrorBox.classList.add("hidden");
    if(sideMarketLoadingEl) sideMarketLoadingEl.classList.add("hidden");
    if(sideMarketErrorBox)  sideMarketErrorBox.classList.add("hidden");
    renderMarketAll();
  }catch(err){
    console.warn("Market fetch failed:", err);
    if(!marketHasData){
      marketLoadingEl.classList.add("hidden");
      marketErrorBox.classList.remove("hidden");
      if(sideMarketLoadingEl) sideMarketLoadingEl.classList.add("hidden");
      if(sideMarketErrorBox)  sideMarketErrorBox.classList.remove("hidden");
    }

  }finally{
    marketFetching = false;
    clearTimeout(marketFetchTimer);
    marketFetchTimer = setTimeout(fetchMarket, MARKET_POLL_MS);
  }
}

function pushHistoryForTrackedCoins(){
  const tracked = new Set(MARKET_PINNED);
  if(marketSelectedSymbol) tracked.add(marketSelectedSymbol);
  const now = Date.now();
  tracked.forEach(sym => {
    const c = marketBySymbol[sym];
    if(!c) return;
    if(!marketHistory[sym]) marketHistory[sym] = { irt: [], rls: [], usdt: [] };
    ["irt","rls","usdt"].forEach(m => {
      const v = marketFieldFor(c, m);
      if(v === null || v === undefined) return;
      const arr = marketHistory[sym][m];
      arr.push({ t: now, price: Number(v) });
      if(arr.length > MARKET_HISTORY_MAX) arr.shift();
    });
  });
}

function renderMarketAll(){
  updateMarketMeta();
  updateStatBar();
  renderPinned();
  renderList();
  if(marketSelectedSymbol) renderDetail(marketSelectedSymbol);
  renderSidebarMeta();
  renderSidebarPinned();
  renderSidebarList();
}

function renderSidebarMeta(){
  if(!sideMarketUpdatedEl) return;
  const d = new Date(marketUpdatedAt);
  sideMarketUpdatedEl.textContent = "به‌روزرسانی: " + d.toLocaleTimeString("fa-IR", { hour:"2-digit", minute:"2-digit", second:"2-digit" });
}

function updateMarketMeta(){
  if(!marketUpdatedEl) return;
  const d = new Date(marketUpdatedAt);
  marketUpdatedEl.textContent = "آخرین به‌روزرسانی: " + d.toLocaleTimeString("fa-IR", { hour:"2-digit", minute:"2-digit", second:"2-digit" });
}

function updateStatBar(){
  const usdt = marketBySymbol["usdt"];
  const btc  = marketBySymbol["btc"];
  if(usdt && statUsdtEl) statUsdtEl.textContent = formatMarketNumber(usdt.priceIrt);
  if(btc  && statBtcEl)  statBtcEl.textContent  = formatMarketNumber(btc.priceIrt);
}

function renderPinned(){
  if(!marketPinnedRow) return;
  marketPinnedRow.innerHTML = MARKET_PINNED.map(sym => {
    const c = marketBySymbol[sym];
    if(!c) return "";
    const change = Number(c.change || 0);
    const positive = change >= 0;
    const hist = (marketHistory[sym] && marketHistory[sym][marketMode]) || [];
    const spark = buildSparkSvg(hist, { positive });
    const price = formatPrice(c, marketMode);
    const displayName = sym === "usdt" ? "تتر (دلار)" : escHtml(c.faName || c.name);
    const active = marketSelectedSymbol === sym ? " active" : "";
    return `<div class="pinnedCard${active}" data-symbol="${sym}">
      <div class="pinnedHead">
        <img class="pinnedLogo" src="${escHtml(c.logo)}" alt="" onerror="this.style.visibility='hidden'"/>
        <div class="pinnedNames">
          <span class="pinnedFa">${displayName}</span>
          <span class="pinnedSym">${escHtml(c.symbol)}</span>
        </div>
      </div>
      <div class="pinnedSpark">${spark}</div>
      <div class="pinnedPriceRow">
        <span class="pinnedPrice">${price}</span>
        <span class="pinnedChange ${positive ? "up" : "down"}">${formatChangePct(change)}</span>
      </div>
    </div>`;
  }).join("");

  marketPinnedRow.querySelectorAll("[data-symbol]").forEach(el => {
    el.addEventListener("click", () => selectCoin(el.dataset.symbol));
  });
}

function getFilteredMarketList(searchTerm){
  const term = (searchTerm !== undefined ? searchTerm : marketSearchTerm).trim().toLowerCase();
  let list = marketCoins.filter(c => !c.toBeListed);
  if(term){
    list = list.filter(c =>
      c.symbol.toLowerCase().includes(term) ||
      (c.name || "").toLowerCase().includes(term) ||
      (c.faName || "").includes(searchTerm !== undefined ? searchTerm.trim() : marketSearchTerm.trim())
    );
  }
  if(marketFilter === "gainers"){
    list = list.filter(c => Number(c.change) > 0).sort((a,b) => Number(b.change) - Number(a.change));
  }else if(marketFilter === "losers"){
    list = list.filter(c => Number(c.change) < 0).sort((a,b) => Number(a.change) - Number(b.change));
  }
  return list;
}

function getSidebarList(){
  const term = sideMarketSearchTerm.trim().toLowerCase();
  let list = marketCoins.filter(c => !c.toBeListed);
  if(term){
    list = list.filter(c =>
      c.symbol.toLowerCase().includes(term) ||
      (c.name || "").toLowerCase().includes(term) ||
      (c.faName || "").includes(sideMarketSearchTerm.trim())
    );
  }
  return list;
}

function renderList(){
  if(!marketListEl) return;
  const list = getFilteredMarketList();
  const shown = list.slice(0, MARKET_LIST_LIMIT);
  marketEmptyEl.classList.toggle("hidden", shown.length > 0 || !marketHasData);

  marketListEl.innerHTML = shown.map(c => {
    const change = Number(c.change || 0);
    const positive = change >= 0;
    const price = formatPrice(c, marketMode);
    const pct = rangePercent(c.priceUsdt ?? c.priceIrt, c.dayLow, c.dayHigh);
    const active = marketSelectedSymbol === c.symbol ? " active" : "";
    return `<div class="coinRow${active}" data-symbol="${escHtml(c.symbol)}">
      <div class="coinInfo">
        <img class="coinLogo" src="${escHtml(c.logo)}" alt="" onerror="this.style.visibility='hidden'"/>
        <div class="coinNames">
          <span class="coinFa">${escHtml(c.faName || c.name)}</span>
          <span class="coinSym">${escHtml(c.symbol)}</span>
        </div>
      </div>
      <div class="coinRangeBar" title="بازه روزانه (کم تا زیاد)">
        <div class="fill" style="width:${pct}%"></div>
        <div class="dot" style="left:${pct}%"></div>
      </div>
      <div class="coinPrice">${price}</div>
      <div class="coinChange ${positive ? "up" : "down"}">${formatChangePct(change)}</div>
    </div>`;
  }).join("");

  marketListEl.querySelectorAll("[data-symbol]").forEach(el => {
    el.addEventListener("click", () => selectCoin(el.dataset.symbol));
  });
}

function renderSidebarPinned(){
  if(!sideMarketPinned) return;
  sideMarketPinned.innerHTML = MARKET_PINNED.slice(0, 3).map(sym => {
    const c = marketBySymbol[sym];
    if(!c) return "";
    const change = Number(c.change || 0);
    const positive = change >= 0;
    const hist = (marketHistory[sym] && marketHistory[sym][marketMode]) || [];
    const spark = buildSparkSvg(hist, { positive });
    const price = formatPrice(c, marketMode);
    const displayName = sym === "usdt" ? "تتر" : escHtml(c.faName || c.name);
    const active = marketSelectedSymbol === sym ? " active" : "";
    return `<div class="pinnedCard${active}" data-symbol="${sym}">
      <div class="pinnedHead">
        <img class="pinnedLogo" src="${escHtml(c.logo)}" alt="" onerror="this.style.visibility='hidden'"/>
        <div class="pinnedNames">
          <span class="pinnedFa">${displayName}</span>
          <span class="pinnedSym">${escHtml(c.symbol)}</span>
        </div>
      </div>
      <div class="pinnedSpark">${spark}</div>
      <div class="pinnedPriceRow">
        <span class="pinnedPrice">${price}</span>
        <span class="pinnedChange ${positive ? "up" : "down"}">${formatChangePct(change)}</span>
      </div>
    </div>`;
  }).join("");

  sideMarketPinned.querySelectorAll("[data-symbol]").forEach(el => {
    el.addEventListener("click", () => { selectCoin(el.dataset.symbol); openMarket(); });
  });
}

function renderSidebarList(){
  if(!sideMarketList) return;
  const list = getSidebarList();
  const shown = list.slice(0, MARKET_LIST_LIMIT);
  if(sideMarketEmptyEl) sideMarketEmptyEl.classList.toggle("hidden", shown.length > 0 || !marketHasData);

  sideMarketList.innerHTML = shown.map(c => {
    const change = Number(c.change || 0);
    const positive = change >= 0;
    const price = formatPrice(c, marketMode);
    const pct = rangePercent(c.priceUsdt ?? c.priceIrt, c.dayLow, c.dayHigh);
    const active = marketSelectedSymbol === c.symbol ? " active" : "";
    return `<div class="sideCoinRow${active}" data-symbol="${escHtml(c.symbol)}">
      <div class="sideCoinTop">
      <img
        class="sideCoinLogo"
        src="${escHtml(c.logo)}"
        alt=""
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
      />
      <span class="letterAvatar sideCoinLetter">${escHtml(c.symbol).charAt(0).toUpperCase()}</span>
        <div class="sideCoinNames">
          <span class="sideCoinFa">${escHtml(c.faName || c.name)}</span>
          <span class="sideCoinSym">${escHtml(c.symbol)}</span>
        </div>
        <div class="sideCoinPriceWrap">
          <span class="sideCoinPrice">${price}</span>
          <span class="sideCoinChange ${positive ? "up" : "down"}">${formatChangePct(change)}</span>
        </div>
      </div>
      <div class="sideCoinRange" title="بازه روزانه">
        <div class="fill" style="width:${pct}%"></div>
        <div class="dot" style="left:${pct}%"></div>
      </div>
    </div>`;
  }).join("");

  sideMarketList.querySelectorAll("[data-symbol]").forEach(el => {
    el.addEventListener("click", () => { selectCoin(el.dataset.symbol); openMarket(); });
  });
}

function selectCoin(symbol){
  marketSelectedSymbol = symbol;
  if(!marketHistory[symbol]) marketHistory[symbol] = { irt: [], rls: [], usdt: [] };
  renderList();
  renderPinned();
  renderDetail(symbol);
  if(window.innerWidth <= 900) marketBodyEl.classList.add("showDetail");
}

function renderDetail(symbol){
  const c = marketBySymbol[symbol];
  if(!c){
    marketDetailEmptyEl.classList.remove("hidden");
    marketDetailContentEl.classList.add("hidden");
    return;
  }
  marketDetailEmptyEl.classList.add("hidden");
  marketDetailContentEl.classList.remove("hidden");

  const change = Number(c.change || 0);
  const positive = change >= 0;

  $("#mdLogo").innerHTML = `<img src="${escHtml(c.logo)}" alt="" onerror="this.style.visibility='hidden'"/>`;
  $("#mdName").textContent = c.faName || c.name || c.symbol;
  $("#mdSymbol").textContent = (c.symbol || "").toUpperCase();
  $("#mdPrice").textContent = `${formatPrice(c, marketMode)} ${marketUnitLabel(marketMode)}`;
  const mdChangeEl = $("#mdChange");
  mdChangeEl.textContent = formatChangePct(change);
  mdChangeEl.className = "mdChange " + (positive ? "up" : "down");

  const hist = (marketHistory[symbol] && marketHistory[symbol][marketMode]) || [];
  $("#mdChartWrap").innerHTML = buildDetailChartSvg(hist, { positive });

  $("#mdDayLow").textContent  = formatMarketNumber(c.dayLow)  + " " + marketUnitLabel("usdt");
  $("#mdDayHigh").textContent = formatMarketNumber(c.dayHigh) + " " + marketUnitLabel("usdt");
  const pct = rangePercent(c.priceUsdt, c.dayLow, c.dayHigh);
  $("#mdRangeTrack").innerHTML = `<div class="marker" style="left:${pct}%"></div>`;

  const stats = [
    ["بازگشایی", formatMarketNumber(c.dayOpen)],
    ["بسته‌شدن", formatMarketNumber(c.dayClose)],
    ["بهترین خرید", formatMarketNumber(c.bestBuy)],
    ["بهترین فروش", formatMarketNumber(c.bestSell)],
    ["حجم معاملات", formatMarketNumber(c.volume)],
    ["تاریخ عرضه", c.listingDate ? String(c.listingDate).slice(0,10) : "—"],
  ];
  $("#mdStatsGrid").innerHTML = stats.map(([label,val]) =>
    `<div class="mdStat"><span class="mdStatLabel">${label}</span><span class="mdStatVal">${val}</span></div>`
  ).join("");
}

function openMarket(){
  marketModal.classList.add("show");
  marketModal.setAttribute("aria-hidden","false");
  if(!marketHasData){
    marketLoadingEl.classList.remove("hidden");
    marketErrorBox.classList.add("hidden");
  }
  fetchMarket();
}
function closeMarket(){
  marketModal.classList.remove("show");
  marketModal.setAttribute("aria-hidden","true");
}
if(marketBtn) marketBtn.addEventListener("click", openMarket);
if(marketCloseBtn) marketCloseBtn.addEventListener("click", closeMarket);
if(marketModal) marketModal.addEventListener("click", e => { if(e.target === marketModal) closeMarket(); });
document.addEventListener("keydown", e => {
  if(e.key === "Escape" && marketModal && marketModal.classList.contains("show")) closeMarket();
});

if(marketDetailBackEl){
  marketDetailBackEl.addEventListener("click", () => {
    marketBodyEl.classList.remove("showDetail");
  });
}
if(marketRetryBtn){
  marketRetryBtn.addEventListener("click", () => {
    marketErrorBox.classList.add("hidden");
    marketLoadingEl.classList.remove("hidden");
    fetchMarket();
  });
}
if(sideMarketRetryBtn){
  sideMarketRetryBtn.addEventListener("click", () => {
    sideMarketErrorBox.classList.add("hidden");
    sideMarketLoadingEl.classList.remove("hidden");
    fetchMarket();
  });
}
if(marketSearchInput){
  marketSearchInput.addEventListener("input", () => {
    marketSearchTerm = marketSearchInput.value;
    renderList();
  });
}
if(sideMarketSearchInput){
  sideMarketSearchInput.addEventListener("input", () => {
    sideMarketSearchTerm = sideMarketSearchInput.value;
    renderSidebarList();
  });
}
if(sideMarketExpandBtn){
  sideMarketExpandBtn.addEventListener("click", openMarket);
}
if(marketFilterChips){
  marketFilterChips.querySelectorAll(".fchip").forEach(chip => {
    chip.addEventListener("click", () => {
      marketFilterChips.querySelectorAll(".fchip").forEach(x => x.classList.remove("active"));
      chip.classList.add("active");
      marketFilter = chip.dataset.filter;
      renderList();
    });
  });
}

function syncModeButtonsUI(){
  document.querySelectorAll(".modeBtn").forEach(b => b.classList.toggle("active", b.dataset.mode === marketMode));
}
function onModeBtnClick(mode){
  marketMode = mode;
  save(KEY_MARKET_MODE, marketMode);
  syncModeButtonsUI();
  renderPinned();
  renderList();
  if(marketSelectedSymbol) renderDetail(marketSelectedSymbol);
  renderSidebarPinned();
  renderSidebarList();
}
[marketModeSwitch, sideMarketModeSwitch].forEach(sw => {
  if(!sw) return;
  sw.querySelectorAll(".modeBtn").forEach(btn => {
    btn.addEventListener("click", () => onModeBtnClick(btn.dataset.mode));
  });
});
syncModeButtonsUI();

init();