/* Ch.10 — The Arguments: inspectable argument rail — record, anomaly, claim, counter, open. */
(function(){
  "use strict";

  var ARG = {
    han: {t:"Hani Hanjour's training record (documented)",
      b:"<b>E1 · documented record.</b> FAA training files document Hani Hanjour's history: he held a private pilot certificate, the record shows training gaps, and he underwent a proficiency check in 2000. The record is a fact of the files. What the record proves — and what it does not — is the question this chapter keeps returning to."},
    anom: {t:"The anomaly (tension between documented items)",
      b:"<b>E3 · documented anomaly.</b> A pilot with this documented record, flying a Boeing 777 at speed into a precise target. The tension is between documented items — the training record and the flight path — and it is graded as an anomaly, not as a proof. An anomaly is a question the record raises, not an answer it gives."},
    pil: {t:"The Pilots for 9/11 Truth case (claim)",
      b:"<b>E4 · claim, in its strongest form.</b> The group argues that the official account is physically implausible, including the claim that Hanjour could not have flown the aircraft's final approach. Presented here in its strongest form, graded as a claim — not a finding, and not a straw man."},
    off: {t:"The official response (finding)",
      b:"<b>E2 · official finding.</b> The Commission and NIST response: the 777's automation — flight director and autopilot — allowed a determined pilot with limited recent experience to fly the approach, and the impact is consistent with the recorded track. The official answer is a finding, not a dismissal."},
    open: {t:"What remains open",
      b:"<b>E6 · open question.</b> What the training record can and cannot prove, whether the maneuver question is resolvable with current evidence, and how much weight the anomaly carries. The chapter ends on the open question, not on a verdict."}
  };
  var argPanel = document.getElementById("argPanel");
  var argIndex = document.getElementById("argIndex");
  function showArg(key){
    var d = ARG[key]; if(!d||!argPanel) return;
    argPanel.innerHTML = "<p><b>"+d.t+".</b> "+d.b+"</p>";
  }
  if(argIndex){
    Object.keys(ARG).forEach(function(key){
      var b=document.createElement("button"); b.type="button"; b.textContent=ARG[key].t;
      b.addEventListener("click",function(){showArg(key);});
      argIndex.appendChild(b);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("#argRoot .lt-hot"),function(g){
    var key=g.getAttribute("data-key");
    g.addEventListener("click",function(){showArg(key);});
    g.addEventListener("keydown",function(e){
      if(e.key==="Enter"||e.key===" "){e.preventDefault();showArg(key);}
    });
  });
  if(argPanel) argPanel.innerHTML="<p>Select an anchor to inspect its evidence and grade.</p>";
})();
