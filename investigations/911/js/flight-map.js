(function(){
"use strict";
var cv=document.getElementById("fmCanvas");
if(!cv||!cv.getContext)return;
var ctx=cv.getContext("2d");
var W=960,H=620,PAD=26;
var S=1,LBL=11;
/* DPR-aware backing store + minimum legible label size.
   Logical layout stays 960x620; the backing store is scaled by S and
   drawing is done under setTransform(S). LBL grows so the smallest
   drawn label is >= 8 CSS px even on narrow phones; the effective size
   is exposed as data-label-px for the verification tool. */
function fitCanvas(){
  var dpr=Math.min(window.devicePixelRatio||1,2);
  var w=cv.clientWidth||960;
  var s=Math.max(0.5,(w/960)*dpr);
  if(Math.abs(s-S)<0.005&&cv.width===Math.round(960*S))return;
  S=s;cv.width=Math.round(960*S);cv.height=Math.round(620*S);
  var cssScale=(cv.clientWidth||960)/960;
  LBL=Math.max(11,Math.ceil(8/cssScale));
  cv.setAttribute("data-label-px",String(Math.round(LBL*cssScale*10)/10));
  draw(t);
}
var LON0=-80.2,LON1=-68.5,LAT0=37.2,LAT1=44.2;
function px(lon){return PAD+(lon-LON0)/(LON1-LON0)*(W-2*PAD);}
function py(lat){return H-PAD-(lat-LAT0)/(LAT1-LAT0)*(H-2*PAD);}
// Stylized NE-US coastline (lon,lat), top-right down to bottom-left.
var COAST=[[-68.5,44.2],[-69.2,43.9],[-70.0,43.7],[-70.3,43.5],[-70.7,42.9],
[-70.9,42.5],[-70.5,42.0],[-70.0,41.9],[-69.95,41.65],[-70.4,41.45],[-71.1,41.35],
[-71.9,41.25],[-72.9,41.15],[-73.7,40.9],[-74.0,40.6],[-74.05,40.4],[-74.1,39.9],
[-74.3,39.4],[-74.6,39.0],[-75.0,38.7],[-75.3,38.1],[-75.9,37.5],[-76.2,37.2]];
var CITIES=[[-71.06,42.36,"Boston"],[-74.17,40.69,"Newark"],[-74.01,40.71,"New York"],
[-77.45,38.95,"Dulles"],[-77.04,38.91,"Washington"],[-79.99,40.44,"Pittsburgh"],
[-78.92,40.08,"Shanksville"]];
var PLANES=[
{id:"aa11",label:"AA11",color:"#e05c5c",
 pts:[[19,-71.01,42.36],[23,-70.9,41.9],[27,-71.2,41.3],[31,-72.0,40.95],
      [36,-73.0,40.78],[41,-73.6,40.73],[46.67,-74.01,40.71]],
 transcript:"<b>AA11 · 08:20 EDT</b> — “We’re being hijacked.” The Boeing 767 turns south over "
 +"Massachusetts, then west toward New York. It strikes Tower 1 between floors 93 and 99 at "
 +"08:46:40. <span style='color:var(--e6)'>Source: FAA transcript; 9/11 Commission Report.</span>"},
{id:"ua175",label:"UA175",color:"#5b8dd9",
 pts:[[42,-71.01,42.36],[46,-70.9,41.9],[50,-71.3,41.3],[54,-72.2,40.95],
      [58,-73.2,40.78],[62,-73.7,40.73],[63.1,-74.01,40.71]],
 transcript:"<b>UA175 · 08:42 EDT</b> — “We’re being hijacked.” The second Boston–Los Angeles "
 +"airliner turns south. Witnesses on the ground film it strike Tower 2 at 09:03:06, "
 +"floors 78–84. <span style='color:var(--e6)'>Source: FAA transcript; 9/11 Commission Report.</span>"},
{id:"aa77",label:"AA77",color:"#4caf7d",
 pts:[[20,-77.45,38.95],[27,-77.0,39.35],[34,-76.6,39.8],[41,-76.4,40.15],
      [48,-76.5,40.0],[54,-76.8,39.5],[60,-77.0,39.1],[70,-77.1,38.95],
      [85,-77.1,38.9],[97.67,-77.10,38.87]],
 transcript:"<b>AA77 · 08:53 EDT</b> — no cockpit voice recording was recovered. Radar shows "
 +"the Boeing 777 climbing north of Washington, then turning back south. It strikes the "
 +"Pentagon’s west facade at 09:37:40. <span style='color:var(--e6)'>Source: FAA/NORAD radar; "
 +"9/11 Commission Report.</span>"},
{id:"ua93",label:"UA93",color:"#d9a441",
 pts:[[42,-74.17,40.69],[49,-74.9,40.5],[56,-75.7,40.3],[63,-76.5,40.2],
      [71,-77.2,40.25],[79,-77.6,40.55],[86,-77.8,40.5],[92,-78.2,40.35],
      [97,-78.6,40.2],[103.18,-78.90,40.08]],
 transcript:"<b>UA93 · 09:55 EDT</b> — passenger Todd Beamer, on an air-to-ground call: "
 +"“Are you ready? … Let’s roll.” After passengers stormed the cockpit, the Boeing 757 went "
 +"down near Shanksville, Pennsylvania at 10:03:11. <span style='color:var(--e6)'>Source: UA93 "
 +"phone recording; FAA/NORAD data; 9/11 Commission Report.</span>"}
];
var IMPACTS=[
 {t:46.67,lon:-74.01,lat:40.71,label:"WTC 1 · 08:46"},
 {t:63.1,lon:-74.01,lat:40.71,label:"WTC 2 · 09:03"},
 {t:97.67,lon:-77.10,lat:38.87,label:"Pentagon · 09:37"},
 {t:103.18,lon:-78.90,lat:40.08,label:"Shanksville · 10:03"}
];
function posAt(p,t){
 var pts=p.pts;
 if(t<=pts[0][0])return null;
 var last=pts[pts.length-1];
 if(t>=last[0])return[last[1],last[2]];
 for(var i=0;i<pts.length-1;i++){
  var a=pts[i],b=pts[i+1];
  if(t>=a[0]&&t<=b[0]){
   var f=(t-a[0])/(b[0]-a[0]);
   return[a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f];
  }
 }
 return null;
}
function fmtTime(t){
 var m=Math.floor(t),s=Math.round((t-m)*60);
 var mm=m;
 if(s===60){s=0;mm=m+1;}
 var hh=8+Math.floor(mm/60);mm=mm%60;
 return(hh<10?"0":"")+hh+":"+(mm<10?"0":"")+mm;
}
function draw(t){
 ctx.setTransform(S,0,0,S,0,0);
 ctx.clearRect(0,0,W,H);
 ctx.fillStyle="#0d1220";ctx.fillRect(0,0,W,H);
 ctx.strokeStyle="rgba(90,110,160,.12)";ctx.lineWidth=1;
 var lon,lat,i;
 for(lon=Math.ceil(LON0);lon<=LON1;lon++){
  ctx.beginPath();ctx.moveTo(px(lon),0);ctx.lineTo(px(lon),H);ctx.stroke();}
 for(lat=Math.ceil(LAT0);lat<=LAT1;lat++){
  ctx.beginPath();ctx.moveTo(0,py(lat));ctx.lineTo(W,py(lat));ctx.stroke();}
 ctx.beginPath();
 ctx.moveTo(px(COAST[0][0]),py(COAST[0][1]));
 for(i=1;i<COAST.length;i++)ctx.lineTo(px(COAST[i][0]),py(COAST[i][1]));
 ctx.lineTo(px(LON0),py(LAT0));ctx.lineTo(px(LON0),py(LAT1));
 ctx.lineTo(px(COAST[0][0]),py(LAT1));ctx.closePath();
 ctx.fillStyle="#161d2e";ctx.fill();
 ctx.strokeStyle="#2a3350";ctx.stroke();
 ctx.font=LBL+"px Verdana,sans-serif";
 CITIES.forEach(function(c){
  var x=px(c[0]),y=py(c[1]);
  ctx.fillStyle="#5a6480";
  ctx.beginPath();ctx.arc(x,y,2.5,0,6.283);ctx.fill();
  ctx.fillStyle="#8a93ad";
  ctx.fillText(c[2],x+5,y+4);
 });
 PLANES.forEach(function(p){
  ctx.strokeStyle=p.color;ctx.globalAlpha=.18;ctx.lineWidth=1.5;
  ctx.beginPath();
  for(var k=0;k<p.pts.length;k++){
   var x=px(p.pts[k][1]),y=py(p.pts[k][2]);
   if(k===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  }
  ctx.stroke();ctx.globalAlpha=1;
 });
 PLANES.forEach(function(p){
  var pos=posAt(p,t);
  if(!pos)return;
  ctx.strokeStyle=p.color;ctx.lineWidth=2;
  ctx.beginPath();
  var started=false;
  for(var k=0;k<p.pts.length;k++){
   var pt=p.pts[k];
   if(pt[0]>t)break;
   var x=px(pt[1]),y=py(pt[2]);
   if(!started){ctx.moveTo(x,y);started=true;}else ctx.lineTo(x,y);
  }
  ctx.lineTo(px(pos[0]),py(pos[1]));
  ctx.stroke();
 });
 PLANES.forEach(function(p){
  var pos=posAt(p,t);
  if(!pos)return;
  var x=px(pos[0]),y=py(pos[1]);
  ctx.fillStyle=p.color;
  ctx.beginPath();ctx.arc(x,y,5,0,6.283);ctx.fill();
  ctx.strokeStyle="#0b0e14";ctx.lineWidth=1.5;ctx.stroke();
  ctx.fillStyle=p.color;
  ctx.font="700 "+LBL+"px Verdana,sans-serif";
  ctx.fillText(p.label,x+8,y-6);
 });
 IMPACTS.forEach(function(im){
  if(t<im.t)return;
  var x=px(im.lon),y=py(im.lat);
  var age=t-im.t;
  var r=6+Math.min(age,6)*2.2;
  ctx.strokeStyle="#e8e6df";ctx.globalAlpha=Math.max(0,.9-age*.12);
  ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(x,y,r,0,6.283);ctx.stroke();
  ctx.globalAlpha=1;
  ctx.fillStyle="#e8e6df";
  ctx.beginPath();ctx.arc(x,y,3,0,6.283);ctx.fill();
  ctx.font=LBL+"px Verdana,sans-serif";
  ctx.fillText(im.label,x+8,y+12);
 });
}
var T0=0,T1=130; // minutes after 08:00 EDT
var t=0,playing=false,raf=null,lastTs=0,contT=0;
var scrub=document.getElementById("fmScrub");
var playBtn=document.getElementById("fmPlay");
var timeEl=document.getElementById("fmTime");
var transEl=document.getElementById("fmTranscript");
var planesEl=document.getElementById("fmPlanes");
var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function setTime(v,fromScrub){
 t=Math.max(T0,Math.min(T1,v));
 if(!fromScrub)scrub.value=String(t);
 timeEl.textContent=fmtTime(t);
 draw(t);
}
function tick(ts){
 if(!playing)return;
 if(!lastTs)lastTs=ts;
 var dt=(ts-lastTs)/1000;lastTs=ts;
 contT+=dt*3.25; /* continuous clock; quantization must not reset it */
 var nt=reduced?Math.round(contT/5)*5:contT; /* discrete 5-minute steps */
 setTime(nt,false);
 if(nt>=T1){stop();return;}
 raf=requestAnimationFrame(tick);
}
function play(){
 if(playing)return;
 playing=true;lastTs=0;
 playBtn.textContent="❚❚ Pause";
 playBtn.setAttribute("aria-pressed","true");
 if(t>=T1)setTime(T0,false);
 contT=t; /* seed AFTER the end-of-playback reset so replay restarts from 0 */
 raf=requestAnimationFrame(tick);
}
function stop(){
 playing=false;
 playBtn.textContent="▶ Play";
 playBtn.setAttribute("aria-pressed","false");
 if(raf)cancelAnimationFrame(raf);
}
playBtn.addEventListener("click",function(){if(playing)stop();else play();});
scrub.addEventListener("input",function(){stop();var v=Math.max(T0,Math.min(T1,parseFloat(scrub.value)||0));contT=v;setTime(v,true);});
function select(p){
 Array.prototype.forEach.call(planesEl.children,function(b){
  b.setAttribute("aria-pressed",b.getAttribute("data-id")===p.id?"true":"false");
 });
 transEl.innerHTML=p.transcript;
}
PLANES.forEach(function(p){
 var b=document.createElement("button");
 b.type="button";b.textContent=p.label;
 b.setAttribute("data-id",p.id);
 b.setAttribute("aria-pressed","false");
 b.style.borderLeft="3px solid "+p.color;
 b.addEventListener("click",function(){select(p);});
 planesEl.appendChild(b);
});
cv.addEventListener("click",function(e){
 var r=cv.getBoundingClientRect();
 var mx=(e.clientX-r.left)*(W/r.width),my=(e.clientY-r.top)*(H/r.height);
 for(var i=0;i<PLANES.length;i++){
  var pos=posAt(PLANES[i],t);
  if(!pos)continue;
  var x=px(pos[0]),y=py(pos[1]);
  if((mx-x)*(mx-x)+(my-y)*(my-y)<169){select(PLANES[i]);return;}
 }
});
if("ResizeObserver" in window){new ResizeObserver(function(){fitCanvas();}).observe(cv);}
window.addEventListener("resize",function(){fitCanvas();});
fitCanvas();
setTime(0,false);
})();
