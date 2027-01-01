// The survey path uses the same source IDs, selection and notes as the main catalog.
source('anomaly','Alomar & Trabelsi · LOF','Research','IEEE OJ-COMS · 2026',
 'Detecting Tor Snowflake as Anomalous WebRTC Traffic Under Extreme Class Imbalance',
 'https://doi.org/10.1109/OJCOMS.2026.3705147',
 'For every 1,000 background samples per Snowflake example, the authors report 86% precision and 98% recall for Local Outlier Factor. With 10,000 per example, precision falls to 32.6%.',
 'The test mixes are experiments. The prevalence of Snowflake on any particular network needs independent measurement.',
 'Compare Figures 4 and 5, then Tables 6 and 7. Check the version of the article before quoting figures.')
guides.anomaly={ref:'',authors:'Ban Alomar and Zouheir Trabelsi',lesson:4,base:['snow','wails'],topic:'Measurement',design:'Controlled classification experiment',
 question:'How many alarms are correct when Snowflake is rare?',
 concept:'Imagine a teacher who knows ordinary handwriting well. An unfamiliar style stands out, even if the teacher has never seen it before. Many innocent writers also have unusual styles. This detector learns patterns in ordinary traffic and measures how unusual each new observation looks.',
 method:'The authors use 36 measured properties and vary the proportion of ordinary and Snowflake examples. Compare anomaly detection with supervised baselines on the same mixture.',
 example:'Of 100 alarms, 86 would be right at 86% precision. Of 100 actual Snowflake examples, 98 would be caught at 98% recall. Those are two different groups of 100.',
 challenge:'Why can the detector still find most targets while most of its alarms become false?'}
source('ramesh','Ramesh et al.','Research','USENIX Security · 2023',
 'Network Responses to Russia’s Invasion of Ukraine in 2022: A Cautionary Tale for Internet Freedom',
 'https://www.usenix.org/conference/usenixsecurity23/presentation/ramesh-network-responses',
 'Table 2 distinguishes address blocking of default obfs4 bridges, shorter disruption to meek on some networks and a Snowflake signature incident.',
 'The December 2021 Tor events predate the invasion. Scope varies by provider. A national headline can hide different outcomes for different subscribers.',
 'Start at §6.2 and Table 2 on PDF page 13. Check the dates against Figure 11 and the limitations in §8.')
guides.ramesh={ref:'',authors:'Reethika Ramesh, Ram Sundara Raman, Apurva Virkud, Alexandra Dirksen, Armin Huremagic, David Fifield, Dirk Rodenburg, Rod Hynes, Doug Madory and Roya Ensafi',lesson:3,base:['obfs','snow','front'],topic:'Field evidence',design:'Multi-source network measurements',
 question:'Why did three ways into Tor behave differently during the same disruption?',
 concept:'A visitor can fail to reach a shop because the road is closed, the shop refuses visitors from their area, or the shop has vanished from the map. A connection error alone cannot identify who stopped it.',
 method:'Separate the paper’s network tests, routing data and service reports. Use the Tor chronology to compare the mechanism, time window and affected population.',
 example:'A change of software can remove a recognizable connection pattern. The same change does little if every request to the server address is dropped.',
 challenge:'How could use of obfs4 rise even after every default obfs4 bridge in Table 2 was blocked?'}
source('domain','WebTunnel in Russia','Operations','Tor Project · 17 July 2025',
 'WebTunnel bridges for the Telegram distributor','https://forum.torproject.org/t/tor-relays-webtunnel-bridges-for-the-telegram-distributor/19954',
 'A Tor team post reported that some WebTunnel bridges had been discovered and blocked by domain name in Russia.',
 'This is a dated operational report with no population-wide success rate. Replies are separate observations.',
 'Read the opening message and follow the linked incident reports. Distinguish the reported disruption from the proposed changes.')
guides.domain={ref:'',authors:'meskio · tor-relays',lesson:3,base:['web','ramesh'],topic:'Field evidence',design:'Operational report',
 question:'Can a bridge remain convincing as a website while becoming unreachable?',
 concept:'A library can look perfectly ordinary and still be on a list of places the bus no longer visits. Appearance and reachability are different outcomes.',
 method:'Identify the date, country and object of blocking. Check whether the operator provides counts, independent tests or only a proposed response.',
 example:'A block based on a domain name and a block covering an entire hosting network have very different side effects.',
 challenge:'What evidence would demonstrate that a change in bridge distribution restored access over time?'}
Object.assign(ideaMap,{ramesh:'bridges',anomaly:'alarms',domain:'web'})
guides.lu.design='Journal article · partial publisher access'
guides.lu.base=['web','wails']
sources.lu.caution='The journal lists volume 172, article 105167, January 2027. This guide uses the publisher preview. Check the final tables before quoting any transport-specific estimate. Count the SSRN version and journal article as one study.'
const chapters={}
function chapter(id,role,question,answer,lines){
 const units=lines.trim().split('\n').map(s=>s.split('|'))
 chapters[id]={role,question,answer,units}
}
const transportPaths={
 snow:['Snowflake','Can a user find another working proxy?','The proxy may change while a session continues. Separate the ability to meet, the ability to connect and the ability to stay connected.','snow enumeration anomaly fair wails ramesh perf review','Estimate time to reconnect and eventual success after a proxy change. How would the result change for clients behind restrictive routers?'],
 obfs:['obfs4','What if the address is already known?','A secret helps a bridge resist strangers testing it. The address, the way traffic looks and the way a server reacts are three separate clues.','obfs probe wu ramesh wails upgen perf review','How long do bridges remain reachable after publication? Compare similar networks and dates before attributing a difference to the protocol.'],
 web:['WebTunnel','How much can a website disguise hide?','Separate the design inspiration, the deployed transport and alternative research prototypes. A real website can still have a blocked name.','web httpt domain lu huma perf review','Do repeat visits still succeed after a domain becomes known? Look for independent, dated reachability data and a normal HTTPS comparison.'],
 meek:['meek','Who else depends on the same service?','A content delivery network (CDN) serves many websites. Blocking shared infrastructure can hurt bystanders. Providers also choose which requests to support.','front ramesh cdn perf review','What is the effect of a provider policy change on connection success, delay and operator costs? Separate a provider decision from state filtering.']
}
let currentTransport='snow'
const studied=(id,i)=>data.sections?.[id]?.includes(i)===true
function courseTag(id){
 const g=chapters[id]
 const n=g.units.filter((_,i)=>studied(id,i)).length
 return `<span class="rdTag">${esc(g.role)} · ${n}/${g.units.length} reviewed</span>`
}
function readingPath(){
 const slug=location.hash.split('/')[2]
 if(Object.hasOwn(transportPaths,slug))currentTransport=slug
 const [name,title,description,keys,gap]=transportPaths[currentTransport]
 const ids=keys.split(' ')
 return `<div class="pWrap rdPath">${pageTitle('Research papers · 31 Dec 2026','Four transports','Start with the design. Compare a measured failure with a defense, then decide what the evidence leaves open.')}
 <nav class="rdTabs" aria-label="Transport">${Object.entries(transportPaths).map(([k,v])=>`<a href="#research/path/${k}/library" ${k===currentTransport?'aria-current="page"':''}>${esc(v[0])}</a>`).join('')}</nav>
 <section class="pFocus"><div class="cap purple">${name} · Study question</div><h2>${esc(title)}</h2><p>${esc(description)}</p>
 <details><summary>Try a research question</summary><p>${esc(gap)}</p></details></section>
 ${questionMap(currentTransport)}
 <div class="pNav pReturn"><h2>Reading order</h2><a href="#research/guides">All guides →</a></div>
 <div class="rdList">${ids.map((k,i)=>`<a href="${pGuideLink(k)}" id="paper-${k}"><b>${String(i+1).padStart(2,'0')}</b><div><small>${esc(sources[k].venue)} · ${esc(sources[k].short)}</small><strong>${esc(sources[k].title)}</strong><p>${esc(guides[k].question)}</p>${chapters[k]?courseTag(k):'<span class="rdTag">Context · '+esc(sources[k].kind)+'</span>'}</div><span aria-hidden="true">→</span></a>`).join('')}</div>
 <section class="pInfo rdPractice"><h2>Build your evidence comparison</h2><p>For each study record the version, place, date, sample, method, result and one reason it might change elsewhere. Use the source notes for your observations. Tick sources individually for Excel.</p>
 <ol><li>What could the observer actually see?</li><li>Did the authors observe a block, model one or measure classification?</li><li>Which defense changed that specific outcome? Was it deployed?</li><li>Which weakness remains, and what test would check it?</li><li>What did users wait for? Did failed attempts count? Did anyone study the people doing the setup?</li></ol>
 <p><b>Example.</b> A detector correctly identifies 98 of 100 target samples. That tells you how many targets it found. You still need false alarms, evidence of enforcement and connection outcomes to discuss actual loss of access.</p>
 <div class="pNav"><a href="#research/ideas">Compare findings →</a><a href="#research/export">Review &amp; export</a><a href="#survey/methods">Search log</a></div></section></div>`
}
function recordSection(k,i,on){
 data.sections??={}
 const updated=new Set(data.sections[k]||[])
 if(on)updated.add(i);else updated.delete(i)
 data.sections[k]=Array.from(updated)
 save()
 el('rdCount').innerHTML=courseTag(k)
}
function sectionJump(i){
 const unit=el('rdUnit'+i)
 if(!unit)return
 unit.open=true
 unit.querySelector('summary').focus({preventScroll:true})
 unit.scrollIntoView({block:'start'})
 el('rdSelect').value=String(i)
}
function guidedSections(k,personal=false){
 const g=chapters[k]
 if(!g)return paperEvidence(k)
 const old=closeReadings[k]
 const pdf=k==='perf'||old?.url.endsWith('.pdf')
 const hint=k==='lu'?'Partial access. These notes follow the publisher’s visible section excerpts. Full tables and unshown methods remain unchecked.':k==='review'?'Use the page numbers in the 35-page PDF. The original link opens its DOI.':pdf?'Page links count the cover sheet in the linked PDF.':k==='anomaly'?'The section map follows the open author manuscript. Use the DOI for the journal citation.':k==='enumeration'?'Section numbers follow the arXiv manuscript of the CCS paper.':'Follow the named sections in the original post.'
 const label=k==='obfs'?'Read specification':webRecord(sources[k])?'Read the report':k==='anomaly'?'Author version':'Check original'
 const more=old?.rows.length?paperEvidence(k).replace('id="walk"','id="figures"').replace('<h2>Section by section</h2>','<h2>Check the evidence</h2>').replace('What the preview supports','Preview checks'):''
 const first=personal?0:Math.max(0,g.units.findIndex((_,i)=>!studied(k,i)))
 return `<section class="pSections closeRead rdStudy" id="walk" tabindex="-1">
 <div class="pNav pReturn"><h2>Section by section</h2><button class="outline" onclick="pExpand(this)">Expand all</button></div>
 <p id="rdCount" aria-live="polite">${personal?esc(g.role):courseTag(k)}</p><p class="rdHint">${esc(hint)} Closely related subsections are grouped. ${personal?'':'Section review and original-paper status are tracked separately.'}</p>
 <label class="rdJump">Jump to<select id="rdSelect" onchange="sectionJump(this.value)">${g.units.map((u,i)=>`<option value="${i}" ${i===first?'selected':''}>${i+1}. ${esc(u[1])}</option>`).join('')}</select></label>
 <div class="folds">${g.units.map(([page,title,body,test],i)=>`<details class="fold" id="rdUnit${i}" ${i===first?'open':''}><summary><span class="unitNo">${i+1}</span>${esc(title)}</summary>
 <div><p>${esc(body)}</p><div class="readingTask"><strong>Explain it aloud</strong> ${esc(test)}</div>
 <div class="rdBar"><label ${personal?'hidden':''} class="paperTick"><input type="checkbox" ${studied(k,i)?'checked':''} onchange="recordSection('${k}',${i},this.checked)">Reviewed</label>
 ${page&&k==='review'?`<span>Your PDF · p. ${esc(page)}</span>`:`<a target="_blank" rel="noopener noreferrer" href="${esc(k==='perf'&&page?old.url+'#page='+page:evidenceURL(k,page))}">${pdf&&page?'PDF p. '+esc(page):k==='lu'?'Publisher preview':label} ↗</a>`}
 ${i+1<g.units.length?`<button onclick="sectionJump(${i+1})">Next section ↓</button>`:`<button onclick="jumpTo('rdQuiz')">Check your answer ↓</button>`}</div></div></details>`).join('')}</div></section>
 <section id="rdQuiz" tabindex="-1" class="recall"><div class="cap purple">Viva check</div><h3>${esc(g.question)}</h3><details><summary>Reveal the reasoning</summary><p>${esc(g.answer)}</p></details></section>${more}`
}

// These links organize questions, they do not assign a paper a screening decision.
const evidenceMap={
 snow:[
  ['anomaly','§§III–V','A controlled test separates Snowflake from other traffic. Precision depends on how common the target is and which ordinary applications appear.'],
  ['snow','§5','Several dated incidents affected different parts of the connection. For Iran, distinguish the TLS event from the software slowdown.'],
  ['fair','October 2026','The team describes a scheduling change. It targets proxy discovery. Fingerprinting is a separate concern.'],
  ['enumeration','§§5–8','Changing addresses age quickly. Repeated selection of stable volunteers still concentrates exposure. Look for independent post-rollout tests.'],
  ['perf','§§4.6 and 5.3','Record successful matches, connection completion and page load separately. Older measurements overlap a known performance bug.']
 ],
 obfs:[
  ['wu','§§3–5','Passive statistical filtering and confirmation by an active observer require different evidence. Compare this with the earlier Frolov paper.'],
  ['ramesh','§6.2 · Table 2','In December 2021 all 16 default obfs4 bridge addresses in this case were blocked. That sample excludes the wider private pool.'],
  ['probe','§§VI and VIII','One historical implementation issue was addressed in 2019. Fixing response behavior does not undo disclosure of a bridge address.'],
  ['upgen','§6','A lab replay and a later field experiment give different results. Check the dates and the policy actually in use before drawing conclusions.'],
  ['perf','§4.2','Compare matched tasks and server locations. The benchmark cannot measure how hard a new user found obtaining an unblocked address.']
 ],
 web:[
  ['lu','Dataset and evaluation','The dataset includes WebTunnel. The accessible publisher excerpt gives no verified WebTunnel-only detection rate.'],
  ['domain','July 2025','An operator reported blocking of certain names in Russia. That supports an incident, with no national failure percentage.'],
  ['web','Design and release','The public website can serve ordinary visitors. Compare the earlier HTTPT threat model with this description of the deployed design.'],
  ['huma','§§II and V','Longer traffic patterns remain a research question. Huma provides an alternative design and tests its own prototype.'],
  ['perf','§§4.1–4.6','This benchmark predates the stable rollout. Check later versions and separate manual setup from transfer time.']
 ],
 meek:[
  ['front','§§5.1 and 8','An encrypted web connection may still have recognizable setup and lifetime characteristics.'],
  ['ramesh','§6.2 · Table 2','In the Russian case, the shared edge address was blocked temporarily on some networks. Record who was affected.'],
  ['front','§§2 and 5','Domain fronting raises the cost of blocking when ordinary sites share the service. It depends on what that provider permits.'],
  ['cdn','§4.2','A successful test does not guarantee continuing permission, capacity or a working Tor deployment.'],
  ['perf','§§4.3–4.6','Keep incomplete files in the analysis. Historical polling and transfer costs require fresh measurements before quoting current speeds.']
 ]
}
function questionMap(key,style='rdMatrix'){
 const labels=['What can be detected?','What was actually blocked?','What does the defense address?','What remains uncertain?','What does the user experience?']
 return `<details class="${style}"><summary>Explore the five survey questions</summary>
 ${evidenceMap[key].map(([id,where,note],i)=>`<section><b>${i+1}. ${labels[i]}</b><p>${esc(note)}</p><a href="${pGuideLink(id)}">${esc(sources[id].short)} · ${esc(where)} →</a></section>`).join('')}</details>`
}
