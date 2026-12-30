// The built-in course still uses tor-atlas-v1. Personal projects live in a separate database.
// Each write compares revisions inside a transaction so two tabs cannot overwrite one another.
const Shelf=(()=>{
 const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),b=>b.toString(16).padStart(2,'0')).join('')
 const fresh=(name,question='')=>({id:uid(),rev:0,name,question,papers:[],outline:'',comparison:'',next:'',searches:[]})
 const blank=()=>({id:uid(),title:'',url:'',by:'',kind:'Paper',excerpt:'',file:null,selected:true,stage:'Unscreened',reason:'',study:'',read:false,guide:null,notes:'',claim:'',method:'',limit:'',location:'',verified:false,practice:{}})
 let opening
 async function db(){
  if(!opening)opening=new Promise((resolve,reject)=>{
   const req=indexedDB.open('atlas-personal-projects',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('projects',{keyPath:'id'})
   req.onsuccess=()=>{req.result.onversionchange=()=>{req.result.close();opening=null};resolve(req.result)}
   req.onerror=()=>reject(req.error)
  })
  return opening
 }
 async function list(){
  const bank=await db()
  return new Promise((resolve,reject)=>{
   const req=bank.transaction('projects').objectStore('projects').getAll()
   req.onerror=()=>reject(req.error)
   req.onsuccess=()=>resolve(req.result.sort((a,b)=>b.updated-a.updated))
  })
 }
 async function write(project,remove=false){
  const bank=await db()
  return new Promise((resolve,reject)=>{
   const tx=bank.transaction('projects','readwrite')
   const store=tx.objectStore('projects'),req=store.get(project.id)
   let problem=''
   req.onsuccess=()=>{
    if((req.result?.rev||0)!==project.rev){
     problem='A newer version is open in another tab. Copy any unsaved text, then reload before editing.'
     tx.abort();return
    }
    if(remove)store.delete(project.id)
    else store.put({...project,updated:Date.now(),rev:project.rev+1})
   }
   tx.oncomplete=resolve
   tx.onabort=()=>reject(Error(problem||'The browser could not save this change. Check available storage and try again.'))
  })
 }
 function cleanURL(raw){
  raw=raw.trim()
  if(!raw)return ''
  if(/^10\.\d{4,9}\/\S+$/i.test(raw))raw='https://doi.org/'+raw
  try{
   const url=new URL(raw)
   if(['https:','http:'].includes(url.protocol)&&!url.username&&!url.password)return url.href
  }catch{}
  throw Error('Use an https:// or http:// address, or a DOI starting with 10.')
 }
 function download(blob,name){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob);a.download=name
  document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
 async function pdf(file){
  if(!file?.size||file.size>40*1024*1024||!(await file.slice(0,5).text()).startsWith('%PDF-'))throw Error('Choose a valid PDF up to 40 MB.')
  return new File([file],file.name,{type:'application/pdf'})
 }
 const toData=file=>new Promise((resolve,reject)=>{
  const reader=new FileReader()
  reader.onload=()=>resolve(reader.result)
  reader.onerror=()=>reject(Error('Could not read the PDF.'))
  reader.readAsDataURL(file)
 })
 async function backup(project){
  const papers=[]
  for(const p of project.papers){
   papers.push({...p,file:p.file?{name:p.file.name,source:await toData(p.file)}:null})
  }
  download(new Blob([JSON.stringify({atlas:1,project:{...project,papers}})],{type:'application/json'}),'Atlas-'+project.name.replace(/[^\w-]/g,'-')+'.json')
 }
 // Rebuild every stored object from an allow-list. Restores always create a new project.
 async function restore(file){
  const raw=JSON.parse(await file.text())
  if(raw?.atlas!==1||!Array.isArray(raw.project?.papers))throw Error('Choose a project JSON backup from Tor Atlas.')
  const r=raw.project
  const txt=v=>typeof v==='string'?v:''
  const copy=(a,b,fields)=>fields.split(' ').forEach(k=>a[k]=txt(b[k]))
  if(!txt(r.name).trim())throw Error('This project has no name.')
  const project=fresh(txt(r.name).slice(0,70)+' (copy)',txt(r.question))
  copy(project,r,'outline comparison next')
  for(const v of r.papers){
   const p=blank()
   copy(p,v,'title by notes excerpt reason study claim method limit location')
   if(!p.title.trim())throw Error('One entry has no title. Check the backup.')
   if(['Paper','Web source','Report'].includes(v.kind))p.kind=v.kind
   if(statuses.includes(v.stage))p.stage=v.stage
   p.url=cleanURL(txt(v.url))
   if(v.file){
    const prefix='data:application/pdf;base64,'
    if(!txt(v.file.source).startsWith(prefix))throw Error('Invalid attachment.')
    const bytes=Uint8Array.from(atob(v.file.source.slice(prefix.length)),c=>c.charCodeAt(0))
    p.file=await pdf(new File([bytes],txt(v.file.name).replace(/[^a-zA-Z0-9._ -]/g,'_').replace(/\.pdf$/i,'')+'.pdf'))
   }
   for(const k of ['selected','read','verified'])p[k]=v[k]===true
   if(v.guide){
    if(v.guide.origin==='Atlas guide'&&Study.match(p))p.guide=Study.fromAtlas(Study.match(p))
    else p.guide=Study.normalize(v.guide,'Restored notes')
   }
   for(const [k,val] of Object.entries(v.practice||{}))if(/^\d{1,3}$/.test(k)&&['review','ready'].includes(val))p.practice[k]=val
   project.papers.push(p)
  }
  for(const s of r.searches||[]){
   const entry={};copy(entry,s,'date venue q why')
   for(const k of ['found','kept'])entry[k]=Math.max(0,parseInt(s[k])||0)
   project.searches.push(entry)
  }
  await write(project)
  return project
 }
 function excel(project,personal){
  const records={},decisions={},read=[],notes={}
  for(const p of project.papers.filter(p=>p.selected)){
   const g=p.guide||{},v=Study.cards(p)[0]
   decisions[p.id]={stage:p.stage,study:p.study,reason:p.reason}
   if(p.read)read.push(p.id)
   notes[p.id]=p.notes
   records[p.id]={title:p.title,short:p.title,kind:p.kind,url:p.url,authors:p.by,year:p.by.match(/\b(?:19|20)\d{2}\b/)?.[0]||'',venue:'',topic:project.question,base:[],design:p.method||g.method,question:g.problem||project.question,result:p.claim||g.finding,caution:p.limit||g.limit,where:g.locator,locator:p.location,assessment:p.verified?'Checked against the source':'To check',concept:g.plain,method:g.method,example:g.idea,challenge:v?.q,origin:(g.origin||'No guide')+' · '+(p.verified?'Checked':'To verify')}
  }
  const ids=Object.keys(records)
  if(ids.length)download(reviewWorkbook(ids,personal,{records,decisions,read,notes,log:project.searches,name:project.name}),'Atlas-PRISMA-'+ids.length+'.xlsx')
 }
 return {fresh,blank,list,write,cleanURL,download,pdf,backup,restore,excel}
})()
