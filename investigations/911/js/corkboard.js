(function(){
"use strict";
var cv=document.getElementById("corkCanvas");
if(!cv||!cv.getContext)return;
var ctx=cv.getContext("2d");
var W=cv.width,H=cv.height;
var GC={E1:"#4caf7d",E2:"#5b8dd9",E3:"#d9a441",E4:"#c97b4a",E5:"#b05555",E6:"#8a8fa3"};
var NODES=[
 {id:"hijackers",name:"The 19 hijackers",sub:"al-Qaeda cell",x:110,y:70,rot:-0.03,
  profile:"Two cells, nineteen men, four aircraft. Every hijacker's name, nationality, and travel history is documented in the 9/11 Commission Report and FAA records. The cell is the one part of the story with no serious evidentiary dispute."},
 {id:"planes",name:"The four aircraft",sub:"AA11 · UA175 · AA77 · UA93",x:360,y:80,rot:0.02,
  profile:"Two Boeing 767s from Boston, a Boeing 777 from Dulles, a Boeing 757 from Newark. Their flights are reconstructed from radar, transcripts, and recordings — the most thoroughly documented morning in aviation history."},
 {id:"silverstein",name:"Larry Silverstein",sub:"WTC leaseholder",x:630,y:70,rot:-0.02,
  profile:"Real-estate executive whose firm signed a 99-year lease on the World Trade Center in July 2001, roughly seven weeks before the attacks. His account of asking firefighters to \u201cpull\u201d WTC 7 is documented; its meaning is disputed. A same-day CNNfn report (Sept 14 2001) documents his public statements on rebuilding and the terrorism-insured lease."},
 {id:"commission",name:"9/11 Commission & NIST",sub:"official findings",x:850,y:150,rot:0.03,
  profile:"The 9/11 Commission Report (2004) and NIST NCSTAR 1 / 1-7 are the official investigative record. Their findings are graded E2 here — official, with internal disputes noted where they exist."},
 {id:"secacom",name:"Securacom / Stratesec",sub:"security contracts",x:110,y:310,rot:0.02,
  profile:"Security and communications contractor with airport and (per accounts) WTC contracts. The claim that its cameras covered the towers and that the tapes were never found is an anomaly, not a proven removal."},
 {id:"wtc",name:"World Trade Center",sub:"the site",x:470,y:310,rot:-0.015,
  profile:"The towers, the site, and the decades of history around them. Most strands on this board touch the WTC — which is exactly why each one needs its own grade."},
 {id:"bush",name:"Prescott Bush",sub:"Business Plot era",x:680,y:400,rot:0.025,
  profile:"Banker (Brown Brothers Harriman; Union Bridge Company) and later Senator. Smedley Butler's 1933\u201334 testimony links associates of his to a plot to make Butler a \u201cdictator\u201d under FDR. Documented testimony; the extent is disputed."},
 {id:"rockefeller",name:"Rockefeller lineage",sub:"port & urban renewal",x:850,y:330,rot:-0.025,
  profile:"Rockefeller-era New York port development and 1960s urban renewal shaped the waterfront around the WTC site. The \u201cit goes all the way back\u201d framing is a continuity narrative, not a single documented event."},
 {id:"moussaoui",name:"Zacarias Moussaoui",sub:"the 20th hijacker",x:100,y:500,rot:-0.03,
  profile:"Arrested in the United States on 8 August 2001, five weeks before the attacks. He was expected to join the cell but did not board. The fact is E1; what he knew, and why he was left behind, is genuinely open."},
 {id:"urban",name:"Urban Moving Systems",sub:"the \u201cdancing Israelis\u201d",x:290,y:610,rot:0.02,
  profile:"A New Jersey moving company whose five workers were seen near the WTC area on the morning of 9/11. The celebration video is primary footage; the Mossad investigation is secondhand and reportedly cleared direct involvement."},
 {id:"cantor",name:"Cantor Fitzgerald",sub:"Howard Lutnick",x:490,y:560,rot:-0.02,
  profile:"The bond-trading firm lost 658 employees on floors 93\u201398 of the North Tower — the largest single-company death toll of the day. Howard Lutnick became a prominent 9/11 figure and later Commerce Secretary."},
 {id:"lutnick",name:"Howard Lutnick",sub:"CEO → Commerce Secretary",x:560,y:660,rot:0.02,
  profile:"CEO of Cantor Fitzgerald on 11 September 2001; lost his brother Gary among the 658. His whereabouts narrative has variants across interviews (graded E3, recordings not yet compared line-by-line). A documented contradiction: he said in an Oct 2025 interview he had decided twenty years earlier never to be in the same room with Epstein again, yet the Jan 2026 Epstein-file releases document multiple contacts across 2011\u20132018 (E1 for both halves; meaning is interpretation). He later became U.S. Commerce Secretary (E2). This board grades each strand separately."},
 {id:"epstein",name:"Jeffrey Epstein",sub:"connection claims",x:660,y:650,rot:0.03,
  profile:"Brooklyn-born Manhattan finance figure with family business ties to the WTC area. The 2024 court-record flight logs are primary documents; their interpretation is contested. Documented presence, disputed meaning."},
 {id:"wtc7",name:"WTC 7",sub:"the hardest chapter",x:820,y:540,rot:-0.02,
  profile:"Forty-seven stories, never struck by a plane, collapsed at 17:20\u201317:21. NIST attributes the collapse to fire-induced failure of critical columns; advocates read the near-free-fall as evidence of demolition."},
 {id:"pilots",name:"Pilots for 9/11 Truth",sub:"advocacy organization",x:300,y:720,rot:0.015,
  profile:"An organization of pilots publishing \u201c20 questions / 24 reasons\u201d style arguments. Labeled advocacy here — but its arguments are presented in their strongest form, with the official response beside each."},
 {id:"northwoods",name:"Operation Northwoods",sub:"1962 JCS precedent",x:850,y:235,rot:-0.015,
  profile:"A declassified 1962 Joint Chiefs memorandum proposing staged incidents — including blowing up a US ship at Guantanamo Bay and blaming Cuba — to justify war with Cuba. Rejected by the Kennedy administration; never executed. It proves such proposals existed and reached senior levels; it does not by itself prove 9/11 was an inside job."}
 ];
var EDGES=[
 {a:"hijackers",b:"planes",grade:"E1",label:"19 hijackers aboard",
  detail:"All four aircraft were hijacked by nineteen members of the cell. Documented in FAA transcripts, cockpit voice recordings, and the 9/11 Commission Report. No serious dispute."},
 {a:"planes",b:"wtc",grade:"E1",label:"AA11 \u2192 Tower 1 · UA175 \u2192 Tower 2",
  detail:"AA11 struck Tower 1 at 08:46:40 between floors 93\u201399; UA175 struck Tower 2 at 09:03:06 between floors 78\u201384. Radar, ground video, and debris field agree."},
 {a:"planes",b:"commission",grade:"E2",label:"Reconstructed from radar + transcripts",
  detail:"The Commission reconstructed each flight from FAA/NORAD radar data, air-traffic transcripts, and cockpit recordings. This is the official evidentiary basis for the morning's timeline."},
 {a:"wtc",b:"silverstein",grade:"E1",label:"99-year lease, July 2001",
  detail:"Silverstein's firm signed a 99-year lease (~$3.2B) roughly seven weeks before the attacks; insurance was reported around $3.55B, with aggregate policies up to ~$4.5B. The lease itself is a documented fact. A contemporaneous CNNfn report (Sept 14 2001, Wayback) records Silverstein's own post-attack statements: committed to rebuilding, and the 99-year lease insured against terrorism."},
 {a:"silverstein",b:"wtc7",grade:"E3",label:"\u201cPull it\u201d — documented phrase, disputed meaning",
  detail:"In Silverstein's own account he asked firefighters to \u201cpull\u201d (demolish) WTC 7. The phrase is documented; whether it signaled pre-knowledge of the collapse is disputed. An anomaly, not proof."},
 {a:"wtc",b:"silverstein",grade:"E4",label:"Profit-motive claim",
  detail:"Claim: insurance payouts and the rebuild made destruction profitable. Documented as a claim, not a finding — the payout figures are real, the motive is inferred."},
 {a:"cantor",b:"wtc",grade:"E1",label:"658 employees, floors 93\u201398",
  detail:"Cantor Fitzgerald's offices occupied floors 93\u201398 of the North Tower; 658 employees died — the largest single-company loss of the day. The location and the toll are documented."},
 {a:"cantor",b:"wtc",grade:"E4",label:"Foreknowledge / incentive claim",
  detail:"Claim that the firm's location, and Lutnick's later prominence and occasional engagement with 9/11 skepticism, imply foreknowledge or incentive. No primary document proves it."},
 {a:"secacom",b:"wtc",grade:"E1",label:"Security & communications contracts",
  detail:"Securacom/Stratesec held security and communications contracts at airports and, per accounts, at the WTC. The contracts themselves are documented."},
 {a:"secacom",b:"wtc",grade:"E3",label:"Camera tapes \u201cnever found\u201d",
  detail:"Claim that Securacom provided WTC security cameras and that the tapes were never found or were destroyed. The missing footage is a documented anomaly; no primary document proves deliberate removal."},
 {a:"urban",b:"wtc",grade:"E1",label:"Five workers seen nearby; video exists",
  detail:"Five Urban Moving Systems workers were seen near the WTC area on the morning of 9/11; the celebration video in New Jersey after the South Tower fell is primary footage. Both are documented."},
 {a:"urban",b:"wtc",grade:"E4",label:"Foreknowledge claim — Mossad report secondhand",
  detail:"Claim of foreknowledge or planning involvement. The Mossad investigation is reported/leaked rather than a public primary document, and reportedly cleared direct involvement while noting unusual behavior."},
 {a:"epstein",b:"wtc",grade:"E1",label:"WTC-area ties (biography)",
  detail:"Brooklyn-born; family business ties to the WTC area; a Manhattan finance figure. The biography is documented — this strand is about presence, not knowledge."},
 {a:"epstein",b:"wtc",grade:"E4",label:"\u201cEpstein knew\u201d — flight-log interpretations",
  detail:"Claim that Epstein knew or was involved. The 2024 court-record flight logs are primary documents, but their interpretation is contested: documented presence, disputed meaning."},
 {a:"rockefeller",b:"wtc",grade:"E1",label:"Port development & urban renewal",
  detail:"Rockefeller-era New York port development and 1960s urban renewal shaped the waterfront around the WTC site. The historical anchors are documented."},
 {a:"rockefeller",b:"wtc",grade:"E4",label:"\u201cIt goes all the way back\u201d — lineage framing",
  detail:"The deep-lineage framing is a continuity narrative connecting eras, not a single documented event. Graded as a claim, not a finding."},
 {a:"bush",b:"rockefeller",grade:"E2",label:"Business Plot testimony (1933\u201334)",
  detail:"Smedley Butler testified that a cabal of powerful businessmen — associates linked to Prescott Bush — wanted him as a \u201cdictator\u201d under FDR. Documented via Butler's testimony and the Macmillan committee; the extent is disputed."},
 {a:"bush",b:"wtc",grade:"E4",label:"Continuity claim to 9/11-era figures",
  detail:"Claim of continuity from the Business Plot era through the Bush family to 9/11-era figures. Framing, not a documented causal chain."},
 {a:"pilots",b:"planes",grade:"E4",label:"\u201cHanjour couldn't fly it\u201d",
  detail:"Pilots for 9/11 Truth: Hanjour's training record is inconsistent with flying the 777 at ~500 mph through terrain to a precise impact. Commission/NIST counter: consistent with a determined hijacker; 777 automation reduces manual workload. Presented, not resolved."},
 {a:"pilots",b:"wtc7",grade:"E4",label:"\u201cFree-fall impossible without demolition\u201d",
  detail:"Advocates read WTC 7's ~2.25-second near-free-fall as impossible without controlled demolition. NIST (E2): fire-induced global column failure suffices. The disagreement is about inference, not the observation."},
 {a:"commission",b:"wtc7",grade:"E2",label:"NIST NCSTAR 1-7 finding",
  detail:"NIST: WTC 7 was never struck by a plane; fire-induced failure of critical columns led to global collapse at 17:20\u201317:21. Official finding, with the demolition inference noted as a disputed alternative."},
 {a:"moussaoui",b:"hijackers",grade:"E1",label:"The documented 20th hijacker",
  detail:"Zacarias Moussaoui was arrested in the United States on 8 August 2001 — five weeks before the attacks. He was expected to join the cell but did not board. The absence is documented."},
 {a:"moussaoui",b:"commission",grade:"E6",label:"What he knew — open",
  detail:"What Moussaoui knew, and why he was left behind, remains genuinely open. Honest uncertainty is the correct output here."},
 {a:"northwoods",b:"commission",grade:"E1",label:"Declassified JCS memorandum (1962; released 1997)",
  detail:"The 15-page JCS memorandum \u201cJustification for US Military Intervention in Cuba\u201d (13 March 1962), signed for the JCS by Gen. Lyman Lemnitzer, is a declassified primary document (National Security Archive / GWU scan). Its existence and text are documented fact."},
 {a:"northwoods",b:"commission",grade:"E1",label:"Rejected \u2014 never approved or executed",
  detail:"The plan was forwarded to McNamara as a \u201cpreliminary submission suitable for planning purposes\u201d but never approved; Kennedy removed Lemnitzer as JCS Chairman (he became SACEUR in January 1963). The decision chain is documented."},
 {a:"northwoods",b:"bush",grade:"E2",label:"Prequel-era precedent chain",
  detail:"Both the Business Plot (1933\u201334 testimony) and Northwoods (1962 memorandum) are documented prequel-era episodes in which senior figures contemplated staged or managed political outcomes. Each end is documented; continuity of purpose is inference."},
 {a:"northwoods",b:"planes",grade:"E4",label:"Staged-incident precedent \u2014 context, not proof",
  detail:"Northwoods proves such proposals existed and reached senior levels; it does not by itself prove 9/11 was an inside job. It is context for why viewers ask whether such operations are conceivable \u2014 a documented precedent, not evidence of execution on 9/11."},
 {a:"lutnick",b:"epstein",grade:"E1",label:"Documented contradiction — Oct 2025 statement vs Jan 2026 releases",
  detail:"Lutnick said on the record in an October 2025 interview that he had decided twenty years earlier never to be in the same room with Epstein again; the January 2026 Epstein-file releases document multiple Lutnick–Epstein contacts across 2011–2018, including a 2014 Palm Beach visit. Both halves are documented records; the contradiction itself is the finding, and its meaning is interpretation (E4). See the Ch.6 contradiction panel."},
 {a:"lutnick",b:"silverstein",grade:"E4",label:"Rebuilding & insurance economy — motive inference",
  detail:"Claim that the 9/11 losses and the subsequent rebuilding economy advantaged particular interests, linking Cantor’s fate to the Silverstein lease/insurance thread. The documented parts are real: 658 lost, the firm’s survival, the ~$3.2B lease and reported insurance payouts. The motive is inferred, and the counter is documented too: Cantor lost more people than almost any other firm. Graded as a claim, not a finding."}
 ];
function nodeById(id){for(var i=0;i<NODES.length;i++)if(NODES[i].id===id)return NODES[i];return null;}
function nameOf(id){var n=nodeById(id);return n?n.name:id;}
var panel=document.getElementById("corkPanel");
var indexEl=document.getElementById("corkIndex");
var DEFAULT_HTML=panel.innerHTML;
var selNode=null,selEdge=null,hoverNode=null,hoverEdge=null;
var CW=150,CH=64;
function cardRect(n){return {x:n.x-CW/2,y:n.y-CH/2,w:CW,h:CH};}
function hitNode(px,py){
  for(var i=NODES.length-1;i>=0;i--){var r=cardRect(NODES[i]);
    if(px>=r.x&&px<=r.x+r.w&&py>=r.y&&py<=r.y+r.h)return NODES[i];}
  return null;
}
function edgeCtrl(e){
  var a=nodeById(e.a),b=nodeById(e.b);
  var mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
  var dx=b.x-a.x,dy=b.y-a.y;
  var len=Math.sqrt(dx*dx+dy*dy)||1;
  var sag=Math.min(26,len*0.12);
  return {ax:a.x,ay:a.y,bx:b.x,by:b.y,cx:mx-dy/len*sag,cy:my+dx/len*sag};
}
function distToQuad(px,py,c){
  var best=1e9;
  for(var t=0;t<=1.0001;t+=0.05){
    var x=(1-t)*(1-t)*c.ax+2*(1-t)*t*c.cx+t*t*c.bx;
    var y=(1-t)*(1-t)*c.ay+2*(1-t)*t*c.cy+t*t*c.by;
    var d=Math.sqrt((px-x)*(px-x)+(py-y)*(py-y));
    if(d<best)best=d;
  }
  return best;
}
function hitEdge(px,py){
  for(var i=0;i<EDGES.length;i++){
    if(distToQuad(px,py,edgeCtrl(EDGES[i]))<9)return EDGES[i];
  }
  return null;
}
function draw(){
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle="#241a12";ctx.fillRect(0,0,W,H);
  ctx.fillStyle="rgba(255,255,255,0.02)";
  for(var i=0;i<40;i++){ctx.fillRect((i*97)%W,(i*53)%H,2,2);}
  var i,e,c;
  for(i=0;i<EDGES.length;i++){
    e=EDGES[i];c=edgeCtrl(e);
    var isSel=selEdge===e,isHov=hoverEdge===e;
    var dim=(selNode&&e.a!==selNode.id&&e.b!==selNode.id)||selEdge&&!isSel;
    ctx.beginPath();ctx.moveTo(c.ax,c.ay);
    ctx.quadraticCurveTo(c.cx,c.cy,c.bx,c.by);
    ctx.strokeStyle=GC[e.grade];
    ctx.globalAlpha=dim?0.25:(isSel||isHov?1:0.75);
    ctx.lineWidth=isSel||isHov?3:2;
    ctx.stroke();
    ctx.globalAlpha=1;
    if(isSel||isHov){
      var mx=(c.ax+2*c.cx+c.bx)/4,my=(c.ay+2*c.cy+c.by)/4;
      ctx.font="11px Verdana,sans-serif";
      var tw=ctx.measureText(e.label).width;
      ctx.fillStyle="rgba(20,14,10,0.9)";
      ctx.fillRect(mx-tw/2-5,my-9,tw+10,18);
      ctx.fillStyle=GC[e.grade];
      ctx.fillText(e.label,mx-tw/2,my+4);
    }
  }
  for(i=0;i<NODES.length;i++){
    var n=NODES[i],r=cardRect(n);
    var isSel=selNode===n,isHov=hoverNode===n;
    ctx.save();
    ctx.translate(n.x,n.y);ctx.rotate(n.rot);
    ctx.fillStyle="rgba(0,0,0,0.35)";
    ctx.fillRect(-CW/2+3,-CH/2+3,CW,CH);
    ctx.fillStyle=isSel?"#3a2c1e":(isHov?"#33261a":"#2c2117");
    ctx.fillRect(-CW/2,-CH/2,CW,CH);
    ctx.strokeStyle=isSel?"#e8c47a":(isHov?"#c9a86a":"#5a4632");
    ctx.lineWidth=isSel?2:1;
    ctx.strokeRect(-CW/2,-CH/2,CW,CH);
    ctx.fillStyle="#e8dcc8";
    ctx.font="bold 11px Verdana,sans-serif";
    ctx.fillText(n.name,-CW/2+8,-CH/2+20);
    ctx.fillStyle="#9a8a72";
    ctx.font="10px Verdana,sans-serif";
    ctx.fillText(n.sub,-CW/2+8,-CH/2+36);
    var grades={};
    for(var j=0;j<EDGES.length;j++){
      if(EDGES[j].a===n.id||EDGES[j].b===n.id)grades[EDGES[j].grade]=1;
    }
    var gx=-CW/2+8,gy=CH/2-12;
    for(var g in grades){
      ctx.fillStyle=GC[g];
      ctx.fillRect(gx,gy-8,10,10);
      gx+=14;
    }
    ctx.fillStyle="#c94f3d";
    ctx.beginPath();ctx.arc(0,-CH/2+6,4,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="rgba(255,255,255,0.5)";
    ctx.beginPath();ctx.arc(-1,-CH/2+5,1.4,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }
}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function strandsFor(id){
  var out=[];
  for(var i=0;i<EDGES.length;i++){
    if(EDGES[i].a===id||EDGES[i].b===id)out.push({e:EDGES[i],gi:i});
  }
  return out;
}
function renderNode(n){
  var strands=strandsFor(n.id);
  var html="<b>"+esc(n.name)+"</b><span class=\"cork-role\">"+esc(n.sub)+"</span>"
    +"<p>"+esc(n.profile)+"</p>";
  if(strands.length){
    html+="<p><b>Graded strands ("+strands.length+")</b> — select one to inspect it:</p>"
      +"<div class=\"cork-strands\">";
    for(var i=0;i<strands.length;i++){
      var e=strands[i].e;
      html+="<button type=\"button\" data-edge=\""+strands[i].gi+"\">"
        +"<span style=\"color:"+GC[e.grade]+"\">["+e.grade+"]</span> "
        +esc(e.label)+" <span style=\"color:var(--e6)\">("+esc(nameOf(e.a))+" \u2194 "+esc(nameOf(e.b))+")</span></button>";
    }
    html+="</div>";
  }
  panel.innerHTML=html;
  var btns=panel.querySelectorAll("[data-edge]");
  for(var k=0;k<btns.length;k++){
    btns[k].addEventListener("click",function(){
      selectEdge(EDGES[parseInt(this.getAttribute("data-edge"),10)]);
    });
  }
}
function renderEdge(e){
  var html="<b>"+esc(e.label)+"</b>"
    +"<span class=\"cork-role\" style=\"color:"+GC[e.grade]+"\">grade "+e.grade+"</span>"
    +"<p>"+esc(e.detail)+"</p>"
    +"<p style=\"color:var(--e6)\">Strand: "+esc(nameOf(e.a))+" \u2194 "+esc(nameOf(e.b))+"</p>"
    +"<button type=\"button\" class=\"cork-back\" id=\"corkBack\">\u2190 Back to board</button>";
  panel.innerHTML=html;
  var back=document.getElementById("corkBack");
  if(back)back.addEventListener("click",clearSel);
}
function selectNode(n){
  selNode=n;selEdge=null;
  renderNode(n);draw();
}
function selectEdge(e){
  selEdge=e;selNode=null;
  renderEdge(e);draw();
}
function clearSel(){
  selNode=null;selEdge=null;
  panel.innerHTML=DEFAULT_HTML;draw();
}
for(var bi=0;bi<NODES.length;bi++){
  (function(n){
    var b=document.createElement("button");
    b.type="button";b.textContent=n.name;
    b.setAttribute("aria-pressed","false");
    b.addEventListener("click",function(){
      var was=(selNode===n);
      clearSel();
      if(!was)selectNode(n);
      syncIndex();
    });
    indexEl.appendChild(b);
  })(NODES[bi]);
}
function syncIndex(){
  var btns=indexEl.querySelectorAll("button");
  for(var i=0;i<btns.length;i++){
    btns[i].setAttribute("aria-pressed",selNode===NODES[i]?"true":"false");
  }
}
function canvasPos(ev){
  var r=cv.getBoundingClientRect();
  return {x:(ev.clientX-r.left)*(W/r.width),y:(ev.clientY-r.top)*(H/r.height)};
}
cv.addEventListener("mousemove",function(ev){
  var p=canvasPos(ev);
  var n=hitNode(p.x,p.y);
  var e=n?null:hitEdge(p.x,p.y);
  if(n!==hoverNode||e!==hoverEdge){
    hoverNode=n;hoverEdge=e;
    cv.style.cursor=(n||e)?"pointer":"default";
    draw();
  }
});
cv.addEventListener("mouseleave",function(){
  if(hoverNode||hoverEdge){hoverNode=null;hoverEdge=null;draw();}
});
cv.addEventListener("click",function(ev){
  var p=canvasPos(ev);
  var n=hitNode(p.x,p.y);
  if(n){
    var was=(selNode===n);
    clearSel();
    if(!was)selectNode(n);
    syncIndex();
    return;
  }
  var e=hitEdge(p.x,p.y);
  if(e){selectEdge(e);syncIndex();return;}
  clearSel();syncIndex();
});
document.addEventListener("keydown",function(ev){
  if(ev.key==="Escape"&&(selNode||selEdge)){clearSel();syncIndex();}
});
draw();
})();
