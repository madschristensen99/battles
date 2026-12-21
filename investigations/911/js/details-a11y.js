// Accessibility: sync aria-expanded on all <details> summaries for screen readers.
(function(){
  "use strict";
  var details = document.querySelectorAll("details");
  Array.prototype.forEach.call(details, function(det){
    var summary = det.querySelector("summary");
    if (!summary) return;
    summary.setAttribute("aria-expanded", det.open ? "true" : "false");
    det.addEventListener("toggle", function(){
      summary.setAttribute("aria-expanded", det.open ? "true" : "false");
    });
  });
})();
