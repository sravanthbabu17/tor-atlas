// A section is the existing guide unit. Pace changes the suggested minutes only.
const Session=(()=>{
 const home=t=>'#research/path/'+t
 const read=(id,i=0)=>home(t)+'/read/'+id+'/'+(i+1)
 const check=id=>home(t)+'/check/'+id
 const record=()=>home(t)+'/record'
 const exam=i=>home(t)+'/exam/'+(i+1)
 const title=()=>transportPaths[t][0]
 const ids=()=>transportPaths[t][3].split(' ')
 const valid=k=>Object.hasOwn(transportPaths,k)
 const unitCount=id=>chapters[id].units.length
 const count=id=>chapters[id].units.filter((u,i)=>studied(id,i)).length
 const total=()=>ids().reduce((s,id)=>s+unitCount(id),0)
 const done=()=>ids().reduce((s,id)=>s+count(id),0)
 const first=id=>Math.max(0,chapters[id].units.findIndex((u,i)=>!studied(id,i)))
 const isGuide=id=>Object.hasOwn(chapters,id)
 const idLink=(id,i=0)=>{const a=data.sessions?.last;const k=Object.keys(transportPaths).find(k=>k===a&&transportPaths[k][3].split(' ').includes(id))||Object.keys(transportPaths).find(k=>transportPaths[k][3].split(' ').includes(id));return k?home(k)+'/read/'+id+'/'+(i+1):''}
 let t,mode,paper,index,st,stage,clock=null,started=0
 const store=()=>{data.sessions??={};data.sessions.last=t;data.sessions[t]=st;save()}
 const state=key=>data.sessions?.[key]||{pace:90,elapsed:0,flags:{},tests:{},oral:{},checks:{}}
 const order=()=>ids().map(id=>[id,chapters[id].units.reduce((s,u)=>s+u[2].split(/\s+/).length+25,80)])
 function plan(){
  const time=st.pace===60?54:80
  const items=order(),weight=items.reduce((s,a)=>s+a[1],0)
  let c=0,prev=0
  return Object.fromEntries(items.map(([id,n])=>{c+=n;const end=Math.round(c/weight*time),mins=end-prev;prev=end;return [id,mins]}))
 }
 function jump(h){if(location.hash===h)render();else location.hash=h}
 const pct=(n,d)=>Math.round(n*100/d)
 function time(){
  const sec=Math.floor((st.elapsed+(started?Date.now()-started:0))/1000)
  return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')
 }
 function tick(){
  if(!el('fsClock'))return
  el('fsClock').textContent=time()
  if(started&&Date.now()-started>=15000){st.elapsed+=Date.now()-started;started=Date.now();store()}
 }
 function stop(){
  clearInterval(clock);clock=null
  if(started){st.elapsed+=Math.max(0,Date.now()-started);started=0;store()}
 }
 function timing(){
  if(!el('fsClock'))return
  stop()
  if(!document.hidden&&!st.paused){started=Date.now();clock=setInterval(tick,1000)}
  tick()
  const b=el('fsPause'),label=st.paused?'Resume timer':'Pause timer'
  b.innerHTML=icon(st.paused?'play':'pause');b.title=label;b.setAttribute('aria-label',label)
 }
 function pause(){st.paused=!st.paused;store();timing()}
 function setPace(n){st.pace=n;store();render()}
 function clearTime(){stop();st.elapsed=0;st.paused=false;store();render()}
 addEventListener('pagehide',stop)
 addEventListener('pageshow',timing)
 document.addEventListener('visibilitychange',timing)
 function leave(){stop();document.body.classList.remove('inSession');mode=''}
 function mount(){if(['read','check','exam'].includes(mode))timing()}
 const noteKey=(id,field)=>'Study · '+title()+' · '+studyLabels[id]+' · '+field
 const oralKey=i=>'Viva · '+title()+' · '+vivaTopics[i]
 const note=(id,field)=>data.notes[noteKey(id,field)]?.trim()||''
 const allFields=['Claim','Evidence','Limit']
 const checked=id=>Boolean(st.checks[id]&&st.checks[id]===JSON.stringify(allFields.map(f=>note(id,f)))&&allFields.every(f=>note(id,f)))
 const oralRetries=()=>vivaTopics.map((_,i)=>i).filter(i=>st.oral[i]==='again')
 const retryCount=()=>flagged().length+pending().length+oralRetries().length
 const flagged=()=>Object.keys(st.flags).filter(key=>st.flags[key])
 const pending=()=>ids().filter(k=>st.tests[k]==='again')
 const oralDone=()=>vivaTopics.filter((_,i)=>st.oral[i]==='ok').length
 function defaultNext(){
  for(const id of ids()){
   if(count(id)<unitCount(id))return read(id,first(id))
   if(!st.tests[id])return check(id)
  }
  if(flagged().length)return flagURL(flagged()[0])
  if(pending().length)return check(pending()[0])
  return oralDone()===5?record():exam(vivaTopics.findIndex((_,i)=>st.oral[i]!=='ok'))
 }
 function nextPaper(){
  const id=ids()[ids().indexOf(paper)+1]
  return !id?exam(0):count(id)===unitCount(id)?check(id):read(id,first(id))
 }
 function resume(){
  if(st.at){
   const [m,id,i]=st.at
   if(m==='exam')return exam(i)
   if(ids().includes(id))return m==='check'?check(id):read(id,i)
  }
  return defaultNext()
 }
 function sourceURL(id,i){
  const p=chapters[id].units[i][0]
  return id==='perf'&&p?closeReadings.perf.url+'#page='+p:evidenceURL(id,p)
 }
 const locator=(id,i)=>{
  const page=chapters[id].units[i][0]
  if(id==='review')return 'Your PDF p. '+page+' · DOI'
  if(id==='lu')return 'Publisher preview'
  if(id==='enumeration'||id==='anomaly')return 'Author manuscript'
  if(page)return 'Open PDF p. '+page
  return id==='obfs'?'Read specification':'Original report'
 }
 const original=(id,i,caption)=>`<a class="fsOriginal" href="${esc(sourceURL(id,i))}" target="_blank" rel="noopener noreferrer">${icon('book')}${esc(caption||locator(id,i))}</a>`
 const flagURL=key=>{const [id,i]=key.split(':');return read(id,+i)}
 function load(){
  const [,,key,m,s,n]=location.hash.split('/')
  t=valid(key)?key:valid(data.sessions?.last)?data.sessions.last:'snow'
  currentTransport=t;st=state(t);stage=0
  if(t!==data.sessions?.last)store()
  mode=m||'';paper=ids().includes(s)?s:ids()[0]
  const max=m==='exam'?5:unitCount(paper)
  index=Math.max(0,Math.min(max-1,Math.floor(Number(m==='exam'?s:n)||1)-1))
  if(m==='library')return `<div class="fsLib"><a href="${home(t)}">${icon('clock')} Study in focus mode</a></div>`+readingPath()
  if(m==='record')return desk()
  if(!['read','check','exam'].includes(m))return landing()
  document.body.classList.add('inSession')
  st.at=[mode,paper,index];store()
  document.title=(mode==='exam'?'Viva':studyLabels[paper])+' · '+title()+' · Tor Atlas'
  return `<div class="fsSession fs">
   <div class="fsStrip"><a href="${home(t)}" class="fsExit"><img src="mark.svg" alt="" width="31"> Exit focus</a>
    <div><button onclick="Session.map()">${icon('list')}${title()}</button></div>
    <div class="fsTimer"><span id="fsClock" aria-label="Active time">${time()}</span><span class="fsPace"> / ${st.pace} min</span><button id="fsPause" onclick="Session.pause()" aria-label="Pause timer">${icon('pause')}</button></div>
   </div>
   <div class="fsPane" id="fsPane" tabindex="-1">${body()}</div>
  </div>`
 }
 function body(){return mode==='read'?unit():mode==='check'?checkpoint():oral()}
 function repaint(){
  const p=el('fsPane');p.innerHTML=body();p.focus({preventScroll:true});window.scrollTo(0,0)
 }
 function mapView(failed=false){
  const d=fieldbook[t],[id,i]=failed?d.failure:d.anchor
  return `<div class="fsSwitch" role="group" aria-label="Diagram">
   <button onclick="Session.figure(false)" aria-pressed="${!failed}">How it works</button>
   <button onclick="Session.figure(true)" aria-pressed="${failed}">What can fail?</button></div>
   ${connectionFigure(t,failed)}
   <div aria-live="polite"><p>${failed?d.risk:d.caption}</p>
   ${original(id,i-1,sources[id].short+' · '+chapters[id].units[i-1][1].split(' · ')[0])}</div>`
 }
 function figure(on){el('fsMap').innerHTML=mapView(on);el('fsMap').querySelector('[aria-pressed=true]').focus({preventScroll:true})}
 function landing(){
  const reviewed=done(),size=total(),retries=retryCount()
  const continuing=!!st.at||reviewed>0
  return `<div class="fs fsHub"><div class="fsLine"><div class="fsKicker">Research papers</div><button class="fsPlain" onclick="Session.help()">${icon('key')} How to study</button></div>
  <h1>Four transports</h1>
  <nav aria-label="Transport" class="rdTabs">${Object.keys(transportPaths).map(k=>`<a href="${home(k)}" ${k===t?'aria-current="page"':''}>${transportPaths[k][0]}</a>`).join('')}</nav>
  <section class="fsIntro">
    <div class="fsLead"><span class="fsKicker">${title()} · Focus mode</span>
    <h2>${transportPaths[t][1]}</h2>
    <div class="fsLine fsNumbers"><span>${ids().length} sources</span><span>${reviewed} of ${size} sections reviewed</span></div>
    <progress value="${reviewed}" max="${size}" aria-label="Guide sections reviewed"></progress>
    <div class="fsTimes" role="group" aria-label="Choose a time goal">${[60,90].map(n=>`<button aria-pressed="${st.pace===n}" onclick="Session.setPace(${n})">${n} min</button>`).join('')}</div>
    <small>Both paces include every guide section. Allow extra time to check the originals.</small>
    <a class="primary fsStart" href="${resume()}">${icon('play')} ${continuing?'Continue studying':'Start studying'}</a>
    <a class="rrLaunch" href="${PaperReader.start(t)}">${icon('book')} Read side by side</a>
    </div>
    <div class="fsDiagram" id="fsMap">${mapView()}</div>
  </section>
  <div class="fsActions"><button onclick="Session.map()">${icon('list')} Study plan${retries?' ('+retries+' to retry)':''}</button><a href="${home(t)}/library">${icon('library')} Full reading list</a><a href="${record()}">${icon('notes')} My evidence</a><a href="${exam(0)}">${icon('mic')} Viva</a></div>
  ${questionMap(t,'fsDetails')}
  ${st.elapsed?`<div class="fsMuted fsLine">Active time here · ${time()}<button class="fsPlain" onclick="Session.clearTime()">Reset timer only</button></div>`:''}</div>`
 }
 function help(){
  panel('How to study',`<div class="fs"><h3>One idea at a time</h3><p>Choose 60 or 90 minutes. Both show each existing guide section in full. Follow the source link to check exact wording, data and figures. The guide is a teaching interpretation. The original paper is the source to cite.</p>
  <h3>Practise from memory</h3><p>Read, hide the passage and answer the question aloud. Compare with the reasoning, then mark your own response. The study plan collects sections and paper checks to retry. Repeat a day later without your notes.</p>
  <h3>Check before citing</h3><p>For each claim you might use, record the exact location, evidence and limit under My evidence. An original needs a separate check. This session never marks a paper as read or changes screening decisions.</p>
  <p>Shared guides keep section progress across transports. Revisit any section from the study plan. The clock counts time on the visible study screen, pauses in other tabs and never advances the lesson. The targets are planning estimates, not a measure of mastery.</p>
  <p>Progress stays in this browser. Download your evidence and use Survey desk for your full notes.</p>
  <details><summary>Learning research</summary><p>${ext('https://eric.ed.gov/?id=EJ1217373','Rey et al. · Segmentation')} ${ext('https://pubmed.ncbi.nlm.nih.gov/21252317/','Karpicke & Blunt · Retrieval')} ${ext('https://pubmed.ncbi.nlm.nih.gov/20951630/','Roediger & Butler · Feedback')}</p></details></div>`)
 }
 function map(){
  const mins=plan(),flags=flagged(),retries=retryCount()
  panel(title()+' study plan',`<div class="fs fsPlanner"><div class="fsLine"><b>${st.pace} min target</b><a href="${record()}">My evidence</a></div>
  <p>${done()} of ${total()} sections reviewed. Open any source to jump to a section. Shared readings keep their progress across transports.</p>
  ${retries?`<details open><summary>Try again · ${retries}</summary>
   ${flags.map(k=>{const [id,i]=k.split(':');return `<a href="${flagURL(k)}">${studyLabels[id]} · ${esc(chapters[id].units[i][1])}</a>`}).join('')}
   ${oralRetries().map(i=>`<a href="${exam(i)}">Viva · ${vivaTopics[i]}</a>`).join('')}
   ${pending().map(id=>`<a href="${check(id)}">Paper check · ${studyLabels[id]}</a>`).join('')}</details>`:''}
  ${ids().map(id=>`<details><summary><span>${studyLabels[id]}</span><small>${count(id)}/${unitCount(id)} · ${mins[id]} min</small></summary>
  <p>${esc(sources[id].title)}</p>
  ${chapters[id].units.map((u,i)=>`<a href="${read(id,i)}">${icon(st.flags[id+':'+i]?'again':studied(id,i)?'done':'circle')}${esc(u[1])}</a>`).join('')}
  <a href="${check(id)}">${icon('mic')} Paper check · ${testName(id)}</a></details>`).join('')}
  <a class="fsLine" href="${exam(0)}">Transport viva · ${oralDone()}/5 <span>${st.pace===60?6:10} min</span></a>
  <small>Flexible estimates include the question after each paper. Extra reading and original checks can take longer. No time limit applies.</small></div>`)
  el('modal').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>el('modal').close()))
 }
 function context(){
  const s=paperDB[paper]
  panel(studyLabels[paper],`<div class="fs"><h3>${esc(s.title)}</h3><p>${esc(s.authors)} · ${esc(s.venue)}</p><p><b>${esc(chapters[paper].role)}</b></p>
  <h3>Question</h3><p>${esc(s.question)}</p><h3>The idea</h3><p>${esc(s.concept)}</p>
  <h3>Method</h3><p>${esc(s.method)}</p><h3>Limits</h3><p>${esc(s.caution)}</p>
  <div class="fsActions">${ext(s.url,'Publication record')}<a href="${pGuideLink(paper)}">Full reading guide</a></div>
  <h3>Foundations</h3><p><a href="#learn/${s.lesson}">${esc(lessons[s.lesson][0])}</a></p>
  ${s.base.map(k=>`<p><a href="${pGuideLink(k)}">${esc(sources[k].title)}</a></p>`).join('')}</div>`)
 }
 function reviewNote(){panel('Reading note',`<div class="fs"><h3>${esc(sources[paper].short)}</h3><p>${esc(chapters[paper].units[index][1])}</p>
  ${original(paper,index)}${inputNote(paper,'Keep your page, observation, comparison and limitation here.')}<p>This is the same note as in the full paper guide.</p><button class="primary" onclick="el('modal').close()">Back to reading</button></div>`)}
 function head(heading){
  const i=ids().indexOf(paper)
  return `<div class="fsLine fsMeta"><button onclick="Session.map()">Source ${i+1} of ${ids().length} · ${studyLabels[paper]}</button>
   <span>${plan()[paper]} min target for this source</span></div>
   <progress value="${mode==='check'?unitCount(paper):index+1}" max="${unitCount(paper)}" aria-label="Position in this source"></progress>
   <div class="fsLine fsAuthor"><button onclick="Session.context()">${icon('book')} ${esc(sources[paper].short)} <span class="fsVenue">· ${esc(sources[paper].venue)}</span></button><span>${heading}</span></div>
   ${paper==='lu'?'<p class="fsWarning">Partial guide based on publisher excerpts. Check the full text for any table or transport-specific rate.</p>':''}`
 }
 function back(){
  const id=ids()[ids().indexOf(paper)-1]
  const link=mode==='check'?read(paper,unitCount(paper)-1):index?read(paper,index-1):id?check(id):home(t)
  return `<a class="fsBack" href="${link}">Back</a>`
 }
 function unit(){
  const [page,name,copy,q]=chapters[paper].units[index],seen=studied(paper,index)
  const flag=st.flags[paper+':'+index],parts=name.split(' · ')
  const canChart={snow:8,wails:3,perf:10}[paper]===index
  const s=stage
  return head(`Section ${index+1} / ${unitCount(paper)}`)+`<section class="fsSheet">
    <div class="fsLine"><div class="fsKicker">${s===1?'From memory':s===2?'Check your answer':esc(parts[0])}</div><span class="fsMuted">${flag?'Try again':seen?'Reviewed':''}</span></div>
    ${s===0?`<h1>${esc(parts.slice(1).join(' · ')||name)}</h1>
    <p class="fsBody">${esc(copy)}</p>
    ${canChart?`<details class="fsDetails"><summary>Explore the figure</summary>${miniChart(paper)}</details>`:''}
    <div class="fsTools"><a class="fsOriginal" href="${PaperReader.link(paper,index)}">${icon('book')} Read side by side</a>${original(paper,index)}<button onclick="Session.context()">Paper details</button><button onclick="Session.reviewNote()">My note</button><button onclick="openIndex('glossary')">Glossary</button></div>`:
    `<h1 class="fsQuestion">${esc(q)}</h1>
     ${s===1?'<p class="fsBody">Say your answer aloud. Include one reason or example.</p>':`<div class="fsAnswer"><b>Reasoning to compare</b><p>${esc(recallKeys[paper][index])}</p></div>
     <details class="fsDetails"><summary>Reopen this section</summary><p>${esc(copy)}</p></details><div class="fsTools">${original(paper,index)}<button onclick="Session.reviewNote()">My note</button></div>`}`}
   </section>
   <div class="fsFoot">${s===0?back():'<button class="fsBack" onclick="Session.flip(0)">Read again</button>'}
   ${s===0?`<button class="outline" onclick="Session.advance('read')">${index===unitCount(paper)-1?'Reviewed & test':'Reviewed & next'}</button><button class="primary" onclick="Session.flip(1)">Test myself</button>`:
      s===1?'<button class="primary" onclick="Session.flip(2)">Check my answer</button>':
      '<button class="outline" onclick="Session.advance(\'retry\')">Retry later</button><button class="primary" onclick="Session.advance(\'ok\')">I explained it</button>'}</div>
   <div class="fsLine fsMinor"><button onclick="Session.map()">All sections</button>
   <span class="fsHint">${s===2?'1 · Retry later　 2 · I explained it':s?'Enter · Check my answer':'Enter · Test myself'}</span>
   ${count(paper)===unitCount(paper)?`<a href="${check(paper)}">Already reviewed · Paper check</a>`:`<a href="${pGuideLink(paper)}">Full guide</a>`}</div>`
 }
 // Only handle keys on the page itself. Leave forms, links, dialogs and buttons alone.
 addEventListener('keydown',e=>{
  if(mode!=='read'||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||el('modal').open)return
  if(![el('content'),el('fsPane'),document.body].includes(e.target))return
  if(e.key==='Enter'&&stage<2){e.preventDefault();flip(stage+1)}
  if(stage===2&&['1','2'].includes(e.key)){e.preventDefault();advance(e.key==='1'?'retry':'ok')}
 })
 function flip(i){stage=i;repaint()}
 function advance(status){
  const flag=paper+':'+index
  if(status==='ok')delete st.flags[flag]
  if(status==='retry')st.flags[flag]=true
  data.sections??={};data.sections[paper]=[...new Set([...(data.sections[paper]||[]),index])]
  store()
  jump(index+1===unitCount(paper)?check(paper):read(paper,index+1))
 }
 const testName=id=>st.tests[id]==='ok'?'Passed':st.tests[id]==='again'?'Retry':'Untested'
 // Users verify specific claims. No item changes either "Original read" or the screening status.
 function sheet(id,open=false){
  const example=chapters[id].units.findIndex(u=>u[1].includes('Table')||u[1].includes('Figure'))
  const prev=data.notes[id]||''
  const ask=['What did you learn, in your words?','Where is the evidence? Give the section, page or table, method and result.','When might this finding fail to apply?']
  return `<details class="fsDetails fsForm" ${open?'open':''}><summary>Prepare a citation · <span id="fsClaimStatus-${id}">${checked(id)?'Self-checked':'To verify'}</span></summary>
  <div class="fsLine"><b>${esc(sources[id].short)}</b>${ext(sources[id].url,'Open original')}</div>
  <p>${id==='lu'?'This guide is partial. Verify the actual text for this claim. Leave unsupported results blank.':esc(sources[id].caution)}</p>
  ${prev?`<details><summary>My earlier reading note</summary><p class="fsPre">${esc(prev)}</p></details>`:''}
  <label class="fsLabel">Look up a section<select onchange="Session.selectSource(this,'${id}')">${chapters[id].units.map((u,i)=>`<option value="${i}" ${i===Math.max(0,example)?'selected':''}>${esc(u[1])}</option>`).join('')}</select></label>
  <div id="fsLink-${id}">${original(id,Math.max(0,example))}</div>
  ${allFields.map((f,i)=>`<label class="fsLabel">${ask[i]}<textarea rows="2" oninput="Session.edit(this.value,'${id}',${i})">${esc(note(id,f))}</textarea></label>`).join('')}
  <label class="fsTick"><input type="checkbox" id="fsCheck-${id}" onchange="Session.attest(this,'${id}')" ${checked(id)?'checked':''} ${allFields.every(f=>note(id,f))?'':'disabled'}>I checked this specific claim in the original and can explain its scope.</label>
  <small id="fsMsg-${id}" role="status">${message(id)}</small></details>`
 }
 const message=id=>checked(id)?'Self-check recorded. Changing your notes reopens the check.':allFields.every(f=>note(id,f))?'Check the source before ticking the box.':'Fill all three fields to enable the source check. Notes save in this browser.'
 function selectSource(e,id){el('fsLink-'+id).innerHTML=original(id,+e.value)}
 function edit(value,id,i){
  data.notes[noteKey(id,allFields[i])]=value
  delete st.checks[id];store();sync(id)
 }
 function attest(e,id){
  if(e.checked&&allFields.every(f=>note(id,f)))st.checks[id]=JSON.stringify(allFields.map(f=>note(id,f)))
  else delete st.checks[id]
  store();sync(id)
 }
 function tally(){return ids().filter(checked).length+' of '+ids().length+' sources with a self-checked claim'}
 function sync(id){
  const box=el('fsCheck-'+id)
  box.disabled=!allFields.every(f=>note(id,f));box.checked=checked(id)
  el('fsClaimStatus-'+id).textContent=checked(id)?'Self-checked':'To verify'
  el('fsMsg-'+id).textContent=message(id)
  if(el('fsTally'))el('fsTally').textContent=tally()
  if(el('fsBrief-'+id))el('fsBrief-'+id).textContent=brief(id)
 }
 function checkpoint(){
  const c=chapters[paper],order=paper.split('').reduce((n,x)=>n+x.charCodeAt(0),0)%2
  return head('Paper check')+`<section class="fsSheet"><div class="fsKicker">Explain it aloud</div>
  <h1 class="fsQuestion">${esc(c.question)}</h1>
  ${!stage?`<p>Answer from memory, then choose the claim you could support.</p>
  <div class="fsChoices">${[order,1-order].map(i=>`<button onclick="Session.choose(${i})">${esc(sourceChecks[paper][i])}</button>`).join('')}</div>`:
   `<div class="fsAnswer ${stage===2?'fsRedo':''}"><b>${stage===1?'Supported by the source':'Try again later · the narrower claim is'}</b>
   <p>${esc(sourceChecks[paper][0])}</p><p>${esc(c.answer)}</p></div>
   <div class="fsTools"><button onclick="Session.context()">Source &amp; limits</button><a href="${pGuideLink(paper)}">Full reading guide</a></div>
   ${sheet(paper)}`}
  </section>
  <div class="fsFoot">${back()}${stage===2?`<button class="outline" onclick="Session.flip(0)">Try again</button>`:''}<a class="${stage?'primary':'outline'}" href="${nextPaper()}">${!stage?'Leave for later':ids().at(-1)===paper?'Start viva':'Next source'}</a></div>
  <div class="fsMinor">${count(paper)} of ${unitCount(paper)} sections reviewed · Original reading and source checks are separate.</div>`
 }
 function choose(i){st.tests[paper]=i===0?'ok':'again';store();flip(i===0?1:2)}
 function oral(){
  const [q,id,pos,key]=fieldbook[t].exam[index]
  return `<div class="fsLine fsMeta"><button onclick="Session.map()">${title()} · Transport viva</button><span>Question ${index+1} of 5</span></div>
  <progress max="5" value="${index+1}" aria-label="Viva position"></progress>
  <section class="fsSheet fsFinal">
  <div class="fsKicker">${vivaTopics[index]}</div><h1 class="fsQuestion">${esc(q)}</h1>
  <p>Give one finding, name the source and explain a limit.</p>
  <label class="fsLabel">My answer (optional)<textarea rows="3" oninput="Session.oralNote(this.value)">${esc(data.notes[oralKey(index)])}</textarea></label>
  ${stage?`<div class="fsAnswer"><b>Points to check</b><p>${esc(key)}</p>${original(id,pos-1,sources[id].short+' · '+chapters[id].units[pos-1][1])}</div>
  <a href="${read(id,pos-1)}" class="fsBack">Review this section</a>`:''}
  </section>
  <div class="fsFoot"><a class="fsBack" href="${index?exam(index-1):record()}">${index?'Back':'My evidence'}</a>${stage?
   '<button class="outline" onclick="Session.rate(false)">Retry later</button><button class="primary" onclick="Session.rate(true)">I explained it</button>':
   '<button class="primary" onclick="Session.flip(1)">Compare reasoning</button>'}</div>`
 }
 function oralNote(value){data.notes[oralKey(index)]=value;store()}
 function rate(ok){
  st.oral[index]=ok?'ok':'again'
  if(index===4)delete st.at
  store()
  jump(index===4?record():exam(index+1))
 }
 const brief=id=>count(id)+'/'+unitCount(id)+' reviewed · '+testName(id)+' · '+(checked(id)?'Claim checked':'Claim unchecked')
 function desk(){
  const retries=retryCount(),test=ids().filter(k=>st.tests[k]==='ok').length
  return `<div class="fs fsHub fsDesk">
   <div class="fsLine"><a href="${home(t)}">Four transports</a><button class="outline" onclick="Session.download()">${icon('download')} Export study notes</button></div>
   <h1>${title()} · My evidence</h1>
   <p id="fsTally">${tally()}</p>
   <section class="fsReport"><div><b>${done()} / ${total()}</b>Sections reviewed</div><div><b>${test} / ${ids().length}</b>Paper checks passed</div><div><b>${oralDone()} / 5</b>Viva self-checks</div></section>
   <p>Choose only the sources you plan to cite. Record the evidence in your own words, check the original and try the paper question. Your checks are personal. They do not certify a citation or mark a paper read.</p>
   <div class="fsActions"><a class="primary" href="${defaultNext()===record()?exam(0):defaultNext()}">${defaultNext()===record()?'Rehearse again':'Continue practice'}</a>
   <button onclick="Session.map()">${retries?'Retry list ('+(retries)+')':'Study plan'}</button>
   <a href="#survey/plan">Paper outline</a><a href="#research/export">Review &amp; export</a></div>
   <h2>Sources</h2>
   ${ids().map(id=>`<details class="fsDetails fsPaper"><summary><span>${studyLabels[id]}</span><small id="fsBrief-${id}">${brief(id)}</small></summary>
    <p>${esc(sources[id].title)} · ${esc(sources[id].venue)}</p>
    <div class="fsTools"><a href="${read(id,first(id))}">Study sections</a><a href="${check(id)}">Paper check</a>
    <a href="${pGuideLink(id)}">Full guide</a>${pCheck(id,true)}</div>
    ${sheet(id,true)}</details>`).join('')}
   <h2>Five questions for the viva</h2>
   ${vivaTopics.map((topic,i)=>`<a class="fsLine fsExamLink" href="${exam(i)}">${esc(topic)}<small>${st.oral[i]==='ok'?'Explained':st.oral[i]==='again'?'Retry':'Practise'}</small></a>`).join('')}
   <div class="fsDraft"><h2>Start your own comparison</h2>
   <p>Which failure did two sources investigate? How did their methods or conditions differ? Give a finding, then state the strongest conclusion they allow. Include a remaining question.</p>
   ${inputNote('Comparison · '+title(),'Notes for my survey')}<a href="#evidence/compare">Compare two sources</a></div>
   <small>Saved in this browser. Export study notes here for this transport. These fields also appear in Survey desk under My notes. Excel includes selected source notes separately.</small></div>`
 }
 function download(){
  const noteLines=[title()+' | Tor Atlas study notes',new Date().toLocaleDateString(),'Self-assessment only. Check every claim against the original.','']
  for(const id of ids()){
   const c=chapters[id]
   noteLines.push(sources[id].title,paperDB[id].authors+' · '+sources[id].venue,sources[id].url,brief(id),
    'Original marked read: '+(data.read.includes(id)?'Yes':'No'),...(id==='lu'?['Guide based on the publisher preview.']:[]))
   allFields.forEach(f=>noteLines.push(f+': '+(note(id,f)||'—')))
   if(data.notes[id])noteLines.push('Reading notes: '+data.notes[id])
   c.units.forEach((u,i)=>{if(st.flags[id+':'+i])noteLines.push('Retry '+u[1]+' · '+u[3]+' '+sourceURL(id,i))})
   noteLines.push('Paper question: '+c.question,'')
  }
  fieldbook[t].exam.forEach(([q,id,pos],i)=>noteLines.push(vivaTopics[i]+' · '+(st.oral[i]||'Untested'),q,'My answer: '+(data.notes[oralKey(i)]||'—'),sourceURL(id,pos-1),''))
  noteLines.push('Comparison',data.notes['Comparison · '+title()]||'—')
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([noteLines.join('\n')],{type:'text/plain;charset=utf-8'}))
  a.download='Tor-Atlas-'+title()+'-study-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
 return {load,leave,mount,pause,setPace,clearTime,flip,advance,choose,rate,oralNote,download,context,reviewNote,edit,attest,selectSource,help,map,figure,idLink,first,isGuide}
})()
