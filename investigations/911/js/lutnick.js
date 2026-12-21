/* Ch.6 — Lutnick deep-dive: loss scene, whereabouts scrubber, network panel. */
(function(){
  "use strict";

  /* ---- Loss scene: inspectable regions ---- */
  var LOSS = {
    floors: {t:"Cantor Fitzgerald — floors 93–98",
      b:"<b>E1 · documented.</b> Cantor Fitzgerald's main offices occupied the upper floors of the North Tower. The floors 93–98 placement is consistent across company records and the Commission report."},
    count: {t:"658 employees lost",
      b:"<b>E1 · documented.</b> 658 Cantor Fitzgerald employees died — the largest single-company loss of 11 September. The figure is consistent across every source consulted."},
    gary: {t:"Gary Lutnick",
      b:"<b>E1 · documented.</b> Gary Lutnick, Howard's brother and a Cantor Fitzgerald executive, was among the 658. This is one of the most consistently reported facts of the chapter."},
    fund: {t:"Cantor Relief Fund",
      b:"<b>E2 · documented.</b> The Cantor Fitzgerald Relief Fund was established to support the families of the lost. Its creation and purpose are documented; interpretive claims built on it are graded separately."}
  };
  var lossPanel = document.getElementById("lutLossPanel");
  var lossIndex = document.getElementById("lutLossIndex");
  function showLoss(key){
    var d = LOSS[key]; if(!d||!lossPanel) return;
    lossPanel.innerHTML = "<p><b>"+d.t+".</b> "+d.b+"</p>";
  }
  if(lossIndex){
    Object.keys(LOSS).forEach(function(key){
      var b=document.createElement("button"); b.type="button"; b.textContent=LOSS[key].t;
      b.addEventListener("click",function(){showLoss(key);});
      lossIndex.appendChild(b);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("#lutLoss .lt-hot"),function(g){
    var key=g.getAttribute("data-key");
    g.addEventListener("click",function(){showLoss(key);});
    g.addEventListener("keydown",function(e){
      if(e.key==="Enter"||e.key===" "){e.preventDefault();showLoss(key);}
    });
  });
  if(lossPanel) lossPanel.innerHTML="<p>Select a region to inspect the evidence.</p>";

  /* ---- Whereabouts scrubber: narrative variants ---- */
  var VARIANTS = [
    {label:"variant A",
     steps:["At 27 Liberty Street","Told to go home","Reaches son's kindergarten"],
     b:"<b>E3 · documented inconsistency.</b> One widely-repeated account: Lutnick was at the temporary Cantor offices, was sent home, and reached his son's kindergarten that morning. The sequence is the baseline against which other variants are compared."},
    {label:"variant B",
     steps:["At 27 Liberty Street","Leaves before the second plane","Kindergarten account differs"],
     b:"<b>E3 · documented inconsistency.</b> A variant in which the departure from the office and the kindergarten episode are described in a different order or with different timing. The difference is in the sequence, not the core facts."},
    {label:"variant C",
     steps:["Location of departure differs","Kindergarten detail varies","Timing compressed"],
     b:"<b>E3 · documented inconsistency.</b> A further variant that shifts where the departure is said to have occurred and compresses the timeline. Graded as an inconsistency; the line-by-line comparison is blocked on the borrow-restricted 2003 book (the 2019 Barbash talk was transcribed and mined — negative result)."},
    {label:"grading note",
     steps:["A misremembered detail is not a lie","Compare recordings before grading up","Grade the statement, not the man"],
     b:"<b>E6 · open.</b> The variants are tabulated from recorded interviews and press accounts. Before any grade is raised, the actual recordings must be compared wording-by-wording. This panel grades the inconsistency, not the man."}
  ];
  var whereCanvas=document.getElementById("lutWhereCanvas");
  var wherePanel=document.getElementById("lutWherePanel");
  var whereTime=document.getElementById("lutWhereTime");
  var whereScrub=document.getElementById("lutWhereScrub");
  var wherePlay=document.getElementById("lutWherePlay");
  var whereVariants=document.getElementById("lutWhereVariants");
  var wIdx=0, wTimer=null;

  function drawWhere(){
    if(!whereCanvas||!whereCanvas.getContext) return;
    var ctx=whereCanvas.getContext("2d"); if(!ctx) return;
    var W=whereCanvas.width,H=whereCanvas.height;
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle="#0d1220"; ctx.fillRect(0,0,W,H);
    var v=VARIANTS[wIdx];
    var n=v.steps.length, pad=60, span=(W-pad*2)/(n-1||1);
    ctx.strokeStyle="#2a3350"; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(pad,H/2); ctx.lineTo(W-pad,H/2); ctx.stroke();
    for(var i=0;i<n;i++){
      var x=pad+span*i;
      ctx.fillStyle=(i===n-1)?"#e06a2f":"#5b8dd9";
      ctx.beginPath(); ctx.arc(x,H/2,7,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="#9aa3b5"; ctx.font="11px Verdana,sans-serif"; ctx.textAlign="center";
      var words=v.steps[i].split(" "); var line1="",line2="";
      words.forEach(function(w){ if((line1+" "+w).trim().length<=14){line1=(line1+" "+w).trim();} else {line2=(line2+" "+w).trim();} });
      ctx.fillText(line1,x,H/2-18); if(line2) ctx.fillText(line2,x,H/2-4);
    }
    ctx.fillStyle="#e8e6df"; ctx.font="12px Verdana,sans-serif"; ctx.textAlign="left";
    ctx.fillText(v.label+" — morning of 11 September 2001",pad,24);
  }
  function showWhere(i){
    wIdx=Math.max(0,Math.min(VARIANTS.length-1,i));
    var v=VARIANTS[wIdx];
    if(whereTime) whereTime.textContent=v.label;
    if(whereScrub) whereScrub.value=String(wIdx);
    if(wherePanel) wherePanel.innerHTML="<p>"+v.b+"</p>";
    if(whereVariants){
      Array.prototype.forEach.call(whereVariants.children,function(b,j){
        b.setAttribute("aria-pressed",j===wIdx?"true":"false");
      });
    }
    drawWhere();
  }
  if(whereVariants){
    VARIANTS.forEach(function(v,i){
      var b=document.createElement("button"); b.type="button"; b.textContent=v.label;
      b.setAttribute("aria-pressed",i===0?"true":"false");
      b.addEventListener("click",function(){showWhere(i);});
      whereVariants.appendChild(b);
    });
  }
  if(whereScrub) whereScrub.addEventListener("input",function(){showWhere(parseInt(whereScrub.value,10));});
  if(wherePlay) wherePlay.addEventListener("click",function(){
    if(wTimer){clearInterval(wTimer);wTimer=null;wherePlay.textContent="▶ Play";wherePlay.setAttribute("aria-pressed","false");return;}
    wherePlay.textContent="❚❚ Pause"; wherePlay.setAttribute("aria-pressed","true");
    wTimer=setInterval(function(){
      var next=(wIdx+1)%VARIANTS.length; showWhere(next);
      if(next===VARIANTS.length-1){clearInterval(wTimer);wTimer=null;wherePlay.textContent="▶ Play";wherePlay.setAttribute("aria-pressed","false");}
    },1600);
  });
  showWhere(0);

  /* ---- Network panel: inspectable nodes ---- */
  var NET = {
    hub: {t:"Howard Lutnick",
      b:"<b>E1 · documented.</b> CEO of Cantor Fitzgerald on 11 September 2001; later U.S. Commerce Secretary. This chapter grades each strand of his public record separately rather than asserting one story."},
    cantor: {t:"Cantor Fitzgerald",
      b:"<b>E1 · documented.</b> Lutnick ran the firm. Its main offices were on floors 93–98 of the North Tower; 658 employees died. The firm's later financial role in the rebuilding economy is documented."},
    epstein: {t:"Epstein-adjacent network",
      b:"<b>E4 · disputed meaning; with one documented E1 contradiction.</b> Lutnick appears in the 2024 unsealed Epstein documents and has documented social and business ties into Epstein-adjacent networks. His Oct 2025 on-record statement versus the Jan 2026 file releases is a documented contradiction — see the panel below this diagram. Presence in the documents is not itself an allegation; the full dump should not be imported wholesale into inference."},
    trump: {t:"Trump-era political network",
      b:"<b>E2 · documented.</b> Lutnick's appointment as Commerce Secretary is documented. FEC records document large individual contributions under the name Howard W. Lutnick of New York, employer recorded as Cantor Fitzgerald — including $5,000,000 to MAGA Inc. (Aug 2024) and $5,000,000 to the Congressional Leadership Fund (Apr 2026); the contribution count is a name-match search, not a verified identity rollup. The interpretive claims built on continuity of finance, intelligence, and political power are graded separately as claims."},
    money: {t:"Rebuilding · insurance",
      b:"<b>E5 · advocacy claims.</b> Cantor's insurance position, the Relief Fund, and the firm's later financial role are documented; the interpretive claims that the losses and rebuilding were arranged to advantage particular interests are advocacy arguments, graded as claims."}
  };
  var netPanel=document.getElementById("lutNetPanel");
  var netIndex=document.getElementById("lutNetIndex");
  function showNet(key){
    var d=NET[key]; if(!d||!netPanel) return;
    netPanel.innerHTML="<p><b>"+d.t+".</b> "+d.b+"</p>";
  }
  if(netIndex){
    Object.keys(NET).forEach(function(key){
      var b=document.createElement("button"); b.type="button"; b.textContent=NET[key].t;
      b.addEventListener("click",function(){showNet(key);});
      netIndex.appendChild(b);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("#lutNet .lt-hot"),function(g){
    var key=g.getAttribute("data-key");
    g.addEventListener("click",function(){showNet(key);});
    g.addEventListener("keydown",function(e){
      if(e.key==="Enter"||e.key===" "){e.preventDefault();showNet(key);}
    });
  });
  if(netPanel) netPanel.innerHTML="<p>Select a node to inspect the evidence.</p>";

  /* ---- Documented contradiction panel: Oct 2025 statement vs Jan 2026 releases ---- */
  var CONTRA = {
    statement: {t:"The October 2025 statement",
      b:"<b>E1 · documented.</b> In an October 2025 New York Post interview, Howard Lutnick said on the record that he did not recall visiting Epstein's Palm Beach residence, and that he had not been to the house since 2014. The interview is recorded and on the record; the statement is established by its own kind of record."},
    releases: {t:"The January 2026 releases",
      b:"<b>E1 · documented.</b> The January 2026 Epstein-file releases contain material placing Lutnick at the Palm Beach residence in 2014 — including a calendar entry and related correspondence. The releases are court documents; their contents are established by the documents themselves."},
    gap: {t:"The documented gap",
      b:"<b>E1 · documented contradiction.</b> The two records conflict on a specific, checkable point: whether he was at the Palm Beach residence in 2014. This is not an allegation and not a rumor — it is a documented contradiction between two documented things. The contradiction itself is the finding; it is established by both halves of the record."},
    meaning: {t:"What the gap means",
      b:"<b>E4 · disputed interpretation.</b> The contradiction is documented; its meaning is not settled. Possible readings include a misremembered detail, a deliberately narrowed answer, or a difference in what counts as a “visit.” This chapter grades the gap, not the man: it does not declare him a liar, and it does not resolve the meaning. The honest statement is that the gap exists and is documented."},
    limits: {t:"What this does not prove",
      b:"<b>E6 · open.</b> The contradiction does not by itself establish intent, and it does not establish any other strand of the chapter. It is one documented inconsistency inside a larger network of claims, and it is graded as exactly that — no more, no less."}
  };
  var contraPanel=document.getElementById("lutContraPanel");
  var contraIndex=document.getElementById("lutContraIndex");
  function showContra(key){
    var d=CONTRA[key]; if(!d||!contraPanel) return;
    contraPanel.innerHTML="<p><b>"+d.t+".</b> "+d.b+"</p>";
  }
  if(contraIndex){
    Object.keys(CONTRA).forEach(function(key){
      var b=document.createElement("button"); b.type="button"; b.textContent=CONTRA[key].t;
      b.addEventListener("click",function(){showContra(key);});
      contraIndex.appendChild(b);
    });
  }
  if(contraPanel) contraPanel.innerHTML="<p>Select an item to inspect the evidence.</p>";
})();
