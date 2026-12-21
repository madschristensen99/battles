/* Hypothesis Map — the grand unified continuity hypothesis, graded strand by strand.
   Prequel threads -> 9/11 -> present anchors. Every strand carries an evidence grade;
   gaps are preserved as targets for investigation, not silently dropped. */
(function(){
  "use strict";

  var GC = {E1:"#4caf7d",E2:"#5b8dd9",E3:"#d9a441",E4:"#b05555",E5:"#8a8f9c",E6:"#7f93bd"};

  var NODES = {
    nw:{x:150,y:70,lane:"pre",t:"Operation Northwoods (1962)",g:"E1",
      body:"<b>E1 · documented.</b> The declassified 1962 Joint Chiefs of Staff memorandum proposed staged incidents — including \"blowing up a US ship in Guantanamo Bay and blaming Cuba\" — to justify war with Cuba. Kennedy's administration rejected it. It proves such proposals existed and reached senior levels; it does not by itself prove anything about 2001."},
    ph:{x:150,y:160,lane:"pre",t:"Pearl Harbor (1941)",g:"E1",
      body:"<b>E1 · documented; E3/E4 · debated.</b> The attack is documented, as is the advance-knowledge debate: intercepted traffic, broken diplomacy, and strategic warning existed before December 7. Whether Washington deliberately stood down is argued; documented intelligence failure and deliberate-stand-down claims are graded separately."},
    yg:{x:150,y:250,lane:"pre",t:"Yamashita's gold (WWII)",g:"E1",
      body:"<b>E1 · documented looting; E5/E6 · treasure claims.</b> Wartime looting in Southeast Asia and postwar recovery programs are documented. Intelligence-connected treasure claims are weaker, and the mythology is strongest of all. The chain from wartime treasure to postwar intelligence funding to 2001 is not established — a gap, not a refutation."},
    bp:{x:150,y:340,lane:"pre",t:"Business Plot & Prescott Bush",g:"E2",
      body:"<b>E1/E2 · documented; E4 · continuity reading.</b> The 1933 Business Plot — the Marine officers' alleged scheme to install Smedley Butler as \"America's dictator\" — is documented in testimony and files. Prescott Bush's documented business and political ties to that era's networks are on the record. Institutional continuity is real; the interpretive chain forward is inference."},
    rw:{x:150,y:430,lane:"pre",t:"Rockefeller / WTC lineage",g:"E2",
      body:"<b>E1/E2 · documented; E4 · continuity framing.</b> The Rockefeller institutional lineage — banking, oil, foundations, and the building of Rockefeller Center and the World Trade Center complex — is documented. Lineage and continuity framing is a real pattern of recurring institutions and money; whether it constitutes a plan is the open question."},
    s911:{x:480,y:230,lane:"mid",t:"September 11, 2001",g:"E1",
      body:"<b>E1 · the event itself.</b> Nineteen hijackers, four aircraft, 2,977 lives, two towers and the Pentagon. Everything on this map is graded against this event — and nothing on this map changes the event's own evidence grade."},
    gh:{x:480,y:430,lane:"mid",t:"Grand unified continuity hypothesis",g:"E6",
      body:"<b>E6 · the open question.</b> The hypothesis that prequel threads, 9/11, and the present form one coherent hidden-power architecture is neither proven nor dismissed here. Strong connections are stated plainly; weak or missing links are labeled precisely and preserved as targets for further investigation. Gaps are not proof against the hypothesis."},
    lc:{x:810,y:110,lane:"now",t:"Lutnick → Commerce Secretary",g:"E1",
      body:"<b>E1 · documented.</b> Howard Lutnick was confirmed as Secretary of Commerce in February 2025. He founded and long led Cantor Fitzgerald, which lost 658 employees — including his brother Gary — in the North Tower. The appointment is a fact of the record; the continuity reading is a framing."},
    te:{x:810,y:230,lane:"now",t:"Trump–Epstein connection (2000s)",g:"E1",
      body:"<b>E1 · documented social history; E4 · interpretation.</b> Photographs, shared social events, and flight logs place Trump and Epstein in the same circles for years. The connection is a fact of the record; what it meant is argued."},
    ud:{x:810,y:350,lane:"now",t:"Unsealed Epstein documents (2024)",g:"E2",
      body:"<b>E2 · documented unsealing; E4 · disputed meaning.</b> The January 2024 unsealing of Giuffre v. Maxwell documents places several names connected to this investigation in the record. Presence is documented; meaning is disputed; the documents are not a verdict."},
    cf:{x:810,y:470,lane:"now",t:"Continuity framing (present)",g:"E6",
      body:"<b>E6 · open question.</b> How much of the present is documented continuity — the same institutions, families, and money recurring — and how much is narrative? The honest answer is some of both."}
  };
  var STRANDS = [
    {a:"nw",b:"s911",g:"E4",t:"Precedent, not execution",
     body:"<b>E4 · inference.</b> Northwoods proves that staged-incident concepts reached the Joint Chiefs and were rejected at the highest level in 1962. That makes such operations conceivable in later decades — it does not show one was executed on 9/11. Context, not proof."},
    {a:"ph",b:"s911",g:"E3",t:"Warning vs. stand-down",
     body:"<b>E3 · circumstantial.</b> Pearl Harbor and 9/11 share a documented pattern: warning existed and was not acted on. The parallel is real at the level of intelligence failure; the stronger claim — that decision-makers chose inaction — remains disputed for both events."},
    {a:"yg",b:"s911",g:"E6",t:"Treasure chain — unestablished",
     body:"<b>E6 · unresolved.</b> Documented looting and recovery programs do not establish an intelligence-funded treasure chain reaching 2001. The strand is preserved as a gap: worth investigating, not yet worth asserting."},
    {a:"bp",b:"s911",g:"E4",t:"Intelligence-state continuity",
     body:"<b>E4 · inference.</b> The Business Plot and Prescott Bush's documented ties show continuity of certain networks across decades. Whether that continuity constitutes an architecture that shaped 1962, 1941, or 2001 is inference layered on documented presence."},
    {a:"rw",b:"s911",g:"E2",t:"Institutional continuity",
     body:"<b>E2 · documented pattern; E4 · framing.</b> The Rockefeller lineage through Rockefeller Center to the World Trade Center is documented. Recurring institutions and money are a documented pattern; reading that pattern as direction is the interpretive step."},
    {a:"s911",b:"gh",g:"E6",t:"The hypothesis itself",
     body:"<b>E6 · open question.</b> The grand unified hypothesis is the question this investigation exists to test. It is graded E6 by design: neither asserted as fact nor dismissed. Every strand above and below feeds it; none of them settles it."},
    {a:"s911",b:"lc",g:"E1",t:"Cantor Fitzgerald → Commerce",
     body:"<b>E1 · documented.</b> The North Tower losses of 658 Cantor Fitzgerald employees, including Gary Lutnick, and Howard Lutnick's later rise to Commerce Secretary are both facts of the record. The strand is documented; its meaning is argued elsewhere in this investigation."},
    {a:"s911",b:"te",g:"E2",t:"Trump's documented 9/11 record",
     body:"<b>E2 · widely reported, verification pending.</b> Trump's Ground Zero visit, recurring statements, and presidential memorial visits are widely reported; the September 14, 2001 visit has not yet been pinned to contemporaneous primary coverage (negative results logged). Graded E2 until pinned."},
    {a:"te",b:"ud",g:"E2",t:"Social history → unsealed record",
     body:"<b>E2 · documented unsealing.</b> The documented Trump–Epstein social history and the 2024 unsealed documents intersect in the record. Presence in the documents is documented; the meaning of each appearance is disputed."},
    {a:"ud",b:"cf",g:"E6",t:"Documents → continuity reading",
     body:"<b>E6 · open question.</b> Unsealed documents place names in the same record; whether that record reveals an architecture or merely a network of overlapping lives is unresolved."},
    {a:"lc",b:"cf",g:"E6",t:"Appointment → continuity reading",
     body:"<b>E6 · open question.</b> A documented appointment plus a documented loss does not by itself establish continuity of design. The strand is preserved as framing, graded as framing."},
    {a:"gh",b:"cf",g:"E6",t:"Hypothesis → present",
     body:"<b>E6 · open question.</b> If the grand unified hypothesis is correct, the present anchors are its current expression. If not, they are still documented facts. The hypothesis map keeps both readings open and grades every strand either way."}
  ];
  var root = document.getElementById("hmRoot");
  var mapEl = document.getElementById("hmMap");
  var panel = document.getElementById("hmPanel");
  var indexEl = document.getElementById("hmIndex");
  if(!root || !mapEl || !panel) return;

  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

  function strandPath(s){
    var A = NODES[s.a], B = NODES[s.b];
    var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
    var dx = B.x - A.x, dy = B.y - A.y;
    var len = Math.sqrt(dx*dx + dy*dy) || 1;
    var off = 26 * ((s.a.charCodeAt(0) + s.b.charCodeAt(1)) % 2 ? 1 : -1);
    var cx = mx + (-dy/len) * off, cy = my + (dx/len) * off;
    return {d:"M"+A.x+" "+A.y+" Q"+cx+" "+cy+" "+B.x+" "+B.y, lx:cx, ly:cy};
  }

  var svg = '<svg viewBox="0 0 960 560" role="img" aria-label="Hypothesis map: five prequel threads on the left (Operation Northwoods, Pearl Harbor, Yamashita gold, Business Plot and Prescott Bush, Rockefeller WTC lineage), September 11 and the grand unified continuity hypothesis in the center, and four present anchors on the right (Lutnick to Commerce, Trump-Epstein, unsealed documents, continuity framing). Each strand carries an evidence grade and can be inspected. An equivalent list of buttons follows below.">';
  svg += '<text x="150" y="30" fill="#9aa3b5" font-family="Verdana,sans-serif" font-size="11" text-anchor="middle">PREQUEL THREADS</text>';
  svg += '<text x="480" y="30" fill="#9aa3b5" font-family="Verdana,sans-serif" font-size="11" text-anchor="middle">THE EVENT &amp; THE HYPOTHESIS</text>';
  svg += '<text x="810" y="30" fill="#9aa3b5" font-family="Verdana,sans-serif" font-size="11" text-anchor="middle">PRESENT ANCHORS</text>';
  STRANDS.forEach(function(s, i){
    var p = strandPath(s);
    svg += '<g class="lt-hot hm-strand" data-i="'+i+'" tabindex="0" role="button" aria-label="Strand: '+esc(s.t)+', grade '+s.g+'. Activate to inspect.">'
      + '<path d="'+p.d+'" fill="none" stroke="'+GC[s.g]+'" stroke-width="1.6" stroke-opacity="0.75"/>'
      + '<path d="'+p.d+'" fill="none" stroke="transparent" stroke-width="12"/>'
      + '<text x="'+p.lx+'" y="'+(p.ly-4)+'" fill="'+GC[s.g]+'" font-family="Verdana,sans-serif" font-size="9" text-anchor="middle">'+s.g+'</text>'
      + '</g>';
  });
  Object.keys(NODES).forEach(function(k){
    var n = NODES[k];
    svg += '<g class="lt-hot hm-node" data-key="'+k+'" tabindex="0" role="button" aria-label="'+esc(n.t)+', grade '+n.g+'. Activate to inspect.">'
      + '<circle class="hm-touch" cx="'+n.x+'" cy="'+n.y+'" r="40" fill="transparent" stroke="none" pointer-events="all"/>'
      + '<circle class="lt-hit" cx="'+n.x+'" cy="'+n.y+'" r="15" fill="'+GC[n.g]+'" fill-opacity="0.18" stroke="'+GC[n.g]+'" stroke-width="2"/>'
      + '<text x="'+n.x+'" y="'+(n.y-24)+'" fill="'+GC[n.g]+'" font-family="Verdana,sans-serif" font-size="10.5" text-anchor="middle">'+esc(n.t)+'</text>'
      + '<text x="'+n.x+'" y="'+(n.y+32)+'" fill="#9aa3b5" font-family="Verdana,sans-serif" font-size="9" text-anchor="middle">'+n.g+'</text>'
      + '</g>';
  });
  svg += '</svg>';
  mapEl.innerHTML = svg;

  function revealPanel(){
    if(window.matchMedia && window.matchMedia("(max-width:760px)").matches){
      try{ panel.scrollIntoView({behavior:"smooth",block:"nearest"}); }
      catch(e){ try{ panel.scrollIntoView(); }catch(e2){} }
    }
  }

  function showStrand(i){
    var s = STRANDS[i]; if(!s) return;
    panel.innerHTML = "<p><b>"+esc(s.t)+" · "+esc(NODES[s.a].t)+" → "+esc(NODES[s.b].t)+" · grade "+s.g+".</b> "+s.body+"</p>";
    revealPanel();
  }
  function showNode(k){
    var n = NODES[k]; if(!n) return;
    var rel = [];
    STRANDS.forEach(function(s,i){ if(s.a===k||s.b===k) rel.push({s:s,i:i}); });
    var html = "<p><b>"+esc(n.t)+" · grade "+n.g+".</b> "+n.body+"</p>";
    if(rel.length){
      html += "<p><b>Strands through this node:</b> "+rel.map(function(o){
        return "<button type=\"button\" class=\"hm-relbtn\" data-si=\""+o.i+"\">"+esc(o.s.t)+" ("+o.s.g+")</button>";
      }).join("")+"</p>";
    }
    panel.innerHTML = html;
    Array.prototype.forEach.call(panel.querySelectorAll("[data-si]"), function(b){
      b.addEventListener("click", function(){ showStrand(parseInt(b.getAttribute("data-si"),10)); });
    });
    revealPanel();
  }

  Array.prototype.forEach.call(mapEl.querySelectorAll(".hm-strand"), function(g){
    var i = parseInt(g.getAttribute("data-i"),10);
    g.addEventListener("click", function(){ showStrand(i); });
    g.addEventListener("keydown", function(e){ if(e.key==="Enter"||e.key===" "){e.preventDefault();showStrand(i);} });
  });
  Array.prototype.forEach.call(mapEl.querySelectorAll(".hm-node"), function(g){
    var k = g.getAttribute("data-key");
    g.addEventListener("click", function(){ showNode(k); });
    g.addEventListener("keydown", function(e){ if(e.key==="Enter"||e.key===" "){e.preventDefault();showNode(k);} });
  });

  if(indexEl){
    Object.keys(NODES).forEach(function(k){
      var b=document.createElement("button"); b.type="button"; b.textContent=NODES[k].t;
      b.addEventListener("click",function(){showNode(k);});
      indexEl.appendChild(b);
    });
    STRANDS.forEach(function(s,i){
      var b=document.createElement("button"); b.type="button"; b.textContent=s.t+" ("+s.g+")";
      b.addEventListener("click",function(){showStrand(i);});
      indexEl.appendChild(b);
    });
  }
  panel.innerHTML = "<p>Select a node or strand to inspect its evidence grade. The map shows sequence and alleged connection, not causation. Where a strand is inference, it says so.</p>";
})();