// A scratch space in this tab only. Passage text is never put into a link or project database.
const Visual=(()=>{
 let pending='',back='#projects',work=null,job=null,mode='unavailable',draft='',saved=null
 const samples=[
  ['Snowflake connection',SnowConnection.demo],
  ['Snowflake basics','Snowflake uses temporary volunteer proxies to connect users to a Tor bridge. If one proxy disappears, the client can try to find another.'],
  ['Bridge blocking','Even if obfs4 hides the contents, a censor can block traffic to a known bridge address.'],
  ['False alarms','A detector with a 3% false positive rate can interfere with ordinary connections.'],
  ['Privacy','Differential privacy bounds how much the chance of a result can change when one person is added to the data.'],
  ['Plants','Photosynthesis uses sunlight to make sugars from water and carbon dioxide.']
 ]
 const link=()=>`<a class="wsBack" href="#visual" onclick="Visual.origin()">${icon('eye')} Visual explainer</a>`
 function banner(){
  return `<a class="vxBanner" href="#visual" onclick="Visual.origin()">${Pictures.draw('book')}<span><b>Visual explainer</b><small>Turn a passage into a diagram. Explore each part in simple words.</small></span><i aria-hidden="true">→</i></a>`
 }
 function origin(){
  back=location.hash||'#projects'
  const selected=window.getSelection()?.toString().trim()
  if(selected&&el('content').contains(window.getSelection()?.anchorNode))pending=selected
 }
 function open(text){origin();pending=text;location.hash='visual'}
 function cancel(){
  job?.abort();job=null
  if(el('pgStatus')){el('pgStatus').textContent='';cloudState()}
 }
 function leave(){
  cancel()
  draft=el('vxInput')?.value||''
  saved=work?.source===draft.trim()&&!work?.demo?work:null
  work=null
 }
 function mount(){
  const returning=AtlasAI.takeReturn()
  if(returning?.source)pending=returning.source
  mode='checking'
  document.title='Visual explainer · Tor Atlas'
  el('frame').className='vxFrame'
  el('rail').hidden=el('searchBtn').hidden=true
  el('tabs').innerHTML=`<a href="#projects">${icon('bag')} Projects</a><a href="#learn/${data.last}">${icon('book')} Lessons</a><a href="#visual" aria-current="page">${icon('eye')} Visual explainer</a>`
  el('content').innerHTML=`<div class="vxPage">
   ${back!=='#projects'?`<a class="wsBack vxBack" href="${esc(back)}">← Back to ${back.startsWith('#project/')?'project':'Tor Atlas'}</a>`:''}
   <div class="cap purple">Visual explainer</div><h1>Explain it simply</h1>
   <p class="lead">Paste a passage, follow the diagram and check each part against the original.</p>
   <div class="vxLayout"><div class="vxLeft">
   <form id="vxForm" class="vxBox">
    <div class="vxLine"><label for="vxInput">Your text</label><button type="button" class="vxClear" id="vxClear">Clear</button></div>
    <textarea id="vxInput" rows="6" placeholder="Paste a sentence or a paragraph here…" aria-describedby="vxHint"></textarea>
    <div class="vxLine"><small id="vxHint">Up to 15,000 characters.</small><small id="vxCount"></small></div>
    <button class="primary vxRun" type="submit">${icon('eye')} Explain visually</button>
    <small role="alert" id="vxError"></small>
    <div class="vxSamples"><small>Try an example</small>${samples.map(([name],i)=>`<button type="button" data-sample="${i}">${name}</button>`).join('')}</div>
   </form>
   <small class="vxSafe">${icon('shield')} Local by default. Only send text to a service if you’re comfortable sharing it.</small>
   <div id="vxAssist"></div>
   </div><div class="vxRight" id="vxResult" tabindex="-1"></div></div></div>`
  const area=el('vxInput')
  area.value=pending||draft
  el('vxForm').onsubmit=e=>{e.preventDefault();run()}
  el('vxClear').onclick=()=>{area.value='';saved=null;draft='';change();area.focus()}
  area.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run()}})
  area.oninput=change
  for(const b of document.querySelectorAll('[data-sample]'))b.onclick=()=>{area.value=samples[+b.dataset.sample][1];change();run(true)}
  el('content').focus({preventScroll:true});window.scrollTo(0,0)
  const resume=!pending&&saved
  const imported=!!pending
  pending=''
  change()
  if(resume){work=resume;show();assist()}
  else if(imported)run(!!returning,false)
  if(returning){
   if(!el('pgCloud'))el('vxError').textContent=returning.message||'Sign-in expired. Start again with your passage.'
   else{
    goAI()
    if(returning.message)el('pgStatus').textContent=returning.message
    else cloud('return',returning)
   }
  }
  Study.availability().then(v=>{
   if(el('vxInput')!==area)return
   mode=v;modelState()
   if(v==='available'&&work?.auto)generate()
  })
 }
 function change(){
  const t=el('vxInput').value.trim()
  el('vxCount').textContent=t.length?t.length.toLocaleString()+' chars':''
  el('vxClear').disabled=!t&&!el('vxInput').value
  el('vxError').textContent=''
  if(work&&!work.demo&&work.source===t)return
  cancel();work=null;el('vxAssist').innerHTML=''
  if(!t){run(true,false,true);return}
  el('vxResult').innerHTML=`<div class="vxReady">${Pictures.draw('note')}<h2>Ready for a picture?</h2><p>Choose <b>Explain visually</b> to explore your text. You can also press Ctrl or ⌘ and Enter.</p></div>`
 }
 function run(sample=false,move=true,demo=false){
  const area=el('vxInput'),source=demo?samples[0][1]:area.value.trim()
  if(!source||source.length>15000){
   el('vxError').textContent=source?'Choose a shorter part, up to 15,000 characters.':'Add a sentence or choose an example below.'
   area.focus();return
  }
  cancel()
  if(!demo)area.scrollTop=0
  if(!demo&&work&&!work.demo&&work.source===source&&completed()){
   work.key='generated';show();modelState();if(move)focusResult();return
  }
  const {lines,matches}=TextMap.choices(Passage.clean(source))
  const local=Passage.local(source,lines)
  const parts=Passage.limit(local.parts.map(p=>p.text))
  const whole=local.snow||lines.length>1||source.length>260
  const auto=!sample&&!local.snow
  work={source,lines,matches,demo,parts,local,generated:null,custom:null,key:whole?'whole':matches.length?'c0':'s0',real:false,auto:auto&&mode==='checking'}
  show();assist()
  if(auto&&mode==='available')generate()
  if(move)focusResult()
 }
 function focusResult(){
  const target=el('vxResult')
  target.focus({preventScroll:true})
  if(matchMedia('(max-width: 860px)').matches||target.getBoundingClientRect().top<0)target.scrollIntoView({block:'start'})
 }
 function current(){
  const {key,matches,custom,lines}=work
  if(key==='ai')return {story:custom.story,kind:custom.kind,line:work.source}
  const index=Number(key.slice(1))
  if(key.startsWith('c')){
   const {story,term,at}=matches[index]
   return {story,kind:'Concept story',line:lines[at],term}
  }
  return {story:TextMap.make(lines[index]),kind:'Sentence map',line:lines[index],mapped:true}
 }
 function choose(){
  const {matches,lines,custom,key}=work
  if(work.demo)return ''
  const opt=(id,name)=>`<option value="${id}" ${key===id?'selected':''}>${esc(name)}</option>`
  return `<div class="vxChoose"><label for="vxPick">Explore</label><select id="vxPick">
   ${work.generated?opt('generated',work.generated.parts.length<work.parts.length?'AI · First '+work.generated.parts.length+' parts':'AI · Full passage'):''}
   ${opt('whole',work.local.snow?'Snowflake connection · Full passage':'Full passage · Local map')}
   ${custom?opt('ai','Picture story · '+custom.kind):''}
   ${matches.length?`<optgroup label="Picture stories">${matches.map(({story},i)=>opt('c'+i,story.title)).join('')}</optgroup>`:''}
   <optgroup label="Read sentence by sentence">${lines.map((s,i)=>opt('s'+i,(i+1)+'. '+TextMap.clip(s,64))).join('')}</optgroup>
   </select></div>`
 }
 function panels(story){
  const steps=story.steps.map(({icon:pic,label,meaning},i)=>{
   const art=i===1&&story.percent!==undefined?`<span class="vxHundred" aria-hidden="true">${Array.from({length:100},(_,j)=>j<story.percent?'<i></i>':'<b></b>').join('')}</span>`:Pictures.draw(pic)
   return `<div class="vxStep"><span class="vxNum">${i+1}</span>${art}<span class="vxLabel">${esc(work.real?meaning:label)}</span></div>`
  })
  return steps.join('<span aria-hidden="true" class="vxArrow">→</span>')
 }
 function switchMap(){
  if(el('vxPick'))el('vxPick').onchange=e=>{
   work.auto=false;cancel();modelState();work.key=e.target.value;work.real=false;show();el('vxPick').focus({preventScroll:true})
  }
  if(el('pgGo'))el('pgGo').onclick=goAI
 }
 function goAI(){
  el('vxAssist').scrollIntoView({block:'center'})
  el('pgCloud').focus({preventScroll:true})
 }
 function full(item){
  const output=el('vxResult')
  output.innerHTML=`<section class="vxBox vxStory pgStory">
   <div class="vxLine"><span class="cap">${work.demo?'Preview · Snowflake':esc(item.kind)}</span>
    <button id="vxCopy" class="wsSmall">${icon('notes')} Copy notes</button></div>
   ${choose()}
   ${item.ai&&item.parts.length<work.parts.length?`<p class="pgProgress">Overview of the passage · ${item.parts.length} of ${work.parts.length} detailed explanations ready. <button id="pgGo" class="wsSmall">View progress</button></p>`:''}
   ${!work.demo&&!item.ai?'<button id="pgGo" class="wsSmall">Explain with AI →</button>':''}
   ${Passage.render(item,work.source)}
   </section>`
  switchMap();Passage.bind(output,item)
  el('vxCopy').onclick=async()=>{
   const notes=Passage.notes(item)
   try{await navigator.clipboard.writeText(notes);notify('Study notes copied')}
   catch{panel('Copy study notes',`<textarea id="vxManual" rows="10" readonly aria-label="Study notes">${esc(notes)}</textarea>`);el('vxManual').select()}
  }
 }
 function show(){
  if(work.key==='whole'||work.key==='generated')return full(work.key==='whole'?work.local:work.generated)
  const {story,kind,line,term,mapped}=current()
  const note=term?`Matched words · <b>${esc(TextMap.clip(term,64))}</b>. Check the paper for the exact claim.`:mapped?'This map breaks down one sentence. For a tailored explanation, use the whole passage option.':'AI can make mistakes. Check this explanation against your source.'
  const glossary=TextMap.termsIn(line).slice(0,8)
  const output=el('vxResult')
  output.innerHTML=`<section class="vxBox vxStory">
   <div class="vxLine"><span class="cap">${work.demo?'Preview · Snowflake':kind}</span>
   <button id="vxCopy" class="wsSmall">${icon('notes')} Copy notes</button></div>
   ${choose()}
   <button id="pgGo" class="wsSmall">Explain with AI →</button>
   <h2>${esc(story.title)}</h2>
   <p class="vxSimple">${esc(story.simple)}</p>
   <div class="vxFlip" aria-label="Picture captions" role="group">
   <button aria-pressed="${!work.real}">${mapped?'Small parts':'Picture story'}</button>
   <button aria-pressed="${work.real}">${mapped?'Closer look':'Real meaning'}</button></div>
   <div id="vxPictures" aria-live="polite">${panels(story)}</div>
   <div class="vxExample">${icon('key')}<div><b>${mapped&&story.percent===undefined?'Reading example':'Everyday example'}</b><p>${esc(story.example)}</p></div></div>
   <details class="vxTest"><summary>Can you explain it? <strong>${esc(story.question)}</strong></summary><p>${esc(story.answer)}</p></details>
   ${work.demo?'<small>Try the Snowflake example or add your own text.</small>':`<small>${note}</small>
    <details class="vxSource"><summary>Original ${work.key==='ai'?'passage':'sentence'}${glossary.length?' & glossary':''}</summary>
    <p>${esc(line)}</p>${glossary.map(([name,d])=>`<p><b>${esc(name)}</b> · ${esc(d)}</p>`).join('')}</details>`}
   </section>`
  switchMap()
  const buttons=output.querySelectorAll('.vxFlip button')
  buttons.forEach((b,i)=>b.onclick=()=>{
   work.real=!!i
   buttons.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===b)))
   el('vxPictures').innerHTML=panels(story)
  })
  el('vxCopy').onclick=async()=>{
   const notes=[story.title+' · '+kind,story.simple,...story.steps.map((s,i)=>`${i+1}. ${s.label} — ${s.meaning}`),story.example,story.question,story.answer,'Source text',line].join('\n\n')
   try{await navigator.clipboard.writeText(notes);notify('Study notes copied')}
   catch{panel('Copy study notes',`<textarea id="vxManual" rows="10" readonly aria-label="Study notes">${esc(notes)}</textarea>`);el('vxManual').select()}
  }
 }
 function parse(raw){
  const txt=raw.trim().replace(/^\x60{3}(?:json)?\s*/i,'').replace(/\s*\x60{3}$/,'')
  if(txt.length>16000)throw Error()
  const x=JSON.parse(txt)
  const str=(s,max=950)=>{
   if(typeof s!=='string'||!s.trim()||s.length>max)throw Error()
   return s.trim()
  }
  if(!Array.isArray(x.steps)||x.steps.length!==3)throw Error()
  const steps=x.steps.map(s=>({icon:Pictures.icons.includes(s.icon)?s.icon:'book',label:str(s.label,180),meaning:str(s.meaning,500)}))
  return {title:str(x.title,180),simple:str(x.simple),example:str(x.example),steps,question:str(x.question),answer:str(x.answer)}
 }
 function assist(){
  el('vxAssist').innerHTML=work.demo?'':`<section class="vxAssist">
   <h3>Explain with AI</h3>
   <p>Get a custom diagram and a worked example. Read a simple explanation for ${work.parts.length===1?'this passage':'each of the '+work.parts.length+' parts'}.</p>
   <div class="pgCloudBox"><b>OpenRouter · Free models</b>
    <small id="pgIntro">Sign in using a new tab. Check the limit and expiry before approving. This page asks for one hour and a $0.01 key limit. Only free models are requested.</small>
    <small id="pgPlan"></small>
    <button id="pgCloud" class="primary" type="button">Connect OpenRouter</button>
    <button id="pgStop" class="wsSmall" hidden>Cancel</button>
    <small id="pgStatus" role="status"></small>
    <details id="pgAlternate"><summary>Trouble with the new tab?</summary>
     <p>As an alternative, this tab can temporarily keep your passage and sign-in details in session storage while you sign in. They’re cleared on return. A reload will lose any earlier results.</p>
     <button id="pgSame" type="button" class="outline">Sign in here instead</button>
    </details>
    <small>Sending or resuming shares text with OpenRouter and its model providers. Sign-in alone sends no text. Check their <a href="https://openrouter.ai/docs/guides/privacy/data-collection" rel="noopener noreferrer" target="_blank">data policies ↗</a>. Don’t send private material.</small>
    <button id="pgEnd" class="wsSmall" hidden>Disconnect</button>
    <details><summary>About this connection</summary><p>Sign-in issues an app key. Atlas keeps it in memory only. Disconnecting or reloading forgets it on this page. You can also <a href="https://openrouter.ai/settings/keys" rel="noopener noreferrer" target="_blank">revoke it at OpenRouter ↗</a>. No key is needed for local maps or the ChatGPT copy option.</p></details>
   </div>
   <b>On this device</b>
   <small id="vxState" role="status"></small>
   <button id="vxGenerate" class="outline" hidden></button>
   <details id="vxChat"><summary>Use ChatGPT instead</summary>
   <p>Copy the request and paste it into ChatGPT. Only share text you’re comfortable sending there.</p>
   <details id="vxView"><summary>Review request</summary><textarea rows="6" aria-label="Request" readonly id="vxPrompt"></textarea></details>
   <div class="wsLine"><button class="outline" id="vxRequest">Copy request</button><a href="https://chatgpt.com/" rel="noopener noreferrer" target="_blank">ChatGPT ↗</a></div>
   <small id="vxCopied" role="status"></small>
   <label for="vxReply">Paste the JSON reply</label><textarea rows="4" id="vxReply" placeholder="Paste the full reply here…"></textarea>
   <button id="vxApply" class="primary">Show my pictures</button><small id="vxInvalid" role="alert"></small>
   </details></section>`
  if(work.demo)return
  el('vxGenerate').onclick=generate
  cloudState()
  el('pgCloud').onclick=()=>cloud(el('pgCloud').dataset.action)
  el('pgSame').onclick=()=>cloud('same')
  el('pgStop').onclick=()=>{cancel();modelState();el('pgStatus').textContent='Stopped. '+(completed()?'Completed parts are still available here. ':'')+'A request already sent cannot be recalled.'}
  el('pgEnd').onclick=()=>{cancel();AtlasAI.forget();cloudState();el('pgStatus').textContent='Disconnected on this page.'}
  el('vxPrompt').value=Passage.prompt(work.parts)
  el('vxRequest').onclick=async()=>{
   const p=el('vxPrompt'),msg=el('vxCopied')
   try{await navigator.clipboard.writeText(p.value);msg.textContent='Copied. Paste into ChatGPT, then bring the reply back here.'}
   catch{el('vxView').open=true;p.select();msg.textContent='Copy the selected request with your keyboard.'}
  }
  el('vxApply').onclick=()=>{
   try{accept(el('vxReply').value,'Pasted explanation')}
   catch{el('vxInvalid').textContent='Use the complete JSON reply with every numbered part. Try copying the request again.';return}
   el('vxInvalid').textContent='';el('vxChat').open=false
   modelState();focusResult()
  }
  modelState()
 }
 function modelState(){
  const button=el('vxGenerate'),msg=el('vxState')
  if(!button)return
  button.disabled=!!job
  button.hidden=!['available','downloadable','downloading'].includes(mode)
  button.textContent=mode==='available'?'Explain on this device':'Download model & explain'
  msg.textContent=mode==='checking'?'Checking this browser…':button.hidden?
   'No built-in model here. You can use the copy option below.':
   mode==='available'?'A built-in model can read this text on your device.':'Optional large download. Use Wi-Fi or choose ChatGPT below.'
 }
 function accept(raw,kind){
  let guide
  try{guide=Passage.parse(raw,work.parts,kind)}
  catch{const old=parse(raw);cancel();custom(old,kind);return}
  cancel();received(guide)
 }
 function received(guide){
  work.auto=false;work.generated=guide;work.real=false;work.key='generated';show()
 }
 function completed(){return work?.batches?.reduce((n,g)=>n+g.parts.length,0)||0}
 function cloudState(){
  if(!el('pgCloud')||!work)return
  const ready=AtlasAI.ready(),sent=completed(),total=work.parts.length,partial=sent>0&&sent<total
  const remaining=Math.ceil((total-(partial?sent:0))/AtlasAI.batchSize)
  const button=el('pgCloud')
  button.dataset.action=ready?'send':'login'
  button.textContent=!ready?'Connect OpenRouter':partial?'Resume from part '+(sent+1):'Send passage & explain'
  button.disabled=!!job
  el('pgStop').hidden=!job
  el('pgEnd').hidden=!ready||!!job
  el('pgIntro').hidden=ready
  el('pgAlternate').hidden=ready||!!job
  el('pgPlan').textContent=partial?
   sent+' of '+total+' parts ready in this tab. '+remaining+' more free request'+(remaining===1?'':'s')+' to finish.':
   remaining>1?'The first request reads the whole passage for context. Details come in '+remaining+' free requests, up to three parts each. You can pause and resume here.':
   'One free request. You can cancel while it runs.'
 }
 async function batches(signal,report){
  const w=work,total=w.parts.length,size=AtlasAI.batchSize
  if(!w.batches||completed()===total)w.batches=[]
  for(let i=completed();i<total;i+=size){
   if(signal.aborted||w!==work)return
   const end=Math.min(i+size,total)
   const label=(end===i+1?'Part '+end:'Parts '+(i+1)+'–'+end)+' of '+total+' · '
   const guide=await AtlasAI.explain(w.parts.slice(i,end),signal,t=>report(label+t),i===0?w.parts.slice(end):[])
   if(signal.aborted||w!==work)return
   w.batches.push(guide)
   const parts=w.batches.flatMap(g=>g.parts)
   const kind=w.batches.length===1?guide.kind:'OpenRouter · Free models'
   received({...w.batches[0],parts,kind})
  }
  report('Ready. Check the notes against your passage.')
  focusResult()
 }
 async function cloud(action,returning){
  if(!work||job)return
  work.auto=false
  const c=job=new AbortController(),msg=el('pgStatus'),btn=el('vxGenerate')
  const report=t=>{if(!c.signal.aborted)msg.textContent=t}
  cloudState();btn.disabled=true
  try{
   if(action==='send'){
    await batches(c.signal,report)
   }else{
    if(action==='return')await AtlasAI.exchange(returning,c.signal,report)
    else await AtlasAI.login(c.signal,report,action==='same'?work.source:undefined)
    if(AtlasAI.ready())report('Connected. Check the passage, then choose '+(completed()&&completed()<work.parts.length?'Resume.':'Send passage & explain.'))
   }
  }catch(e){report(e instanceof TypeError?'Could not connect. Try again or use the ChatGPT option.':e.message)}
  finally{if(job===c){job=null;btn.disabled=false;cloudState()}}
 }
 function custom(story,kind){
  work.custom={story,kind};work.auto=false;work.key='ai';work.real=false;show()
 }
 async function generate(){
  if(!work||work.demo)return
  work.auto=false
  cancel()
  const c=job=new AbortController(),msg=el('vxState'),button=el('vxGenerate')
  const say=s=>{if(!c.signal.aborted)msg.textContent=s}
  button.disabled=true;cloudState();say('Reading each part on this device…')
  try{
   if(work.source.length>10000){say('Try a shorter passage for this model, up to 10,000 characters.');return}
   const reply=await Study.generate(Passage.prompt(work.parts),c.signal,say)
   if(c.signal.aborted)return
   mode='available';accept(reply,'On-device AI')
   button.textContent='Explain again';say('The explanation is ready. Check the meaning against your text.')
  }catch{say('The model could not make a complete story. Try one shorter sentence or use the ChatGPT option.')}
  finally{if(job===c){job=null;button.disabled=false;cloudState()}}
 }
 return {mount,leave,origin,open,banner,link}
})()
