const fmt = d => new Date(d+"T12:00:00").toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"});
const daysAgo = d => { const t=new Date(); return Math.max(0,Math.round((Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()) - Date.parse(d))/864e5)); };
const ago = d => { const n = daysAgo(d); return n<=0?"today":n===1?"yesterday":n+" days ago"; };
const esc = s => s; // content is authored here, trusted


PROJECTS.sort((a,b)=> b.releases[0].date.localeCompare(a.releases[0].date));

document.getElementById("overview").innerHTML = PROJECTS.map(p=>{
  const r=p.releases[0], fresh=daysAgo(r.date)<=7;
  const art = p.img ? `<div class="thumb" style="background-image:url('${p.img}')"></div>` : `<div class="thumb ph" style="${phColor(p.id)}"><span>${p.name}</span></div>`;
  return `<div class="ov" role="button" tabindex="0" data-go="${p.id}">${art}
    <h3>${p.name}</h3>
    <div class="latest"><div class="row">${(()=>{const age=daysAgo(p.lastActivity||r.date); return fresh?'<span class="pill new">NEW</span>':age>100?'<span class="pill dormant">DORMANT</span>':age>14?'<span class="pill quiet">QUIET</span>':'<span class="pill recent">RECENT</span>';})()}${deadLinks(p).length?'<span class="pill deadlink" title="A link for this project stopped working">DEAD LINK</span>':''}<span class="pill ver">${r.v}</span><span class="pill">${ago(r.date)}</span></div></div></div>`;
}).join("");

const list = (items)=> items.map(i=>`<li>${i}</li>`).join("");

document.getElementById("projects").innerHTML = PROJECTS.map(p=>{
  const feats = p.features.map(([h,t])=>`<div class="fcard"><h4>${h}</h4><p>${t}</p></div>`).join("");
  const roster = p.roster ? `<div class="roster"><h4>Imported fighters</h4>
     <div class="chips">${p.roster.t7.map(n=>`<span class="chip">${n}</span>`).join("")}${p.roster.t8.map(n=>`<span class="chip t8">${n} · T8</span>`).join("")}</div>
     <div class="missing"><b>Not working yet:</b> ${p.roster.missing}</div></div>` : "";
  const rels = p.releases.map((r,i)=>`
    <details class="rel" ${i===0?"open":""}>
      <summary><span class="pill ver">${r.v}</span><span class="t">${r.title}</span><span class="d">${r.when||fmt(r.date)}</span></summary>
      <div class="rbody">
        <p class="lead">${r.lead}</p>
        <ul>${list(r.highlights)}</ul>
        ${r.perf&&r.perf.length?`<div class="block perf"><h5>⚡ Performance</h5><ul>${list(r.perf)}</ul></div>`:""}
        ${r.heads&&r.heads.length?`<div class="block heads"><h5>Heads up when updating</h5><ul>${list(r.heads)}</ul></div>`:""}
        ${r.fixes&&r.fixes.length?`<details class="fixes"><summary>Bug fixes & small changes (${r.fixes.length})</summary><ul>${list(r.fixes)}</ul></details>`:""}
      </div>
    </details>`).join("");
  return `<section class="project" id="${p.id}">
    <div class="ph"><div><h2>${p.name}</h2><div class="by">${p.game}</div></div>
      <div class="row"><span class="pill ver">${p.releases[0].v}</span><a class="pill" href="${p.link||'https://github.com/'+p.repo}">${p.source||'GitHub'} ↗</a></div></div>
    <p class="blurb">${p.blurb}</p>
    <div class="statusbox">${p.status}</div>
    <div class="tabs"><button class="tab on" data-t="f">Main features</button><button class="tab" data-t="u">Recent updates</button></div>
    <div class="pane" data-p="f"><div class="feat">${feats}</div>${roster}
      ${p.coming?`<div class="coming"><b>Coming next:</b> ${p.coming}</div>`:""}</div>
    <div class="pane" data-p="u" hidden>${rels}</div>
    ${srcBox(p)}
  </section>`;
}).join("");

function deadLinks(p){ return (typeof LINKCHECK!=="undefined" && LINKCHECK.dead[p.id]) || []; }
function srcBox(p){
  const srcs=sourcesFor(p), dc=srcs.some(x=>x.type==="discord"), dead=deadLinks(p);
  const deadNote = u => { const d=dead.find(x=>x.url===u); return d?`<span class="deadnote">Dead link: ${d.reason}, since ${fmt(d.since)}</span>`:""; };
  return `<div class="srcbox"><div class="srch">Where updates come from</div>
    ${srcs.map(x=>`<div class="srcrow">${x.url?`<a class="pill src-${x.type}" href="${x.url}" target="_blank" rel="noopener">${SOURCE_TYPES[x.type].label} ↗</a>`:`<span class="pill src-${x.type}">${SOURCE_TYPES[x.type].label}</span>`}<span>${x.note}</span>${deadNote(x.url)}</div>`).join("")}
    ${dead.filter(d=>!srcs.some(x=>x.url===d.url)).map(d=>`<div class="srcrow"><span class="pill deadlink">DEAD LINK</span><span>${d.url}</span><span class="deadnote">${d.reason}, since ${fmt(d.since)}</span></div>`).join("")}
    ${dc?`<div class="srcwarn">This project also posts news on Discord, which the tracker can't read, so this page may lag behind until the news reaches its public pages.</div>`:""}
  </div>`;
}
function phColor(id){ const list=PROJECTS.filter(x=>!x.img).map(x=>x.id).sort(); const i=list.indexOf(id);
  const hue=Math.round(150+i*360/Math.max(list.length,1))%360;
  return `background:radial-gradient(120% 140% at 20% 0%,hsl(${hue} 85% 62%) 0%,hsl(${hue} 70% 38%) 45%,hsl(${(hue+25)%360} 65% 16%) 100%)`; }
let current=null;
function place(){
  // put the open panel right after the last card in the clicked card's row
  if(!current) return;
  const grid=document.getElementById("overview"), sec=document.getElementById(current), card=grid.querySelector(`.ov[data-go="${current}"]`);
  if(!sec||!card) return;
  const cards=[...grid.querySelectorAll(".ov")], top=card.offsetTop;
  let last=card; for(const c of cards){ if(Math.abs(c.offsetTop-top)<4) last=c; }
  if(last.nextElementSibling!==sec) last.after(sec);
}
function select(id, scroll){
  if(!PROJECTS.some(p=>p.id===id)) id=null;
  current=id;
  document.querySelectorAll(".ov").forEach(el=>{const on=el.dataset.go===id; el.classList.toggle("sel",on); el.setAttribute("aria-pressed",on);});
  const store=document.getElementById("projects");
  document.querySelectorAll("section.project").forEach(sec=>{ sec.hidden = sec.id!==id; if(sec.id!==id && sec.parentElement!==store) store.appendChild(sec); });
  place();
  if(typeof view==="undefined"||view==="tracker"){ try{ history.replaceState(null,"", id ? "#"+id : location.pathname+location.search); }catch(e){} }
  if(id && scroll){ const card=document.querySelector(`.ov[data-go="${id}"]`); const r=card.getBoundingClientRect(); if(r.top<0||r.bottom>innerHeight) card.scrollIntoView({behavior:"smooth",block:"start"}); }
}
function toggle(id){ select(current===id?null:id,true); }
document.querySelectorAll(".ov").forEach(el=>{
  el.addEventListener("click",()=>toggle(el.dataset.go));
  el.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); toggle(el.dataset.go);} });
});
let rt; window.addEventListener("resize",()=>{ clearTimeout(rt); rt=setTimeout(()=>{ if(current){ document.getElementById("projects").appendChild(document.getElementById(current)); place(); } },120); });

/* ================= NEWSLETTER ================= */
/* Issues are weekly, monthly or yearly. Newest first; on the same day, the bigger roundup comes first. */
const NL_RANK={yearly:3,monthly:2,weekly:1};
const NL_TYPE={
  weekly:{label:"Weekly",kick:"The weekly fan-port dispatch",sub:"Everything worth saving from the past week",stories:"Headlines",also:"Quick saves",watch:"Watch list for next week",newc:"New on the tracker"},
  monthly:{label:"Monthly",kick:"Month in review",sub:"The biggest moves of the month, minus the patch-note noise",stories:"The big stories",also:"Also this month",watch:"Watch list for next month",newc:"Joined the tracker this month"},
  yearly:{label:"Yearly",kick:"Year in review",sub:"The year's biggest moments in fan ports",stories:"Stories of the year",also:"Also this year",watch:"Watch list for next year",newc:"Joined the tracker this year"}
};
const NEWS = (window.NEWS || []).map(n=>({type:"weekly",...n})).sort((a,b)=> b.published.localeCompare(a.published) || NL_RANK[b.type]-NL_RANK[a.type] || (b.no||0)-(a.no||0));
const nlSlug = n => n.type==="weekly" ? String(n.no) : n.id;
const nlShort = n => n.type==="weekly" ? "#"+n.no : n.period;


function nlPic(p){ return p.img ? `background-image:url('${p.img}')` : phColor(p.id); }
function renderNews(id){
  const n = NEWS.find(x=>x.id===id) || NEWS[0]; const T = {...(NL_TYPE[n.type] || NL_TYPE.weekly), ...(n.labels||{})};
  const P = Object.fromEntries(PROJECTS.map(p=>[p.id,p]));
  const story = s => { const p=P[s.pid]; return `<article class="nl-story">
      <div class="pic" style="${nlPic(p)}">${p.img?"":p.name}</div>
      <div><div class="kicker">${s.kicker}</div><h4>${s.title}</h4>${s.body}
      <button class="go" data-open="${p.id}">Open ${p.name} in the tracker →</button></div></article>`; };
  const deco = n.style==="festive" ? `<div class="nl-garland" aria-hidden="true">${"<i></i>".repeat(24)}</div><div class="nl-snow" aria-hidden="true">${"<i>❄</i>".repeat(18)}</div>` : "";
  document.getElementById("view-news").innerHTML = `<div class="nl${n.style?" nl-"+n.style:""}">
    <div class="nl-mast nl-${n.type}">${deco}
      <div class="kick">${T.kick}</div>
      <h2>The Memory Card</h2>
      <div class="sub">${T.sub}</div>
      <div class="nl-meta"><span class="nl-type ${n.type}">${T.label}</span>${n.type==="weekly"?`<span>Issue <b>#${n.no}</b></span>`:`<span><b>${n.period}</b></span>`}<span>Covering <b>${fmt(n.from).replace(/, \d{4}$/,"")} – ${fmt(n.to)}</b></span><span>Published <b>${fmt(n.published)}</b></span></div>
      ${NEWS.length>1?`<div class="nl-archive">${["yearly","monthly","weekly"].filter(t=>NEWS.some(x=>x.type===t)).map(t=>`<div class="nl-issues"><span class="nl-type ${t}">${NL_TYPE[t].label}</span>${
        NEWS.filter(x=>x.type===t).map(x=>`<button data-issue="${x.id}" class="${x.id===n.id?"on":""}">${nlShort(x)}</button>`).join("")}</div>`).join("")}</div>`:""}
    </div>
    <div class="nl-body">
      <div class="nl-lead"><h3>${n.headline}</h3><div class="deck">${n.deck}</div>${n.lead.map(t=>`<p>${t}</p>`).join("")}</div>
      <div class="nl-stats">${n.stats.map(([b,s])=>`<div class="nl-stat"><b>${b}</b><span>${s}</span></div>`).join("")}</div>
      <div class="nl-h">${T.stories}</div>
      ${n.stories.map(story).join("")}
      ${n.awards&&n.awards.length?`<div class="nl-h">${n.type==="yearly"?"Awards of the year":"The monthly honours"}</div>
      <div class="nl-awards">${n.awards.map(([title,id,t])=>{const p=P[id];return `<button class="nl-award" data-open="${id}"><span class="t" style="${nlPic(p)}"></span><span><i>${title}</i><b>${p.name}</b><span>${t}</span></span></button>`;}).join("")}</div>`:""}
      ${n.newcomers&&n.newcomers.length?`<div class="nl-h">${T.newc}</div>
      <div class="nl-new">${n.newcomers.map(([id,t])=>{const p=P[id];return `<button class="nl-newc" data-open="${id}"><span class="t" style="${nlPic(p)}"></span><span><b>${p.name}</b><span>${t}</span></span></button>`;}).join("")}</div>`:""}
      ${n.quick&&n.quick.length?`<div class="nl-h">${T.also}</div>
      <ul class="nl-quick">${n.quick.map(q=>`<li>${q}</li>`).join("")}</ul>`:""}
      ${n.quiet?`<div class="nl-h">${T.quiet||"The quiet corner"}</div>
      <p class="nl-quiet">${n.quiet}</p>`:""}
      ${n.watch&&n.watch.length?`<div class="nl-h">${n.watchTitle||T.watch}</div>
      <ul class="nl-quick">${n.watch.map(q=>`<li>${q}</li>`).join("")}</ul>`:""}
      <div class="nl-sign"><b>${T.sign||"Save complete"}</b><br>${n.signoff}</div>
    </div></div>`;
  const v=document.getElementById("view-news");
  v.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>{ showView("tracker"); select(b.dataset.open,true); }));
  v.querySelectorAll("[data-issue]").forEach(b=>b.addEventListener("click",()=>{ renderNews(b.dataset.issue); try{history.replaceState(null,"","#news-"+nlSlug(NEWS.find(x=>x.id===b.dataset.issue)));}catch(e){} }));
}
/* ---------- Release calendar: one entry per project per day ---------- */
const CAL={};
PROJECTS.forEach(p=>p.releases.forEach(r=>{ const d=CAL[r.date]||(CAL[r.date]={}); (d[p.id]||(d[p.id]={p,rels:[]})).rels.push(r); }));
const calDay = d => Object.values(CAL[d]||{}).sort((a,b)=>a.p.name.localeCompare(b.p.name));
const ymd = (y,m,d) => `${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
const todayStr = (()=>{ const t=new Date(); return ymd(t.getFullYear(),t.getMonth(),t.getDate()); })();
const calMonths = [...new Set(Object.keys(CAL).map(d=>d.slice(0,7)))].sort();
let calYM = todayStr.slice(0,7), calSel = null;
function calShift(ym,n){ let [y,m]=ym.split("-").map(Number); m+=n; while(m<1){m+=12;y--;} while(m>12){m-=12;y++;} return `${y}-${String(m).padStart(2,"0")}`; }
function calEntryText(e){ const r=e.rels; return r.length>1 ? `${r.length} releases · ${r[r.length-1].v} → ${r[0].v}` : r[0].v; }
function renderCal(ym, day){
  calYM = ym; const [y,m] = ym.split("-").map(Number), mi=m-1;
  const first = new Date(y,mi,1).getDay(), n = new Date(y,m,0).getDate();
  const days = []; for(let d=1; d<=n; d++) days.push(ymd(y,mi,d));
  const active = days.filter(d=>CAL[d]);
  const entries = active.reduce((a,d)=>a+calDay(d).length,0);
  const projects = new Set(active.flatMap(d=>calDay(d).map(e=>e.p.id))).size;
  const busiest = active.slice().sort((a,b)=>calDay(b).length-calDay(a).length)[0];
  calSel = day && day.startsWith(ym) ? day : (active.includes(calSel) ? calSel : (active.includes(todayStr)?todayStr:active[active.length-1]||null));
  const label = new Date(y,mi,1).toLocaleDateString(undefined,{month:"long",year:"numeric"});
  const prev = calShift(ym,-1), next = calShift(ym,1);
  const canPrev = prev >= (calMonths[0]||ym), canNext = next <= todayStr.slice(0,7);
  let cells = "";
  for(let i=0;i<first;i++) cells += `<div class="cal-day empty"></div>`;
  for(const d of days){
    const es = calDay(d), num = Number(d.slice(8));
    cells += `<div class="cal-day${es.length?" has":""}${d===todayStr?" today":""}${d===calSel?" sel":""}"${es.length?` role="button" tabindex="0" data-day="${d}"`:""}>
      <div class="cal-num">${num}${es.length?`<span class="cal-count">${es.length}</span>`:""}</div>
      ${es.slice(0,3).map(e=>`<div class="cal-chip" title="${e.p.name} · ${calEntryText(e)}"><span class="t" style="${nlPic(e.p)}"></span><span class="n">${e.p.name}</span></div>`).join("")}
      ${es.length>3?`<div class="cal-more">+${es.length-3} more</div>`:""}
    </div>`;
  }
  const sel = calSel ? calDay(calSel) : [];
  const v = document.getElementById("view-cal");
  v.innerHTML = `<div class="nl cal">
    <div class="nl-mast cal-mast">
      <div class="kick">Release calendar</div>
      <div class="cal-nav">
        <button data-ym="${prev}" ${canPrev?"":"disabled"} aria-label="Previous month">◀</button>
        <h2>${label}</h2>
        <button data-ym="${next}" ${canNext?"":"disabled"} aria-label="Next month">▶</button>
      </div>
      <div class="sub">${entries?`${entries} update${entries>1?"s":""} from ${projects} project${projects>1?"s":""}${busiest?` · busiest day ${fmt(busiest).replace(/, \d{4}$/,"")} (${calDay(busiest).length})`:""}`:"No releases recorded this month yet"}</div>
      ${ym!==todayStr.slice(0,7)?`<div class="nl-issues"><button data-ym="${todayStr.slice(0,7)}">Back to this month</button></div>`:""}
    </div>
    <div class="nl-body">
      <div class="cal-grid">${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(w=>`<div class="cal-wd">${w}</div>`).join("")}${cells}</div>
      <p class="cal-foot">One entry per project per day: several releases on the same day are combined. Dates are release dates as recorded by the tracker; days before a project joined the tracker may be incomplete.</p>
      ${calSel?`<div class="nl-h">${new Date(calSel+"T12:00:00").toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"})}</div>
      <div class="nl-new">${sel.map(e=>`<button class="nl-newc" data-open="${e.p.id}"><span class="t" style="${nlPic(e.p)}"></span><span><b>${e.p.name}</b><span class="cal-v">${calEntryText(e)}</span><span>${e.rels.map(r=>r.title).join(" · ")}</span></span></button>`).join("")}</div>`:""}
    </div></div>`;
  v.querySelectorAll("[data-ym]").forEach(b=>b.addEventListener("click",()=>{ renderCal(b.dataset.ym); try{history.replaceState(null,"","#calendar-"+calYM);}catch(e){} }));
  v.querySelectorAll("[data-day]").forEach(c=>{ const go=()=>{ renderCal(calYM,c.dataset.day); try{history.replaceState(null,"","#calendar-"+c.dataset.day);}catch(e){} document.querySelector("#view-cal .nl-h")?.scrollIntoView({behavior:"smooth",block:"nearest"}); };
    c.addEventListener("click",go); c.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); go(); } }); });
  v.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>{ showView("tracker"); select(b.dataset.open,true); }));
}

/* ---------- Tracker sort: recent (default) or grouped by franchise ---------- */
const SORT_KEY="mt-sort";
let sortMode="recent"; try{ if(localStorage.getItem(SORT_KEY)==="franchise") sortMode="franchise"; }catch(e){}
function applySort(mode, save){
  sortMode = mode==="franchise" ? "franchise" : "recent";
  const grid=document.getElementById("overview");
  if(current) document.getElementById("projects").appendChild(document.getElementById(current));
  grid.querySelectorAll(".ov-h").forEach(h=>h.remove());
  const card = id => grid.querySelector(`.ov[data-go="${id}"]`);
  if(sortMode==="recent"){ PROJECTS.forEach(p=>grid.appendChild(card(p.id))); }
  else {
    const groups={}; PROJECTS.forEach(p=>{ const f=(typeof FRANCHISE!=="undefined"&&FRANCHISE[p.id])||"Other"; (groups[f]||(groups[f]=[])).push(p); });
    Object.keys(groups).sort((a,b)=> a==="Other"?1:b==="Other"?-1:a.localeCompare(b)).forEach(f=>{
      const h=document.createElement("div"); h.className="ov-h nl-h"; h.innerHTML=`${f}<span class="ov-hn">${groups[f].length}</span>`; grid.appendChild(h);
      groups[f].forEach(p=>grid.appendChild(card(p.id)));   // PROJECTS is newest-first, so each group stays newest-first
    });
  }
  document.querySelectorAll(".sortpick button").forEach(b=>b.classList.toggle("on",b.dataset.sort===sortMode));
  if(save){ try{ localStorage.setItem(SORT_KEY,sortMode); }catch(e){} }
  place();
}
document.querySelectorAll(".sortpick button").forEach(b=>b.addEventListener("click",()=>applySort(b.dataset.sort,true)));
applySort(sortMode);

let view="tracker";
function showView(v){
  view=v;
  document.querySelector(".sortpick").hidden = v!=="tracker";
  document.getElementById("view-tracker").hidden = v!=="tracker";
  document.getElementById("view-news").hidden = v!=="news";
  document.getElementById("view-cal").hidden = v!=="cal";
  document.querySelector("footer").hidden = v!=="tracker";
  document.querySelectorAll(".views > button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));
  if(v==="news"){ select(null); try{history.replaceState(null,"","#news");}catch(e){} window.scrollTo({top:0}); }
  else if(v==="cal"){ select(null); renderCal(calYM); try{history.replaceState(null,"","#calendar");}catch(e){} window.scrollTo({top:0}); }
  else if(!current){ try{history.replaceState(null,"",location.pathname+location.search);}catch(e){} }
}
document.querySelectorAll(".views > button").forEach(b=>b.addEventListener("click",()=>{ showView(b.dataset.v); if(b.dataset.v==="news") b.querySelector(".dot")?.remove(); }));
renderNews(NEWS[0].id);

function route(){ const h=location.hash.slice(1);
  if(h.startsWith("calendar")){ const m=h.match(/^calendar-(\d{4}-\d{2})(-\d{2})?$/); showView("cal"); if(m){ renderCal(m[1], m[2]?m[1]+m[2]:null); try{history.replaceState(null,"","#"+h);}catch(e){} } }
  else if(h.startsWith("news")){ const m=h.match(/^news-(.+)$/); showView("news"); if(m) renderNews(/^\d+$/.test(m[1])?"issue-"+m[1]:m[1]); }
  else { if(view!=="tracker") showView("tracker"); if(h!==current) select(h); } }
window.addEventListener("hashchange",route);
route();
document.querySelectorAll("section.project").forEach(sec=>{
  sec.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{
    sec.querySelectorAll(".tab").forEach(b=>b.classList.toggle("on",b===btn));
    sec.querySelectorAll(".pane").forEach(pn=>pn.hidden = pn.dataset.p!==btn.dataset.t);
  }));
});


