/* Chapter 3 — United 93 recorded-calls timeline. */
(function(){
  var root=document.getElementById("u93");
  if(!root)return;
  var cv=document.getElementById("u9Canvas");
  var ctx=cv&&cv.getContext?cv.getContext("2d"):null;
  var timeEl=document.getElementById("u9Time");
  var playBtn=document.getElementById("u9Play");
  var scrub=document.getElementById("u9Scrub");
  var trEl=document.getElementById("u9Transcript");
  var T0=9*60+24, T1=10*60+3;
  var EVENTS=[
    {t:9*60+24,label:"First call",grade:"E1",src:"9/11 Commission Report",
     html:"<p><b>09:24 — first recorded call.</b> A passenger reaches a flight attendant, then a ground contact. The calls that follow are the passengers' own voices — the primary source for this chapter.</p>"},
    {t:9*60+30,label:"Passengers learn",grade:"E1",src:"9/11 Commission Report",
     html:"<p><b>09:30 — the passengers learn of the other strikes.</b> Calls spread the news that the World Trade Center towers have been hit. Passengers begin comparing notes and planning.</p>"},
    {t:9*60+36,label:"Revolt at cockpit",grade:"E2",src:"9/11 Commission Report",
     html:"<p><b>09:36 — the revolt.</b> Passengers force their way into the cockpit. The cockpit voice recorder captures the struggle. This is the documented core of the passenger-revolt account.</p>"},
    {t:9*60+42,label:"Lisa Jefferson call",grade:"E2",src:"Lisa Jefferson's account; Commission Report",
     html:"<p><b>09:42 — Lisa Jefferson's call.</b> A passenger reaches Lisa Jefferson, a FAA controller, who stays on the line. Her account is a primary source; some wording attributed to it rests on a single recollection and is graded accordingly.</p>"},
    {t:9*60+50,label:"Final calls",grade:"E2",src:"9/11 Commission Report",
     html:"<p><b>09:50 — final calls.</b> Further calls are made as the aircraft turns toward Pennsylvania. The recordings are the closest thing to a first-person account of the morning.</p>"},
    {t:10*60+3,label:"Crash near Shanksville",grade:"E1",src:"9/11 Commission Report",
     html:"<p><b>10:03 — crash near Shanksville, Pennsylvania.</b> United 93 crashes in a field, killing all 33 aboard and 40 on the ground. The crash site and recovered debris are the physical record.</p>"}
  ];
  function fmt(t){var m=Math.floor(t/60),s=Math.floor(t-m*60);return (m<10?"0":"")+m+":"+(s<10?"0":"")+s;}
  function active(t){var a=null;for(var i=0;i<EVENTS.length;i++){if(EVENTS[i].t<=t)a=EVENTS[i];}return a;}
  function draw(t){
    if(!ctx)return;
    var w=cv.width,h=cv.height;
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle="#141c30";ctx.fillRect(0,0,w,h);
    var y=h-40;
    ctx.strokeStyle="#2a3350";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(40,y);ctx.lineTo(w-40,y);ctx.stroke();
    for(var i=0;i<EVENTS.length;i++){
      var e=EVENTS[i];
      var x=40+(w-80)*((e.t-T0)/(T1-T0));
      var on=e.t<=t;
      ctx.fillStyle=on?"#e06a2f":"#5b8dd9";
      ctx.beginPath();ctx.arc(x,y,6,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=on?"#e8e6df":"#9aa3b5";
      ctx.font="11px Verdana,sans-serif";
      ctx.textAlign="center";
      ctx.fillText(fmt(e.t),x,y-14);
      ctx.fillText(e.label,x,y+22);
    }
    var px=40+(w-80)*((t-T0)/(T1-T0));
    ctx.strokeStyle="#d9a441";ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(px,20);ctx.lineTo(px,h-20);ctx.stroke();
  }
  function render(t){
    if(timeEl)timeEl.textContent=fmt(t);
    var a=active(t);
    if(trEl){
      if(a){trEl.innerHTML="<p><b>"+fmt(a.t)+" — "+a.label+"</b> <span class='badge "+("g"+a.grade.slice(1))+"'>"+a.grade+"</span></p>"+a.html;}
      else{trEl.innerHTML="<p>Before the first recorded call. Press play or drag the scrubber.</p>";}
    }
    draw(t);
  }
  var playing=false,raf=null,last=0;
  function step(ts){
    if(!playing)return;
    if(!last)last=ts;
    var dt=(ts-last)/1000;last=ts;
    var t=parseFloat(scrub.value)+dt*2;
    if(t>T1){t=T1;playing=false;if(playBtn){playBtn.textContent="▶ Play";playBtn.setAttribute("aria-pressed","false");}}
    scrub.value=t;
    render(t);
    if(playing)raf=requestAnimationFrame(step);
  }
  if(playBtn){
    playBtn.addEventListener("click",function(){
      playing=!playing;last=0;
      playBtn.textContent=playing?"❚❚ Pause":"▶ Play";
      playBtn.setAttribute("aria-pressed",playing?"true":"false");
      if(playing){if(parseFloat(scrub.value)>=T1)scrub.value=T0;raf=requestAnimationFrame(step);}
      else if(raf)cancelAnimationFrame(raf);
    });
  }
  if(scrub){
    scrub.addEventListener("input",function(){render(parseFloat(scrub.value));});
  }
  render(T0);
})();
