/* Chapter 2 — WTC cross-section: layer toggles + inspectable regions. */
(function(){
  var root=document.getElementById("wtcx");
  if(!root)return;
  var panel=document.getElementById("wxPanel");
  var DEFAULT='<p>Select a highlighted region — or use the buttons above — to inspect what the\n  diagram shows and what the sources say.</p>';
  var INFO={
    impact1:{label:"AA11 impact zone",html:"<p><b>American 11 — floors 93–99, 08:46 EDT.</b> The aircraft struck the North Tower at roughly 700&nbsp;km/h, severing or damaging multiple core and perimeter columns and stripping fireproofing from the steel. The impact also disabled stairwell access below the impact zone for anyone above it.</p><p><span class='src'>Source: NIST NCSTAR 1; 9/11 Commission Report.</span></p>"},
    impact2:{label:"UA175 impact zone",html:"<p><b>United 175 — floors 77–85, 09:03 EDT.</b> The second strike hit the South Tower at a steeper angle and higher speed, destroying more columns and, critically, both stairwells in the impact zone — which is why the South Tower's evacuation failed.</p><p><span class='src'>Source: NIST NCSTAR 1; 9/11 Commission Report.</span></p>"},
    core:{label:"Core columns",html:"<p><b>The core.</b> A dense cluster of steel columns carried the elevator shafts and stairwells at the centre of each tower. NIST found core columns were damaged by the impacts and weakened by the fires; their failure let the floors above drop onto the floors below.</p><p><span class='src'>Source: NIST NCSTAR 1-3.</span></p>"},
    perimeter:{label:"Perimeter columns",html:"<p><b>The perimeter.</b> Each tower had a dense ring of closely spaced perimeter columns forming a rigid tube. The impacts bent and severed some; the fires heated the rest. The perimeter tube carried most of the building's load.</p><p><span class='src'>Source: NIST NCSTAR 1-3.</span></p>"},
    fire:{label:"Fire spread",html:"<p><b>Fire spread.</b> Jet fuel ignited thousands of office fires. NIST's thermal analysis found the fires burned for hours and reached temperatures sufficient to weaken unprotected steel well below its melting point. The shaded extent is schematic, not a measured contour.</p><p><span class='src'>Source: NIST NCSTAR 1-3, 1-4.</span></p>"},
    nist:{label:"NIST collapse findings",html:"<p><b>Progressive collapse.</b> NIST's account: weakened columns could no longer support the load; floors above dropped onto lower floors; the impact energy initiated a collapse that progressed downward. The \"push vs pull\" debate and the short free-fall intervals remain argued among engineers — graded E6 here.</p><p><span class='src'>Source: NIST NCSTAR 1; subsequent engineering commentary.</span></p>"},
    wtc7:{label:"WTC 7",html:"<p><b>Building 7.</b> Not struck by an aircraft. It collapsed at 17:20 EDT on 9/11 after fires, started by debris, burned for hours. NIST attributed the collapse to uncontrolled floor and thermal expansion leading to column failure. It is the focus of much of the remaining structural debate.</p><p><span class='src'>Source: NIST NCSTAR 1-7.</span></p>"}
  };
  var ORDER=["impact1","impact2","core","perimeter","fire","nist","wtc7"];
  function show(key){
    var it=INFO[key];
    if(!it){panel.innerHTML=DEFAULT;return;}
    panel.innerHTML="<p><b>"+it.label+"</b></p>"+it.html;
  }
  panel.innerHTML=DEFAULT;
  var indexEl=document.getElementById("wxIndex");
  for(var i=0;i<ORDER.length;i++){
    (function(key){
      var b=document.createElement("button");
      b.type="button";b.textContent=INFO[key].label;
      b.setAttribute("aria-pressed","false");
      b.addEventListener("click",function(){show(key);});
      indexEl.appendChild(b);
    })(ORDER[i]);
  }
  var hots=root.querySelectorAll(".wx-hot");
  for(var h=0;h<hots.length;h++){
    (function(g){
      var key=g.getAttribute("data-key");
      g.addEventListener("click",function(){show(key);});
      g.addEventListener("keydown",function(ev){
        if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();show(key);}
      });
    })(hots[h]);
  }
  function bindToggle(btnId,layerId){
    var btn=document.getElementById(btnId);
    var layer=document.getElementById(layerId);
    if(!btn||!layer)return;
    btn.addEventListener("click",function(){
      var on=btn.getAttribute("aria-pressed")==="true";
      btn.setAttribute("aria-pressed",on?"false":"true");
      layer.style.display=on?"none":"";
    });
  }
  bindToggle("wxImpactBtn","wxImpact");
  bindToggle("wxFireBtn","wxFire");
  bindToggle("wxNistBtn","wxNist");
})();
