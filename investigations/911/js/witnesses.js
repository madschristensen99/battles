/* Ch.9 — The Witnesses: inspectable witness rail separating footage, files, and claims. */
(function(){
  "use strict";

  var WIT = {
    um: {t:"Urban Moving Systems (Sep 11, 2001)",
      b:"<b>E1 · documented sightings.</b> Five employees of Urban Moving Systems were seen near the World Trade Center area on the morning of September 11, 2001. The company's presence is documented by witnesses and company records. What is documented is presence — not knowledge, not instruction, not any role beyond being there."},
    vid: {t:"The celebration video (Sep 11, 2001)",
      b:"<b>E1 · primary footage.</b> Five men dancing in a New Jersey apartment after the South Tower fell is primary footage, filmed and released by a local television crew. The footage shows what the camera saw. Who filmed it, why they were there, and what they knew are separate questions, and the footage does not answer them."},
    cia: {t:"CIA files released (2002–2003)",
      b:"<b>E2 · documented release.</b> The CIA released files on the five Israeli nationals in 2002–2003. The files document the agency's interest and the questions asked. They do not document an operational role on the day itself, and they are not a verdict on the men in the video."},
    mos: {t:"The Mossad account (secondhand)",
      b:"<b>E4 · secondhand claim.</b> Reported and leaked accounts say an internal Mossad investigation examined the five men and reportedly cleared them of direct involvement. No public primary document of that investigation exists. Graded as a claim, not a finding — the distinction this chapter keeps making."},
    fore: {t:"The foreknowledge claim (interpretation)",
      b:"<b>E4 · interpretation.</b> Reading the video, the files, and the sightings together as evidence that the attackers knew something is an interpretation built on documented items. The items are real. The inference is where reasonable people part ways, and this chapter presents it as a claim."},
    open: {t:"What remains open",
      b:"<b>E6 · open question.</b> How much of the witness record is explained by ordinary coincidence — a moving company working the financial district, a local crew filming a collapse — and how much requires further explanation? The documented items are real, the ordinary explanation is plausible, and the gap between them is where the argument lives."}
  };
  var witPanel = document.getElementById("witPanel");
  var witIndex = document.getElementById("witIndex");
  function showWit(key){
    var d = WIT[key]; if(!d||!witPanel) return;
    witPanel.innerHTML = "<p><b>"+d.t+".</b> "+d.b+"</p>";
  }
  if(witIndex){
    Object.keys(WIT).forEach(function(key){
      var b=document.createElement("button"); b.type="button"; b.textContent=WIT[key].t;
      b.addEventListener("click",function(){showWit(key);});
      witIndex.appendChild(b);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll("#witRoot .lt-hot"),function(g){
    var key=g.getAttribute("data-key");
    g.addEventListener("click",function(){showWit(key);});
    g.addEventListener("keydown",function(e){
      if(e.key==="Enter"||e.key===" "){e.preventDefault();showWit(key);}
    });
  });
  if(witPanel) witPanel.innerHTML="<p>Select an anchor to inspect its evidence and grade.</p>";
})();
