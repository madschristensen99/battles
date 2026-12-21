(function(){
  "use strict";
  var chapters = Array.prototype.slice.call(document.querySelectorAll("section.chapter"));
  var rail = document.getElementById("rail");

  // Build the chapter rail from the sections themselves.
  chapters.forEach(function(sec, i){
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("data-i", String(i));
    var label = sec.getAttribute("data-title") || ("Chapter " + i);
    var status = sec.getAttribute("data-status") || "planned";
    var stLabel = status === "built" ? "available" : (status === "draft" ? "in production" : "planned");
    b.innerHTML = label + '<span class="st">' + stLabel + "</span>";
    b.addEventListener("click", function(){ show(i); });
    rail.appendChild(b);
  });

  function show(i){
    if (i < 0) i = 0;
    if (i > chapters.length - 1) i = chapters.length - 1;
    chapters.forEach(function(sec, j){
      sec.classList.toggle("on", j === i);
    });
    Array.prototype.forEach.call(rail.children, function(b, j){
      b.setAttribute("aria-current", j === i ? "true" : "false");
    });
    if (history.replaceState) history.replaceState(null, "", "#ch" + i);
    var h = chapters[i].querySelector("h2");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus(); }
  }

  document.addEventListener("keydown", function(e){
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    var cur = 0;
    for (var k = 0; k < chapters.length; k++) {
      if (chapters[k].classList.contains("on")) { cur = k; break; }
    }
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { show(cur + 1); e.preventDefault(); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { show(cur - 1); e.preventDefault(); }
    else if (e.key === "Home") { show(0); e.preventDefault(); }
    else if (e.key === "End") { show(chapters.length - 1); e.preventDefault(); }
  });

  // Deep-link support: #chN opens that chapter.
  var m = (location.hash || "").match(/^#ch(\d+)$/);
  show(m ? parseInt(m[1], 10) : 0);
})();
