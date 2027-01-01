const paths={
book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
evidence:'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
pen:'M14 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4Z',
mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 11v1a7 7 0 0 0 14 0v-1M12 19v3M9 22h6',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
check:'M5 12l4 4L19 6',circle:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
done:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM8 12l3 3 5-6',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
pause:'M9 6v12M15 6v12',play:'M7 5v14l11-7z',again:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
key:'M9 20h6M10 23h4M8 16c0-3-3-3-3-8a7 7 0 0 1 14 0c0 5-3 5-3 8ZM10 8l2 2 2-2M12 10v6',
notes:'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 3v18M12 8h4M12 12h3',
gloss:'M19 18H6a2 2 0 0 0 0 4h13V3H6a2 2 0 0 0-2 2v15M8 14l3.5-8 3.5 8M9 12h5',
library:'M4 4v16M8 4v16M12 7v13M16 4l5 16',
close:'M5 5l14 14M19 5 5 19',plus:'M4 12h16M12 4v16',down:'M6 9l6 6 6-6',
shield:'M12 2c2 2 6 3 8 3v6q0 7-8 11-8-4-8-11V5q4 0 8-3ZM8 11l3 3 5-5',
eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
chart:'M4 20V4m0 16h17M9 16v-5m5 5V6m5 10V9',list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
star:'M12 2l2.8 7 7.2.5-5.5 4.7 1.8 7-6.3-4-6.3 4 1.8-7L2 9.5 9.2 9Z',
download:'M4 15v5h16v-5M12 3v12M7 10l5 5 5-5',
talk:'M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4v-5a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2ZM7 9h10M7 13h7',
bag:'M4 6h16v14H4ZM9 6V3h6v3M4 12h16',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20Z'}
function icon(i){return `<svg class="icon ${i}" width="20" height="20" viewBox="0 0 24 24" fill="${i==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${i==='pause'?3.6:1.75}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`}
const el=id=>document.getElementById(id)
const esc=x=>String(x??'').replace(/[<>"'&]/g,s=>({'<':'&lt;','>':'&gt;','&':'&amp;',"'":'&#39;','"':'&quot;'}[s]))
let data={pool:[],decisions:{},done:[],notes:{},review:{},log:[],read:[],last:0},safeStorage=true,screenPage='learn',item=0
try{Object.assign(data,JSON.parse(localStorage.getItem('tor-atlas-v1')||'{}'))}catch{safeStorage=false}
function save(){try{localStorage.setItem('tor-atlas-v1',JSON.stringify(data))}catch{safeStorage=false;notify('Storage unavailable. Export notes before leaving.')}}
let toast
function notify(s){clearTimeout(toast);el('notice').textContent=s;el('notice').className="shown";toast=setTimeout(()=>el('notice').className='',3000)}
const tabDefs=[['learn','book','Lessons'],['research','library','Research papers'],['evidence','evidence','Evidence'],['survey','pen','Survey desk'],['viva','mic','Viva practice']]
const labels={path:'Four transports',ideas:'Develop an idea',guides:'All guides',index:'Survey references',export:'Review & export',fields:'Field reports',papers:'Reading list',compare:'Compare sources',plan:'Paper outline',notes:'My notes',methods:'Search log',check:'Citation check',quiz:'Quick quiz',oral:'Oral exam',review:'Review queue'}
const sideItems={research:[['path','book'],['guides','library'],['ideas','key'],['index','list'],['export','download']],evidence:[['fields','globe'],['papers','library'],['compare','evidence']],survey:[['plan','pen'],['notes','notes'],['methods','search'],['check','done']],viva:[['quiz','list'],['oral','mic'],['review','again']]}
function renderRail(){
 let prog=data.done.length,learn=screenPage==='learn'
 el('tabs').innerHTML=tabDefs.map(([id,ic,n])=>`<a href="#${id}${id==='learn'?'/'+data.last:''}" ${screenPage===id?'aria-current="page"':''}>${icon(ic)}${n}</a>`).join('')
 el('searchBtn').innerHTML=icon('search')+'<span>Search</span><kbd>/</kbd>'
 let pill=`<section class="progress"><div><strong>Lessons</strong><span>${prog} / ${lessons.length}</span></div><progress aria-label="Lessons completed" value="${prog}" max="${lessons.length}"></progress></section>`
 let links=learn?lessons.map(([short],i)=>`<a href="#learn/${i}" class="lessonLink ${i===item?'current':''} ${data.done.includes(i)?'done':''}" ${item===i?'aria-current="step"':''}><span>${data.done.includes(i)?icon('check'):i+1}</span>${short}</a>`).join(''):sideItems[screenPage].map(([key,ic])=>`<a href="#${screenPage}/${key}" class="${item===key?'current':''}">${icon(ic)}${labels[key]}</a>`).join('')
 el('rail').innerHTML=`<div class="railWrap">${Projects.builtinBar()}${pill}<button class="mobileNav" onclick="this.parentNode.classList.toggle('open');this.setAttribute('aria-expanded',this.parentNode.classList.contains('open'))" aria-expanded="false">${icon('list')}${learn?'Study path':labels[item]}${icon('down')}</button><div class="railNav"><div class="cap">${learn?'Study path':tabDefs.find(t=>t[0]===screenPage)[2]}</div><div class="sideLinks ${learn?'line':''}">${links}</div><div class="resources"><div class="cap">Resources</div><button onclick="quickGuide()">${icon('key')}How to use</button><button onclick="openIndex('glossary')">${icon('gloss')}Glossary</button>${screenPage!=='evidence'?'<a href="#evidence/papers">'+icon('library')+'Reading list</a>':''}${screenPage!=='survey'?'<a href="#survey/notes">'+icon('notes')+'My notes</a>':''}</div></div></div>`
}
function pageTitle(k,title,sub,extra=''){return `<div class="topline"><span class="cap purple">${k}</span>${extra}</div><h1>${title}</h1><p class="lead">${sub}</p>`}
function markLabel(){let d=data.done.includes(item);return icon(d?'done':'circle')+(d?'Completed':'Mark complete')}
function lessonPage(){
 const [short,title,sub,time,,questions,ids]=lessons[item]
 let finish=item===lessons.length-1
 return pageTitle(`Lesson ${item+1} of ${lessons.length}<i></i><span class="minutes">${icon('clock')}${time} min</span>`,title,sub,`<button id="mark" class="mark" onclick="markLesson()" aria-pressed="${data.done.includes(item)}">${markLabel()}</button>`)+lessonBody(item)+
 `<div class="recall"><div class="cap purple">${icon('talk')} Explain it aloud</div><h3>${questions[0]}</h3><details><summary>Check your reasoning</summary><p>${questions[1]}</p></details></div>
 <div class="sources"><strong>Read alongside this lesson</strong>${refs(ids)}</div>
 <details class="fold"><summary>${icon('notes')} My lesson notes</summary>${inputNote('lesson'+item,'Explain the main idea in two sentences. What still feels unclear?')}</details>
 <div class="finish"><a href="#learn/${Math.max(0,item-1)}" ${item===0?'hidden':''}>Previous lesson</a><button class="primary" onclick="markLesson(true)">${finish?'Finish & explore evidence':'Complete & continue'}</button></div>`
}
function markLesson(next=false){
 let d=data.done.includes(item)
 if(!d)data.done.push(item);else if(!next)data.done=data.done.filter(i=>i!==item)
 save();renderRail();el('mark').innerHTML=markLabel();el('mark').setAttribute('aria-pressed',String(data.done.includes(item)))
 if(next)location.hash=item===lessons.length-1?'evidence':'learn/'+(item+1)
 else notify(d?'Lesson reopened':'Lesson complete')
}
function render(){
 Session.leave()
 if(el('modal').open)el('modal').close()
 if(PaperReader.route())return
 let [t,i]=location.hash.slice(1).split('/')
 if(t==='visual'){
  history.replaceState(null,'','#research/path')
  t='research'
  i='path'
 }
 const projectPage=!t||t==='projects'||t==='project'
 el('frame').className=projectPage?(t==='project'?'personal':'lobby'):''
 el('rail').hidden=projectPage
 el('searchBtn').hidden=projectPage
 if(projectPage){
  screenPage=t==='project'?'project':'projects'
  Projects.route()
  return
 }
 screenPage=tabDefs.some(q=>q[0]===t)?t:'learn'
 let learn=screenPage==='learn'
 item=learn?(lessons[Number(i)]?Number(i):data.last):(sideItems[screenPage].some(q=>q[0]===i)?i:sideItems[screenPage][0][0])
 if(learn){data.last=item;save();route='tor';stopIndex=0}
 renderRail()
 document.title=(learn?lessons[item][0]:labels[item])+' · Tor Atlas'
 el('content').innerHTML=learn?lessonPage():screenPage==='research'?papersView():screenPage==='viva'?practicePage():researchPage()
 if(learn&&item===0)drawMap()
 if(learn&&item===4)calc()
 if(item==='papers')listPapers()
 if(screenPage==='research'){mountPapers();Session.mount()}
 if(item==='compare')comparison()
 el('content').focus({preventScroll:true});window.scrollTo(0,0)
}
function refs(ids){return '<div class="refs">'+ids.split(' ').map(id=>`<button onclick="openSource('${id}')">${icon('book')}${sources[id].short}</button>`).join('')+'</div>'}
function panel(title,body,back=''){
 el('modal').innerHTML=`<div class="modalHead">${back}<h2>${title}</h2><button class="x" aria-label="Close dialog" onclick="el('modal').close()">${icon('close')}</button></div><div class="inside">${body}</div>`
 if(!el('modal').open)el('modal').showModal();else el('modal').querySelector('.x').focus()
 el('modal').scrollTop=0
}
function ext(url,n){return `<a href="${url}" rel="noreferrer noopener" target="_blank" class="outline">${n}</a>`}
function openSource(id){
 let s=sources[id]
 panel('Source notes',`<span class="tag">${s.kind}</span><p class="muted">${s.venue} · ${s.short}</p><h2>${s.title}</h2><h3>What it supports</h3><p>${s.result}</p><h3>Limit on the claim</h3><p>${s.caution}</p><h3>Where to read</h3><p>${s.where}</p><div class="flex"><a class="primary" href="#research/guides/${id}" onclick="el('modal').close()">Read full guide</a>${ext(s.url,'Open original')}${secondaryLinks[id]?ext(secondaryLinks[id][1],secondaryLinks[id][0]):''}</div><hr><button class="mark" id="read" onclick="toggleRead('${id}')">${readLabel(id)}</button>${inputNote(id,'What did you verify in the original? Add page, method, result and a limitation.')}`)
}
function readLabel(id){return data.read.includes(id)?icon('done')+'Original read':icon('circle')+'Mark original as read'}
function toggleRead(id){data.read=data.read.includes(id)?data.read.filter(k=>k!==id):[...data.read,id];save();el('read').innerHTML=readLabel(id);if(item==='papers')listPapers();if(el('pRead'))el('pRead').innerHTML=readLabel(id)}
function inputNote(id,prompt){return `<div class="notebox"><label for="n-${id}">${prompt}</label><textarea rows="4" id="n-${id}" oninput="data.notes['${id}']=this.value;save()" placeholder="In my own words…">${esc(data.notes[id])}</textarea><small>${safeStorage?'Saved in this browser. Export from My notes.':'Storage unavailable. Export before closing.'}</small></div>`}
function openIndex(which='all'){
 if(screenPage==='project'||screenPage==='projects')return Projects.search()
 panel(which==='all'?'Search Tor Atlas':'Glossary',`<input type="search" id="query" aria-label="Search" placeholder="${which==='all'?'Search lessons, terms or studies…':'Find a term…'}" oninput="lookup('${which}')"><div id="results"></div>`)
 lookup(which);el('query').focus()
}
function lookup(which){
 let q=el('query').value.toLowerCase().trim(),match=s=>s.toLowerCase().includes(q)
 let entries=Object.entries(terms).sort((a,b)=>a[0].localeCompare(b[0])).filter(t=>match(t.join(' '))).map(([k,v])=>`<details class="term"><summary>${k}</summary><p>${v}</p></details>`).join('')
 let ll=lessons.map(([name,t,sub,,,test],i)=>match(name+t+sub+test)?`<a href="#learn/${i}" onclick="el('modal').close()">${icon('book')}${name}</a>`:'').join('')
 let pp=Object.values(sources).filter(s=>match(s.title+s.venue+s.short+s.result+' '+(chapters[s.id]?.units.flat().join(' ')||''))).map(s=>`<button onclick="openSource('${s.id}')">${s.short} · ${s.venue}</button>`).join('')
 let section=(title,body)=>body?'<div class="cap">'+title+'</div>'+body:''
 el('results').innerHTML=(which==='all'?section('Lessons',ll)+section('Terms',entries)+section('Sources',pp):entries)||'<p>No matches. Try a shorter word.</p>'
}
el('modal').addEventListener('click',e=>{if(e.target===el('modal')&&e.clientX!==0){let a=e.target.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)e.target.close()}})
addEventListener('keydown',e=>{if(e.key==='/'&&!el('modal').open&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();openIndex()}})
addEventListener('hashchange',render)
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash&&a.origin===location.origin)document.querySelector('.railWrap')?.classList.remove('open')})
render()

function quickGuide(){
 panel('How to use Tor Atlas', `<h3>Read the original</h3><p>Choose <a href="#paper/snow/15">Read side by side</a> for the paper and notes together. Open your own PDF if the publisher prevents embedding. Copy any confusing passage into our chat.</p><h3>Study one transport</h3><p>Open <a href="#research/path" onclick="el('modal').close()">Four transports</a>. Choose a pace, then study one section at a time. Test yourself, check the original and save a claim in My evidence. Both settings cover every guide section.</p><h3>1. Follow one request</h3><p>Open <a href="#learn/0" onclick="el('modal').close()">Tor basics</a>. Select Direct, Tor and Tor + bridge. Use Next stop to explain what each computer can see. On a phone, use Study path to choose a lesson.</p>
 <h3>2. Test an idea</h3><p>In <a href="#learn/1" onclick="el('modal').close()">Bridges &amp; blocking</a>, compare Bridge + obfs4 with Address exposed. What changed even though the encryption stayed the same?</p>
 <h3>3. Study the evidence</h3><p>Use the <a href="#learn/7" onclick="el('modal').close()">35-page reading guide</a> alongside the original. In <a href="#evidence/compare" onclick="el('modal').close()">Compare sources</a>, start with the PTPerf and Snowflake pair. Write one finding and one caveat from each original.</p>
 <h3>Build a reading list</h3><p>Open <a href="#research" onclick="el('modal').close()">Research papers</a>. Follow the foundation links and open the cited pages. Then <a href="#research/ideas" onclick="el('modal').close()">develop an idea</a> by comparing evidence across papers. Tick records, choose Review &amp; export, and record decisions before downloading a PRISMA-style Excel workbook. Selection alone never counts as inclusion.</p>
 <h3>4. Practise speaking</h3><p>Take the <a href="#viva/quiz" onclick="el('modal').close()">quiz</a>, revisit mistakes, then answer a prompt in <a href="#viva/oral" onclick="el('modal').close()">Oral exam</a> before revealing the key points.</p>
 <h3>5. Save your work</h3><p>Use <a href="#survey/notes" onclick="el('modal').close()">My notes</a> to download your notes and search log. Data stays in this browser on this copy. No account sync is included. Original source links need internet access.</p>`)
}
