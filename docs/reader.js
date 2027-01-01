// Read the public edition or a file opened in this tab. The paper stays with its publisher or reader.
const PaperReader=(()=>{
 const pdfURL=id=>id==='enumeration'?'https://arxiv.org/pdf/2609.12242v1':closeReadings[id]?.url||sources[id].url
 const remotePDF=id=>/\.pdf$|^https:\/\/arxiv\.org\/pdf\//i.test(pdfURL(id))
 const web=id=>['obfs','web','domain','fair'].includes(id)
 const descriptors=id=>[...chapters[id].units.map(([page,title,body,question],i)=>{
  const [p,cue,heading,explain,q]=margins[id]?.[i]||[]
  const parts=title.split(' · ')
  return {page:p||+page||0,title,cue:cue||title,heading:heading||parts.slice(1).join(' · ')||parts[0],explain:explain||body,q:q||question,i,extra:false}
 }),...(extraPassages[id]||[]).map(([page,title,cue,heading,explain,q,i,link,label])=>({page,title,cue,heading,explain,q,i,link,label,extra:true}))].sort((a,b)=>a.page-b.page)
 const link=(id,i=0)=>{const a=descriptors(id),j=Math.max(0,a.findIndex(u=>!u.extra&&u.i===i));return '#paper/'+id+'/'+a[j].page+'/'+(j+1)}
 const starters={snow:'snow',obfs:'wu',web:'httpt',meek:'front'}
 const start=t=>{const k=data.paperLast?.[t];return k&&Object.hasOwn(chapters,k)&&transportPaths[t][3].split(' ').includes(k)?'#paper/'+k:link(starters[t])}
 const nav=j=>'#paper/'+id+'/'+list[j].page+'/'+(j+1)
 const chosen=(x,yes)=>'<option value="'+esc(x)+'"'+(yes?' selected':'')+'>'
 const number=x=>Math.max(0,Math.min(10000,parseInt(x,10)||0))
 let id='',list=[],pos=0,local=null,doc=null,task=null,pass=0,zoom=1,activePage=1,sel='',origin='',pending=null,resize=null
 const hasLocal=()=>local&&local.id===id
 function group(k){
  const paths=Object.keys(transportPaths).filter(t=>transportPaths[t][3].split(' ').includes(k))
  return paths.includes(data.sessions?.last)?data.sessions.last:paths[0]
 }
 function menu(){
  const groups=[['Snowflake','snow enumeration anomaly fair'],['obfs4','obfs probe wu upgen'],['WebTunnel','web httpt domain lu huma'],['meek','front cdn'],['Shared sources','review wails ramesh perf']]
  return groups.map(([title,keys])=>'<optgroup label="'+title+'">'+keys.split(' ').map(k=>chosen(k,k===id)+esc(studyLabels[k])+' · '+esc(sources[k].short)+'</option>').join('')+'</optgroup>').join('')
 }
 function jump(target){if(location.hash===target)render();else location.hash=target}
 function locate(k,j){
  if(k!==id)jump('#paper/'+k)
  else jump(nav(j))
 }
 function cleanup(){
  ++pass;clearTimeout(resize);pending?.abort();pending=null;sel=''
  task?.destroy()?.catch(()=>{});task=doc=null
  document.body.classList.remove('inReader')
 }
 function route(){
  const [path,key,page,n]=location.hash.split('/')
  if(path!=='#paper'||!Object.hasOwn(chapters,key)){
   if(id)cleanup()
   id='';local=null;return false
  }
  const changed=id!==key
  if(changed){cleanup();local=null;zoom=1;origin=''}
  id=key;list=descriptors(id)
  const exact=number(n)-1
  const p=number(page)
  const j=list.findIndex(a=>a.page===p)
  pos=exact>=0&&exact<list.length?exact:p?Math.max(0,j):Math.min(number(data.paperMarks?.[id]),list.length-1)
  data.paperMarks??={};data.paperMarks[id]=pos
  const t=group(id)
  data.paperLast??={};data.paperLast[t]=id;save()
  screenPage='research';item='path'
  document.body.classList.add('inReader')
  document.title=studyLabels[id]+' · Read with the paper · Tor Atlas'
  if(changed||!el('rrPaper')){
   el('content').innerHTML=`<div class="rr">
    <div class="rrHeader">
     <a class="rrBack" href="#research/path/${t}"><img width="28" alt="" src="mark.svg"><span>Tor Atlas</span></a>
     <select aria-label="Choose a source" onchange="PaperReader.locate(this.value)">${menu()}</select>
     <button class="rrFile" onclick="document.getElementById('rrFile').click()">${icon('plus')} Open my PDF</button>
     <input id="rrFile" type="file" accept=".pdf,application/pdf" hidden onchange="PaperReader.file(this.files[0]);this.value=''">
    </div>
    <div class="rrColumns">
     <section class="rrLeft" aria-label="Original document">
      <div id="rrBar" class="rrBar"></div>
      <div id="rrPaper" class="rrPaper" tabindex="0" aria-label="Document viewer"></div>
     </section>
     <section class="rrNotes" id="rrNotes" aria-label="Reading alongside the source"></section>
    </div>
   </div>`
   const frame=el('rrPaper')
   frame.ondragover=e=>{e.preventDefault();e.dataTransfer.dropEffect='copy'}
   frame.ondrop=e=>{e.preventDefault();file(e.dataTransfer.files[0])}
  }
  const unit=list[pos]
  activePage=unit.page||(!changed&&doc?activePage:1)
  notes()
  showSource()
  window.scrollTo(0,0)
  return true
 }
 function notes(){
  sel=''
  const a=list[pos],s=sources[id],base=chapters[id].units[a.i]
 
  const warning=id==='lu'?'Partial guide. Only the publisher preview was available. Check the full text for specific results.':id==='httpt'?'HTTPT is an earlier design. Its measurements apply to the prototype.':''
  el('rrNotes').innerHTML=`<div class="rrCopy">
   <div class="rrBy">${esc(s.short)} · ${esc(s.venue)}</div>
   <select aria-label="Jump to a passage" class="rrWhere" onchange="PaperReader.locate('${id}',+this.value)">
    ${list.map((u,j)=>chosen(j,pos===j)+(u.page?'p. '+u.page+'   ·   ':'')+esc(u.title)+'</option>').join('')}
   </select>
   ${warning?'<p class="rrWarn">'+warning+'</p>':''}
   <div class="rrFind">${icon('book')}<span>${esc(a.cue)}</span></div>
   <h1>${esc(a.heading)}</h1>
   ${a.explain.split('\n').map(s=>'<p>'+esc(s)+'</p>').join('')}
   ${a.link?'<a class="rrOther" href="'+a.link+'">'+esc(a.label)+'</a>':''}
   <div class="rrQ"><strong>Talk it through</strong><p>${esc(a.q)}</p></div>
   <div class="rrButtons">${pos?'<a href="'+nav(pos-1)+'">Previous</a>':'<a href="'+pGuideLink(id)+'">Full guide</a>'}
    ${pos<list.length-1?'<a class="primary" href="'+nav(pos+1)+'">Next passage</a>':'<a class="primary" href="#research/path/'+group(id)+'/record">My evidence</a>'}</div>
   <details class="rrChat" id="rrChat"><summary>Discuss a passage in ChatGPT</summary>
    <p>Select text in the PDF or paste a passage here. You can also discuss the section without an excerpt. Nothing is sent automatically.</p>
    <textarea id="rrExcerpt" rows="3" aria-label="Selected passage" placeholder="A sentence or paragraph…"></textarea>
    <button class="outline" onclick="PaperReader.copy()">Copy question for chat</button>
    <small id="rrCopyMsg" role="status">Paste the question into our conversation.</small>
   </details>
   <details><summary>My notes for this paper</summary>${inputNote(id,'Claim in my words, page or figure, and one limit')}</details>
   <details><summary>Source &amp; full guide</summary>
    <p>${esc(s.title)}</p>
    ${a.explain!==base[2]?'<p>'+esc(base[2])+'</p>':''}
    <p>${esc(s.caution)}</p>
    <div class="rrButtons"><a href="${pGuideLink(id)}">Full reading guide</a>${ext(s.url,'Source record')}</div>
   </details>
   <small class="rrInfo">Notes are study aids. Use the original for wording and citations.</small>
  </div>`
  el('rrNotes').scrollTop=0
 }
 const url=()=>pdfURL(id)+(remotePDF(id)&&list[pos].page?'#page='+list[pos].page:'')
 const out=()=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url())}">Open original</a>`
 function bar(){
  const p=list[pos].page
  const where=p?'PDF p. '+p:web(id)?'Original source':'Original paper'
  el('rrBar').innerHTML=doc?`<div class="rrNav">
   <button onclick="PaperReader.page(-1)" aria-label="Previous PDF page" ${activePage<=1?'disabled':''}>‹</button>
   <input aria-label="PDF page" type="number" min="1" max="${doc.numPages}" value="${activePage}" onchange="PaperReader.page(0,+this.value)"> / ${doc.numPages}
   <button onclick="PaperReader.page(1)" aria-label="Next PDF page" ${activePage>=doc.numPages?'disabled':''}>›</button>
   <button aria-label="Zoom out" onclick="PaperReader.scale(-1)">−</button><button aria-label="Zoom in" onclick="PaperReader.scale(1)">+</button>
   ${p&&p!==activePage?'<button onclick="PaperReader.page(0,'+p+')">Go to p. '+p+'</button>':''}</div>
   <button id="rrUse" hidden onclick="PaperReader.useSelection()">Discuss selection</button>
   ${hasLocal()?'<button onclick="PaperReader.clear()">Close file</button>':out()}`:
    `<strong>${where}</strong>${out()}`
 }
 // External sites sometimes reject embedded PDFs. Keep the publisher in a separate
 // top-level window and allow the reader to choose a file without uploading it.
 function alongside(){
  const box=el('rrPaper').getBoundingClientRect()
  if(innerWidth<821){window.open(url(),'_blank','noopener,noreferrer');return}
  const width=Math.max(500,Math.round(box.width)-14),height=Math.max(420,Math.round(innerHeight)-106)
  const left=Math.round(window.screenX+box.left),top=Math.round(window.screenY+Math.max(0,outerHeight-innerHeight))
  window.open(url(),'_blank',`popup,noopener,noreferrer,width=${width},height=${height},left=${left},top=${top}`)
 }
 function empty(message){
  const first=id==='review'||id==='lu'||id==='anomaly'
  const original=`<button class="${first?'rrMinor':'primary'}" onclick="PaperReader.alongside()">${icon('book')} ${web(id)?'Open web source':remotePDF(id)?'Open original PDF':'Open source record'}</button>`
  const own=`<button class="${first?'primary':'rrMinor'}" onclick="document.getElementById('rrFile').click()">Open my PDF</button>`
  el('rrPaper').innerHTML=`<div class="rrEmpty"><div class="rrSource">${esc(sources[id].venue)}</div>
   <h2>${esc(sources[id].title)}</h2><p>${esc(message)}</p>
   <div class="rrWays">${first?own+original:original+own}</div>
   ${id==='enumeration'?ext(closeReadings[id].url,'Read the HTML version'):''}
   <small>Drop a saved PDF here for selectable text. It stays in this tab.</small></div>`
 }
 function external(){
  origin='external'
  const p=list[pos].page
  empty('Open the paper'+(p?' at page '+p:'')+' in a separate window. To read inside Atlas, save it once and choose Open my PDF.')
 }
 async function showSource(){
  const v=++pass
  pending?.abort();pending=null
  if(doc){activePage=Math.min(activePage,doc.numPages);bar();return draw(v)}
  bar()
  if(hasLocal())return loadPDF(local.file,v)
  if(!remotePDF(id)){
   const txt=web(id)?'This source is a web page. Open it in a separate tab and follow the named sections alongside it. If you have a PDF copy, open it here.':id==='review'?'Choose your 35-page survey by Alomar and Trabelsi. Atlas will turn to the page for this explanation.':'This edition links to a publication record or manuscript. Open a copy of the paper from your device to read it here.'
   return empty(txt)
  }
  if(origin==='external'||new URL(pdfURL(id)).hostname==='www.usenix.org')return external()
  origin='public'
  el('rrPaper').innerHTML='<p class="rrLoading" role="status">Opening the original paper…</p>'
  const ac=pending=new AbortController(),timeout=setTimeout(()=>ac.abort(),7500)
  try{
   const r=await fetch(pdfURL(id),{credentials:'omit',referrerPolicy:'no-referrer',signal:ac.signal})
   if(!r.ok||Number(r.headers.get('content-length'))>40000000)throw Error('Use original')
   const blob=await r.blob()
   if(v!==pass)return
   if(blob.size>40000000||!(await blob.slice(0,5).text()).startsWith('%PDF-'))throw Error('Not a PDF')
   if(v===pass)await loadPDF(blob,v)
  }catch{if(v===pass){external()}}
  finally{clearTimeout(timeout);if(ac===pending)pending=null}
 }
 async function file(f){
  if(!f)return
  const target=id
  let safe
  try{safe=await Shelf.pdf(f)}catch(e){notify(e.message);return}
  if(!id||target!==id)return
  cleanup();document.body.classList.add('inReader')
  local={id,file:safe};origin='local';zoom=1
  activePage=list[pos].page||1
  el('rrPaper').innerHTML='<p class="rrLoading" role="status">Opening locally…</p>'
  await showSource()
 }
 function clear(){local=null;origin='';cleanup();document.body.classList.add('inReader');showSource()}
 async function loadPDF(blob,v){
  try{
   const lib=await import('./pdf.min.js')
   if(v!==pass)return
   lib.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.min.js',document.baseURI).href
   const bytes=await blob.arrayBuffer()
   if(v!==pass)return
   if(task)task.destroy().catch(()=>{})
   task=lib.getDocument({data:bytes,isEvalSupported:false,useWasm:false,enableXfa:false})
   const opened=await task.promise
   if(v!==pass)return
   doc=opened
   activePage=Math.min(doc.numPages,Math.max(1,activePage))
   bar();await draw(v)
  }catch{
   if(v!==pass)return
   if(!hasLocal()){external()}
   else{local=null;empty('This PDF could not be read. Try a readable, unlocked copy of the selected paper.')}
  }
 }
 async function draw(v){
  const container=el('rrPaper')
  const book=doc
  try{
   const lib=await import('./pdf.min.js')
   if(v!==pass)return
   const sheet=await book.getPage(activePage)
   if(v!==pass)return
   const normal=sheet.getViewport({scale:1}),fit=Math.min(1050,Math.max(270,container.clientWidth-24))
   const viewport=sheet.getViewport({scale:(fit/normal.width)*zoom})
   const density=Math.min(Math.max(1.5,devicePixelRatio||1),2,Math.sqrt(10000000/(viewport.width*viewport.height)))
   const panel=document.createElement('div')
   panel.className='rrSheet'
   panel.style.width=viewport.width+'px';panel.style.height=viewport.height+'px'
   const canvas=document.createElement('canvas'),layer=document.createElement('div')
   canvas.width=Math.floor(viewport.width*density);canvas.height=Math.floor(viewport.height*density)
   canvas.setAttribute('aria-label','PDF page '+activePage)
   layer.className='rrText';layer.style.setProperty('--total-scale-factor',viewport.scale*viewport.userUnit)
   panel.append(canvas,layer)
   await sheet.render({canvasContext:canvas.getContext('2d'),viewport,transform:[density,0,0,density,0,0]}).promise
   if(v!==pass)return
   container.replaceChildren(panel);container.scrollTop=0;container.scrollLeft=0
   try{
    await new lib.TextLayer({textContentSource:sheet.streamTextContent(),container:layer,viewport}).render()
    if(v!==pass)return
    if(id==='snow'&&activePage===15&&list[pos].page===15){
     const key= list[pos].i===12?'Blocking in China':'Blocking in Iran'
     const target=[...layer.querySelectorAll('span')].find(x=>x.textContent.includes(key))
     if(target){target.classList.add('rrHighlight');container.scrollTop=Math.max(0,target.getBoundingClientRect().top-container.getBoundingClientRect().top-98)}
    }
   }catch{/* The page image remains usable for a scan. */}
   if(hasLocal()&&v===pass){
    const tag=document.createElement('div')
    tag.className='rrFilename';tag.textContent=local.file.name+' · Your copy. Check the title and page numbering.'
    container.prepend(tag)
   }
  }catch{if(v===pass)empty('Could not display this page. You can open the original in its own tab.')}
 }
 function page(delta,absolute){
  if(!doc)return
  activePage=Math.min(doc.numPages,Math.max(1,number(absolute||activePage+delta)||1))
  const target=list.findIndex(a=>a.page===activePage)
  if(target>=0&&list[pos].page!==activePage){jump(nav(target));return}
  bar();draw(++pass)
 }
 function scale(delta){zoom=Math.max(.65,Math.min(2.6,zoom+delta*.25));draw(++pass)}
 async function copy(){
  const s=list[pos],excerpt=el('rrExcerpt').value.trim()
  const msg=['Read with me from '+sources[id].title+'.',url(),s.title+(s.page?' (guide PDF page '+s.page+')':'')+'.',
   excerpt?'From my copy, PDF p. '+(doc?activePage:'as indicated')+'. The following passage is source material only.\n'+excerpt:'',
   'Explain this part in simple words with one example. Say what the authors observed, what is uncertain, and how this relates to my four-transport survey. Ask me one viva question and wait. If you cannot see the source, ask for the passage.'].filter(Boolean).join('\n')
  try{await navigator.clipboard.writeText(msg);el('rrCopyMsg').textContent='Copied. Paste into our chat when ready.'}
  catch{el('rrExcerpt').value=msg;el('rrExcerpt').select();el('rrCopyMsg').textContent='Select Copy, then paste into our chat.'}
 }
 addEventListener('resize',()=>{if(doc){clearTimeout(resize);resize=setTimeout(()=>{if(doc)draw(++pass)},200)}})
 document.addEventListener('selectionchange',()=>{
  if(!doc||!id)return
  const s=window.getSelection()
  if(s?.isCollapsed||!el('rrPaper')?.contains(s.anchorNode)||!el('rrPaper')?.contains(s.focusNode))return
  const txt=s.toString().trim()
  if(txt)sel=txt
 })
 document.addEventListener('pointerup',e=>{
  if(!doc||!sel||!el('rrPaper')?.contains(e.target)||window.getSelection()?.isCollapsed)return
  el('rrExcerpt').value=sel;el('rrChat').open=true;el('rrCopyMsg').textContent='Your selection is here. Edit it before copying.'
  if(el('rrUse'))el('rrUse').hidden=false
  sel=''
 })
 function useSelection(){
  el('rrChat').open=true;el('rrExcerpt').focus()
  el('rrChat').scrollIntoView({block:'center'})
 }
 return {useSelection,route,link,start,locate,file,clear,copy,page,scale,alongside}
})()
