/* Epilogue — The Names: 2,977-dot names field + inspectable source-ledger anchors. */
(function(){
  "use strict";

  var EP = {
    nam: {t:"The names (documented)",
      b:"<b>E1 · documented record.</b> 2,977 victims — plus the 19 hijackers — each name recorded in the official registry of the September 11 attacks. The count is a fact of the record, not an estimate. Every dot in the field above is one documented name; the full registry is maintained by the 9/11 Memorial &amp; Museum."},
    led: {t:"The source ledger (documented hierarchy)",
      b:"<b>E2 · documented hierarchy.</b> Primary documents first — the Commission Report, the NIST studies, FAA/NORAD transcripts, declassified files, court records — then reputable secondary sources, then advocacy sources, each labeled as advocacy wherever it appears. The ledger is printed in full in this chapter."},
    cre: {t:"Credits (closing statement)",
      b:"<b>Closing statement.</b> This investigation was built as an open, evidence-graded documentary: every claim carries a grade (E1–E6), every grade carries a source, and every open question is labeled as open. It is an investigation, not a verdict. The names are the point."},
    opn: {t:"What stays open",
      b:"<b>E6 · open question.</b> What the evidence will support next is genuinely open — the record stays open so that the next evidence can move it. The names do not change; the questions about them do."}
  };
  var epPanel = document.getElementById("epPanel");
  var epIndex = document.getElementById("epIndex");
  function showEp(key){
    var d = EP[key]; if(!d||!epPanel) return;
    epPanel.innerHTML = "<p><b>"+d.t+".</b> "+d.b+"</p>";
  }
  if(epIndex){
    Object.keys(EP).forEach(function(key){
      var b=document.createElement("button"); b.type="button"; b.textContent=EP[key].t;
      b.addEventListener("click",function(){showEp(key);});
      epIndex.appendChild(b);
    });
  }

  // Names field: 2,977 dots, one per documented name. Static draw; redraw on resize.
  var cv = document.getElementById("namesCanvas");
  if(cv && cv.getContext){
    var TOTAL = 2977;
    function draw(){
      var ctx = cv.getContext("2d"); if(!ctx) return;
      var w = cv.clientWidth || cv.width, h = cv.clientHeight || cv.height;
      var dpr = window.devicePixelRatio || 1;
      cv.width = Math.round(w*dpr); cv.height = Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,w,h);
      var cols = Math.max(20, Math.floor(w/9));
      var rows = Math.ceil(TOTAL/cols);
      var gapX = w/cols, gapY = h/rows;
      var r = Math.max(1.2, Math.min(gapX,gapY)*0.28);
      ctx.fillStyle = "#5b8dd9";
      for(var i=0;i<TOTAL;i++){
        var cx = (i%cols)*gapX + gapX/2;
        var cy = Math.floor(i/cols)*gapY + gapY/2;
        ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fill();
      }
    }
    draw();
    var rt; window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(draw,150);});
    cv.addEventListener("click",function(e){
      var rect = cv.getBoundingClientRect();
      var w = rect.width||cv.width, cols = Math.max(20, Math.floor(w/9));
      var gapX = w/cols, gapY = (rect.height||cv.height)/Math.ceil(TOTAL/cols);
      var i = Math.floor((e.clientX-rect.left)/gapX) + Math.floor((e.clientY-rect.top)/gapY)*cols;
      i = Math.max(0, Math.min(TOTAL-1, i));
      if(epPanel) epPanel.innerHTML = "<p><b>Dot "+(i+1)+" of 2,977.</b> Each dot is one documented name in the official registry of the September 11 victims. The field is a representation, not a list — the full registry is maintained by the 9/11 Memorial &amp; Museum. <b>E1 · documented record.</b></p>";
    });
    cv.style.cursor = "pointer";
  }
  if(epPanel) epPanel.innerHTML="<p>Select an anchor — or click the names field — to inspect the record behind the epilogue.</p>";
})();
