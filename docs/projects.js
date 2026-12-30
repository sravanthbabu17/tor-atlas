// Hashes identify the project and source explicitly. Switching never swaps Tor's data object.
const Projects=(()=>{
 let active=null,view='',focusId='',sequence=0,waiting=false
 const tabs=[['papers','library','Research papers'],['evidence','evidence','Evidence'],['survey','pen','Survey desk'],['viva','mic','Viva practice']]
 const url=(key='papers',id='',project=active)=>'#project/'+project.id+'/'+key+(id?'/'+id:'')
 const titleOf=k=>tabs.find(t=>t[0]===k)?.[2]
 const many=(n,s)=>n+' '+s+(n===1?'':'s')
 const focus=()=>{el('content').focus({preventScroll:true});window.scrollTo(0,0)}
 const button=(name,action,style='outline',ic='')=>`<button type="button" class="${style}" onclick="Projects.${action}">${ic?icon(ic):''}${name}</button>`
 const create=()=>button('New project','editProject(true)','primary','plus')
 const back=()=>`<a href="#projects" class="wsBack">${icon('bag')} All projects</a>`
 const builtinBar=()=>`<div class="wsSwitch">${back()}${Visual.link()}${button('New project','editProject(true)','wsSmall','plus')}</div>`
 const field=(k,label,v='',hint='',lines=0)=>`<label class="wsField">${label}${lines?`<textarea rows="${lines}" name="${k}" placeholder="${esc(hint)}">${esc(v)}</textarea>`:`<input name="${k}" value="${esc(v)}" placeholder="${esc(hint)}">`}</label>`
 const checkbox=(key,label,value)=>`<label class="wsTick"><input type="checkbox" name="${key}" ${value?'checked':''}>${label}</label>`
 const original=p=>p.url?ext(esc(p.url),'Open original ↗'):''
 const fileLink=p=>p.file?button('Open PDF ↗',`openPDF('${p.id}')`):''
 const source=id=>active?.papers.find(p=>p.id===id)
 const sourceLink=p=>`<a href="${url('papers',p.id)}">${esc(p.title)}</a>`
 const error=(message)=>{const e=el('modal').open&&el('wsError');if(e){e.textContent=message;e.scrollIntoView({block:'nearest'})}else notify(message)}
 function form(title,body,label,submit){
  panel(title,`<form id="wsForm" class="wsForm">${body}<div role="alert" id="wsError"></div><div class="wsLine"><button class="primary" type="submit">${label}</button><button type="button" class="outline" onclick="el('modal').close()">Cancel</button></div></form>`)
  const formEl=el('wsForm')
  formEl.onsubmit=async e=>{
   e.preventDefault()
   if(waiting)return
   const values=Object.fromEntries(new FormData(formEl))
   const b=formEl.querySelector('[type=submit]');b.disabled=true
   try{await submit(values,formEl)}catch(e){error(e.message)}finally{b.disabled=false}
  }
 }
 function editProject(isNew=false){
  const old=isNew?null:active
  form(old?'Project settings':'New project',field('name','Project name',old?.name,'e.g. Tor transport comparison')+
   field('question','Research question (optional)',old?.question,'What are you trying to find out?',3)+
   (old?'':'<p class="muted">Start with empty papers, evidence, survey desk and viva practice. Your work stays in this browser.</p>'),
   old?'Save changes':'Create project',async d=>{
    const name=d.name.trim(),question=d.question.trim()
    if(!name||name.length>90)throw Error('Use a name between 1 and 90 characters.')
    if(old)return update(p=>Object.assign(p,{name,question}))
    const project=Shelf.fresh(name,question)
    await Shelf.write(project)
    location.hash=url('papers','',project)
   })
  el('wsForm').elements.namedItem('name').focus()
 }
 async function update(mutate,destination='',options={}){
  if(waiting)return notify('Finishing your previous save…')
  const original=active,start=location.hash
  const proj=structuredClone(active)
  waiting=true
  try{
   mutate(proj)
   await Shelf.write(proj)
   if(start!==location.hash||original!==active)return
   proj.rev++;active=proj
   if(el('modal').open)el('modal').close()
   if(destination&&start!==destination)location.hash=destination
   else if(options.keep){
    const y=window.scrollY
    paint()
    window.scrollTo(0,y)
   }else{paint();focus()}
   if(!options.quiet)notify(options.message||'Saved in this browser')
  }catch(e){error(e.message)}
  finally{waiting=false}
 }
 function remove(id){
  const p=id&&source(id)
  form(p?'Remove this source?':'Delete this project?',`<p>You will remove <strong>${esc((p||active)[p?'title':'name'])}</strong> and its saved work from this browser. You can restore it only from a previous project backup.</p>`,p?'Remove source':'Delete project',async()=>{
   if(p)return update(d=>d.papers=d.papers.filter(q=>q.id!==id),url(),{message:'Source removed'})
   await Shelf.write(active,true)
   location.hash='#projects'
  })
 }
 async function restore(file){
  if(!file)return
  try{const p=await Shelf.restore(file);location.hash=url('papers','',p);notify('Restored as a separate project')}
  catch{notify('Could not restore this file. Check the project backup and available storage.')}
 }
 async function backup(){
  try{await Shelf.backup(active);notify('Backup prepared with notes and any attached PDFs. Keep it private.')}
  catch{notify('Backup failed. Check available memory and try again.')}
 }
 function openPDF(id){
  const blob=URL.createObjectURL(source(id).file)
  window.open(blob,'_blank','noopener,noreferrer')
  setTimeout(()=>URL.revokeObjectURL(blob),120000)
 }
 function lobby(list,unavailable){
  const lesson='#learn/'+data.last
  const panelLinks=p=>tabs.map(([k,ic,name])=>`<a href="${p?url(k,'',p):'#'+(k==='papers'?'research':k)}">${icon(ic)}${name}</a>`).join('')
  el('tabs').innerHTML=`<a href="#projects" aria-current="page">${icon('bag')} Projects</a><a href="${lesson}">${icon('book')} Lessons</a>`
  el('content').innerHTML=`<div class="wsHome">
   <div class="wsLine wsSpread"><div><div class="cap purple">Research workspace</div><h1>Your projects</h1></div>${unavailable?'':create()}</div>
   <p class="lead">Continue with Tor Atlas or start a separate collection of your own.</p>
   ${Visual.banner()}
   <section class="wsFeatured"><div class="wsFeatureTop">
    <div><span class="wsChip">Built-in project</span><h2>Tor Atlas</h2><p>Tor Pluggable Transports: Censorship Resistance, Attacks, and Defenses</p>
    <div class="wsLine"><a class="primary" href="${lesson}">${icon('book')} ${data.done.length?'Resume lessons':'Open lessons'}</a><small>${data.done.length} of ${lessons.length} lessons complete · ${rosters.guides.length} guides</small></div></div>
    <svg class="wsArt" viewBox="0 0 220 140" aria-hidden="true"><g fill="none" stroke="#b09ce7" stroke-width="1.5"><ellipse cx="110" cy="70" rx="100" ry="33" transform="rotate(-25 110 70)"/><ellipse cx="110" cy="70" rx="100" ry="33" transform="rotate(25 110 70)"/><circle cx="110" cy="70" r="52" fill="#ffffff"/></g><image href="mark.svg" x="80" y="35" width="60" height="68"/><circle cx="36" cy="98" r="7" fill="#127366"/><circle cx="178" cy="37" r="6" fill="#683cce"/><circle cx="36" cy="24" r="4" fill="#8f6dd8"/><circle cx="198" cy="112" r="5" fill="#ffa450"/></svg>
   </div><div class="wsQuick">${panelLinks()}</div></section>
   <div class="wsLine wsSpread wsLocal"><h2>My projects</h2>${unavailable?'':`<button onclick="el('restoreProject').click()">${icon('download')} Restore backup</button><input id="restoreProject" hidden type="file" accept=".json,application/json" onchange="Projects.restore(this.files[0]);this.value=''">`}</div>
   ${unavailable?'<p role="alert">This browser cannot open project storage. Check site storage permissions. Tor Atlas lessons are still available.</p>':list.map(p=>`<article class="wsBox"><div class="wsLine wsSpread"><h3><a href="${url('papers','',p)}">${esc(p.name)} →</a></h3><small>${many(p.papers.length,'source')} · ${p.papers.filter(q=>q.verified).length} checked</small></div>${p.question?`<p>${esc(p.question)}</p>`:''}<div class="wsQuick">${panelLinks(p)}</div></article>`).join('')||`<button class="wsNew" onclick="Projects.editProject(true)">${icon('plus')} Start a blank project</button>`}
   <small class="wsLocalNote">${icon('shield')} Projects and files stay in this browser. Back up your work before clearing site data or changing devices.</small>
  </div>`
 }
 async function route(){
  const stamp=++sequence
  active=null
  const [,id,k,record]=location.hash.slice(1).split('/')
  el('tabs').innerHTML=''
  el('content').innerHTML='<small role="status">Opening projects…</small>'
  let list=[],failure=false
  try{list=await Shelf.list()}catch{failure=true}
  if(stamp!==sequence||!['project','projects'].includes(screenPage))return
  active=screenPage==='project'&&list.find(p=>p.id===id)
  if(!active){
   document.title='Projects · Tor Atlas'
   el('frame').className='lobby'
   lobby(list,failure)
   if(screenPage==='project'&&!failure)notify('Project unavailable in this browser. Restore a backup or choose another project.')
  }else{
   view=titleOf(k)?k:'papers';focusId=source(record)?.id||''
   paint()
  }
  focus()
 }
 function paint(){
  const p=focusId&&source(focusId)
  document.title=titleOf(view)+' · '+active.name
  el('tabs').innerHTML=tabs.map(([key,ic,label])=>`<a href="${url(key)}" ${view===key?'aria-current="page"':''}>${icon(ic)}${label}</a>`).join('')
  const html=view==='papers'?(p?reading(p):library()):view==='evidence'?evidence():view==='survey'?desk():viva()
  el('content').innerHTML=`<div class="wsBody"><div class="wsRow"><div class="wsIdentity">${back()}<span>/</span><strong>${esc(active.name)}</strong></div>
  <div class="wsLine">${Visual.link()}${button('Backup','backup()','wsSmall','download')}${button('Settings','settings()','wsSmall','pen')}</div></div>
  ${html}</div>`
 }
 function settings(){
  panel('Manage project',`<h3>${esc(active.name)}</h3><p>This project is stored on this device. A backup includes all attachments, explanations, practice results and notes. Anyone with the file can read it.</p><div class="wsLine">${button('Edit project','editProject()')}${button('Back up project','backup()')}${button('Delete project','remove()','wsDanger')}</div>`)
 }
 function search(){
  if(el('findLocal'))el('findLocal').focus()
  else if(active)location.hash=url()
 }
 function filter(value){
  let count=0
  for(const node of document.querySelectorAll('[data-wspaper]')){
   const p=source(node.dataset.wspaper)
   node.hidden=![p.title,p.by,p.url,p.kind,p.claim,p.guide?.plain].join(' ').toLowerCase().includes(value.toLowerCase().trim())
   if(!node.hidden)count++
  }
  el('wsNoMatches').hidden=count>0
 }
 const add=()=>button('Add paper or link','editPaper()','primary','plus')
 function empty(what){
  return `<section class="wsEmpty">${icon('library')}<h2>No sources yet</h2><p>${what}</p>${add()}</section>`
 }
 function library(){
  const n=active.papers.length,count=active.papers.filter(p=>p.selected).length
  return `<div class="wsLine wsSpread"><h1>Research papers</h1>${n?add():''}</div><p class="lead">${esc(active.question||'Collect sources, read closely and prepare for your viva.')}</p>`+
   (!n?empty('Add a PDF, DOI, paper title or web link. Each source gets its own reading guide, evidence record and practice questions.') :
   `<div class="wsLine wsSpread"><input type="search" id="findLocal" aria-label="Search this project" placeholder="Search this project…" oninput="Projects.filter(this.value)">
    <div class="wsLine">${button(count===n?'Deselect all':'Select all','selectAll('+(count!==n)+')','wsSmall')}<button class="outline" onclick="Projects.exportDialog()" ${count?'':'disabled'}>${icon('download')} Excel (${count})</button></div></div>
    <small class="wsHint">Select sources for the PRISMA workbook. Record screening decisions inside each source.</small>
    <p id="wsNoMatches" hidden>No matching sources.</p>`+active.papers.map(p=>`<article class="wsBox wsPaper" data-wspaper="${p.id}">
    <input type="checkbox" aria-label="Select ${esc(p.title)} for Excel" ${p.selected?'checked':''} onchange="Projects.selectOne('${p.id}',this)">
    <div><div class="wsLine"><span class="wsChip">${esc(p.kind)}</span><small>${esc(p.stage)} · ${p.guide?'Guide saved':'Awaiting explanation'}${p.read?' · Read':''}</small></div>
    <h2>${sourceLink(p)}</h2><small>${esc(p.by||p.url||p.file?.name||'')}</small>
    <div class="wsLine wsActions"><a href="${url('papers',p.id)}">${p.guide?'Read explanation':'Open source notes'} →</a>${button(p.guide?'Ask a question':'Explain this paper',`explain('${p.id}')`,'wsSmall','talk')}${button('Edit',`editPaper('${p.id}')`,'wsSmall')}</div></div></article>`).join(''))
 }
 function selectOne(id,box){
  if(waiting){box.checked=!box.checked;return notify('Finishing your previous save…')}
  const q=el('findLocal').value
  update(d=>d.papers.find(p=>p.id===id).selected=box.checked,'',{keep:true,quiet:true}).then(()=>{
   if(el('findLocal')){el('findLocal').value=q;filter(q)}
  })
 }
 function selectAll(flag){update(d=>d.papers.forEach(p=>p.selected=flag),'',{quiet:true,keep:true})}
 function exportDialog(){
  form('Export Excel',`<p>Export ${many(active.papers.filter(p=>p.selected).length,'record')} with screening decisions, evidence and reading prompts. The selection defines the scope of the PRISMA counts. Only records marked Included count as included reports.</p>
  <p>Source links, extracted findings and guide details are included. Keep this file private.</p>${checkbox('personal','Also include personal notes and the project search log',false)}`,'Export Excel',d=>{
   Shelf.excel(active,!!d.personal);el('modal').close()
  })
 }
 function editPaper(id){
  const old=source(id),p=old||Shelf.blank()
  form(old?'Edit source':'Add paper or link',`
   ${field('url','Source URL or DOI',p.url,'https://… or 10.…')}
   <small>For a DOI, look up the title and abstract on Crossref. Only the DOI is sent.</small>
   <div class="wsLine">${button('Look up DOI','lookupDOI(this)','wsSmall','search')}<small id="lookupStatus" role="status"></small></div>
   ${field('title','Title',p.title,'Optional with a link or PDF')}
   <div class="wsSplit"><label class="wsField">Source type<select name="kind">${pOptions(['Paper','Web source','Report'],p.kind)}</select></label>${field('by','Authors, venue and year',p.by)}</div>
   <label class="wsField">Attach a PDF (optional, up to 40 MB)<input type="file" name="pdf" accept="application/pdf,.pdf"></label>
   ${p.file?checkbox('detach','Remove attached '+esc(p.file.name),false):''}
   <small>PDFs stay in this browser. Use Explain this paper to extract selected pages after saving. For a full-paper walkthrough, attach the PDF in ChatGPT.</small>
   ${field('excerpt','Abstract or passage to explain',p.excerpt,'Copy a section from the original, including its heading or page number.',4)}
   ${old&&p.guide?'<small>Changing the source, PDF or excerpt will reset its guide and practice ratings. Personal evidence stays available for rechecking.</small>':''}
   ${old?'':`<details><summary>Choose from existing Atlas guides</summary><select aria-label="Atlas guide" onchange="Projects.choose(this.value)"><option value="">Select a guide…</option>${rosters.guides.map(k=>`<option value="${k}">${esc(sources[k].title)}</option>`).join('')}</select></details>`}`,old?'Save source':'Add source',async d=>{
    const pdf=d.pdf.size?await Shelf.pdf(d.pdf):d.detach?null:p.file
    const raw=d.url.trim()?d.url.trim():/^(https?:\/\/|10\.\d{4,9}\/)/i.test(d.title.trim())?d.title.trim():''
    const address=Shelf.cleanURL(raw)
    const title=d.title.trim()===raw?'':d.title.trim()
    if(!title&&!address&&!pdf)throw Error('Enter a title, link or DOI, or attach a PDF.')
    const key=Study.match({title:title||pdf?.name,url:address}),s=key&&paperDB[key]
    const entry={...p,title:title||s?.title||pdf?.name||address,url:address||s?.url||'',by:d.by.trim()||s?.authors||'',kind:d.kind,excerpt:d.excerpt.trim(),file:pdf}
    const changed=!old||entry.title!==p.title||entry.url!==p.url||entry.excerpt!==p.excerpt||pdf!==p.file
    if(changed){
     entry.guide=key?Study.fromAtlas(key):null
     entry.practice={};entry.verified=false;entry.read=false
     if(old&&p.guide)entry.notes=Study.archive(p)
    }
    await update(project=>{
     if(old)project.papers[project.papers.findIndex(q=>q.id===id)]=entry
     else project.papers.unshift(entry)
    },url('papers',entry.id),{message:key?'Source saved with matching Atlas guide':'Source saved'})
   })
 }
 function choose(k){
  if(!Object.hasOwn(guides,k))return
  const f=el('wsForm').elements,s=paperDB[k]
  f.title.value=s.title;f.url.value=s.url;f.by.value=s.authors+' · '+s.venue
  f.kind.value=webRecord(s)?'Web source':'Paper'
 }
 async function lookupDOI(button){
  const f=el('wsForm').elements,s=el('lookupStatus')
  const doi=f.url.value.trim().replace(/^https?:\/\/(?:dx\.)?doi.org\//i,'')
  if(!/^10\.\d{4,9}\/\S+$/i.test(doi)){s.textContent='Enter a DOI such as 10.1234/example.';return}
  button.disabled=true;s.textContent='Looking up this DOI…'
  try{
   const r=await fetch('https://api.crossref.org/works/'+encodeURIComponent(doi),{referrerPolicy:'no-referrer',credentials:'omit',signal:AbortSignal.timeout(12000)})
   if(!r.ok)throw Error()
   const m=(await r.json()).message
   if(m.DOI.toLowerCase()!==doi.toLowerCase())throw Error()
   if(!f.title.value)f.title.value=m.title?.[0]||''
   if(!f.by.value)f.by.value=[m.author?.map(a=>a.family||a.name).join(', '),m['container-title']?.[0],m.issued?.['date-parts']?.[0]?.[0]].filter(Boolean).join(' · ')
   if(!f.excerpt.value)f.excerpt.value=(m.abstract||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
   s.textContent=f.excerpt.value?'Check the details before saving.':'Metadata found. Add an abstract for an explanation.'
  }catch{s.textContent='No metadata available. You can still add the DOI and enter details yourself.'}
  finally{button.disabled=false}
 }
 function reading(p){
  return `<a class="wsBack" href="${url()}">← Research papers</a>
   <h1 class="wsTitle">${esc(p.title)}</h1><p>${esc(p.by||p.url||p.file?.name||p.kind)}</p>
   <div class="wsLine">${original(p)}${fileLink(p)}${button('Edit source',`editPaper('${p.id}')`,'outline','pen')}${button(p.read?'Original read':'Mark original as read',`markRead('${p.id}')`,'wsSmall',p.read?'done':'circle')}</div>
   <div class="wsLine wsActions"><a href="${url('evidence',p.id)}">Evidence</a><a href="${url('survey')}">Survey desk</a><a href="${url('viva',p.id)}">Practise aloud</a></div>
   ${p.excerpt?`<details class="fold"><summary>Saved source passage</summary><div><p class="wsText">${esc(p.excerpt)}</p></div></details>`:''}
   <section class="wsFocus"><h2>${p.guide?'Explore this source':'Explain this paper'}</h2><p>${p.guide?'Ask about a confusing section or compare the explanation with the original.':'Use the source text to get a reading guide. A title alone cannot establish findings.'}</p>
   <div class="wsLine">${button(p.guide?'Ask a question':'Explain this paper',`explain('${p.id}')`,'primary','talk')}${p.excerpt?.trim()?button('Picture this passage',`picture('${p.id}')`,'outline','eye'):''}${button('Add explanation',`explain('${p.id}',true)`)}</div></section>
   ${p.guide?`<section class="wsGuide">${Study.guide(p.guide)}</section>`:''}
   <section class="wsBox"><h2>My reading notes</h2><p class="wsText">${esc(p.notes||'Explain the main result in your own words. What still needs checking?')}</p>
    <div class="wsLine">${button('Edit notes',`notes('${p.id}')`)}${button('Record evidence',`extract('${p.id}')`)}</div></section>
   <div class="wsRow"><div class="wsLine"><b>Screening</b> ${esc(p.stage)} ${button('Edit decision',`screen('${p.id}')`,'wsSmall')}</div>${button('Remove source',`remove('${p.id}')`,'wsDanger')}</div>`
 }
 function changePaper(id,fields,opts={}){
  return update(d=>Object.assign(d.papers.find(q=>q.id===id),fields),'',{keep:true,...opts})
 }
 function markRead(id){return changePaper(id,{read:!source(id).read})}
 function screen(id){
  const p=source(id)
  form('Screening decision',`<p>${esc(p.title)}</p><label class="wsField">Decision<select name="stage">${pOptions(statuses,p.stage)}</select></label>
   ${field('study','Study ID',p.study,'Use the same ID for reports on the same study')+field('reason','Reason or comment',p.reason,'Record the reason for an exclusion.',3)}`,'Save decision',d=>changePaper(id,d))
 }
 function notes(id){
  form('My reading notes',field('notes','In my own words',source(id).notes,'',9),'Save notes',d=>changePaper(id,d))
 }
 function picture(id){Visual.open(source(id).excerpt)}
 function explain(id,paste=false){
  const p=source(id),cancel=new AbortController()
  form('Explain this paper',`<h3>${esc(p.title)}</h3>
   <div id="wsAsk" ${paste?'hidden':''}>
    ${field('ask','What is confusing? (optional)','','e.g. What does Figure 3 actually establish?')}
    ${p.file?`<div class="wsAssist"><strong>Read from the attached PDF</strong>
    <div class="wsPages"><label>First page<input type="number" min="1" id="wsFrom" value="1"></label>
    <label>Last page<input type="number" min="1" id="wsTo" value="1"></label>
    <button class="outline" type="button" id="wsExtract">Read pages</button></div>
    <small role="status" id="wsReadStatus">Choose up to five pages. Extracted text is appended below. Check columns, numbers and formulas.</small></div>`:''}
    ${field('passage' ,'Passage to explain',p.excerpt,'Paste the abstract or a section here.',4)}
    <div class="wsAssist"><strong>Ask ChatGPT</strong><p>Review and copy the request, then paste it in ChatGPT. Attach your PDF there if needed. Paste the reply below to fill this project.</p>
    <details><summary>Preview the request</summary><textarea id="wsRequest" readonly aria-label="Request to copy" rows="7"></textarea></details>
    <div class="wsLine"><button type="button" class="outline" id="wsCopy">Copy request</button>${ext('https://chatgpt.com/','Open ChatGPT ↗')}</div>
    <small id="wsCopyState" role="status">No automatic sending. The request includes the question, source details and passage. Remove private details before sharing.</small></div>
    <div class="wsAssist" id="wsLocal"><strong>On this device</strong><small id="wsStatus" role="status">Checking for a built-in model…</small><button type="button" hidden id="wsGenerate" class="outline">Explain excerpt on device</button></div>
   </div>
   ${field('answer','Your explanation or ChatGPT reply','','Paste the JSON response to fill the guide, evidence, viva and survey prompts. Plain text also works as a reading note.',6)}
   <small>AI explanations are unverified. Confirm results and locations against the paper.${p.guide?' Saving a new guide moves the previous one into reading notes and resets practice ratings.':''}</small>`,'Save explanation',d=>{
    const g=Study.parse(d.answer,p,d.answer===generated?'Browser AI · excerpt only':'Personal or imported explanation')
    const notes=p.guide?Study.archive(p):p.notes
    return update(project=>Object.assign(project.papers.find(q=>q.id===id),{guide:g,practice:{},verified:false,notes}),url('papers',id))
   })
  let generated=''
  const f=el('wsForm').elements,out=el('wsRequest'),status=el('wsStatus'),gen=el('wsGenerate'),msg=el('wsCopyState')
  const refresh=()=>out.value=Study.prompt(p,active.question,f.ask.value,f.passage.value)
  refresh();f.ask.oninput=f.passage.oninput=refresh
  el('wsCopy').onclick=async()=>{
   try{await navigator.clipboard.writeText(out.value);msg.textContent='Copied. Paste into ChatGPT, then bring the answer back here.'}
   catch{out.parentElement.open=true;out.select();msg.textContent='Copy the selected request with your keyboard.'}
  }
  el('modal').addEventListener('close',()=>cancel.abort(),{once:true})
  if(paste){f.answer.focus();return}
  if(p.file){
   const read=el('wsExtract'),info=el('wsReadStatus'),from=el('wsFrom'),to=el('wsTo')
   from.oninput=()=>{if(+to.value<+from.value)to.value=from.value}
   read.onclick=async()=>{
    read.disabled=true;info.textContent='Reading on this device…'
    try{
     const passage=await Study.extract(p.file,+from.value,+to.value,cancel.signal)
     f.passage.value=[f.passage.value.trim(),passage].filter(Boolean).join('\n\n')
     refresh();info.textContent='Text added to this request. Check the reading order before using it.'
    }catch(e){info.textContent=/^(Choose|No selectable)/.test(e.message)?e.message:'Could not extract text. Paste a passage manually or attach the PDF in ChatGPT.'}
    finally{read.disabled=false}
   }
  }
  Study.availability().then(state=>{
   gen.hidden=!['available','downloadable','downloading'].includes(state)
   status.textContent=gen.hidden?'This browser does not offer a local model. Use the ChatGPT request above.':state==='available'?'Uses the passage only. Review its output below before saving.':'The first use may download a large model. Use Wi-Fi or choose ChatGPT.'
  })
  gen.onclick=async()=>{
   const say=t=>status.textContent=t
   if(f.answer.value.trim()){say('Save or clear the current reply first.');return}
   gen.disabled=true
   try{
    const reply=await Study.local(p,active.question,f.ask.value,f.passage.value,cancel.signal,say)
    if(cancel.signal.aborted||f.answer.value.trim())return
    generated=reply;f.answer.value=reply;f.answer.focus();say('Check the response before saving.')
   }catch(e){say(e.name==='Error'?e.message:'Local generation unavailable. Try a shorter excerpt or use ChatGPT.')}
   finally{gen.disabled=false}
  }
 }
 function extract(id){
  const p=source(id),g=p.guide||{}
  form('Record evidence',`<strong>${esc(p.title)}</strong><small>Check any suggested text against the original. Include conditions, units and a limitation.</small>
   ${field('claim','Finding',p.claim||g.finding,'What did they observe?',3)}
   ${field('method','Method and context',p.method||g.method,'Who, where, when and how?',3)}
   ${field('limit','Limitation',p.limit||g.limit,'What can’t this establish?',3)}
   ${field('location','Page, table, section or date',p.location||g.locator)}
   ${checkbox('verified','I checked this finding against the original source',p.verified)}`,'Save evidence',d=>{
    if(d.verified&&(!d.claim.trim()||!d.location.trim()))throw Error('Include both a finding and its location to mark it checked.')
    return changePaper(id,{...d,verified:!!d.verified})
   })
 }
 function detail(label,text){
  return text?`<div><strong>${label}</strong><p class="wsText">${esc(text)}</p></div>`:''
 }
 function evidence(){
  const papers=active.papers,p=source(focusId)
  const intro=`<h1>Evidence</h1><p class="lead">Compare what was measured with what you can reasonably conclude.</p>`
  if(!papers.length)return intro+empty('Add a source to create a record for the method, finding, limitation and page reference.')
  return intro+`<div class="wsLine wsSpread"><b>${papers.filter(q=>q.verified).length} of ${papers.length} checked against originals</b>
   ${p?`<a href="${url('evidence')}">Show all sources</a>`:`<a href="${url('survey')}">Compare in survey desk →</a>`}</div>
   <div class="wsGrid">${(p?[p]:papers).map(q=>{
    const g=q.guide||{}
    return `<article class="wsBox"><span class="wsChip ${q.verified?'wsGreen':''}">${q.verified?'Checked by you':q.claim?'Your notes · to check':g.finding?'Guide suggestion · to check':'Awaiting extraction'}</span><h2>${sourceLink(q)}</h2>
    ${detail('Finding',q.claim||g.finding||'No finding recorded. Open the source and identify a specific result.')}
    ${detail('How they know',q.method||g.method)}${detail('Limit',q.limit||g.limit)}${detail('Where to look',q.location||g.locator)}
    <div class="wsLine">${button('Record evidence',`extract('${q.id}')`,'outline','pen')}${original(q)}${fileLink(q)}</div></article>`
   }).join('')}</div>`
 }
 function viva(){
  const top=`<h1>Viva practice</h1><p class="lead">Explain the answer aloud before checking it. Mark difficult questions for another round.</p>`
  if(!active.papers.length)return top+empty('Your first source adds oral questions. Saved explanations and evidence supply the answer cues.')
  const pool=source(focusId)?[source(focusId)]:active.papers
  const cards=pool.flatMap(p=>Study.cards(p).map((c,i)=>({p,c,i,grade:p.practice[i]})))
  const n=cards.filter(x=>x.grade==='review').length
  return top+`<div class="wsLine wsSpread"><select aria-label="Practise a source" onchange="location.hash=this.value"><option value="${url('viva')}">All sources</option>${active.papers.map(q=>`<option value="${url('viva',q.id)}" ${focusId===q.id?'selected':''}>${esc(q.title)}</option>`).join('')}</select><b>${cards.filter(x=>x.grade==='ready').length} of ${cards.length} ready · ${n} to review</b></div>`+
   cards.sort((x,y)=>Number(y.grade==='review')-Number(x.grade==='review')).map(({p,c,i,grade})=>`<article class="wsBox"><small>${sourceLink(p)} · ${grade==='ready'?'Ready':grade==='review'?'Review again':'New'}</small><h2>${esc(c.q)}</h2><details><summary>Check your reasoning</summary><p class="wsText">${esc(c.a)}</p>
    <small>${p.verified?'Evidence checked by you.':'Revisit the original for supporting evidence.'}</small><div class="wsLine wsActions">${button('Review again',`grade('${p.id}',${i},'review')`)}${button('I can explain it',`grade('${p.id}',${i},'ready')`,'primary','done')}</div></details></article>`).join('')
 }
 function grade(id,i,grade){
  return changePaper(id,{practice:{...source(id).practice,[i]:grade}},{message:grade==='ready'?'Marked ready':'Added to the top of your review list'})
 }
 function plan(){
  const p=active
  form('Survey plan',field('question','Research question',p.question,'What do you want to understand?',2)+field('comparison','Compare sources',p.comparison,'Where do your sources agree? What changes if you compare their methods?',4)+field('outline','My outline',p.outline,'Group findings by theme. Attach a source to each claim.',5)+field('next','Open question and next search',p.next,'What evidence could change your interpretation?',3),'Save plan',d=>update(q=>Object.assign(q,d),'',{keep:true}))
 }
 function logSearch(){
  form('Log a search',`<label class="wsField">Date<input name="date" type="date" required></label>${field('venue','Database or source')+field('q','Exact query or search method')}<div class="wsSplit"><label class="wsField">Hits<input name="found" type="number" min="0" required></label><label class="wsField">Retained<input name="kept" type="number" min="0" required></label></div>${field('why','Selection notes')}`,'Save search',d=>{
   if(+d.kept>+d.found||!d.venue.trim()||!d.q.trim())throw Error('Record a source and query. Retained records cannot exceed hits.')
   return update(p=>p.searches.push(d),'',{keep:true})
  })
 }
 function desk(){
  const d=active,papers=d.papers
  return `<div class="wsLine wsSpread"><h1>Survey desk</h1>${button('Edit plan','plan()','primary','pen')}</div>
   <p class="lead">${esc(d.question||'Set your research question, compare sources and build an outline in your own words.')}</p>
   ${d.comparison||d.outline||d.next?`<section class="wsBox">${detail('My comparison',d.comparison)+detail('My outline',d.outline)+detail('Open question',d.next)}</section>`:''}
   ${papers.length?`<section class="wsFocus"><h2>Compare your evidence</h2><p>${papers.length===1?'Add a second source to compare methods, conditions and results.':'Which two sources appear to disagree? Check whether they measured the same outcome, in the same setting.'}</p><a href="${url('evidence')}">Check findings side by side →</a></section>
   ${papers.map(p=>`<details class="fold"><summary>${esc(p.title)}</summary><div><small>${p.verified?'Checked by you':'To verify'} · ${esc(p.stage)}</small>
   ${detail('Finding',p.claim||p.guide?.finding)+detail('Limitation',p.limit||p.guide?.limit)+detail(p.guide?.origin==='Atlas guide'?'Memory example':'Idea to explore',p.guide?.idea)+detail('My notes',p.notes)}
   <div class="wsLine">${sourceLink(p)}${button('Edit notes',`notes('${p.id}')`,'wsSmall','pen')}</div></div></details>`).join('')}`:empty('Your sources, findings and comparison questions will appear here. You can already start your plan.')}
   <section class="wsBox"><div class="wsLine wsSpread"><h2>Search log</h2>${button('Log a search','logSearch()','outline','plus')}</div>
    ${d.searches.map(s=>`<p><b>${esc(s.venue)} · ${esc(s.date)}</b><br>${esc(s.q)}<small>${esc(s.kept)} retained from ${esc(s.found)} results · ${esc(s.why)}</small></p>`).join('')||'<small>Record actual searches for the review workbook.</small>'}</section>`
 }
 return {route,builtinBar,editProject,settings,remove,backup,restore,openPDF,search,filter,selectAll,selectOne,exportDialog,editPaper,choose,lookupDOI,markRead,screen,notes,explain,picture,extract,grade,plan,logSearch}
})()
