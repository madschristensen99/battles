/* Ch.8 — The Present: inspectable continuity anchors on a timeline rail. */
(function(){
  "use strict";

  var PRE = {
    cm: {t:"9/11 Commission (2004)",
      b:"<b>E1 · documented report; E2 · recommendations.</b> The National Commission on Terrorist Attacks Upon the United States published its report in 2004, including the recommendation that the President visit the World Trade Center site. The report is a primary document; the recommendation is documented. What followed politically is a separate question."},
    te: {t:"Trump–Epstein connection (2000s)",
      b:"<b>E1 · documented social history; E4 · interpretation.</b> Photographs, shared social events, and flight logs place Donald Trump and Jeffrey Epstein in the same circles for years. The social connection is a fact of the record. What it meant — business, social, political — is argued, and this chapter grades the interpretation, not the presence."},
    ts: {t:"Trump's 9/11 record (2001–present)",
      b:"<b>E2 · widely reported, verification pending; E2 · documented awareness.</b> Trump visited the Ground Zero pile on September 14, 2001; \"I will never forget\" statements recur across his campaigns and presidencies; and he visited the 9/11 Memorial as President. This row is graded E2, not E1: it bundles three claims, and the September 14 visit has not been pinned to contemporaneous primary coverage — a systematic CNN Wayback search of Sept 14–16 2001 (CDX plus CNN's own daily directory listings) found no dedicated coverage (negative result logged). He was told of the attacks while playing golf in Florida — documented awareness, in his own account and in contemporaneous reporting. Awareness is not foreknowledge, and statements are not policy; each is graded on its own evidence."},
    ud: {t:"Unsealed Epstein documents (2024)",
      b:"<b>E2 · documented unsealing; E4 · disputed meaning.</b> In January 2024, documents from the Giuffre v. Maxwell case were unsealed. Several names connected to this investigation appear in the record. Presence in the documents is documented; the meaning of each appearance is disputed, and the documents are not a verdict."},
    lc: {t:"Lutnick → Commerce Secretary (2024–25)",
      b:"<b>E1 · documented appointment.</b> Howard Lutnick was confirmed as United States Secretary of Commerce in February 2025. He founded and long led Cantor Fitzgerald, which lost 658 employees — including his brother Gary — on September 11, 2001. The appointment is a fact of the record; the continuity reading is a framing."},
    cf: {t:"Continuity framing (present)",
      b:"<b>E6 · open question.</b> How much of the present is documented continuity — the same institutions, families, and money recurring — and how much is narrative? The honest answer is some of both. The chain between the anchors is mostly inference, and this chapter keeps saying so."}
  };
  var prePanel = document.getElementById("prePanel");
  var preIndex = document.getElementById("preIndex");
  function showPre(key){
    var d = PRE[key]; if(!d||!prePanel) return;
    prePanel.innerHTML = "<p><b>"+d.t+".</b> "+d.b+"</p>";
  }
  if(preIndex){
    Object.keys(PRE).forEach(function(key){
      var b=document.createElement("button"); b.type="button"; b.textContent=PRE[key].t;
      b.addEventListener("click",function(){showPre(key);});
      preIndex.appendChild(b);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("#preRoot .lt-hot"),function(g){
    var key=g.getAttribute("data-key");
    g.addEventListener("click",function(){showPre(key);});
    g.addEventListener("keydown",function(e){
      if(e.key==="Enter"||e.key===" "){e.preventDefault();showPre(key);}
    });
  });
  if(prePanel) prePanel.innerHTML="<p>Select an anchor to inspect its evidence and grade.</p>";
})();
