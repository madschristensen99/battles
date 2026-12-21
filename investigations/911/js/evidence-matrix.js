/* Evidence matrix — cross-thread claim/grade/source table.
   Every row mirrors a graded claim that appears in the chapters. */
(function(){
  "use strict";
  var MATRIX=[
    {g:"E1",t:"1 · The Morning",c:"Four airliners were hijacked over the eastern United States: AA11, UA175, AA77, UA93.",s:"9/11 Commission Report; FAA records"},
    {g:"E1",t:"1 · The Morning",c:"2,977 victims died (plus the 19 hijackers): ~2,750 at the WTC, 184 at the Pentagon, 40 aboard UA93.",s:"9/11 Commission Report casualty counts"},
    {g:"E1",t:"1 · The Morning",c:"Zacarias Moussaoui was arrested in the US on 8 August 2001, five weeks before the attacks; he was expected but did not board.",s:"9/11 Commission Report"},
    {g:"E1",t:"2 · The Towers",c:"AA11 struck the North Tower at 08:46 between floors 93–99; UA175 struck the South Tower at 09:03 between floors 77–85.",s:"NIST NCSTAR 1; radar; ground video"},
    {g:"E1",t:"2 · The Towers",c:"Each tower was a steel frame with perimeter and core columns and trussed floors.",s:"NIST NCSTAR 1"},
    {g:"E1",t:"2 · The Towers",c:"Steel loses roughly half its strength near 550–600 °C; melting requires ~1,425–1,510 °C.",s:"NIST NCSTAR 1; materials science"},
    {g:"E1",t:"3 · Pentagon & Field",c:"UA93 crashed near Shanksville, PA at 10:03 after passengers stormed the cockpit; supported by flight-path data and air-ground recordings.",s:"FAA/NORAD transcripts; UA93 recordings"},
    {g:"E1",t:"5 · The Corkboard",c:"Cantor Fitzgerald lost 658 employees on floors 93–98 of the North Tower — the largest single-company death toll of the day.",s:"9/11 Commission Report"},
    {g:"E1",t:"5 · The Corkboard",c:"Larry Silverstein's firm signed a 99-year lease on the WTC complex in July 2001, roughly seven weeks before the attacks.",s:"Port Authority records; CNNfn Sept 14 2001 (Wayback)"},
    {g:"E1",t:"5 · The Corkboard",c:"Securacom/Stratesec held security and communications contracts at airports and, per accounts, at the WTC.",s:"Contract records"},
    {g:"E1",t:"5 · The Corkboard",c:"Five Urban Moving Systems workers were seen near the WTC area on the morning of 9/11; the celebration video is primary footage.",s:"Witnesses; footage"},
    {g:"E1",t:"5 · The Corkboard",c:"Jeffrey Epstein's WTC-area ties are documented in biography and court records — presence, not knowledge.",s:"Court records; biography"},
    {g:"E1",t:"6 · Lutnick",c:"Cantor Fitzgerald's main offices were on floors 93–98 of the North Tower; 658 employees died — the largest single-company loss of the day. Brother Gary Lutnick was among them.",s:"Cantor Fitzgerald; 9/11 Commission Report; company records"},
    {g:"E2",t:"6 · Lutnick",c:"Howard Lutnick was at the temporary Cantor offices at 27 Liberty Street on the morning of 11 September and is widely documented as having reached his son's kindergarten.",s:"9/11 Commission Report; contemporaneous news coverage"},
    {g:"E2",t:"6 · Lutnick",c:"Lutnick's appointment as U.S. Commerce Secretary is documented; the continuity claims built on it are graded separately.",s:"Senate confirmation record"},
    {g:"E3",t:"6 · Lutnick",c:"The whereabouts narrative has variants across interviews — differing sequence and kindergarten detail. Graded as a documented inconsistency, not yet a contradiction; line-by-line comparison blocked on the borrow-restricted 2003 book; the 2019 Barbash talk was transcribed and mined (negative result).",s:"Recorded interviews; comparison blocked (borrow-restricted source); 2019 Barbash talk mined — negative; graded as a claim"},
    {g:"E1",t:"6 · Lutnick",c:"Epstein–Lutnick: a documented contradiction. Lutnick said in an Oct 2025 interview he had decided twenty years earlier never to be in the same room with Epstein again; the Jan 2026 Epstein-file releases document multiple contacts across 2011–2018. Both halves documented; the meaning is interpretation.",s:"Oct 2025 NY Post interview; Jan 2026 Epstein-file releases; BBC coverage"},
    {g:"E5",t:"6 · Lutnick",c:"Money and rebuilding: Cantor's insurance position, the Relief Fund, and the firm's later financial role are documented; the claim that the losses and rebuild were arranged to advantage particular interests is an advocacy argument.",s:"Company records; advocacy arguments; graded as a claim"},
    {g:"E6",t:"6 · Lutnick",c:"Genuinely open: the exact wording of the whereabouts variants against the recordings, the full extent and meaning of the Epstein-adjacent ties, and how the Commerce Secretary role interacts with the WTC and rebuilding story.",s:"Open questions; see the evidence matrix"},
    {g:"E2",t:"2 · The Towers",c:"Towers 1 and 2 collapsed in progressive collapse after impact and fire weakened the structure.",s:"NIST NCSTAR 1"},
    {g:"E2",t:"2 · The Towers",c:"NIST: uncontrolled office fires weakened the steel frame; the frame failed at the impact-weakened floors.",s:"NIST NCSTAR 1"},
    {g:"E2",t:"3 · Pentagon & Field",c:"An American Airlines Boeing 777 struck the Pentagon's west facade at 09:37; the Commission's reconstruction is the official finding.",s:"9/11 Commission Report; NIST NCSTAR 1"},
    {g:"E2",t:"4 · WTC 7",c:"WTC 7 — never struck by a plane — collapsed at 17:20–17:21 after fire-induced failure of critical columns.",s:"NIST NCSTAR 1-7"},
    {g:"E2",t:"5 · The Corkboard",c:"Smedley Butler testified (1933–34) that powerful businessmen — associates linked to Prescott Bush — wanted him as a “dictator” under FDR; the extent is disputed.",s:"Butler testimony; Macmillan committee"},
    {g:"E3",t:"2 · The Towers",c:"Molten and mixed metal was found in the debris and on a recovered water main — an observation whose interpretation (what melted, and how hot) remains argued.",s:"NIST NCSTAR 1"},
    {g:"E3",t:"5 · The Corkboard",c:"Silverstein's “pull it” account: the phrase is documented in his own telling; whether it signalled pre-knowledge of the WTC 7 collapse is disputed.",s:"Silverstein interviews; FDNY accounts"},
    {g:"E3",t:"5 · The Corkboard",c:"The claim that Securacom provided WTC security cameras and the tapes were never found is a documented anomaly; no primary document proves deliberate removal.",s:"Advocacy accounts; contract records"},
    {g:"E3",t:"5 · The Corkboard",c:"Hani Hanjour's training record versus the AA77 maneuver question: an anomaly presented, not resolved — the Commission/NIST counter is noted beside it.",s:"FAA training records; 9/11 Commission Report"},
    {g:"E4",t:"5 · The Corkboard",c:"Profit-motive claim: insurance payouts and the rebuild made destruction profitable. The payout figures are real; the motive is inferred.",s:"Advocacy claim; insurance records"},
    {g:"E4",t:"5 · The Corkboard",c:"“Epstein knew”: the 2024 court-record flight logs are primary documents, but their interpretation is contested — documented presence, disputed meaning.",s:"Court records; contested interpretation"},
    {g:"E4",t:"5 · The Corkboard",c:"The “dancing Israelis” foreknowledge claim: the Mossad investigation is reported/leaked rather than a public primary document, and reportedly cleared direct involvement.",s:"Secondhand Mossad accounts"},
    {g:"E4",t:"5 · The Corkboard",c:"“Hanjour couldn't fly it”: Pilots for 9/11 Truth argue the training record is inconsistent with the 777's precise impact; the official counter is 777 automation and a determined hijacker.",s:"Pilots for 9/11 Truth (advocacy); 9/11 Commission Report"},
    {g:"E4",t:"4 · WTC 7",c:"“Free-fall impossible without demolition”: advocates read WTC 7's ~2.25-second near-free-fall as evidence of controlled demolition; NIST's fire-induced failure account is the official alternative.",s:"Advocacy claim; NIST NCSTAR 1-7"},
    {g:"E4",t:"5 · The Corkboard",c:"Remote-hijacking claim: no primary document places control of any aircraft elsewhere; the claim is documented as a claim, not a finding.",s:"Advocacy claim; absence of primary evidence"},
    {g:"E5",t:"2 · The Towers",c:"“The towers melted like candles” is not supported: no primary evidence shows the steel reached melting point.",s:"NIST NCSTAR 1; materials science"},
    {g:"E5",t:"3 · Pentagon & Field",c:"The “missile” theory for the Pentagon: counter-evidence includes the 757 wing spar, DNA matches, the radar track, and multiple witnesses.",s:"9/11 Commission Report; NIST NCSTAR 1"},
    {g:"E6",t:"1 · The Morning",c:"What Moussaoui knew, and why he was left behind, remains genuinely open.",s:"9/11 Commission Report; open question"},
    {g:"E6",t:"2 · The Towers",c:"The precise sequence of collapse initiation — the “push vs pull” debate and the short free-fall intervals — is still argued among engineers.",s:"NIST NCSTAR 1; engineering debate"},
    {g:"E6",t:"3 · Pentagon & Field",c:"The precise impact timing (09:37 vs 09:37:40), the facade's failure reconstruction, and some debris interpretations remain argued.",s:"9/11 Commission Report; open questions"},
    {g:"E6",t:"4 · WTC 7",c:"The precise mechanics of WTC 7's collapse remain unresolved: the disagreement is about inference from the same observations.",s:"NIST NCSTAR 1-7; open question"},
    {g:"E1",t:"7 · Deep Lineage",c:"Operation Northwoods exists as a documented artifact: a declassified 1962 Joint Chiefs proposal containing staged-incident concepts intended to justify war with Cuba; released in 1997.",s:"Declassified DoD/JCS documents (1997)"},
    {g:"E2",t:"7 · Deep Lineage",c:"Northwoods was rejected and never executed; it proves such proposals existed and reached senior levels, not that anything similar was executed on 9/11.",s:"Declassified documents; standard histories"},
    {g:"E2",t:"7 · Deep Lineage",c:"Pearl Harbor: strategic warning existed before 7 December 1941; the documented failure is one of preparation and interpretation, not of total silence.",s:"Congressional Joint Committee investigation; standard histories"},
    {g:"E4",t:"7 · Deep Lineage",c:"The stronger Pearl Harbor claims — that the attack was deliberately allowed, or warnings set aside on purpose — are documented as claims argued from the same record.",s:"Advocacy and revisionist arguments; graded against the official record"},
    {g:"E1",t:"7 · Deep Lineage",c:"Yamashita's gold, documented layer: Japanese forces moved considerable wealth across Southeast Asia during the war; postwar recovery programs are documented.",s:"Wartime records; postwar recovery programs"},
    {g:"E4",t:"7 · Deep Lineage",c:"Yamashita's gold, legend layer: treasure trains, sunken gold, and intelligence-connected treasure stories are folklore built on the documented looting.",s:"Treasure folklore; graded against documented looting"},
    {g:"E1",t:"7 · Deep Lineage",c:"The WTC site's deep history is documented: Rockefeller-era port development, the waterfront's commercial history, and the 1960s urban-renewal projects.",s:"NY port and urban-renewal records; standard histories"},
    {g:"E4",t:"7 · Deep Lineage",c:"The claim that \"it goes all the way back to the Rockefellers\" is a lineage and continuity framing — real institutions and money — not one documented decision.",s:"Butler testimony; contract records; graded as framing"},
    {g:"E6",t:"7 · Deep Lineage",c:"Genuinely open: how much of the prequel is documented continuity and how much is retrospective pattern-seeking — the honest answer is some of both.",s:"This investigation; open question"},
    {g:"E1",t:"8 · The Present",c:"Howard Lutnick was confirmed as United States Secretary of Commerce in February 2025; he founded Cantor Fitzgerald, which lost 658 employees on September 11, 2001.",s:"Senate confirmation record; Cantor Fitzgerald records"},
    {g:"E1",t:"8 · The Present",c:"The Trump–Epstein social connection of the 2000s is documented: photographs, shared social events, and flight logs place the two in the same circles for years.",s:"Contemporaneous reporting; flight logs; court records"},
    {g:"E2",t:"8 · The Present",c:"The 9/11 Commission recommended that the President visit the World Trade Center site; Trump's later visits to the site and memorial are documented in news coverage.",s:"9/11 Commission Report (2004); news coverage"},
    {g:"E2",t:"8 · The Present",c:"The Lutnick–Trump political and financial relationship is documented: major donor, fundraiser host, and administration colleague.",s:"Campaign-finance records (FEC via openFEC API, verified 2026-12-21: $5M MAGA Inc. Aug 2024, $5M Congressional Leadership Fund Apr 2026, name-match caveat); contemporaneous reporting"},
    {g:"E2",t:"8 · The Present",c:"Trump's 9/11 record: a Ground Zero visit on September 14, 2001, recurring \"I will never forget\" statements, and presidential visits to the 9/11 Memorial. Widely reported, but the composite bundles three claims and the September 14 visit has not been pinned to contemporaneous primary coverage — a systematic CNN Wayback search (Sept 14–16 2001: CDX plus direct enumeration of CNN's daily section directories), a same-day New York Times check (Sept 14 2001 homepage snapshot and lead Ground Zero article), and Washington Post and New York Times homepage checks for Sept 15–16 2001 (four snapshots, full-text searched) found no Trump coverage; graded E2.",s:"News coverage; CNN Wayback search Sept 14–16 2001 negative; NYT Wayback Sept 14 2001 negative; WaPo+NYT homepages Sept 15–16 2001 negative"},
    {g:"E2",t:"8 · The Present",c:"Trump's awareness on the morning of September 11, 2001 is documented: he was told of the attacks while playing golf in Florida. Awareness is not foreknowledge; the two are graded separately.",s:"Contemporaneous reporting; his own account"},
    {g:"E4",t:"8 · The Present",c:"Epstein–Lutnick: documented presence in the January 2024 unsealed documents; presence is documented, its meaning is disputed.",s:"Unsealed court documents (Jan 2024); graded as a claim"},
    {g:"E6",t:"8 · The Present",c:"Genuinely open: how much of the present is documented continuity and how much is narrative — the honest answer is some of both.",s:"This investigation; open question"},
    {g:"E1",t:"9 · The Witnesses",c:"Five Urban Moving Systems employees were seen near the WTC area on the morning of September 11, 2001; presence is documented, not knowledge or instruction.",s:"Witness accounts; company records; contemporaneous reporting"},
    {g:"E1",t:"9 · The Witnesses",c:"The celebration video of five men dancing after the South Tower fell is primary footage filmed and released by a local television crew.",s:"Primary footage; local television release"},
    {g:"E2",t:"9 · The Witnesses",c:"The CIA released files on the five Israeli nationals in 2002–2003; the files document agency interest and questions, not an operational role on the day.",s:"Released CIA files (2002–2003)"},
    {g:"E4",t:"9 · The Witnesses",c:"The Mossad investigation claim — an internal probe reportedly cleared the five men — rests on secondhand accounts; no public primary document exists.",s:"Secondhand Mossad accounts; graded as a claim"},
    {g:"E4",t:"9 · The Witnesses",c:"The foreknowledge claim reads the video, files, and sightings together as evidence the attackers knew something; an interpretation over documented items.",s:"Interpretation over documented items; graded as a claim"},
    {g:"E1",t:"9 · The Witnesses",c:"Jeffrey Epstein's WTC-area ties are documented in biography and court records — presence, not knowledge; the meaning of that presence is disputed.",s:"Court records; biography; graded as presence"},
    {g:"E1",t:"10 · The Arguments",c:"Hani Hanjour's flight training record is documented in FAA files: a private pilot certificate, training gaps, and a proficiency check in 2000.",s:"FAA training records; 9/11 Commission Report"},
    {g:"E3",t:"10 · The Arguments",c:"The anomaly: a pilot with this documented record flying a 777 at speed into a precise target — a tension between documented items, graded as an anomaly, not a proof.",s:"FAA training records versus flight-path data; graded as an anomaly"},
    {g:"E4",t:"10 · The Arguments",c:"The Pilots for 9/11 Truth case — including the claim that Hanjour could not have flown the final approach — is presented in its strongest form and graded as a claim.",s:"Pilots for 9/11 Truth (advocacy); graded as a claim"},
    {g:"E2",t:"10 · The Arguments",c:"The official response: 777 automation allowed a determined pilot with limited recent experience to fly the approach; the impact is consistent with the recorded track.",s:"9/11 Commission Report; NIST NCSTAR 1"},
    {g:"E4",t:"10 · The Arguments",c:"The 26-point statement (2005–2006) is a documented advocacy artifact; that it exists and was signed is documented, that each point is established is the argument itself.",s:"Pilots for 9/11 Truth statement; graded as a claim"},
    {g:"E6",t:"10 · The Arguments",c:"Genuinely open: what the training record can and cannot prove, and whether the maneuver question is resolvable with current evidence.",s:"This investigation; open question"},
    {g:"E2",t:"11 · Open",c:"The official record flags its own limits: the Commission and NIST studies state where evidence is thin and where conclusions rest on inference — the known unknowns are documented, not hidden.",s:"9/11 Commission Report; NIST NCSTAR 1 and 1-7"},
    {g:"E6",t:"11 · Open",c:"Why cockpit voice and transponder anomalies were not acted on in real time: what controllers saw is documented; whether earlier action would have changed anything remains open.",s:"FAA/NORAD transcripts; 9/11 Commission Report; open question"},
    {g:"E6",t:"11 · Open",c:"Intelligence failure or ignored warning: the documented items (Moussaoui arrest, August 6 briefing, Phoenix memo) are facts; how to weigh them is genuinely open.",s:"9/11 Commission Report; declassified CIA records; open question"},
    {g:"E6",t:"11 · Open",c:"Whether any named individual had foreknowledge beyond the circumstantial remains open; honest uncertainty is the correct output.",s:"This investigation; open question"},
    {g:"E1",t:"12 · Epilogue",c:"2,977 victims — plus the 19 hijackers — each name recorded in the official registry of the September 11 attacks; the count is a fact of the record, not an estimate.",s:"9/11 Commission Report casualty counts; 9/11 Memorial & Museum registry"},
    {g:"E1",t:"12 · Epilogue",c:"The names are the record's anchor: every claim carries a grade, the names carry none — they are the documented individuals the claims are about.",s:"This investigation; closing statement"},
    {g:"E2",t:"12 · Epilogue",c:"The source hierarchy is documented and applied: primary documents first, then reputable secondary sources, then advocacy sources, each labeled as advocacy.",s:"This investigation; source ledger"},
    {g:"E6",t:"12 · Epilogue",c:"The names outlast the arguments: what the evidence will support next is genuinely open; the record stays open so the next evidence can move it.",s:"This investigation; open question"}
  ];
  var GRADES=["E1","E2","E3","E4","E5","E6"];
  var gradeFilter="ALL",threadFilter="ALL";
  var threads=[];
  MATRIX.forEach(function(r){if(threads.indexOf(r.t)<0)threads.push(r.t);});
  var gEl=document.getElementById("mxGrade"),tEl=document.getElementById("mxThread"),
      bEl=document.getElementById("mxBody"),cEl=document.getElementById("mxCount");
  function gradeCount(g){var n=0;MATRIX.forEach(function(r){if(r.g===g)n++;});return n;}
  function mkBtn(parent,label,pressed,fn){
    var b=document.createElement("button");
    b.type="button";b.textContent=label;
    b.setAttribute("aria-pressed",pressed?"true":"false");
    b.addEventListener("click",fn);
    parent.appendChild(b);
    return b;
  }
  function buildFilters(){
    mkBtn(gEl,"All grades ("+MATRIX.length+")",gradeFilter==="ALL",function(){
      gradeFilter="ALL";buildFilters();render();});
    GRADES.forEach(function(g){
      mkBtn(gEl,g+" ("+gradeCount(g)+")",gradeFilter===g,function(){
        gradeFilter=g;buildFilters();render();});
    });
    mkBtn(tEl,"All chapters",threadFilter==="ALL",function(){
      threadFilter="ALL";buildFilters();render();});
    threads.forEach(function(t){
      mkBtn(tEl,t,threadFilter===t,function(){
        threadFilter=t;buildFilters();render();});
    });
  }
  function render(){
    while(bEl.firstChild)bEl.removeChild(bEl.firstChild);
    var shown=0;
    MATRIX.forEach(function(r){
      if(gradeFilter!=="ALL"&&r.g!==gradeFilter)return;
      if(threadFilter!=="ALL"&&r.t!==threadFilter)return;
      shown++;
      var tr=document.createElement("tr");
      var tdG=document.createElement("td");
      var badge=document.createElement("span");
      badge.className="badge "+r.g;badge.textContent=r.g;
      badge.setAttribute("title","Evidence grade "+r.g);
      tdG.appendChild(badge);
      var tdC=document.createElement("td");
      tdC.textContent=r.c;
      var tdS=document.createElement("td");
      tdS.textContent=r.s;
      var tdT=document.createElement("td");
      tdT.className="ch";tdT.textContent=r.t;
      tr.appendChild(tdG);tr.appendChild(tdC);tr.appendChild(tdS);tr.appendChild(tdT);
      bEl.appendChild(tr);
    });
    cEl.textContent="Showing "+shown+" of "+MATRIX.length+" graded claims"+
      (gradeFilter==="ALL"&&threadFilter==="ALL"?"":
       " · filters: "+(gradeFilter==="ALL"?"all grades":gradeFilter)+
       " × "+(threadFilter==="ALL"?"all chapters":threadFilter));
  }
  buildFilters();
  render();
})();
