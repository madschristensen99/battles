/* Chapter 3 — Pentagon impact evidence: inspectable regions. */
(function(){
  var root=document.getElementById("pent");
  if(!root)return;
  var panel=document.getElementById("ptPanel");
  var DEFAULT='<p>Select a highlighted region — or use the buttons below — to inspect what the evidence shows and what the sources say.</p>';
  var INFO={
    impact:{label:"Impact zone (Wedge 1)",html:"<p><b>American 77 — west facade, 09:37 EDT.</b> The 757 struck the west facade near Wedge&nbsp;1 at high subsonic speed. The Commission places the impact at 09:37; some sources give 09:37:40. One hundred eighty-four people died: 59 aboard and 125 in the building.</p><p><span class='src'>Source: 9/11 Commission Report.</span></p>"},
    debris:{label:"Debris field",html:"<p><b>Recovered debris.</b> Investigators recovered aircraft material including a 757 wing spar and tail section, and DNA identified many victims. The debris field is the physical backbone of the plane-impact case.</p><p><span class='src'>Source: 9/11 Commission Report; NTSB accident docket.</span></p>"},
    radar:{label:"Radar track",html:"<p><b>FAA and NORAD radar.</b> Flight 77's transponder and primary radar tracks were followed from its diversion off the transcontinental airway to ground proximity near Washington. The track is independent of any eyewitness.</p><p><span class='src'>Source: 9/11 Commission Report.</span></p>"},
    video:{label:"Witnesses and video",html:"<p><b>Witnesses and video.</b> Multiple witnesses and video recordings document the impact and the smoke and fire from the west facade. Video quality varies; the Commission treats the witness record as corroborating the physical evidence.</p><p><span class='src'>Source: 9/11 Commission Report.</span></p>"},
    missile:{label:"Missile theory (E5)",html:"<p><b>The claim.</b> Advocates argue no airliner was seen and that the debris and crater resemble a missile. Graded E5 — a documented claim, not an official finding. The counter-evidence: the 757 wing spar, DNA matches, the radar track, and multiple witnesses.</p><p><span class='src'>Source: advocacy arguments; graded against the Commission/NTSB record.</span></p>"},
    reno:{label:"Renovation scaffolding",html:"<p><b>Documented renovation.</b> The Pentagon's west facade was under renovation in 2001, with scaffolding in place. Advocates sometimes cite the scaffolding as unusual; Commission and Pentagon records confirm it. It does not change the impact evidence.</p><p><span class='src'>Source: 9/11 Commission Report; Pentagon renovation records.</span></p>"}
  };
  var ORDER=["impact","debris","radar","video","missile","reno"];
  function show(key){
    var it=INFO[key];
    if(!it){panel.innerHTML=DEFAULT;return;}
    panel.innerHTML="<p><b>"+it.label+"</b></p>"+it.html;
  }
  panel.innerHTML=DEFAULT;
  var indexEl=document.getElementById("ptIndex");
  for(var i=0;i<ORDER.length;i++){
    (function(key){
      var b=document.createElement("button");
      b.type="button";b.textContent=INFO[key].label;
      b.setAttribute("aria-pressed","false");
      b.addEventListener("click",function(){show(key);});
      indexEl.appendChild(b);
    })(ORDER[i]);
  }
  var hots=root.querySelectorAll(".pt-hot");
  for(var h=0;h<hots.length;h++){
    (function(g){
      var key=g.getAttribute("data-key");
      g.addEventListener("click",function(){show(key);});
      g.addEventListener("keydown",function(ev){
        if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();show(key);}
      });
    })(hots[h]);
  }
})();
