/* ============================================================
   TIMELINE — zoomable chronological record with parallel threads
   Original canvas visualization. Events graded E1–E6.
   ============================================================ */
(function(){
"use strict";
var LANES=[
 {id:"wtc",name:"WTC history",color:"#d9a441"},
 {id:"intel",name:"Security & intelligence",color:"#5b8dd9"},
 {id:"hij",name:"Hijacker movements",color:"#c97b4a"},
 {id:"flight",name:"Flights",color:"#4caf7d"},
 {id:"resp",name:"Official response",color:"#b05555"},
 {id:"claim",name:"Later claims & revelations",color:"#8a8fa3"}
];
var EVENTS=[
 {t:1962,day:0,lane:"wtc",grade:"E1",title:"Twin Towers planned",
  detail:"The original World Trade Center plan is drawn up for Lower Manhattan; the site's redevelopment history begins.",
  src:"Port Authority records"},
 {t:1973,day:0,lane:"wtc",grade:"E1",title:"WTC complex opens",
  detail:"The original World Trade Center opens in Lower Manhattan.",
  src:"Port Authority records"},
 {t:1993,day:0,lane:"wtc",grade:"E1",title:"1993 bombing",
  detail:"A truck bomb detonates in the WTC garage basement; six deaths. The towers survive.",
  src:"NIST NCSTAR 1"},
 {t:2001.5,day:0,lane:"wtc",grade:"E2",title:"Silverstein lease signed",
  detail:"Larry Silverstein signs a 99-year lease for the WTC complex, six weeks before 9/11.",
  src:"Port Authority / press; CNNfn Sept 14 2001 (Wayback)"},
 {t:2001.705,day:0,lane:"wtc",grade:"E1",title:"CNNfn: lease owner committed to rebuilding",
  detail:"Three days after the attacks, CNNfn reports Silverstein telling the WSJ he is committed to rebuilding and that the 99-year lease is insured against terrorism; four of his employees remain missing.",
  src:"CNNfn Sept 14 2001 (Wayback 20010918194925)"},
 {t:2001.5,day:0,lane:"intel",grade:"E2",title:"CIA warns of 'same kind'",
  detail:"A CIA Phoenix memo flags possible flight-training recruits; the field warning is not fully acted on.",
  src:"CIA / 9/11 Commission Report"},
 {t:2001.62,day:0,lane:"hij",grade:"E1",title:"Moussaoui arrested",
  detail:"Zacarias Moussaoui is arrested in the US five weeks before the attacks; he does not board.",
  src:"9/11 Commission Report"},
 {t:2001.69,day:0,lane:"flight",grade:"E1",title:"Four flights board",
  detail:"AA11, UA175, AA77 and UA93 board passengers on the morning of 11 September.",
  src:"9/11 Commission Report"},
 {t:2001.69,day:0,lane:"flight",grade:"E1",title:"AA11 strikes WTC 1 — 08:46",
  detail:"American 11 hits the North Tower at 08:46 EDT.",
  src:"9/11 Commission Report"},
 {t:2001.69,day:0,lane:"flight",grade:"E1",title:"UA175 strikes WTC 2 — 09:03",
  detail:"United 175 hits the South Tower at 09:03 EDT.",
  src:"9/11 Commission Report"},
 {t:2001.69,day:0,lane:"flight",grade:"E1",title:"AA77 strikes Pentagon — 09:37",
  detail:"American 77 hits the Pentagon at 09:37 EDT.",
  src:"9/11 Commission Report"},
 {t:2001.69,day:0,lane:"flight",grade:"E1",title:"UA93 crashes Shanksville — 10:03",
  detail:"United 93 crashes in a Pennsylvania field at 10:03 EDT.",
  src:"9/11 Commission Report"},
 {t:2001.69,day:0,lane:"wtc",grade:"E1",title:"WTC 1 falls — 09:59",
  detail:"The North Tower collapses at 09:59 EDT.",
  src:"NIST NCSTAR 1"},
 {t:2001.69,day:0,lane:"wtc",grade:"E1",title:"WTC 2 falls — 10:28",
  detail:"The South Tower collapses at 10:28 EDT.",
  src:"NIST NCSTAR 1"},
 {t:2001.69,day:0,lane:"wtc",grade:"E1",title:"WTC 7 falls — 17:21",
  detail:"WTC 7 collapses at 17:21 EDT; never struck by a plane.",
  src:"NIST NCSTAR 1-7"},
 {t:2001.69,day:0,lane:"resp",grade:"E1",title:"First responders arrive",
  detail:"FDNY, NYPD and other responders arrive into the site; 343 firefighters die.",
  src:"9/11 Commission Report"},
 {t:2002,day:0,lane:"claim",grade:"E2",title:"9/11 Commission created",
  detail:"The National Commission on Terrorist Attacks Upon the United States is established.",
  src:"Public Law 107-228"},
 {t:2004,day:0,lane:"claim",grade:"E2",title:"Commission Report published",
  detail:"The 9/11 Commission Report is published, summarizing the official findings.",
  src:"9/11 Commission Report"},
 {t:2005,day:0,lane:"claim",grade:"E2",title:"NIST NCSTAR 1 published",
  detail:"NIST publishes its final report on the collapse of the World Trade Center.",
  src:"NIST NCSTAR 1"},
 {t:2008,day:0,lane:"claim",grade:"E2",title:"NIST NCSTAR 1-7 (WTC 7)",
  detail:"NIST publishes its WTC 7 report: fire-induced global column failure.",
  src:"NIST NCSTAR 1-7"},
 {t:2008,day:0,lane:"claim",grade:"E4",title:"Remote-hijacking claims",
  detail:"Claims circulate that a plane may have been remotely controlled; not supported by primary evidence.",
  src:"Advocacy sources"},
 {t:2016,day:0,lane:"claim",grade:"E4",title:"'Dancing Israelis' released",
  detail:"CIA files on five Israeli nationals are released, fueling debate over the Urban Moving Systems connection.",
  src:"CIA CREST / press"},
 {t:2019,day:0,lane:"claim",grade:"E3",title:"Epstein records surface",
  detail:"Court documents unsealed connect Jeffrey Epstein to figures and flight logs discussed in later commentary.",
  src:"Court records (unsealed)"},
 {t:1962,day:1,lane:"intel",grade:"E1",title:"Operation Northwoods proposed",
  detail:"Joint Chiefs memorandum \u201cJustification for US Military Intervention in Cuba\u201d (Mar 13, 1962), signed for the JCS by Gen. Lemnitzer, proposes staged incidents. Verbatim from the enclosure: \u201cWe could blow up a US ship in Guantanamo Bay and blame Cuba.\u201d Rejected by the Kennedy administration \u2014 never approved or executed.",
  src:"Declassified DoD/JCS documents (1997)"},
 {t:1933,day:1,lane:"claim",grade:"E2",title:"Business Plot testimony",
  detail:"Smedley Butler testifies to a businessmen's cabal; extent disputed.",
  src:"Butler testimony / Macmillan committee"},
 {t:2001.69,day:1,lane:"hij",grade:"E1",title:"The twentieth hijacker",
  detail:"Moussaoui is the documented twentieth hijacker who did not board.",
  src:"9/11 Commission Report"}
];
var GC={E1:"#4caf7d",E2:"#5b8dd9",E3:"#d9a441",E4:"#c97b4a",E5:"#b05555",E6:"#8a8fa3"};
var cv=document.getElementById("tlCanvas");
var ctx=cv.getContext("2d");
var panel=document.getElementById("tlPanel");
var indexEl=document.getElementById("tlIndex");
var btnIn=document.getElementById("tlZoomIn");
var btnOut=document.getElementById("tlZoomOut");
var btnReset=document.getElementById("tlReset");
var btnDay=document.getElementById("tlDay");
var LANE_H=46, PAD_L=170, PAD_R=30, PAD_T=34, PAD_B=20;
var HOME={t0:1930,t1:2026};
var view={t0:HOME.t0,t1:HOME.t1};
var sel=null;
var S=1; /* canvas scale factor: keeps layout proportional at any DPR/width */
function fitCanvas(){
  var dpr=Math.min(window.devicePixelRatio||1,2);
  var w=cv.clientWidth||900;
  var s=Math.max(0.5,(w/900)*dpr);
  if(Math.abs(s-S)<0.01)return;
  S=s;cv.width=Math.round(900*S);cv.height=Math.round(420*S);draw();
}
function laneIndex(id){for(var i=0;i<LANES.length;i++)if(LANES[i].id===id)return i;return 0;}
function xOf(t){var w=cv.width-PAD_L*S-PAD_R*S;return PAD_L*S+(t-view.t0)/(view.t1-view.t0)*w;}
function yOf(lane){return PAD_T*S+laneIndex(lane)*LANE_H*S+LANE_H*S/2;}
function visible(e){return e.t>=view.t0&&e.t<=view.t1;}
function fmt(t){if(t>=2001.6&&t<=2001.75)return "11 Sep 2001";return String(Math.floor(t));}
function draw(){
  var W=cv.width,H=cv.height;
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle="#0d1220";ctx.fillRect(0,0,W,H);
  var i,e,x,y;
  for(i=0;i<LANES.length;i++){
    y=PAD_T*S+i*LANE_H*S;
    ctx.fillStyle=i%2?"rgba(255,255,255,0.02)":"rgba(255,255,255,0.04)";
    ctx.fillRect(0,y,W,LANE_H*S);
    ctx.fillStyle=LANES[i].color;
    ctx.font="bold "+(11*S)+"px Verdana,sans-serif";
    ctx.fillText(LANES[i].name,10*S,y+LANE_H*S/2+4*S);
    ctx.strokeStyle="rgba(255,255,255,0.06)";
    ctx.beginPath();ctx.moveTo(PAD_L*S,y);ctx.lineTo(W-PAD_R*S,y);ctx.stroke();
  }
  var span=view.t1-view.t0;
  var step=span>60?10:(span>25?5:(span>8?1:0.25));
  ctx.font=(10*S)+"px Verdana,sans-serif";
  for(var yr=Math.ceil(view.t0/step)*step;yr<=view.t1;yr+=step){
    x=xOf(yr);
    ctx.strokeStyle="rgba(255,255,255,0.08)";
    ctx.beginPath();ctx.moveTo(x,PAD_T*S);ctx.lineTo(x,H-PAD_B*S);ctx.stroke();
    ctx.fillStyle="#9aa3b5";
    ctx.fillText(step<1?yr.toFixed(2):String(Math.round(yr)),x-12*S,H-6*S);
  }
  for(i=0;i<EVENTS.length;i++){
    e=EVENTS[i];
    if(!visible(e))continue;
    x=xOf(e.t);y=yOf(e.lane);
    var isSel=sel===e;
    ctx.beginPath();ctx.arc(x,y,(isSel?8:5)*S,0,Math.PI*2);
    ctx.fillStyle=GC[e.grade];
    ctx.globalAlpha=isSel?1:0.9;ctx.fill();ctx.globalAlpha=1;
    if(isSel){ctx.strokeStyle="#fff";ctx.lineWidth=2*S;ctx.stroke();}
    if(isSel||span<12){
      ctx.fillStyle="#e8e6df";ctx.font=(10*S)+"px Verdana,sans-serif";
      ctx.fillText(e.title,x+10*S,y+3*S);
    }
  }
}
function showEvent(e){
  sel=e;var g=e.grade.charAt(1);
  panel.innerHTML=
   '<div class="claim g'+g+'"><span class="badge '+e.grade+'">'+e.grade+'</span> '+
   '<b>'+e.title+'</b><p>'+e.detail+'</p>'+
   '<span class="src">Source: '+e.src+' &middot; '+fmt(e.t)+'</span></div>';
  syncIndex();draw();
}
function showDefault(){sel=null;panel.innerHTML="";syncIndex();draw();}
function setView(a,b){view.t0=a;view.t1=b;draw();}
function zoomAt(f,center){
  var mid=(center==null)?(view.t0+view.t1)/2:center;
  var span=(view.t1-view.t0)*f;
  if(span<0.5)span=0.5;if(span>120)span=120;
  var frac=(mid-view.t0)/(view.t1-view.t0);
  setView(mid-frac*span,mid+(1-frac)*span);
}
function syncIndex(){
  if(!indexEl)return;
  var bs=indexEl.children;
  for(var i=0;i<bs.length;i++)bs[i].setAttribute("aria-pressed",(sel&&EVENTS[i]===sel)?"true":"false");
}
if(btnIn)btnIn.addEventListener("click",function(){zoomAt(0.5);});
if(btnOut)btnOut.addEventListener("click",function(){zoomAt(2);});
if(btnReset)btnReset.addEventListener("click",function(){setView(HOME.t0,HOME.t1);showDefault();});
if(btnDay)btnDay.addEventListener("click",function(){setView(2001.66,2001.72);showDefault();});
// drag to pan
var dragging=false,dragX=0,dragT0=0,moved=false;
cv.addEventListener("mousedown",function(ev){dragging=true;moved=false;dragX=ev.clientX;dragT0=view.t0;cv.classList.add("tl-drag");});
window.addEventListener("mouseup",function(){dragging=false;cv.classList.remove("tl-drag");});
window.addEventListener("mousemove",function(ev){
  if(!dragging)return;
  var dx=ev.clientX-dragX;
  if(Math.abs(dx)>3)moved=true;
  var span=view.t1-view.t0;
  var pxPerUnit=(cv.width-PAD_L*S-PAD_R*S)/span;
  var shift=-dx/pxPerUnit*span;
  setView(dragT0+shift,dragT0+shift+span);
});
cv.addEventListener("wheel",function(ev){
  ev.preventDefault();
  var r=cv.getBoundingClientRect();
  var mx=(ev.clientX-r.left)*(cv.width/r.width);
  var tAt=view.t0+(mx-PAD_L*S)/(cv.width-PAD_L*S-PAD_R*S)*(view.t1-view.t0);
  zoomAt(ev.deltaY>0?1.2:0.8,tAt);
},{passive:false});
cv.addEventListener("click",function(ev){
  if(moved){moved=false;return;}
  var r=cv.getBoundingClientRect();
  var mx=(ev.clientX-r.left)*(cv.width/r.width);
  var my=(ev.clientY-r.top)*(cv.height/r.height);
  var best=null,bd=14*S;
  for(var i=0;i<EVENTS.length;i++){
    var e=EVENTS[i];if(!visible(e))continue;
    var d=Math.hypot(mx-xOf(e.t),my-yOf(e.lane));
    if(d<bd){bd=d;best=e;}
  }
  if(best)showEvent(best);else showDefault();
});
// touch: one-finger swipe pans, two-finger pinch zooms (touch-action:pan-y keeps vertical page scroll)
var tDrag=false,tX=0,tT0=0,pinchD=0,pinchSpan=0;
cv.addEventListener("touchstart",function(ev){
  if(ev.touches.length===1){tDrag=true;moved=false;tX=ev.touches[0].clientX;tT0=view.t0;}
  else if(ev.touches.length===2){tDrag=false;pinchD=Math.hypot(ev.touches[0].clientX-ev.touches[1].clientX,ev.touches[0].clientY-ev.touches[1].clientY);pinchSpan=view.t1-view.t0;}
},{passive:true});
cv.addEventListener("touchmove",function(ev){
  if(ev.touches.length===1&&tDrag){
    var dx=ev.touches[0].clientX-tX;
    if(Math.abs(dx)>3)moved=true;
    var span=view.t1-view.t0;
    var pxPerUnit=(cv.width-PAD_L*S-PAD_R*S)/span;
    var shift=-dx/pxPerUnit*span;
    setView(tT0+shift,tT0+shift+span);
  }else if(ev.touches.length===2&&pinchD>0){
    ev.preventDefault();
    var d=Math.hypot(ev.touches[0].clientX-ev.touches[1].clientX,ev.touches[0].clientY-ev.touches[1].clientY);
    if(d>10){
      var newSpan=Math.max(0.5,Math.min(120,pinchSpan*pinchD/d));
      var r=cv.getBoundingClientRect();
      var mx=((ev.touches[0].clientX+ev.touches[1].clientX)/2-r.left)*(cv.width/r.width);
      var tAt=view.t0+(mx-PAD_L*S)/(cv.width-PAD_L*S-PAD_R*S)*(view.t1-view.t0);
      var frac=(tAt-view.t0)/(view.t1-view.t0);
      setView(tAt-frac*newSpan,tAt+(1-frac)*newSpan);
    }
  }
},{passive:false});
cv.addEventListener("touchend",function(ev){if(ev.touches.length===0){tDrag=false;pinchD=0;}},{passive:true});
if("ResizeObserver" in window){new ResizeObserver(function(){fitCanvas();}).observe(cv);}
window.addEventListener("resize",function(){fitCanvas();});
if(indexEl){
  indexEl.innerHTML="";
  for(var i=0;i<EVENTS.length;i++){
    (function(e){
      var b=document.createElement("button");
      b.type="button";b.textContent=e.title;
      b.setAttribute("aria-pressed","false");
      b.addEventListener("click",function(){
        setView(e.t-3,e.t+3);showEvent(e);
        b.scrollIntoView({block:"nearest"});
      });
      indexEl.appendChild(b);
    })(EVENTS[i]);
  }
}
fitCanvas();
})();
