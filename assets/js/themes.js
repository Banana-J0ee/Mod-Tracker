/* Theme picker: PS2 (default) plus seasonal and dashboard themes. */
(function(){
const THEMES = [
  {id:"auto",         name:"Auto (seasonal)",  note:"Changes with the calendar",      font:null},
  {id:"wii",          name:"Wii",              note:"Jan · Bright white Wii Menu style",    font:"Nunito:wght@600;700;800", light:true},
  {id:"valentine",    name:"Valentine's",      note:"Feb · 8-bit hearts, Player 2 joined",  font:"Press+Start+2P"},
  {id:"xbox",         name:"Xbox",             note:"Mar · Dark with the classic green glow",   font:"Open+Sans:wght@300;400;600"},
  {id:"easter",       name:"Easter",           note:"Apr · Pastels, petals and eggs",       font:"Fredoka:wght@500;600;700"},
  {id:"aero",         name:"Frutiger Aero",    note:"May · Glossy glass and real water",    font:"Open+Sans:wght@300;400;600", light:true},
  {id:"bananabay",    name:"Banana Bay",       note:"Jun · Tropical bays and a banana train", font:"Bowlby+One+SC&family=Oswald:wght@500;600", light:true},
  {id:"july",         name:"Fourth of July",   note:"Jul · Fireworks and bunting",          font:"Bebas+Neue"},
  {id:"ps3",          name:"PS3",              note:"Aug · XMB waves on deep blue",         font:"Open+Sans:wght@300;400;600"},
  {id:"ps2",          name:"PS2 / GameCube",   note:"Sep · The original",                  font:null},
  {id:"halloween",    name:"Halloween",        note:"Oct · Bats, cobwebs and a full moon",  font:"Creepster"},
  {id:"thanksgiving", name:"Thanksgiving",     note:"Nov · Light and warm, falling leaves", font:"Bree+Serif", light:true},
  {id:"xmas",         name:"Christmas",        note:"Dec · Snow, lights and snow caps",     font:"Mountains+of+Christmas:wght@700"}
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
  else if(id==="valentine"){
    const C=["#ff4f8b","#ff77a8","#ffd23f","#ff3d6e"];
    for(let i=0;i<22;i++){const u=Math.random()<.25?4:Math.random()<.5?3:2;
      h+=`<span class="p pxh" style="left:${rnd(0,100).toFixed(1)}%;width:${u}px;height:${u}px;box-shadow:${pxHeart(u,C[i%4])};animation:ember ${rnd(12,24).toFixed(1)}s steps(36) -${rnd(0,24).toFixed(1)}s infinite"></span>`;}
    for(let i=0;i<30;i++) h+=`<span class="star px" style="left:${rnd(0,100)}%;top:${rnd(0,75)}vh;animation-delay:-${rnd(0,3).toFixed(1)}s"></span>`;
  } else if(id==="aero"){
    for(let i=0;i<22;i++){const sz=Math.random()<.25?rnd(40,80):rnd(10,34);
      h+=`<span class="p abub" style="left:${rnd(0,100)}%;top:${rnd(0,62)}vh;width:${sz}px;height:${sz}px;opacity:${rnd(.5,.95)};animation:drift ${rnd(10,22)}s ease-in-out -${rnd(0,22)}s infinite"></span>`;}
  } else if(id==="bananabay"){
    for(let i=0;i<6;i++) h+=`<span class="p" style="top:${rnd(6,40)}vh;left:0;animation:flyx ${rnd(22,40)}s linear -${rnd(0,40)}s infinite"><span class="gull" style="transform:scale(${rnd(.6,1.2).toFixed(2)})"></span></span>`;
  }
  fx.innerHTML=h;
}
/* 8-bit heart drawn with box-shadow pixels */
const HEART=[".XX.XX.","XWXXXXX","XXXXXXX",".XXXXX.","..XXX..","...X..."];
function pxHeart(u,c){const out=[];HEART.forEach((row,y)=>[...row].forEach((ch,x)=>{ if(ch!==".") out.push(`${x*u}px ${y*u}px 0 0 ${ch==="W"?"#fff":c}`); })); return out.join(",");}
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
  else if(id==="valentine"){
    /* blocky pixel hills along the bottom */
    let r=""; const W=1600; let y=0;
    for(let x=0;x<W;x+=16){ y=Math.round(5+3*Math.sin(x/130)+2*Math.sin(x/47)); r+=`<rect x="${x}" y="${y*8}" width="16" height="${200-y*8}"/>`; }
    let r2=""; for(let x=0;x<W;x+=16){ const yy=Math.round(9+2*Math.sin(x/90+1)+1.5*Math.sin(x/33)); r2+=`<rect x="${x}" y="${yy*8}" width="16" height="${200-yy*8}"/>`; }
    h=`<svg class="pxhills" viewBox="0 0 1600 200" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges"><g fill="#5a1a5e">${r}</g><g fill="#3a0f3c">${r2}</g></svg>`+
      `<div class="hud"><span>1UP</span> <b>${'<i></i>'.repeat(3)}</b> <span class="blink">P2 JOINED</span></div>`;}
  else if(id==="aero"){
    h=`<svg class="aerohill" viewBox="0 0 1600 300" preserveAspectRatio="none"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6ef6a"/><stop offset=".5" stop-color="#5cc337"/><stop offset="1" stop-color="#2d8f22"/></linearGradient></defs>
      <path d="M0 140 C260 40 560 60 820 150 S1300 90 1600 120 L1600 300 L0 300Z" fill="url(#ag)"/><path d="M0 140 C260 40 560 60 820 150 S1300 90 1600 120" fill="none" stroke="#eaffc8" stroke-width="3" stroke-opacity=".7"/></svg>
      <canvas class="water aero"></canvas>`;}
  else if(id==="bananabay"){ h=bayScene()+'<canvas class="water bb"></canvas>'; }
  d.innerHTML=h;
  if(id==="ps3") startWave(); else stopWave();
  if(id==="aero"||id==="bananabay") startWater(id); else stopWater();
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

/* Moving water (Frutiger Aero and Banana Bay): layered swells, a bright surface line, caustic light and rising bubbles */
let waterRAF=null, waterResize=null;
function stopWater(){ if(waterRAF) cancelAnimationFrame(waterRAF); waterRAF=null; if(waterResize) removeEventListener("resize",waterResize); waterResize=null; }
const WATER={
  aero:{back:"rgba(120,215,255,.55)",top:"#5fd3ff",mid:"#1aa3e8",deep:"#0a5fa8",caus:"255,255,255",foam:"rgba(255,255,255,.9)"},
  bananabay:{back:"rgba(90,210,200,.6)",top:"#3fd6c8",mid:"#14a6b5",deep:"#0b5f86",caus:"230,255,240",foam:"rgba(255,255,255,.95)"}
};
function startWater(id){
  stopWater(); const cv=document.querySelector("canvas.water"); if(!cv) return; const P=WATER[id]; const ctx=cv.getContext("2d");
  const still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W=0,H=0,dpr=1; const bubbles=[];
  function size(){ dpr=Math.min(window.devicePixelRatio||1,1.5); W=cv.clientWidth; H=cv.clientHeight; cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    bubbles.length=0; for(let i=0;i<Math.round(W/45);i++) bubbles.push({x:Math.random()*W,y:H*(.35+Math.random()*.65),r:1.5+Math.random()*4,s:12+Math.random()*26,ph:Math.random()*6}); }
  size(); waterResize=size; addEventListener("resize",size);
  const surf=(x,t,base,k)=>base + k*(9*Math.sin(x*.0075+t*1.05) + 5*Math.sin(x*.019-t*1.6) + 2.5*Math.sin(x*.047+t*2.4));
  let last=performance.now();
  function frame(now){ const t=now/1000, dt=Math.min(.05,(now-last)/1000); last=now; ctx.clearRect(0,0,W,H);
    const base=H*.24;
    /* back swell */
    ctx.beginPath(); ctx.moveTo(0,H); for(let x=0;x<W+8;x+=8) ctx.lineTo(Math.min(x,W),surf(Math.min(x,W)+300,t*.8+2,base-10,1.1)); ctx.lineTo(W,H); ctx.closePath(); ctx.fillStyle=P.back; ctx.fill();
    /* main body */
    const g=ctx.createLinearGradient(0,base-20,0,H); g.addColorStop(0,P.top); g.addColorStop(.35,P.mid); g.addColorStop(1,P.deep);
    ctx.beginPath(); ctx.moveTo(0,H); const top=[]; for(let x0=0;x0<W+6;x0+=6){ const x=Math.min(x0,W), y=surf(x,t,base,1); top.push([x,y]); ctx.lineTo(x,y); } ctx.lineTo(W,H); ctx.closePath(); ctx.fillStyle=g; ctx.fill();
    /* caustic light: two families of wavy lines that cross and shimmer */
    ctx.save(); ctx.clip(); ctx.globalCompositeOperation="lighter"; ctx.lineCap="round";
    for(let j=0;j<14;j++){ const y0=base+18+j*(H-base)/12; ctx.beginPath();
      for(let x=-20;x<=W+20;x+=14){ const y=y0+7*Math.sin(x*.02+t*1.3+j*1.7)+5*Math.sin(x*.043-t*.9+j); x<0?ctx.moveTo(x,y):ctx.lineTo(x,y); }
      ctx.strokeStyle=`rgba(${P.caus},${(.07+.05*Math.sin(t*1.7+j)).toFixed(3)})`; ctx.lineWidth=2+1.5*Math.sin(t+j); ctx.stroke(); }
    /* bubbles */
    for(const b of bubbles){ if(!still){ b.y-=b.s*dt; } const sy=surf(b.x,t,base,1); if(b.y<sy+4){ b.y=H+10; b.x=Math.random()*W; }
      const bx=b.x+3*Math.sin(t*2+b.ph); ctx.beginPath(); ctx.arc(bx,b.y,b.r,0,7); ctx.strokeStyle="rgba(255,255,255,.55)"; ctx.lineWidth=1; ctx.stroke();
      ctx.beginPath(); ctx.arc(bx-b.r*.35,b.y-b.r*.35,b.r*.3,0,7); ctx.fillStyle="rgba(255,255,255,.7)"; ctx.fill(); }
    ctx.restore();
    /* surface line + glints */
    ctx.beginPath(); top.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])); ctx.strokeStyle=P.foam; ctx.lineWidth=2.5; ctx.stroke();
    ctx.beginPath(); top.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]+7):ctx.moveTo(q[0],q[1]+7)); ctx.strokeStyle="rgba(255,255,255,.28)"; ctx.lineWidth=4; ctx.stroke();
    for(let i=0;i<top.length;i+=9){ const a=Math.sin(t*2.2+i*1.3); if(a>.55){ const q=top[i]; ctx.fillStyle=`rgba(255,255,255,${((a-.55)*2).toFixed(2)})`;
      ctx.beginPath(); ctx.ellipse(q[0],q[1]+3,7,1.6,0,0,7); ctx.fill(); } }
    if(!still) waterRAF=requestAnimationFrame(frame); }
  frame(performance.now());
}
/* Banana Bay: two volcano island, viaduct with a banana train, RED and BLU cliffs, palms */
function bayScene(){
  let piers=""; for(let x=0;x<=1600;x+=100) piers+=`<rect x="${x-9}" y="250" width="18" height="260"/>`;
  let arches=""; for(let x=0;x<1600;x+=100) arches+=`M${x+9} 270 Q${x+50} 222 ${x+91} 270 Z `;
  const palm=(x,y,s,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">
    <path d="M0 0 C6 -60 2 -120 24 -190" stroke="#7a5230" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M0 0 C6 -60 2 -120 24 -190" stroke="#a5774a" stroke-width="5" stroke-dasharray="4 9" fill="none"/>
    <g fill="#2f8f3a" transform="translate(24 -190)"><path d="M0 0 C40 -30 90 -20 120 20 C80 0 40 -2 0 0Z"/><path d="M0 0 C-30 -40 -90 -40 -120 0 C-80 -18 -40 -12 0 0Z"/>
    <path d="M0 0 C20 -50 60 -80 100 -70 C60 -60 30 -30 0 0Z"/><path d="M0 0 C-10 -50 -50 -80 -90 -80 C-50 -60 -20 -30 0 0Z"/><path d="M0 0 C30 10 60 50 70 90 C40 50 20 30 0 0Z" fill="#257a30"/>
    <path d="M0 0 C-30 10 -60 50 -66 86 C-40 50 -20 28 0 0Z" fill="#257a30"/><circle cx="-4" cy="6" r="8" fill="#6b4a1e"/><circle cx="8" cy="8" r="7" fill="#5a3c18"/></g></g>`;
  /* flatbed car stacked with wooden banana crates */
  const crate=(x,y,w,h)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="#c08a4e" stroke="#6b4320" stroke-width="2.5"/>
    <path d="M3 ${h*.33}H${w-3}M3 ${h*.66}H${w-3}" stroke="#8f6232" stroke-width="2"/><path d="M3 3L${w-3} ${h-3}" stroke="#7a5228" stroke-width="3"/>
    <rect x="${w/2-9}" y="${h/2-5}" width="18" height="10" fill="#ffd93a" stroke="#6b4320" stroke-width="1.5"/></g>`;
  const car=(x,k)=>`<g transform="translate(${x} 0)"><rect x="0" y="-22" width="120" height="14" rx="2" fill="#6d4a2c"/><rect x="0" y="-26" width="120" height="6" fill="#4b321d"/>
    ${k?crate(6,-62,52,36)+crate(62,-62,52,36)+crate(34,-94,52,32):crate(6,-62,52,36)+crate(62,-62,52,36)+crate(20,-94,40,32)}
    <circle cx="20" cy="-6" r="7" fill="#2b2b2b"/><circle cx="100" cy="-6" r="7" fill="#2b2b2b"/></g>`;
  return `<svg class="bay" viewBox="0 0 1600 500" preserveAspectRatio="xMidYMax slice">
  <defs><linearGradient id="vol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f8f8a"/><stop offset="1" stop-color="#9fbcb0"/></linearGradient></defs>
  <g class="volcano"><path d="M760 470 L900 300 L930 296 L990 380 L1050 260 L1080 256 L1230 470Z" fill="url(#vol)" opacity=".85"/>
    <g class="smoke" fill="#e9eef0" opacity=".75"><circle cx="1066" cy="236" r="14"/><circle cx="1080" cy="214" r="18"/><circle cx="1100" cy="190" r="22"/><circle cx="916" cy="282" r="10"/><circle cx="926" cy="264" r="13"/></g></g>
  <g class="viaduct" fill="#c9966a"><path d="M0 238 H1600 V256 H0Z" fill="#9b6b45"/><path d="M0 232 H1600 V240 H0Z" fill="#7a5233"/>${piers}<path d="${arches}" fill="#9b6b45" opacity=".55"/></g>
  <g class="train"><g transform="translate(0 232)"><g transform="translate(0 0)">
    <rect x="0" y="-52" width="130" height="44" rx="5" fill="#b8383b"/><rect x="88" y="-74" width="42" height="26" fill="#8e2a2d"/><rect x="96" y="-68" width="26" height="14" fill="#cfe9f5"/>
    <rect x="18" y="-70" width="14" height="20" fill="#3a2a22"/><rect x="-10" y="-20" width="12" height="12" fill="#3a2a22"/>
    <circle cx="24" cy="-6" r="9" fill="#2b2b2b"/><circle cx="64" cy="-6" r="9" fill="#2b2b2b"/><circle cx="106" cy="-6" r="9" fill="#2b2b2b"/></g>
    ${car(-130,1)}${car(-260,0)}${car(-390,1)}</g></g>
  <g class="cliff red"><path d="M0 500 L0 170 C40 150 90 160 120 200 C160 250 150 300 210 340 C240 380 230 440 280 500Z" fill="#8a3126"/>
    <path d="M0 170 C40 150 90 160 120 200 C100 190 60 180 0 196Z" fill="#5a8f3a"/><path d="M60 260 L120 300 L90 360Z" fill="#6e2219" opacity=".7"/></g>
  <g class="cliff blu"><path d="M1600 500 L1600 160 C1560 140 1505 155 1480 195 C1440 250 1455 300 1395 345 C1365 385 1375 440 1325 500Z" fill="#3d5f7d"/>
    <path d="M1600 160 C1560 140 1505 155 1480 195 C1500 186 1545 176 1600 188Z" fill="#5a8f3a"/><path d="M1540 260 L1480 300 L1510 360Z" fill="#2c465e" opacity=".7"/></g>
  ${palm(160,500,1,false)}${palm(250,500,.75,true)}${palm(1440,500,.95,true)}${palm(1360,500,.7,false)}
  </svg>`;
}

const ICON={xmas:'<span class="gift">🎁</span>',halloween:'<span class="pumpkin">🎃</span>',thanksgiving:'<span class="turkey">🦃</span>',
  easter:'<span class="chick">🐣</span>',july:'<span class="boom">🎆</span>',xbox:'<span class="orb"></span>',ps3:'<span class="xmb"></span>',wii:'<span class="wiibtn"></span>',ps2:'',valentine:'<span class="pxicon"></span>',aero:'<span class="aeroorb"></span>',bananabay:'<span class="banana">🍌</span>'};

const PS2=THEMES.find(x=>x.id==="ps2");
const nameOf=id=>(THEMES.find(x=>x.id===id)||PS2).name;
function apply(id, save){
  const auto=(id==="auto"||!THEMES.some(x=>x.id===id));
  const t=THEMES.find(x=>x.id===(auto?window.mtSeason():id))||PS2; const r=document.documentElement;
  [...r.classList].filter(c=>c==="th"||c.startsWith("th-")).forEach(c=>r.classList.remove(c));
  if(t.id!=="ps2"){ r.classList.add("th","th-"+t.id); if(t.light) r.classList.add("th-light"); loadFont(t); }
  particles(t.id); decor(t.id);
  const cube=$("header .cube"); if(cube){ cube.innerHTML=ICON[t.id]; if(t.id==="valentine") cube.querySelector(".pxicon").style.boxShadow=pxHeart(5,"#ff4f8b"); }
  const b=$(".themepick>button"); if(b) b.innerHTML=`<span class="sw sw-${t.id}"></span><span class="lbl">${auto?"Auto · ":""}${t.name}</span> ▾`;
  const sel=auto?"auto":t.id;
  document.querySelectorAll(".themepick .menu button").forEach(x=>x.classList.toggle("on",x.dataset.t===sel));
  const an=$('.themepick .menu button[data-t="auto"] small'); if(an) an.textContent="Right now: "+nameOf(window.mtSeason());
  if(save){ try{ localStorage.setItem(KEY,sel); }catch(e){} }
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
let saved="auto"; try{ saved=localStorage.getItem(KEY)||"auto"; }catch(e){}
const q=new URLSearchParams(location.search).get("theme"); if(q) saved=q;
if(saved==="dash") saved="ps3"; if(saved==="x360") saved="xbox";
apply(saved,false);
})();
