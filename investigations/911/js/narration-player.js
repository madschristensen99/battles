(function(){
  var NARR=null, chIdx=0, pIdx=0;
  var bar=document.getElementById("capbar"), tog=document.getElementById("capToggle");
  var elTitle=document.getElementById("capTitle"), elGrade=document.getElementById("capGrade");
  var elText=document.getElementById("capText"), elSrc=document.getElementById("capSrc");
  var elCount=document.getElementById("capCount");
  /* --- chapter narration audio ------------------------------------------ */
  var VO_AVAIL=["ch0","ch1","ch2","ch3","ch4","ch5","ch6","ch7","ch8","ch9","ch10","ch11","chhm","chep"];
  var vo=new Audio(); vo.preload="none";
  var voCur=null;
  var voDur=0;
  var progFill=document.getElementById("capProgFill");
  /* --- caption–audio sync (word-count-proportional estimate) ------------ */
  function paraWords(p){return p.text.trim().split(/\s+/).length;}
  function estTimes(ch){
    var times=[],t=0,i,total=0;
    for(i=0;i<ch.narration.length;i++)total+=paraWords(ch.narration[i]);
    var wpm=(isFinite(voDur)&&voDur>0)?total/(voDur/60):150;
    for(i=0;i<ch.narration.length;i++){times.push(t);t+=paraWords(ch.narration[i])/wpm*60+0.4;}
    return times;
  }
  function paraAt(time){
    if(!NARR)return pIdx;
    var times=estTimes(NARR.chapters[chIdx]),idx=0;
    for(var i=0;i<times.length;i++){if(time>=times[i])idx=i;}
    return idx;
  }
  function seekPara(i){
    if(!NARR||!voCur)return;
    if(!isFinite(vo.duration)||vo.duration<=0)return;
    var times=estTimes(NARR.chapters[chIdx]);
    try{vo.currentTime=Math.max(0,Math.min(times[i],vo.duration-0.1));}catch(e){}
  }
  vo.addEventListener("loadedmetadata",function(){voDur=vo.duration;});
  window.__vo911=vo;
  vo.addEventListener("timeupdate",function(){
    if(vo.paused||!NARR)return;
    if(isFinite(vo.duration)&&vo.duration>0&&progFill)progFill.style.width=(vo.currentTime/vo.duration*100)+"%";
    if(vo.currentTime-lastSave>2){lastSave=vo.currentTime;saveResume();}
    if(!bar.classList.contains("on"))return;
    var idx=paraAt(vo.currentTime);
    if(idx!==pIdx){pIdx=idx;render();}
  });
  var voPlay=document.getElementById("voPlay"), voTog=document.getElementById("voToggle");
  function voSrcFor(id){return VO_AVAIL.indexOf(id)>=0?"audio/vo-"+id+".mp3":null;}
  function curChapterId(){
    var ch=NARR&&NARR.chapters[chIdx];
    if(ch)return ch.id;
    var el=document.querySelector("section.chapter.on")||document.querySelector("section.chapter:not([hidden])");
    return el?el.id:null;
  }
  function syncVo(){
    var id=curChapterId(), src=id?voSrcFor(id):null;
    if(src===voCur)return;
    voCur=src;
    if(src){vo.src=src;}else{vo.removeAttribute("src");}
    voPlay.disabled=!src;
    voPlay.innerHTML=src?"&#9654; Play narration":"No audio for this section";
  }
  function voLabel(playing){
    voPlay.innerHTML=playing?"&#10074;&#10074; Pause":"&#9654; Play narration";
    voTog.setAttribute("aria-pressed",playing?"true":"false");
    voTog.innerHTML=playing?"&#10074;&#10074; Listening":"&#9654; Listen";
  }
  function voTogglePlay(){
    if(!voCur)return;
    if(vo.paused){vo.play().catch(function(){});}else{vo.pause();}
  }
  vo.addEventListener("play",function(){voLabel(true);});
  vo.addEventListener("pause",function(){voLabel(false);saveResume();});
  vo.addEventListener("ended",function(){voLabel(false);if(progFill)progFill.style.width="0";saveResume();});
  /* A src swap during playback (chapter switch) fires emptied/abort, not pause;
     keep the play/label state honest instead of leaving a stale "Listening". */
  vo.addEventListener("emptied",function(){voLabel(false);});
  vo.addEventListener("abort",function(){voLabel(false);});
  voPlay.addEventListener("click",voTogglePlay);
  voTog.addEventListener("click",function(){
    if(!bar.classList.contains("on"))setOn(true);
    hideResume();
    var el=document.querySelector("section.chapter.on")||document.querySelector("section.chapter:not([hidden])");
    if(el&&NARR)setChapter(el.id);
    if(!voCur)syncVo();
    voTogglePlay();
  });
  /* --- continuous play-all-chapters mode ---------------------------------- */
  var voAll=document.getElementById("voAll");
  var voAllFixed=document.getElementById("voAllFixed");
  var playAll=false;
  function voAllLabel(){
    var html=playAll?"&#9632; Stop":"&#9654; Play all";
    var pressed=playAll?"true":"false";
    [voAll,voAllFixed].forEach(function(b){
      if(!b)return;
      b.innerHTML=html;
      b.setAttribute("aria-pressed",pressed);
    });
  }
  function railIndexFor(id){
    var secs=document.querySelectorAll("section.chapter");
    for(var j=0;j<secs.length;j++){if(secs[j].id===id)return j;}
    return -1;
  }
  function gotoChapter(id){
    if(NARR)setChapter(id);
    var j=railIndexFor(id);
    if(j>=0){var rb=document.getElementById("rail").children[j];if(rb)rb.click();}
  }
  function startPlayAll(){
    playAll=true;voAllLabel();hideResume();
    if(!bar.classList.contains("on"))setOn(true);
    /* Restart from the beginning even when ch0's audio is already loaded and
       paused mid-chapter (syncVo would early-return and play() would resume
       from the stale position). Same seek-reset pattern as Restart. */
    var begin=function(){
      gotoChapter("ch0");
      var seek=function(){try{vo.currentTime=0;}catch(e){}vo.play().catch(function(){});};
      if(vo.readyState>=1){seek();}
      else{vo.addEventListener("loadedmetadata",seek,{once:true});try{vo.load();}catch(e){}}
    };
    if(NARR)begin();
    else fetch("narration.json").then(function(r){return r.json();}).then(function(d){NARR=d;begin();}).catch(function(){});
  }
  function stopPlayAll(){playAll=false;voAllLabel();vo.pause();}
  voAll.addEventListener("click",function(){if(playAll)stopPlayAll();else startPlayAll();});
  voAllFixed.addEventListener("click",function(){if(playAll)stopPlayAll();else startPlayAll();});
  vo.addEventListener("ended",function(){
    if(!playAll)return;
    var k=VO_AVAIL.indexOf(curChapterId());
    var next=(k>=0&&k<VO_AVAIL.length-1)?VO_AVAIL[k+1]:null;
    if(!next){stopPlayAll();return;}
    gotoChapter(next);
    vo.play().catch(function(){});
  });
  /* --- resume where you left off (localStorage) --------------------------- */
  var VO_RESUME_KEY="vo911.resume";
  var voResumeFixed=document.getElementById("voResumeFixed");
  var lastSave=0;
  function saveResume(){
    var id=curChapterId();if(!id)return;
    try{localStorage.setItem(VO_RESUME_KEY,JSON.stringify({ch:id,t:Math.floor(vo.currentTime||0),ts:Date.now()}));}catch(e){}
  }
  function loadResume(){
    try{
      var d=JSON.parse(localStorage.getItem(VO_RESUME_KEY));
      if(d&&d.ch&&VO_AVAIL.indexOf(d.ch)>=0)return d;
    }catch(e){}
    return null;
  }
  function hideResume(){if(voResumeFixed)voResumeFixed.style.display="none";}
  function showResume(){
    var d=loadResume();
    if(!d||(d.ch==="ch0"&&(d.t||0)<5)||!voResumeFixed)return;
    var mm=Math.floor((d.t||0)/60),ss=("0"+((d.t||0)%60)).slice(-2);
    var label=d.ch;
    if(NARR){for(var i=0;i<NARR.chapters.length;i++){if(NARR.chapters[i].id===d.ch){label=NARR.chapters[i].title;break;}}}
    voResumeFixed.innerHTML="&#8634; Resume "+label+" &middot; "+mm+":"+ss;
    voResumeFixed.title="Continue "+label+" from "+mm+":"+ss;
    voResumeFixed.style.display="inline-block";
  }
  if(voResumeFixed)voResumeFixed.addEventListener("click",function(){
    var d=loadResume();if(!d)return;
    hideResume();
    if(!bar.classList.contains("on"))setOn(true);
    var begin=function(){
      gotoChapter(d.ch);
      var want=d.t||0;
      var seek=function(){try{vo.currentTime=want;}catch(e){}vo.play().catch(function(){});};
      if(vo.readyState>=1){seek();}
      else{vo.addEventListener("loadedmetadata",seek,{once:true});try{vo.load();}catch(e){}}
    };
    if(NARR)begin();
    else fetch("narration.json").then(function(r){return r.json();}).then(function(x){NARR=x;begin();}).catch(function(){});
  });
  var d0=loadResume();
  if(d0&&(d0.ch!=="ch0"||(d0.t||0)>=5)){
    showResume();
    if(!NARR)fetch("narration.json").then(function(r){return r.json();}).then(function(x){NARR=x;showResume();}).catch(function(){});
  }
  /* --- restart from the beginning ---------------------------------------- */
  var voRestart=document.getElementById("voRestart");
  if(voRestart)voRestart.addEventListener("click",function(){
    try{localStorage.removeItem(VO_RESUME_KEY);}catch(e){}
    hideResume();
    if(!bar.classList.contains("on"))setOn(true);
    var begin=function(){
      gotoChapter("ch0");
      var seek=function(){try{vo.currentTime=0;}catch(e){}vo.play().catch(function(){});};
      if(vo.readyState>=1){seek();}
      else{vo.addEventListener("loadedmetadata",seek,{once:true});try{vo.load();}catch(e){}}
    };
    if(NARR)begin();
    else fetch("narration.json").then(function(r){return r.json();}).then(function(x){NARR=x;begin();}).catch(function(){});
  });
  document.addEventListener("keydown",function(e){
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    if(e.target&&(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA"))return;
    if(e.key==="p"||e.key==="P"){if(playAll)stopPlayAll();else startPlayAll();}
  });
  function render(){
    if(!NARR) return;
    var ch=NARR.chapters[chIdx]; if(!ch) return;
    var p=ch.narration[pIdx]; if(!p) return;
    elTitle.textContent=ch.title;
    elGrade.textContent=p.grade; elGrade.className="cap-grade "+p.grade;
    elText.textContent=p.text;
    elSrc.textContent="Source: "+p.source;
    elCount.textContent=(pIdx+1)+" / "+ch.narration.length;
  }
  function setChapter(id){
    if(!NARR) return;
    for(var i=0;i<NARR.chapters.length;i++){
      if(NARR.chapters[i].id===id){chIdx=i;pIdx=0;if(progFill)progFill.style.width="0";render();syncVo();return;}
    }
  }
  function setOn(on){
    bar.classList.toggle("on",on);
    document.body.classList.toggle("capbar-on",on);
    tog.setAttribute("aria-pressed",on?"true":"false");
    tog.textContent="Captions: "+(on?"on":"off");
    if(on&&!NARR){
      elText.textContent="Loading narration…";
      fetch("narration.json").then(function(r){return r.json();}).then(function(d){
        NARR=d;
        var cur=document.querySelector("section.chapter.on")||document.querySelector("section.chapter:not([hidden])");
        setChapter(cur?cur.id:"ch0");
        syncVo();
      }).catch(function(){
        elText.textContent="Narration data unavailable (narration.json). Serve the site over HTTP to enable captions.";
        elSrc.textContent="";
      });
    }
    if(on) render();
  }
  tog.addEventListener("click",function(){setOn(!bar.classList.contains("on"));});
  document.getElementById("capClose").addEventListener("click",function(){setOn(false);tog.focus();});
  document.getElementById("capPrev").addEventListener("click",function(){
    if(!NARR)return; var ch=NARR.chapters[chIdx];
    pIdx=(pIdx-1+ch.narration.length)%ch.narration.length; render(); seekPara(pIdx);
  });
  document.getElementById("capNext").addEventListener("click",function(){
    if(!NARR)return; var ch=NARR.chapters[chIdx];
    pIdx=(pIdx+1)%ch.narration.length; render(); seekPara(pIdx);
  });
  document.addEventListener("keydown",function(e){
    if(!bar.classList.contains("on"))return;
    if(e.target&&(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA"))return;
    if(e.key==="ArrowRight"){document.getElementById("capNext").click();}
    else if(e.key==="ArrowLeft"){document.getElementById("capPrev").click();}
    else if(e.key==="Escape"){setOn(false);tog.focus();}
  });
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting&&bar.classList.contains("on")) setChapter(en.target.id);
      });
    },{rootMargin:"-40% 0px -50% 0px"});
    Array.prototype.forEach.call(document.querySelectorAll("section.chapter"),function(s){io.observe(s);});
  }
})();
