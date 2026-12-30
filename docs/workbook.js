// Self-contained XLSX writer for the review tracker. No network, external code or macros.
const reviewWorkbook=(()=>{
 const utf=s=>new TextEncoder().encode(s)
 const xml=s=>esc(String(s??'').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').slice(0,32767))
 const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main'
 const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships'
 const rns='http://schemas.openxmlformats.org/package/2006/relationships'
 const doc='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
 const col=n=>String.fromCharCode(65+n)
 const tag=(n,body,attrs='')=>'<'+n+attrs+'>'+body+'</'+n+'>'
 const relationships=arr=>doc+tag('Relationships',arr.map(([type,target],i)=>`<Relationship Id="rId${i+1}" Type="${rel}/${type}" Target="${xml(target)}"${type==='hyperlink'?' TargetMode="External"':''}/>`).join(''),` xmlns="${rns}"`)
 // Store ZIP entries uncompressed. The largest workbook is comfortably below ZIP32 limits.
 const table=Array.from({length:256},(_,c)=>{for(let i=0;i<8;i++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0})
 function zip(files){
  let contents=[],central=[],offset=0,size=0
  function header(...values){
   const b=new Uint8Array(values.reduce((a,v)=>a+(Array.isArray(v)?4:2),0)),v=new DataView(b.buffer)
   let i=0
   for(const x of values){if(Array.isArray(x)){v.setUint32(i,x[0],true);i+=4}else{v.setUint16(i,x,true);i+=2}}
   return b
  }
  for(const [name,source] of Object.entries(files)){
   const n=utf(name),b=utf(source)
   let crc=0xffffffff
   for(const x of b)crc=table[(crc^x)&255]^(crc>>>8)
   const common=[20,0,0,0,33,[~crc],[b.length],[b.length],n.length,0]
   const local=header([0x04034b50],...common),cd=header([0x02014b50],20,...common,0,0,0,[0],[offset])
   contents.push(local,n,b);central.push(cd,n);size+=cd.length+n.length;offset+=local.length+n.length+b.length
  }
  const count=central.length/2,end=header([0x06054b50],0,0,count,count,[size],[offset],0)
  return new Blob([...contents,...central,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
 }
 function styleSheet(){
  const fonts=[['332B46',11],['FFFFFF',15,true],['FFFFFF',11,true],['5935A6',11,true],['146859',11,true],['5832B3',11,false,true]]
  const colors=['211A38','6540B8','F4F1FB','DEF4ED','FFF4D9','F3F8FC']
  const formats=[[0,0],[1,2],[2,3],[0,4],[4,5],[3,4],[5,0],[0,6],[0,7]]
  return doc+`<styleSheet xmlns="${ns}"><fonts count="${fonts.length}">${fonts.map(([color,sz,b,u])=>`<font>${b?'<b/>':''}${u?'<u/>':''}<sz val="${sz}"/><color rgb="FF${color}"/><name val="Calibri"/></font>`).join('')}</fonts>
  <fills count="${colors.length+2}"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${colors.map(c=>`<fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/><bgColor indexed="64"/></patternFill></fill>`).join('')}</fills>
  <borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="${formats.length}">${formats.map(([font,fill])=>`<xf numFmtId="0" fontId="${font}" fillId="${fill}" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="center" horizontal="left" indent="1"/></xf>`).join('')}</cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
 }
 const link=(text,url)=>({text,url,style:6})
 const custom=(text,style)=>({text,style})
 const formula=(f,val,style=4)=>({f,val,style})
 const origins=['Unrecorded','Database','Register','Citation search','Website','Organisation','Other']
 function sheet(spec,files,index){
  const {title,sub,widths,labels,rows,filter=true,validations=[],h=68}=spec
  const last=col(labels.length-1),links=[],rels=[]
  function cell(x,i,j){
   const value=x?.text??x,r=col(i)+j
   const style=j===1?1:j===2?3:j===3?2:x?.style??(j%2?3:0)
   let head=`<c r="${r}" s="${style}"`
   if(x?.url&&/^https:\/\//.test(x.url)){
    rels.push(['hyperlink',x.url]);links.push(`<hyperlink ref="${r}" r:id="rId${rels.length}"/>`)
   }
   if(x?.f)return head+'><f>'+xml(x.f)+'</f><v>'+x.val+'</v></c>'
   if(typeof value==='number')return head+'><v>'+value+'</v></c>'
   // Inline strings keep user-entered notes and queries literal even if they start with "=".
   return head+' t="inlineStr"><is><t xml:space="preserve">'+xml(value)+'</t></is></c>'
  }
  const row=(v,j,height)=>`<row r="${j}" ht="${height}" customHeight="1">${v.map((x,i)=>cell(x,i,j)).join('')}</row>`
  const dataRows=rows.map((v,i)=>row(v,i+4,typeof h==='function'?h(v,i):h)).join('')
  const valid=validations.length?tag('dataValidations',validations.map(([letter,ops])=>`<dataValidation type="list" allowBlank="0" showErrorMessage="1" errorTitle="Choose a listed value" error="Use the dropdown in this column." sqref="${letter}4:${letter}${rows.length+3}"><formula1>"${xml(ops.join(','))}"</formula1></dataValidation>`).join(''),` count="${validations.length}"`):''
  files['xl/worksheets/sheet'+index+'.xml']=doc+`<worksheet xmlns="${ns}" xmlns:r="${rel}">
  <sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane ySplit="3" xSplit="${filter?1:0}" topLeftCell="${filter?'B':'A'}4" activePane="${filter?'bottomRight':'bottomLeft'}" state="frozen"/></sheetView></sheetViews>
  <cols>${widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols>
  <sheetData>${row([title],1,36)}${row([sub],2,44)}${row(labels,3,33)}${dataRows}</sheetData>
  ${filter?'<autoFilter ref="A3:'+last+(rows.length+3)+'"/>':''}
  <mergeCells count="2"><mergeCell ref="A1:${last}1"/><mergeCell ref="A2:${last}2"/></mergeCells>
  ${valid}${links.length?tag('hyperlinks',links.join('')):''}
  <pageMargins left=".3" right=".3" top=".5" bottom=".5" header=".2" footer=".2"/><pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>`
  if(rels.length)files['xl/worksheets/_rels/sheet'+index+'.xml.rels']=relationships(rels)
 }
 function pack(sheets){
  const files={}
  files['_rels/.rels']=relationships([['officeDocument','xl/workbook.xml']])
  files['xl/workbook.xml']=doc+`<workbook xmlns="${ns}" xmlns:r="${rel}"><bookViews><workbookView/></bookViews><sheets>${sheets.map((s,i)=>`<sheet name="${s.name}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`
  files['xl/styles.xml']=styleSheet()
  files['xl/_rels/workbook.xml.rels']=relationships([...sheets.map((s,i)=>['worksheet','worksheets/sheet'+(i+1)+'.xml']),['styles','styles.xml']])
  files['[Content_Types].xml']=doc+`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${['workbook','styles',...sheets.map((s,i)=>'worksheets/sheet'+(i+1))].map((s,i)=>`<Override PartName="/xl/${s}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.${i===0?'sheet.main':i===1?'styles':'worksheet'}+xml"/>`).join('')}</Types>`
  sheets.forEach((s,i)=>sheet(s,files,i+1))
  return zip(files)
 }
 function build(ids,privateData=false,project=null){
  const records=project?.records||paperDB, review=project||data
  if(!ids.length)throw Error('Choose a record first')
  const rows=[],evidence=[],notes=[],guideRows=[],seen=new Set(),counts=statuses.map(()=>0)
  let missingReason=0,missingId=0
  for(const id of ids){
   const s=records[id],d=review.decisions[id]||{},status=Math.max(0,statuses.indexOf(d.stage)),line=rows.length+4
   const study=(d.study||'').trim(),key=study.toUpperCase(),reason=(d.reason||'').trim()
   counts[status]++
   const unique=status===8&&!!study&&!seen.has(key)
   if(unique)seen.add(key)
   if(status===8&&!study)missingId++
   const noReason=needsReason.includes(status)&&!reason
   if(noReason)missingReason++
   const url=s.url||'https://scholar.google.com/scholar?q='+encodeURIComponent(s.title)
   const year=s.year||(project?'':'Living page')
   const first=`IF(AND(C${line}="Included",D${line}<>""),IF(SUMPRODUCT(--(D$4:D${line}=D${line}),--(C$4:C${line}="Included"))=1,1,0),0)`
   const missing=`IF(AND(OR(${needsReason.map(i=>'C'+line+'="'+statuses[i]+'"').join(',')}),LEN(TRIM(E${line}))=0),1,0)`
   rows.push([id,s.title,custom(statuses[status],7),custom(study,7),custom(reason,7),custom(origins[0],7),s.kind,s.authors,year,s.venue,project?project.name:pLocation(s),project&&!s.url?'Local record':link(s.url?'Open original':'Find citation',url),s.url||'Verify original',project||s.question?(review.read.includes(id)?'Yes':'No'):'Unverified',formula(first,+unique,8),formula(missing,+noReason,8)])
   evidence.push([id,s.short,s.topic,s.design||'Verify original',s.question||'Citation only',s.result||'',s.caution||'Verify all metadata and retrieve the source before assessment.',s.where||(project?'':pLocation(s)),custom(s.locator||'',7),custom(privateData?s.assessment||'':'',7)])
   guideRows.push([id,s.title,s.base.map(k=>sources[k].short).join(' • '),s.concept||'',s.method||'',s.example||'',s.challenge||'',project?s.origin:s.question?link('Open guide','https://sravanthbabu17.github.io/tor-atlas/'+pGuideLink(id)):'Index only'])
   if(privateData&&review.notes[id])notes.push([id,s.title,review.notes[id]])
  }
  const end=rows.length+3,range=l=>'Screening!'+l+'4:'+l+end
  const flow=[]
  function metric(phase,label,group,help){
   const f=group.map(i=>'COUNTIF('+range('C')+',"'+statuses[i]+'")').join('+')
   flow.push([custom(phase,5),label,formula(f,group.reduce((sum,i)=>sum+counts[i],0)),help])
  }
  flow.push([custom('Identification',5),'Records exported',formula('COUNTA('+range('A')+')',ids.length),'This selection is the scope of every count below. Reconcile with your actual searches.'])
  metric('Identification','Context only',[9],'Held separately from the study pool. Web sources may provide operational context.')
  metric('Identification','Candidate records',[0,1,2,3,4,5,6,7,8],'Selected records after separating contextual material.')
  metric('Before screening','Duplicate records',[1],'Record the retained version in the reason column.')
  metric('Before screening','Other removals',[2],'Give a reason, including any automation used.')
  metric('Screening','Awaiting screening',[0],'Selection starts here. An unchecked source is outside the export.')
  metric('Screening','Records screened',[3,4,5,6,7,8],'Includes title or abstract exclusions and anything sent for retrieval.')
  metric('Screening','Records excluded',[3],'Did not pass the title or abstract check.')
  metric('Retrieval','Reports sought',[4,5,6,7,8],'The remaining counts assume each retained record represents a report.')
  metric('Retrieval','Still seeking',[4],'Retrieval is in progress.')
  metric('Retrieval','Not retrieved',[5],'Keep this separate from an ineligible full text.')
  metric('Eligibility','Full texts in progress',[6],'A decision is still pending.')
  metric('Eligibility','Reports assessed',[7,8],'Completed full-text assessment only.')
  metric('Eligibility','Reports excluded',[7],'Filter Screening by this stage and group column E by reason.')
  metric('Included','Reports included',[8],'Include only after assessment. Compare with the distinct study count below.')
  flow.push([custom('Included',5),'Unique included studies',formula('SUM('+range('O')+')',seen.size),'Each nonblank included ID counts once. Reuse an ID for reports on the same investigation.'])
  flow.push([custom('Check',5),'Missing included IDs',formula('COUNTIFS('+range('C')+',"Included",'+range('D')+',"")',missingId,7),'Fill column D before quoting the unique study count.'])
  flow.push([custom('Check',5),'Missing removal reasons',formula('SUM('+range('P')+')',missingReason,7),'Filter column P for 1 and explain each decision in E.'])
  for(const type of origins)flow.push([custom('Discovery route',5),type,formula('COUNTIF('+range('F')+',"'+type+'")',type===origins[0]?ids.length:0),'All exported rows by actual discovery route. Set this manually in Screening column F.'])
  flow.push([custom('Guidance',5),link('PRISMA 2020 flow diagrams',sources.prisma.url),'','Adapt the official template for the review type. This is a working tracker, not a completed systematic review.'])
  const sheets=[
   {name:'Flow',title:(project?.name||'Tor Atlas')+'   /   PRISMA 2020 screening flow',sub:'Selected records only. Use Screening columns C–F to edit decisions, study IDs, reasons and discovery routes. Counts update in Excel. Pending decisions are shown separately.',widths:[23,34,14,68],labels:['Phase','Measure','Count','How to read it'],rows:flow,filter:false,h:43},
   {name:'Screening',title:'01   /   Screening decisions',sub:'Edit the gold cells. Use the dropdowns in C and F. Group related reports under one study ID in D. Record exclusion reasons in E. The survey locator does not determine your discovery route.',widths:[18,49,32,21,38,21,21,42,16,30,27,22,44,16,14,14],labels:['Record ID','Title','Decision','Study ID','Reason / comment','Discovery route','Source type','Authors / organization','Year','Venue / source',project?'Project':'Survey locator','Link','Source URL','Read flag','Study count','Reason due'],rows,validations:[['C',statuses],['F',origins]],h:96},
   {name:'Evidence',title:'02   /   Evidence extraction',sub:'Guide notes are reading aids. Check the original before citing. Add your own page or figure locator and assessment in the gold cells.',widths:[18,26,21,29,43,59,57,51,25,42],labels:['Record ID','Short label','Topic','Evidence type','Question','Finding to verify','Limitation','Where to read','Page / figure','My assessment'],rows:evidence,h:138},
   {name:'Reading',title:'03   /   Reading guide',sub:'Follow prerequisite readings, check the source and answer the oral question without looking. Illustrative examples are separate from measurements.',widths:[18,44,27,57,64,56,48,20],labels:['Record ID','Title','Prerequisites','Background','Method and sections','Memory example','Viva question',project?'Guide source':'Tor Atlas'],rows:guideRows,h:190},
   {name:'Search log',title:'04   /   Search history',sub:(privateData?'Includes your saved searches. ':'Private log omitted. ')+'Log each real search separately. Overlapping searches can produce duplicate records. Counts here do not automatically populate the flow.',widths:[20,31,52,15,16,55],labels:['Search date','Database / source','Exact query / method','Hits','Retained','Selection and duplicate notes'],rows:privateData&&review.log.length?review.log.map(a=>[a.date,a.venue,a.q,+a.found,+a.kept,a.why]):[['','','','','','']],h:90}
  ]
  if(notes.length)sheets.push({name:'Notes',title:'05   /   Personal reading notes',sub:'Private notes for selected guides. Keep this copy private.',widths:[18,46,87],labels:['Record ID','Source','My notes'],rows:notes,h:125})
  return pack(sheets)
 }
 return build
})()
function downloadPapers(){
 const ids=selectedPapers()
 if(!ids.length)return notify('Select at least one paper.')
 const blob=reviewWorkbook(ids,!!el('withNotes')?.checked)
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob)
 a.download='Tor-Atlas-PRISMA-'+ids.length+'.xlsx'
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 notify('Excel workbook prepared for '+ids.length+' records.')
}
