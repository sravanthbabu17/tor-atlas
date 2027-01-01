// Guide IDs are shared with source notes. Bibliography-only entries never replace a guide.
const byNumber = Object.fromEntries(Object.keys(guides).filter(k=>guides[k].ref).map(k=>[guides[k].ref,k]))
const indexKeys=Object.keys(bibliography).map(n=>byNumber[n]||'ref'+n)
const paperDB = {}
const rosters = {guides:Object.keys(guides),index:indexKeys}
const statuses=['Unscreened','Duplicate','Removed before screening','Excluded on title or abstract','Seeking report','Report not retrieved','Assessing full text','Excluded after full text','Included','Context only']
const needsReason=[1,2,3,5,7]
const getStatus=k=>statuses.indexOf(data.decisions[k]?.stage||statuses[0])
const yearOf=s=>s.venue.match(/20\d\d/)?.[0]||''
for(const [id,g] of Object.entries(guides)){
 const s=sources[id]
 paperDB[id]={...s,...g,year:yearOf(s)}
}
const onlineRefs=[1,10,15,17,18,37,64,66,67,69,70,73,76,80,86,91,102,111,120,121]
for(const [ref,[authors,title,year]] of Object.entries(bibliography)){
 if(byNumber[ref])continue
 const id='ref'+ref
 paperDB[id]={id,ref,authors,title,year,kind:onlineRefs.includes(+ref)?'Web reference':'Citation only',venue:'Survey bibliography · '+year,topic:'Reference index',url:'',base:[],short:'Survey ['+ref+']'}
}
const additionalReadings={
 enumeration:['CCS accepted papers','https://www.sigsac.org/ccs/CCS2026/program/accepted-papers.html'],
 cdn:['Author PDF','https://pcskaf.github.io/pdf/subramani_et_al_webconf_2024.pdf'],
 wu:['Paper PDF','https://www.usenix.org/system/files/usenixsecurity23-wu-mingshi.pdf'],
 rtt:['Paper PDF','https://www.ndss-symposium.org/wp-content/uploads/2025-966-paper.pdf'],
 tls:['Paper PDF','https://www.usenix.org/system/files/usenixsecurity24-xue-fingerprinting.pdf'],
 active:['Paper PDF','https://conferences.sigcomm.org/imc/2015/papers/p445.pdf'],
 con:['Paper PDF','https://ericw.us/trow/conjure-ccs19.pdf'],
 obfs:['Lyrebird specification','https://gitlab.torproject.org/tpo/anti-censorship/pluggable-transports/lyrebird/-/blob/main/doc/obfs4-spec.txt']
}
const pSetup={guides:{q:'',filter:'All guides',topic:'All topics'},index:{q:'',filter:'All references',topic:'All topics'}}
let shownPapers=[],rememberPaper=''
const pGuideLink=k=>'#research/guides/'+k
const pYear=k=>paperDB[k].year
const webRecord=s=>['Operations','Documentation','Web reference','Method'].includes(s.kind)
const pOptions=(arr,selected)=>arr.map(a=>'<option '+(a===selected?'selected':'')+'>'+esc(a)+'</option>').join('')
const pLocation=s=>s.ref?'Survey ['+s.ref+'] · PDF p. '+(+s.ref<=15?32:+s.ref<=54?33:+s.ref<=99?34:35):s.id==='review'?'Anchor survey':'Additional source'
const pDirect=s=>s.url?ext(s.url,'Open original'):ext('https://scholar.google.com/scholar?q='+encodeURIComponent(s.title),'Find original')
const selectedPapers=()=>data.pool.filter(id=>Object.hasOwn(paperDB,id))
const pCheck=(id,full=false)=>`<label class="paperTick"><input type="checkbox" aria-label="Select ${esc(paperDB[id].title)}" data-select="${id}" ${data.pool.includes(id)?'checked':''} onchange="pSetOne(this)">${full?'<span>Include in export</span>':''}</label>`
function pRefresh(){
 const n=selectedPapers().length
 document.querySelectorAll('[data-total]').forEach(x=>x.textContent=n)
 document.querySelectorAll('[data-book]').forEach(x=>x.disabled=!n)
 document.querySelectorAll('[data-select]').forEach(x=>x.checked=data.pool.includes(x.dataset.select))
 const all=el('tickAll')
 if(all){
  const count=shownPapers.filter(id=>data.pool.includes(id)).length
  all.disabled=!shownPapers.length
  all.checked=count>0&&count===shownPapers.length
  all.indeterminate=count>0&&count<shownPapers.length
 }
}
function pSetOne(x){pSetGroup([x.dataset.select],x.checked)}
function pSetGroup(ids,selected){
 const keys=new Set(data.pool)
 for(const k of ids)selected?keys.add(k):keys.delete(k)
 data.pool=[...keys]
 save()
 if(item==='export')pReviewList()
 else if(el('pList')&&pSetup[item]?.filter==='Selected')pList()
 pRefresh()
}
function pToolbar(){
 return `<div class="pToolbar"><a href="#research/export"><strong data-total>${selectedPapers().length}</strong> selected · Review &amp; export</a><button type="button" class="primary" data-book onclick="downloadPapers()">${icon('download')} Export Excel</button></div>`
}
function papersView(){
 if(item==='path'){pLastList='path';return Session.load()}
 const id=location.hash.split('/')[2]
 if(item==='guides'&&Object.hasOwn(guides,id)){rememberPaper=id;return pDetail(id)}
 if(item==='export')return pReview()
 if(item==='ideas')return casePage(id)
 pLastList=item
 const idx=item==='index',f=pSetup[item]
 const cats=idx?['All references','With guides','Index only','Web sources','Selected']:['All guides','First six','2025–2026','Research','Survey','Web sources','Preprint','Extended abstract','Forthcoming','Method','Read','Unread','Selected']
 const topics=['All topics',...new Set(rosters[item].map(k=>paperDB[k].topic).sort())]
 return `<div class="pWrap">
 <div class="pTitle"><div><div class="cap purple">${idx?'AlOmar &amp; Trabelsi · pp. 32–35':'Reading room · 31 Dec 2026'}</div><h1>${idx?'Survey references':'Research papers'}</h1></div>
 <a class="pBadge" href="#research/${idx?'guides':'index'}">${icon(idx?'book':'list')}${idx?'All guides':'138 references'}</a></div>
 ${idx?`<p class="lead">Search by reference number, title or author. ${Object.keys(byNumber).length} entries link to guides. Other entries are citation leads transcribed from the survey. Verify dates, titles and publication status before citing. Entries [77] and [136] appear to describe the same work.</p>
 <div class="pNav"><a href="${pGuideLink('review')}">Read the survey guide</a>${ext(sources.review.url,'Open survey')}</div>`:
 `<div class="pStart"><div><b>Study the four transports</b><p>Follow the research by transport. Check each section, test a claim and find the evidence you still need.</p><div class="pNav pLaunch"><a class="primary" href="#research/path">Study in focus mode</a><a href="#research/ideas">Develop an idea →</a></div><div class="pNav"><a href="${pGuideLink('tor')}">Start with Tor →</a><button onclick="pFilter('First six')">Show the first six</button></div></div>
 <svg viewBox="0 0 170 112" aria-hidden="true"><ellipse cx="92" cy="99" rx="68" ry="7" fill="#ddd4f7"/><g stroke="#463265" stroke-width="2.1" stroke-linejoin="round"><path fill="#94dccc" d="M22 69 98 50l51 18v15L73 102 22 84Z"/><path fill="#fff" d="m73 89 73-18v9L73 99Z"/><path fill="#ffcf80" d="m29 48 73-17 49 18v15L78 82 29 64Z"/><path fill="#fff" d="m78 69 70-17v9L78 79Z"/><path fill="#a88beb" d="m19 30 80-19 49 17v16L68 64 19 47Z"/><path fill="#fff" d="m68 50 77-19v10L68 61Z"/><path fill="#ff9281" d="m102 39 15-4v24l-7-3-8 7Z"/><path fill="none" d="m19 30 49 18 80-20M29 48l49 19 73-18M22 69l51 18 76-19M57 30l32-8M67 34l22-6"/></g></svg></div>
 <div class="pNav pChips">${['All guides','2025–2026','Web sources','Selected'].map(c=>`<button data-quick="${c}" onclick="pFilter('${c}')">${c}</button>`).join('')}</div>`}
 <div class="pFilters"><input type="search" id="pFind" placeholder="${idx?'Try [16] or Snowflake':'Search title, author or idea'}" aria-label="Search papers" value="${esc(f.q)}" oninput="pList()"><select aria-label="Filter by collection" id="pKind" onchange="pList()">${pOptions(cats,f.filter)}</select><select id="pTopic" aria-label="Filter by topic" onchange="pList()">${pOptions(topics,f.topic)}</select></div>
 ${pToolbar()}
 <div class="pCounts"><label class="paperTick"><input id="tickAll" type="checkbox" onchange="pSetGroup(shownPapers,this.checked)">Select all shown</label><span id="pCount" aria-live="polite"></span><button onclick="pSetGroup([...data.pool],false)">Clear selection</button></div>
 <div id="pList"></div></div>`
}
function mountPapers(){
 data.pool=selectedPapers()
 if(el('pList'))pList()
 if(el('reviewRows'))pReviewList()
 pRefresh()
}
function pFilter(f){
 el('pFind').value=''
 el('pKind').value=f
 el('pTopic').value='All topics'
 pList()
}
function pList(){
 const q=el('pFind').value, filter=el('pKind').value,topic=el('pTopic').value
 pSetup[item]={q,filter,topic}
 const term=q.toLowerCase().trim(),no=term.match(/^\[?(\d{1,3})\]?$/)?.[1]
 const filtered=rosters[item].filter(k=>{
  const s=paperDB[k],isGuide=!!s.question
  if(topic!=='All topics'&&topic!==s.topic)return false
  if(no?s.ref!==no:!((Object.values(s).join(' ')+' '+(chapters[k]?.units.flat().join(' ')||'')+' '+(closeReadings[k]?.rows.flat().join(' ')||fieldLimits[k]||'')).toLowerCase().includes(term)))return false
  return filter.startsWith('All ') || filter===s.kind || filter==='Web sources'&&webRecord(s) || filter==='With guides'&&isGuide || filter==='Index only'&&!isGuide || filter==='Read'&&data.read.includes(k) || filter==='Unread'&&!data.read.includes(k) ||filter==='First six'&&firstSix.includes(k)||filter==='2025–2026'&&['2025','2026'].includes(pYear(k)) ||filter==='Selected'&&data.pool.includes(k)
 })
 if(filter==='2025–2026')filtered.sort((a,b)=>pYear(b).localeCompare(pYear(a)))
 shownPapers=filtered
 document.querySelectorAll('[data-quick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.quick===filter)))
 el('pCount').textContent=filtered.length+' of '+rosters[item].length+' shown'
 el('pList').innerHTML=filtered.map(pCard).join('')||`<div class="pad">No matches here. <button onclick="pFilter('${item==='index'?'All references':'All guides'}')">Reset filters</button> or <a href="#research/export">review all selected records</a>.</div>`
 pRefresh()
}
function pCard(k){
 const s=paperDB[k],link=pGuideLink(k),g=!!s.question
 return `<article id="paper-${k}" class="pCard"><div>${pCheck(k)}</div><div class="pBody">
 <div class="pMeta"><span class="pTag ${webRecord(s)?'pGreen':''}">${s.kind}</span><span>${esc(s.venue)}</span>${s.ref?'<span>['+s.ref+']</span>':''}${data.read.includes(k)?'<span class="pGreen">Original read</span>':''}</div>
 <h2>${g?`<a href="${link}">${esc(s.title)}</a>`:esc(s.title)}</h2><p class="pBy">${esc(s.authors)}</p>
 ${chapters[k]?courseTag(k):''}${g?`<p class="pQ">${esc(s.question)}</p>`:''}
 <div class="pLinks">${g?`<a href="${link}">Read guide →</a>`:''}${pDirect(s)}${g?`<a href="${ideaLink(ideaMap[k])}">Compare evidence</a>`:''}${s.base.length?`<span>${s.base.length} foundation${s.base.length>1?'s':''}</span>`:''}</div></div></article>`
}
const scopeHints={
 Overview:'What is the security goal and who can observe the connection?',
 'Review method':'How will you distinguish papers from reports and studies?',
 Measurement:'What was counted, and which errors would matter in a real network?',
 Performance:'What happened to the failed attempts and what did users wait for?',
 Blocking:'Which observation supports detection and which supports interference?',
 Snowflake:'Which component failed first, and could the user reconnect?',
 Distribution:'Who can learn an address, and who loses access under the defense?',
 'Web transport':'Which behavior looks ordinary, and what must the provider still support?',
 obfs4:'What can an observer learn beyond the message contents?',
 Refraction:'What cooperation does the network path require?',
 'Field evidence':'Which observations were independently measured, and on what dates?'
}
function pExpand(b){
 const expand=b.textContent==='Expand all'
 b.closest('.pSections').querySelectorAll('details').forEach(x=>x.open=expand)
 b.textContent=expand?'Collapse all':'Expand all'
}
function pDetail(id){
 const s=paperDB[id],extra=additionalReadings[id]||secondaryLinks[id]
 const next=rosters.guides.filter(k=>guides[k].base.includes(id)).slice(0,4)
 const related=next.length?next:rosters.guides.filter(k=>k!==id&&!s.base.includes(k)&&guides[k].topic===s.topic).slice(0,3)
 const linkTo=k=>`<a class="pPrereq" href="${pGuideLink(k)}"><span>${esc(sources[k].short)} →</span>${esc(guides[k].question)}</a>`
 const reading=closeReadings[id],ideaKey=ideaMap[id]
 const parts=[['What the source supports',s.result],['A way to remember it',s.example],['Limits and open questions',s.caution]]
 return `<article class="pWrap pDetail">
 <div class="pNav pReturn"><button onclick="pBack()">← Back to list</button><a href="#research/export">Review &amp; export (<span data-total></span>)</a></div>
 <div class="pMeta"><span class="pTag">${esc(s.kind)}</span>${esc(s.venue)} · ${pLocation(s)}</div>
 <h1>${esc(s.title)}</h1><p class="pBy">${esc(s.authors)}</p>
 <div class="pNav pOrigin">${pDirect(s)}${extra?ext(extra[1],extra[0]):''}${pCheck(id,true)}</div>
 <div class="pFocus"><div class="cap purple">${esc(s.design)}</div><h2>${esc(s.question)}</h2><p>${esc(reading?.lead||s.where)}</p></div>
 <div class="pNav pLaunch">${chapters[id]?'<a class="primary" href="#research/path">Four transports</a>':''}${reading||chapters[id]?`<button class="outline" onclick="jumpTo('walk')">${previewGuides.has(id)?'Read the preview':'Read by section'} ↓</button>`:''}<a href="${ideaLink(ideaKey)}">Develop an idea →</a></div>
 ${Session.isGuide(id)?`<div class="fsLib rrStart"><a href="${PaperReader.link(id)}">${icon('book')} Read side by side</a><a href="${Session.idLink(id,Session.first(id))}">${icon('clock')} Study one section at a time</a></div>`:''}
 <h2 class="pSec">Before you read</h2>
 <a class="pLesson" href="#learn/${s.lesson}">${icon('book')} Lesson ${s.lesson+1} · ${esc(lessons[s.lesson][0])}</a>
 ${s.base.length?`<div class="pBases">${s.base.map(linkTo).join('')}</div>`:'<p>Start here. No prior paper is required.</p>'}
 ${id==='review'?'<p><a href="#learn/7">Walk through all 35 pages →</a> · <a href="#research/index">Browse all 138 references</a></p>':''}
 <div class="closeIntro"><h2 class="pSec">The idea in plain English</h2><p>${esc(s.concept)}</p>${reading?'':'<p>'+esc(s.method)+'</p>'}</div>
 ${guidedSections(id)}${miniChart(id)}
 ${comparePrompt(id)}
 <div class="pSteps">${parts.map(([name,body],i)=>`<section><b aria-hidden="true">0${i+1}</b><div><h2>${name}</h2><p>${esc(body)}</p></div></section>`).join('')}</div>
 <section class="recall"><div class="cap purple">${icon('talk')} Practise for the viva</div><h3>${esc(s.challenge)}</h3><details><summary>What to cover</summary><p>${scopeHints[s.topic]} Use the original to give one concrete observation. Explain why this qualification matters.</p><p>${esc(s.caution)}</p></details></section>
 <h2 class="pSec">Your reading note</h2><p>${esc(scopeHints[s.topic])} <a href="${ideaLink(ideaKey)}">Test your reasoning against other sources →</a></p>
 <button class="mark" id="read" onclick="toggleRead('${id}')">${readLabel(id)}</button>
 ${inputNote(id,'In your own words, record the page, evidence, comparison and one limitation.')}
 ${related.length?`<h2 class="pSec">Read next</h2><div class="pBases">${related.map(linkTo).join('')}</div>`:''}
 <div class="finish"><button onclick="pBack()">← Back to list</button><a class="outline" href="#evidence/compare">Compare sources</a></div></article>`
}
let pLastList='guides'
function pBack(){
 const key=rememberPaper
 location.hash='research/'+pLastList+(pLastList==='path'?'/'+currentTransport+'/library':'')
 window.addEventListener('hashchange',()=>el('paper-'+key)?.scrollIntoView({block:'center'}),{once:true})
}
function pReview(){
 return `<div class="pWrap">${pageTitle('Research papers · PRISMA 2020','Review &amp; export','Choose what to take into Excel. A checked box adds a record to your workbook. Only an explicit decision counts it as included.')}
 <div class="pNav"><a href="#research/guides">Choose guides</a><a href="#research/index">Browse references</a><a href="#survey/methods">Search log</a></div>
 <div class="pInfo"><strong>How the workbook works</strong><p>Set decisions below or in the Excel dropdowns. Use one study ID for related reports. Mark web context separately. Keep reasons for exclusions. The flow covers only selected records.</p><a href="${sources.prisma.url}" target="_blank" rel="noopener noreferrer">Official PRISMA templates ↗</a></div>
 <label class="paperTick"><input id="withNotes" type="checkbox">Include my selected source notes and entire search log</label>
 ${pToolbar()}<div id="reviewRows"></div></div>`
}
function pReviewList(){
 const ids=selectedPapers()
 el('reviewRows').innerHTML=ids.length?ids.map(k=>{
  const s=paperDB[k],d=data.decisions[k]||{}
  return `<article class="pReviewRow"><div class="pNav pReturn"><small>${pLocation(s)} · ${esc(s.kind)}</small><button onclick="pSetGroup(['${k}'],false)">Remove</button></div>
  <h2>${s.question?`<a href="${pGuideLink(k)}">${esc(s.title)}</a>`:esc(s.title)}</h2>
  <div class="pField"><label class="field">Screening decision<select onchange="pChange('${k}','stage',this.value)">${pOptions(statuses,d.stage)}</select></label>
  <label class="field">Study ID<input maxlength="60" oninput="pChange('${k}','study',this.value)" placeholder="Group related reports" value="${esc(d.study)}"></label></div>
  <label class="field">Reason or screening comment<input maxlength="450" placeholder="Why keep or exclude it?" oninput="pChange('${k}','reason',this.value)" value="${esc(d.reason)}"></label>
  <small class="pWarn" id="warn-${k}">${pWarning(k)}</small></article>`
 }).join(''):'<div class="pInfo">No records selected yet. <a href="#research/guides">Choose papers to export →</a></div>'
}
function pWarning(k){
 const d=data.decisions[k]||{},status=getStatus(k)
 return needsReason.includes(status)&&!d.reason?.trim()?'Add a reason before reporting this decision.':status===8&&!d.study?.trim()?'Add a study ID to count the underlying study.':''
}
function pChange(k,field,value){
 data.decisions[k]??={}
 data.decisions[k][field]=value
 el('warn-'+k).textContent=pWarning(k)
 save()
}
