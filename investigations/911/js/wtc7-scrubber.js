/* Chapter 4 — WTC 7 free-fall scrubber: schematic collapse, time control,
   NIST vs demolition-inference overlay. Illustrative descent curve. */
(function(){
"use strict";
var cv=document.getElementById("ffCanvas");
if(!cv||!cv.getContext)return;
var ctx=cv.getContext("2d");
var W=cv.width,H=cv.height;

/* --- timing model -------------------------------------------------------
   Window 17:20:50.00 -> 17:21:00.00 EDT (scrubber 0..10 s).
   Collapse initiation 17:20:52 (t=2.0) per NIST NCSTAR 1-7.
   Near-free-fall interval 2.25 s marked at t=3.2..5.45.
   Descent curve is illustrative (see .ff-note), not frame-by-frame. */
var T0=0,T1=10,T_START=2.0,T_END=9.8;
var STORIES=47,STORY_M=4,H0=STORIES*STORY_M; /* 188 m schematic */
var FF_A=3.2,FF_B=5.45; /* 2.25 s near-free-fall band */

function smooth(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}
function frontH(t){
  if(t<=T_START)return H0;
  if(t>=T_END)return 0;
  var x=(t-T_START)/(T_END-T_START);
  return H0*(1-smooth(x));
}
function topSpeed(t){
  var dt=0.01;
  if(t<=T_START||t>=T_END)return 0;
  return Math.abs(frontH(t+dt)-frontH(t-dt))/(2*dt);
}
function topAcc(t){
  var dt=0.02;
  if(t<=T_START||t>=T_END)return 0;
  var a=(frontH(t+dt)-2*frontH(t)+frontH(t-dt))/(dt*dt);
  return Math.abs(a)/9.81;
}
function inFreeFall(t){return t>=FF_A&&t<=FF_B;}
function fmtClock(t){
  var total=50+t;
  var s=Math.floor(total),cs=Math.round((total-s)*100);
  if(cs===100){s++;cs=0;}
  return "17:20:"+(s<10?"0":"")+s+"."+(cs<10?"0":"")+cs;
}

/* --- drawing ------------------------------------------------------------ */
var GROUND=H-46,SCALE=(GROUND-40)/H0;
function draw(t){
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle="#0d1220";ctx.fillRect(0,0,W,H);
  var fh=frontH(t),collapse=1-fh/H0;
  ctx.fillStyle="#161d2e";ctx.fillRect(0,GROUND,W,H-GROUND);
  ctx.strokeStyle="#2a3350";ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(0,GROUND);ctx.lineTo(W,GROUND);ctx.stroke();
  var bw=240,bx=(W-bw)/2;
  var standTop=GROUND-fh*SCALE;
  ctx.strokeStyle="#3a4666";ctx.lineWidth=1;
  var cols=8,c;
  for(c=0;c<=cols;c++){
    var x=bx+bw*c/cols;
    ctx.beginPath();ctx.moveTo(x,GROUND);ctx.lineTo(x,standTop);ctx.stroke();
  }
  var floors=Math.round(fh/STORY_M);
  for(var f=1;f<=floors;f++){
    var y=GROUND-f*STORY_M*SCALE;
    ctx.beginPath();ctx.moveTo(bx,y);ctx.lineTo(bx+bw,y);ctx.stroke();
  }
  ctx.fillStyle="rgba(58,70,102,.18)";
  ctx.fillRect(bx,standTop,bw,GROUND-standTop);
  if(collapse>0&&collapse<1){
    var fallTop=standTop-40*collapse;
    ctx.fillStyle="rgba(120,110,95,.25)";
    ctx.fillRect(bx,Math.max(20,fallTop),bw,standTop-Math.max(20,fallTop));
  }
  if(collapse>0){
    var r=30+collapse*150;
    var g=ctx.createRadialGradient(W/2,GROUND-r*0.3,10,W/2,GROUND-r*0.3,r);
    g.addColorStop(0,"rgba(150,140,120,"+(0.35*collapse)+")");
    g.addColorStop(1,"rgba(150,140,120,0)");
    ctx.fillStyle=g;
    ctx.beginPath();ctx.arc(W/2,GROUND-r*0.3,r,0,6.283);ctx.fill();
  }
  if(inFreeFall(t)){
    ctx.fillStyle="rgba(217,164,65,.9)";
    ctx.font="700 12px Verdana,sans-serif";
    ctx.fillText("NEAR FREE-FALL",W-150,60);
    ctx.strokeStyle="rgba(217,164,65,.5)";
    ctx.strokeRect(bx-8,standTop-4,bw+16,40);
  }
  if(t>=T_START){
    ctx.fillStyle="rgba(201,123,74,.9)";
    ctx.font="11px Verdana,sans-serif";
    ctx.fillText("collapse initiation 17:20:52",14,30);
  }
  if(t>=T_END){
    ctx.fillStyle="#8a93ad";
    ctx.font="700 13px Verdana,sans-serif";
    ctx.fillText("WTC 7 fully collapsed — 17:20:59.80",14,30);
  }
}
/* --- readout + panel ---------------------------------------------------- */
var timeEl=document.getElementById("ffTime");
var velEl=document.getElementById("ffVel");
var ffEl=document.getElementById("ffFF");
var accEl=document.getElementById("ffAcc");
var panel=document.getElementById("ffPanel");
var scrub=document.getElementById("ffScrub");
var playBtn=document.getElementById("ffPlay");
var viewNist=document.getElementById("ffViewNist");
var viewDemo=document.getElementById("ffViewDemo");

var PANEL_NIST='<p><b>NIST view (E2).</b> NIST NCSTAR 1-7 attributes the collapse to '+
 'uncontrolled floor and thermal expansion: heated girders pushed a column off its '+
 'connection, a progressive failure spread downward, and the weight of the floors '+
 'above drove the collapse. The 2.25-second near-free-fall interval is consistent '+
 'with the top of the structure losing support as the collapse front passed it.</p>'+
 '<p><span class="src">Source: NIST NCSTAR 1-7.</span></p>';
var PANEL_DEMO='<p><b>Demolition inference (E4).</b> Some engineers and analysts read '+
 'the same footage differently: the descent appeared too fast and too symmetrical to '+
 'be explained by gravity acting on weakened columns alone, and they infer a '+
 'pre-weakening or assisted mechanism. This is an <i>inference</i> from the timing, '+
 'not a recovered device or a primary document — graded E4 here, not established fact.</p>'+
 '<p><span class="src">Source: subsequent engineering commentary; the inference is argued, '+
 'not documented.</span></p>';
var PANEL_IDLE='<p>Press Play — or scrub the time slider — to watch the collapse. The '+
 'readout tracks the speed of the top of the building; the overlay explains what each '+
 'interpretation makes of the same footage.</p>';

function setView(v){
  viewNist.setAttribute("aria-pressed",v==="nist"?"true":"false");
  viewDemo.setAttribute("aria-pressed",v==="demo"?"true":"false");
  panel.innerHTML=(v==="nist"?PANEL_NIST:PANEL_DEMO);
}
viewNist.addEventListener("click",function(){setView("nist");});
viewDemo.addEventListener("click",function(){setView("demo");});

function render(t){
  timeEl.textContent=fmtClock(t);
  var v=topSpeed(t),a=topAcc(t),ff=inFreeFall(t);
  velEl.textContent=v.toFixed(1);
  accEl.textContent=a.toFixed(1);
  ffEl.textContent=ff?"yes":"no";
  ffEl.style.color=ff?"var(--accent)":"";
  draw(t);
}

/* --- playback ----------------------------------------------------------- */
var t=0,playing=false,raf=null,lastTs=0;
function setTime(v){
  t=Math.max(T0,Math.min(T1,v));
  scrub.value=String(t);
  render(t);
}
function tick(ts){
  if(!playing)return;
  if(!lastTs)lastTs=ts;
  var dt=(ts-lastTs)/1000;lastTs=ts;
  setTime(t+dt);
  if(t>=T1){stop();return;}
  raf=requestAnimationFrame(tick);
}
function play(){
  if(playing)return;
  playing=true;lastTs=0;
  playBtn.textContent="❚❚ Pause";
  playBtn.setAttribute("aria-pressed","true");
  if(t>=T1)setTime(T0);
  raf=requestAnimationFrame(tick);
}
function stop(){
  playing=false;
  playBtn.textContent="▶ Play";
  playBtn.setAttribute("aria-pressed","false");
  if(raf)cancelAnimationFrame(raf);
}
playBtn.addEventListener("click",function(){if(playing)stop();else play();});
scrub.addEventListener("input",function(){stop();setTime(parseFloat(scrub.value));});
panel.innerHTML=PANEL_IDLE;
setTime(0);
})();
