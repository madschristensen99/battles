/* Ch.11 — What Remains Open: inspectable open-questions board — documented limits vs genuinely open. */
(function(){
  "use strict";

  var OPENQ = {
    lim: {t:"The record's own limits (documented)",
      b:"<b>E2 · documented limits.</b> The 9/11 Commission Report and the NIST studies state where the evidence is thin and where conclusions rest on inference — the known unknowns are documented, not hidden. That is a strength of the record, not a weakness: an investigation that marks its own uncertainties can be checked against them."},
    mor: {t:"The morning's unanswered questions",
      b:"<b>E6 · open question.</b> Why cockpit voice and transponder anomalies were not acted on in real time. What controllers saw, and when, is documented in the record. Whether earlier action would have changed anything — and what the missed signals meant at the time — remains open."},
    war: {t:"Intelligence failure or ignored warning?",
      b:"<b>E6 · open question.</b> The documented items are facts: the Moussaoui arrest five weeks before, the August 6 Presidential daily briefing, the Phoenix memo. How to weigh them — failure, ignored warning, or both — is genuinely open, and the weighing changes the story."},
    w7: {t:"WTC 7's precise mechanics",
      b:"<b>E6 · open question.</b> The building's collapse is documented; the disagreement is about inference from the same observations — fire-induced failure versus controlled demolition. Both readings are argued from the same evidence, and the evidence does not currently settle it."},
    for: {t:"Foreknowledge beyond the circumstantial",
      b:"<b>E6 · open question.</b> Whether any named individual had foreknowledge beyond what the circumstantial record supports — and what the twentieth hijacker, expected but left behind, knew — remains open. Presence, documents, and testimony are documented; knowledge is inferred, and the inference is where honest investigators part ways."}
  };
  var openPanel = document.getElementById("openPanel");
  var openIndex = document.getElementById("openIndex");
  function showOpen(key){
    var d = OPENQ[key]; if(!d||!openPanel) return;
    openPanel.innerHTML = "<p><b>"+d.t+".</b> "+d.b+"</p>";
  }
  if(openIndex){
    Object.keys(OPENQ).forEach(function(key){
      var b=document.createElement("button"); b.type="button"; b.textContent=OPENQ[key].t;
      b.addEventListener("click",function(){showOpen(key);});
      openIndex.appendChild(b);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("#openRoot .lt-hot"),function(g){
    var key=g.getAttribute("data-key");
    g.addEventListener("click",function(){showOpen(key);});
    g.addEventListener("keydown",function(e){
      if(e.key==="Enter"||e.key===" "){e.preventDefault();showOpen(key);}
    });
  });
  if(openPanel) openPanel.innerHTML="<p>Select an anchor to inspect what is documented and what remains open.</p>";
})();
