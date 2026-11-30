/* Theme picker: PS2 (default) plus seasonal and dashboard themes. */
(function(){
const THEMES = [
  {id:"ps2",          name:"PS2 / GameCube",   note:"The original",                  font:null},
  {id:"xmas",         name:"Christmas",        note:"Snow, lights and snow caps",     font:"Mountains+of+Christmas:wght@700"},
  {id:"halloween",    name:"Halloween",        note:"Bats, cobwebs and a full moon",  font:"Creepster"},
  {id:"thanksgiving", name:"Thanksgiving",     note:"Light and warm, falling leaves", font:"Bree+Serif", light:true},
  {id:"easter",       name:"Easter",           note:"Pastels, petals and eggs",       font:"Fredoka:wght@500;600;700"},
  {id:"july",         name:"Fourth of July",   note:"Fireworks and bunting",          font:"Bebas+Neue"},
  {id:"wii",          name:"Wii",              note:"Bright white Wii Menu style",    font:"Nunito:wght@600;700;800", light:true},
  {id:"xbox",         name:"Xbox",             note:"Dark with the classic green glow",   font:"Open+Sans:wght@300;400;600"},
  {id:"ps3",          name:"PS3",              note:"XMB waves on deep blue",         font:"Open+Sans:wght@300;400;600"}
];
const KEY = "mt-theme";
const rnd = (a,b) => a + Math.random()*(b-a);
const $ = s => document.querySelector(s);

function loadFont(t){
  if(!t.font || document.getElementById("font-"+t.id)) return;
  const l=document.createElement("link"); l.id="font-"+t.id; l.rel="stylesheet";
  l.href="https://fonts.googleapis.com/css2?family="+t.font+"&display=swap"; document.head.appendChild(l);
}

/* ---------- particles and decorations per theme ---------- */
function particles(id){
  const fx=$("#fx"); if(!fx) return; let h="";
  if(id==="ps2"){
    for(let i=0;i<28;i++){const sz=rnd(3,12).toFixed(1); h+=`<i style="left:${rnd(0,100).toFixed(1)}%;width:${sz}px;height:${sz}px;animation-duration:${rnd(10,26).toFixed(1)}s;animation-delay:-${rnd(0,20).toFixed(1)}s"></i>`;}
  } else if(id==="xmas"){
    for(let i=0;i<55;i++){const flake=Math.random()<.35; const sz=flake?rnd(10,20):rnd(3,7);
      h+= flake ? `<span class="p" style="left:${rnd(0,100)}%;font-size:${sz}px;color:#fff;opacity:${rnd(.5,.95)};animation:fall ${rnd(10,20)}s linear -${rnd(0,20)}s infinite">❄</span>`
                : `<span class="p" style="left:${rnd(0,100)}%;width:${sz}px;height:${sz}px;border-radius:50%;background:#fff;opacity:${rnd(.4,.9)};filter:blur(.4px);animation:fall ${rnd(8,18)}s linear -${rnd(0,18)}s infinite"></span>`;}
  } else if(id==="halloween"){
    for(let i=0;i<7;i++) h+=`<span class="p" style="top:${rnd(8,55)}vh;left:0;font-size:${rnd(18,30)}px;animation:flyx ${rnd(14,26)}s linear -${rnd(0,26)}s infinite"><span style="display:inline-block;animation:flap .35s ease-in-out infinite">🦇</span></span>`;
    for(let i=0;i<22;i++){const sz=rnd(2,5); h+=`<span class="p" style="left:${rnd(0,100)}%;width:${sz}px;height:${sz}px;border-radius:50%;background:radial-gradient(circle,#ffd18a,#ff7a00 60%,transparent);animation:ember ${rnd(10,20)}s linear -${rnd(0,20)}s infinite"></span>`;}
  } else if(id==="thanksgiving"){
    const L=["🍁","🍂","🍁","🍂","🌾"];
    for(let i=0;i<24;i++) h+=`<span class="p" style="left:${rnd(0,100)}%;font-size:${rnd(16,28)}px;opacity:${rnd(.6,.95)};animation:leaf ${rnd(12,22)}s linear -${rnd(0,22)}s infinite">${L[i%L.length]}</span>`;
  } else if(id==="easter"){
    const C=["#ffb3e6","#bff5df","#fff3a8","#d6c4ff","#ffd1b3"];
    for(let i=0;i<34;i++){const w=rnd(7,13); h+=`<span class="p" style="left:${rnd(0,100)}%;width:${w}px;height:${w*1.4}px;border-radius:60% 0 60% 0;background:${C[i%C.length]};opacity:${rnd(.55,.9)};animation:leaf ${rnd(12,22)}s linear -${rnd(0,22)}s infinite"></span>`;}
  } else if(id==="july"){
    const C=["#ff4d5e","#ffffff","#5b8cff","#ffd166"];
    for(let i=0;i<7;i++){const c=C[i%C.length], c2=C[(i+1)%C.length]; let sh=[];
      for(let k=0;k<18;k++){const a=k/18*Math.PI*2, r=46; sh.push(`${(Math.cos(a)*r).toFixed(1)}px ${(Math.sin(a)*r).toFixed(1)}px 0 1px ${k%2?c:c2}`);
        sh.push(`${(Math.cos(a)*r*.55).toFixed(1)}px ${(Math.sin(a)*r*.55).toFixed(1)}px 0 0 ${c}`);}
      h+=`<span class="fw" style="left:${rnd(6,94)}%;top:${rnd(8,55)}vh;box-shadow:${sh.join(",")};animation-delay:${rnd(0,6).toFixed(1)}s;animation-duration:${rnd(2.8,4.2).toFixed(1)}s"></span>`;}
    for(let i=0;i<26;i++) h+=`<span class="star" style="left:${rnd(0,100)}%;top:${rnd(0,70)}vh;font-size:${rnd(6,12)}px;animation-delay:-${rnd(0,3)}s">✦</span>`;
  } else if(id==="xbox"){
    for(let i=0;i<24;i++){const sz=rnd(2,6); h+=`<span class="p" style="left:${rnd(0,100)}%;width:${sz}px;height:${sz}px;border-radius:50%;background:radial-gradient(circle,#e6ffc8,#7ed321 60%,transparent);animation:ember ${rnd(12,24)}s linear -${rnd(0,24)}s infinite"></span>`;}
  } else if(id==="wii"){
    for(let i=0;i<38;i++){const sz=Math.random()<.2?rnd(34,60):rnd(8,28); const k=Math.random()<.45?"f":"o";
      h+=`<span class="p wbub ${k}" style="left:${rnd(0,100)}%;top:${rnd(2,92)}vh;width:${sz}px;height:${sz}px;opacity:${rnd(.45,.95)};animation:drift ${rnd(9,20)}s ease-in-out -${rnd(0,20)}s infinite"></span>`;}
  } else if(id==="ps3"){
    for(let i=0;i<26;i++){const sz=rnd(2,5); h+=`<span class="p" style="left:${rnd(0,100)}%;top:${rnd(0,100)}vh;width:${sz}px;height:${sz}px;border-radius:50%;background:#fff;opacity:${rnd(.25,.7)};box-shadow:0 0 6px #fff;animation:drift ${rnd(8,16)}s ease-in-out -${rnd(0,16)}s infinite"></span>`;}
  }
  fx.innerHTML=h;
}
function decor(id){
  let d=$("#decor"); if(!d){d=document.createElement("div"); d.id="decor"; document.body.prepend(d);}
  let h="";
  if(id==="xmas"){const C=["#ff4d4d","#ffd166","#4dd2ff","#7dff8a","#ff8af0"]; h='<div class="lights">';
    for(let i=0;i<40;i++) h+=`<b style="left:${(i*2.5+1.2).toFixed(1)}%;background:${C[i%5]};box-shadow:0 0 10px 2px ${C[i%5]};animation-delay:-${(i%7)*.3}s"></b>`; h+='</div>';
    const orn=[[48,60],[80,95],[38,108],[95,140],[60,150],[118,150],[30,175],[72,190],[140,190],[100,205],[50,215],[160,215]];
    h+='<div class="tree"><span class="star">★</span><span class="tier t1"></span><span class="tier t2"></span><span class="tier t3"></span><span class="trunk"></span>'+
      orn.map((p,i)=>`<b style="left:${p[0]+4}px;top:${p[1]}px;background:${C[i%5]};color:${C[i%5]};animation-delay:-${(i%5)*.35}s"></b>`).join("")+
      '<span class="gifts">🎁🎁</span></div>';}
  else if(id==="halloween"){const web=`<svg class="web WH" viewBox="0 0 220 220"><g fill="none" stroke="#d8d4ec" stroke-width="1.2">
      <path d="M0 0 L220 60 M0 0 L170 170 M0 0 L60 220 M0 0 L120 210 M0 0 L210 120"/>
      <path d="M38 10 Q45 35 34 44 Q52 40 60 56 Q63 30 76 20 Q55 22 38 10Z"/><path d="M76 20 Q90 55 68 88 Q100 78 118 104 Q120 60 150 40 Q110 45 76 20Z"/>
      <path d="M150 40 Q165 100 128 150 Q170 135 200 170 Q190 110 214 72"/></g></svg>`;
    h=web.replace("WH","l")+web.replace("WH","r")+'<div class="spider"></div>';}
  else if(id==="thanksgiving"){h='<div class="garland">'; for(let i=0;i<14;i++) h+=`<span style="animation-delay:-${(i%5)*.4}s">${i%2?"🍂":"🍁"}</span>`; h+='</div>';}
  else if(id==="easter"){const C=["#ffb3e6","#bff5df","#fff3a8","#d6c4ff","#ffd1b3","#9fd8ff"]; h='<div class="eggs">';
    for(let i=0;i<9;i++){const a=C[i%6],b=C[(i+2)%6]; h+=`<b style="background:repeating-linear-gradient(0deg,${a} 0 6px,${b} 6px 9px,${a} 9px 14px,#fff 14px 16px);animation-delay:-${i*.35}s"></b>`;} h+='</div>';}
  else if(id==="wii"){h='<div class="wiibar"><i></i><i></i></div>';}
  else if(id==="ps3"){h='<svg class="xmbwave" viewBox="0 0 1600 600" preserveAspectRatio="none">'+
    '<path class="fill" fill="#fff" fill-opacity=".08"/><path class="line" stroke-width="14" stroke-opacity=".18"/><path class="line" stroke-width="3" stroke-opacity=".38"/><path class="line" stroke-width="1.5" stroke-opacity=".22"/></svg>';}
  else if(id==="xbox"){h='<div class="ring"></div>';}
  else if(id==="july"){const C=["#e63946","#ffffff","#2f5bd8"]; h='<div class="bunting">'; for(let i=0;i<60;i++) h+=`<b style="background:${C[i%3]};animation-delay:-${(i%6)*.3}s"></b>`; h+='</div>';}
  d.innerHTML=h;
  if(id==="ps3") startWave(); else stopWave();
}
/* PS3: animated XMB ribbon */
let waveRAF=null;
function stopWave(){ if(waveRAF) cancelAnimationFrame(waveRAF); waveRAF=null; }
function startWave(){
  stopWave(); const svg=document.querySelector(".xmbwave"); if(!svg) return;
  const still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [fillP,band,line,line2]=svg.querySelectorAll("path"); const W=1600, step=16, t0=performance.now();
  /* each wave keeps its place but its crests rise, fall and roll gently, like water */
  const wave=(t,base,a1,f1,s1,a2,f2,s2,ph)=>{ const pts=[]; for(let x=0;x<=W;x+=step){ const p=x/W*Math.PI*2;
      const swell=1+.35*Math.sin(t*.4+ph);
      pts.push([x, base + swell*a1*Math.sin(p*f1 + Math.sin(t*s1+ph)*1.6) + a2*Math.sin(p*f2 - t*s2 + ph) ]); } return pts; };
  const path=pts=>pts.map((q,i)=>(i?"L":"M")+q[0]+" "+q[1].toFixed(1)).join("");
  function frame(now){ const t=(now-t0)/1000;
    const f=wave(t,330,70,1.4,.32,30,2.6,.25,0); fillP.setAttribute("d",path(f)+"L1600 600L0 600Z");
    band.setAttribute("d",path(wave(t,300,60,2.1,.28,22,1.1,.18,1.7)));
    line.setAttribute("d",path(wave(t,270,85,1.6,.36,26,3.1,.22,3.1)));
    line2.setAttribute("d",path(wave(t,285,70,1.7,.33,30,2.8,.2,3.6)));
    if(!still) waveRAF=requestAnimationFrame(frame); }
  frame(t0);
}

const ICON={xmas:'<span class="gift">🎁</span>',halloween:'<span class="pumpkin">🎃</span>',thanksgiving:'<span class="turkey">🦃</span>',
  easter:'<span class="chick">🐣</span>',july:'<span class="boom">🎆</span>',xbox:'<span class="orb"></span>',ps3:'<span class="xmb"></span>',wii:'<span class="wiibtn"></span>',ps2:''};

function apply(id, save){
  const t=THEMES.find(x=>x.id===id)||THEMES[0]; const r=document.documentElement;
  [...r.classList].filter(c=>c==="th"||c.startsWith("th-")).forEach(c=>r.classList.remove(c));
  if(t.id!=="ps2"){ r.classList.add("th","th-"+t.id); if(t.light) r.classList.add("th-light"); loadFont(t); }
  particles(t.id); decor(t.id);
  const cube=$("header .cube"); if(cube) cube.innerHTML=ICON[t.id];
  const b=$(".themepick>button"); if(b) b.innerHTML=`<span class="sw sw-${t.id}"></span><span class="lbl">${t.name}</span> ▾`;
  document.querySelectorAll(".themepick .menu button").forEach(x=>x.classList.toggle("on",x.dataset.t===t.id));
  if(save){ try{ localStorage.setItem(KEY,t.id); }catch(e){} }
}

/* ---------- picker UI ---------- */
const header=$("header");
if(header){
  const p=document.createElement("div"); p.className="themepick";
  p.innerHTML=`<button type="button" aria-haspopup="true" aria-label="Choose a theme"></button><div class="menu" role="menu">${
    THEMES.map(t=>`<button type="button" role="menuitem" data-t="${t.id}"><span class="sw sw-${t.id}"></span><span>${t.name}<small>${t.note}</small></span></button>`).join("")}</div>`;
  header.appendChild(p);
  p.querySelector(":scope>button").addEventListener("click",e=>{e.stopPropagation(); p.classList.toggle("open");});
  p.querySelectorAll(".menu button").forEach(b=>b.addEventListener("click",()=>{apply(b.dataset.t,true); p.classList.remove("open");}));
  document.addEventListener("click",e=>{ if(!p.contains(e.target)) p.classList.remove("open"); });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape") p.classList.remove("open"); });
}
let saved="ps2"; try{ saved=localStorage.getItem(KEY)||"ps2"; }catch(e){}
const q=new URLSearchParams(location.search).get("theme"); if(q) saved=q;
if(saved==="dash") saved="ps3"; if(saved==="x360") saved="xbox";
apply(saved,false);
})();
