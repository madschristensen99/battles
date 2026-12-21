/* Ch.7 — The Deep Lineage: inspectable prequel anchors on a timeline rail. */
(function(){
  "use strict";

  var LIN = {
    bp: {t:"Business Plot (1933–34)",
      b:"<b>E2 · documented, extent disputed.</b> Marine Corps Major General Smedley Butler testified in 1933–34 that a group of powerful businessmen had approached him about becoming the head of a government resembling a dictatorship, intended to protect business interests during the Depression. The testimony is documented; the extent of the wider conspiracy behind it is disputed. It belongs to the prequel as a documented precedent, not as proof of anything later."},
    ph: {t:"Pearl Harbor (1941)",
      b:"<b>E2 · documented failure; E4 · claims.</b> Strategic warning existed before 7 December 1941; the documented failure is one of preparation and interpretation, per the congressional investigation and standard histories. The stronger claims — that the attack was deliberately allowed, or that warnings were set aside on purpose — are argued from the same record and graded as claims, not findings."},
    yg: {t:"Yamashita's gold (1944–45)",
      b:"<b>E1 · documented looting; E4 · legend.</b> Japanese forces moved considerable wealth across Southeast Asia during the war, and postwar recovery programs are documented. The treasure-train and sunken-gold stories are folklore built on top of that looting. No primary document ties the legend to the intelligence state of 9/11's era. Graded as legend, handled without mockery."},
    nw: {t:"Operation Northwoods (1962)",
      b:"<b>E1 · documented artifact; E2 · rejected.</b> A declassified 1962 Joint Chiefs of Staff proposal contained staged-incident concepts — including possible false-flag scenarios — intended to justify war with Cuba. The documents were released in 1997. The plan was rejected and never executed. It proves such proposals existed and reached senior levels; it does not by itself prove that anything similar was executed on 9/11."},
    rw: {t:"Rockefeller era and the WTC site (1960s)",
      b:"<b>E1 · documented history; E4 · framing.</b> Rockefeller-era New York port development, the Hudson River waterfront's commercial history, and the 1960s urban-renewal projects that cleared the site for the Twin Towers are documented. The claim that \"it goes all the way back to the Rockefellers\" is a lineage and continuity framing — real institutions, real money, real generations — not one documented decision."},
    sc: {t:"Securacom and Stratesec (1990s)",
      b:"<b>E1 · documented contracts; E3 · anomaly.</b> Securacom and its subsidiary Stratesec held security and communications contracts at the airports and, per accounts, the World Trade Center. The contracts are documented. The missing-camera-tapes claim is graded as an anomaly: the tapes are not accounted for, and the explanation for that absence is disputed."}
  };
  var linPanel = document.getElementById("linPanel");
  var linIndex = document.getElementById("linIndex");
  function showLin(key){
    var d = LIN[key]; if(!d||!linPanel) return;
    linPanel.innerHTML = "<p><b>"+d.t+".</b> "+d.b+"</p>";
  }
  if(linIndex){
    Object.keys(LIN).forEach(function(key){
      var b=document.createElement("button"); b.type="button"; b.textContent=LIN[key].t;
      b.addEventListener("click",function(){showLin(key);});
      linIndex.appendChild(b);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("#linRoot .lt-hot"),function(g){
    var key=g.getAttribute("data-key");
    g.addEventListener("click",function(){showLin(key);});
    g.addEventListener("keydown",function(e){
      if(e.key==="Enter"||e.key===" "){e.preventDefault();showLin(key);}
    });
  });
  if(linPanel) linPanel.innerHTML="<p>Select an anchor to inspect its evidence and grade.</p>";
})();
