// Each exercise connects primary evidence, a competing interpretation and an answerable survey question.
// Keep all learner responses in the existing local notebook.
const cases={}
function inquiry(key,linkIds,lines){
 const [title,focus,question,...rest]=lines.trim().split('\n')
 const [a,b,c,quiz,x,y,z,lesson,test,search]=rest
 cases[key]={title,focus,question,linkIds:linkIds.split(' '),evidence:[a,b,c].map(s=>s.split('|')),quiz,answers:[x,y,z].map(s=>s.split('|')),lesson,test,search}
}
inquiry('speed','perf tor turbo con spot split degrade obscura',`
Is the slowdown inherent to Snowflake?
RQ2 · Performance and reliability
Why could a benchmark correctly report a slowdown yet give a poor prediction for the next software version?
perf|§5.3 · Figure 10|The mean for the same kind of short web request rose from 3.42 to 4.77 seconds around September 2022. The researchers discuss increased demand.
snow|§4.1 · PDF p. 11|The developers describe a bug whose impact increased with load. It was present during the benchmark period and fixed in mid-March 2023.
perf|§4.6 · Figure 8|Incomplete file transfers were common in the tested period. Measuring only the time among completed downloads would hide this part of the experience.
The professor asks what caused the extra 1.35 seconds. Which conclusion survives both papers?
The extra time came entirely from user demand.|Load changed alongside software behavior. The comparison never holds one constant while changing the other.
The slowdown was measured, but the contributions of demand and the bug remain unresolved.|These sources complement each other. The benchmark measures the change and the deployment account supplies a competing explanation.|yes
The later bug fix invalidates all the measurements.|A bug encountered by users is part of their real experience. The fix changes how far forward the observation can be applied.
Try comparing two kinds of cost across your chosen transports. One comes from the work the design requires. The other arises from a particular implementation, route or period of high demand. A third category for uncertain attribution prevents guesses.
A post-fix comparison would be informative if it recorded versions, demand, route, task and failures. Could two studies disagree about “fastest” simply because one timed an initial reply and the other timed a complete page?
Snowflake Tor performance benchmark reliability after March 2023 page load completion
`)
inquiry('churn','snow enumeration fair game metrics',`
Does replacing addresses preserve access?
Both questions · Exposure and recovery
A volunteer pool can change quickly while a few reliable volunteers still carry much of the work. Which outcome tells you whether a user is protected?
snow|§4.3 · Figure 7|After a one-day shift, an average 38.2% of the starting addresses appeared again in the compared windows. Each distinct address counts once.
enumeration|§§5.1 and 5.2.2 · Figures 2 and 8|The 2025 live sample records which addresses were observed. A separate simulation counts failed requests and retries. Its default median among requests needing a retry is three, with a much longer tail.
fair|Tor Project · 22 October 2026|The operator announced a change to how often volunteers can offer capacity to the broker. Chen et al. §7.2 also evaluated related schedules in simulation.
What is the strongest claim these sources support together?
The missing 61.8% of addresses must represent 61.8% of users losing access.|The comparison tracks addresses. Some people may have continued through a new volunteer.
The rollout proves that every group of clients now connects faster.|An announcement establishes a change. It supplies no before-and-after distribution of successful connections.
Address turnover can weaken a stale list while assignment patterns still leave some users with many retries.|Exactly. Which volunteers carry the work and how long recovery takes are additional questions beyond counting addresses.|yes
Compare what is lost at three stages. First count the addresses still known, then matches that fail, then users who cannot finish. A system can improve at one stage without an equal gain at the next.
What later deployment evidence would distinguish fairer matching from better user access? Search for post-change retry distributions, waiting time and completion, especially for clients with restrictive network settings. Record if no comparable study is found in your search.
Snowflake proxy fairness broker scheduling deployment evaluation retries restrictive NAT 2026
`)
inquiry('bridges','review dissect dunna delay obfs active probe scramble four intro region',`
Does a known bridge make camouflage useless?
RQ1 · Address exposure versus traffic recognition
Would the same transport be vulnerable in the same way when its address is bundled in a browser and when only a few people know it?
dissect|§V · Tables II–III|The widely cited default-bridge client share comes from April 2016. It measures dependence on a distribution channel.
dunna|§5.1 · Controlled observations|In the researchers’ tests in China, their own obfs4 bridges worked while public ones did not. The authors suggest prior listing as a possible explanation.
review|§III-C · PDF pp. 15–16, and §VI-A|The survey stresses address discovery but explicitly qualifies the age of the percentage. It draws on later operational reports for the continued relevance of the mechanism.
A reader says “90% of obfs4 users are blocked today.” Which part of the argument fails?
The old result measured reliance on defaults. It neither measured users blocked now nor sampled today’s users.|Yes. Exposure to an address restriction, actual enforcement and a user’s ability to switch are different outcomes.|yes
Only the year needs changing to the survey publication year.|A later citation preserves the observation date. It does not update the sample.
The working research bridges prove that obfs4 can never be recognized.|Successful connections provide evidence about those paths and dates. They cannot rule out other ways of detecting traffic.
Compare exposure by how the address reached the user. For each transport, ask how long a learned endpoint remains useful and what a new user can do when that endpoint stops working.
Can you find a later estimate with the same denominator? A 2025 report of bridge listing supports the relevance of the mechanism while leaving the fraction unresolved. Search for current client shares separately.
Tor default bridge client share distribution obfs4 private bridges measurement 2025 2026
`)
inquiry('web','web httpt cen ops oct dec ooni russia iran call village pt',`
Why did a web-like transport become unreachable?
RQ1 · WebTunnel and attribution
What would justify connecting a recognizable traffic pattern found by researchers to a real incident reported by an operator?
web|Tor Project · WebTunnel launch|The design can share a website and carry traffic through an HTTPS connection. An ordinary visitor can still see the public site.
cen|Table 1 and Figure 3(i) · Manuscript|A controlled WebTunnel v0.0.3 setup differed from the TLS reference. Some differences involved web server behavior and others the connection upgrade.
ops|Tor Project · 2025, Russia section|Operators reported widespread listing of the WebTunnel bridges they distributed in June. They changed distribution. The report does not identify a particular observed packet feature as the cause.
Which interpretation avoids claiming more than the studies observed?
The paper discovered the exact mechanism used by Russian networks.|The study tested a specific configuration and a reference population. No measurement links that pattern to the Russian decision.
A bridge may be exposed through its address or its traffic. These sources leave the discovery route unresolved.|Yes. Listing proves neither how an address was found nor how widely a particular traffic rule was used.|yes
A website sharing the address guarantees the tunnel is reachable.|Shared access can raise the cost of blocking. It cannot guarantee that an operator will accept or reject that cost.
Organize evidence by the step that failed. Contrast obtaining an address, reaching the server and completing the tunnel setup. Allow an unknown cause when a report only shows the last observed symptom.
Look for a study comparing privately and widely distributed bridges in the same period and network, with versions documented. What observation would weaken your preferred explanation?
WebTunnel bridge distribution reachability Russia measurement 2025 2026 blocking evidence
`)
inquiry('alarms','wu wails tls rtt seeing dual bigan lu upgen tlsbase',`
When does a detection result justify a blocking claim?
RQ1 · Evaluating classifiers
A model can recognize most target traffic and still accuse mostly ordinary traffic. How would a survey separate promising tests from evidence of actual interference?
wails|§IV · Table I|For the entropy and header classifier, precision moves from about 97% to 3% when target flows become rare. The detector is the same.
dual|§3 · Table 1|A different study reports about 99.5% accuracy while finding 96 of 414 known relays. Its unit is a server. Class imbalance makes the overall percentage look particularly strong.
wu|§§6–7 · Figures 5 and 6|A measured filtering system applied decisions selectively. A separate campus comparison estimated potential side effects of broad application.
Which would you use to decide whether two headline percentages can be compared?
Pick whichever result comes from the largest dataset.|Scale helps with rare events, but a very large dataset of servers still measures something different from a sample of flows.
Convert accuracy into the fraction of users a government blocked.|There is no general conversion. User outcomes depend on policy, alternative paths and repeated attempts.
Record the unit, background population, prevalence, mistakes and whether enforcement was observed.|These five fields let you compare evidence quality while preserving the original meaning of each number.|yes
Try sorting studies into recognition of a single flow, inference about a destination and observed network disruption. Find one study in each category. Identify the missing link before drawing a conclusion about access.
Which studies include ordinary applications the model has never seen? Could one shared false positive burden fall heavily on a small service even if the global rate is low?
Tor obfs4 censorship detection open world false positives base rate host classification unseen protocols
`)
inquiry('repair','lox troll salmon push nasr people prisma',`
Who can recover after a bridge stops working?
RQ2 · Availability, privacy and recovery
A distribution policy can protect scarce addresses and still leave a newcomer waiting. What has to happen between noticing a failure and getting back online?
lox|§4 · Table 2|A newcomer begins with a single bridge. Greater trust unlocks additional choices. The design protects relationships while limiting address exposure.
troll|§§3, 5 and 6|Sparse use makes a silent bridge hard to interpret. Anonymous reporting needs a remaining path. The prototype measures message sizes and computation.
push|Table 1 and Figure 6|Push updates give an installed client another way to receive configuration. Receipt of an address and successful use of it are separate events.
Which missing outcome would best connect these results to user experience?
Time from the first failure to a verified working replacement, including users who never recover.|Yes. Also compare new and established users. The access policies and available channels may differ.|yes
The number of bytes in a complaint, by itself.|That is an important cost when bandwidth is scarce. It leaves out verification and the wait for a usable alternative.
The number of installed apps, counted once.|An installation may not have opted into updates, and receiving an update does not establish a successful connection.
Build a comparison with one column for each stage. Who can request help? How is a failure verified? How does the replacement arrive? How many users regain access? Mark unmeasured stages explicitly.
Look for field evidence about delay and unresolved failures among newcomers. If only computation is measured, present a cost finding and keep recovery time open.
Tor bridge replacement time anonymous censorship reports Lox availability user experience recovery
`)
inquiry('disguise','dtls early huma front cdn sok',`
What does a better disguise cost the user?
RQ2 · Compatibility, delay and bandwidth
How can two papers both report an improvement while measuring entirely different things?
early|§§2–3 · Tables 1–4|The early study identified Snowflake in a four-application sample. It measures recognizability within those implementations.
dtls|§4.2 · Table 1|The later DTLS study estimates 12.5% handshake failures for baseline and 27.0% under randomization. Each setup ran in its own observation period.
huma|Table III · India test|A different research design trades bandwidth for delivery time. For a large target page, changing decoy size led to different fetch times and bandwidth overhead.
What table would help a reader understand these findings?
One column ordering defenses from the lowest percentage to the highest.|These percentages have different units, denominators and meanings.
Separate columns for the clue addressed, evidence of reduced recognition, setup failures and user cost.|This makes the trade-off visible and leaves a blank where a paper did not measure an outcome.|yes
A column calling every failed handshake censorship.|Compatibility and ordinary network failure can interrupt setup. You need direct evidence for attribution.
Compare decisions about how to disguise traffic with measures of whether the result still works. Put each measurement beside its own baseline. A prototype can improve resemblance while cost or reliability remains uncertain.
Which papers measure both recognizability and task success on the same implementation? A gap in your selected sample is a reason to search further before claiming the entire field missed it.
pluggable transport fingerprint resistance interoperability measurement Snowflake DTLS handshake failure overhead
`)
const ideaMap={}
for(const [id,c] of Object.entries(cases)){
 for(const k of c.linkIds)ideaMap[k]=id
}
const ideaLink=k=>'#research/ideas/'+k
const ideaFields=['Observation','Comparison','Question']
function ideaTitle(k){
 const [,id,i]=k.split('_')
 return (cases[id]?.title||'Reading exercise')+' · '+(ideaFields[i]||'My note')
}
function ideaCount(k){return ideaFields.filter((_,i)=>data.notes['idea_'+k+'_'+i]?.trim()).length}
function ideaIndex(){
 return '<div class="pWrap">'+pageTitle('Research papers · Synthesis','Develop an idea','Pick a question. Read the three pieces of evidence, try a conclusion and test what would change your mind. These are starting points for a literature search.')+
 '<div class="ideaGrid">'+Object.entries(cases).map(([k,c],n)=>`<a href="${ideaLink(k)}" class="ideaTile"><span class="cap">0${n+1} · ${c.focus}</span><b>${esc(c.title)}</b><p>${esc(c.question)}</p><span>${ideaCount(k)?ideaCount(k)+' of 3 notes started · Continue':'Compare evidence'} →</span></a>`).join('')+'</div><p>RQ1 asks how a censor could recognize or interrupt access. RQ2 asks how much a defense helps and what it costs a user.</p><a href="#survey/notes">My notes &amp; export →</a></div>'
}
function chooseClaim(button,k,i){
 const answer=cases[k].answers[i],box=el('reasoning')
 document.querySelectorAll('.ideaOption').forEach(x=>{x.setAttribute('aria-pressed',String(x===button));x.classList.toggle('supported',x===button&&!!answer[2])})
 box.className=answer[2]?'reason yes':'reason rethink'
 box.innerHTML='<strong>'+(answer[2]?'Supported by these readings':'Check the inference')+'</strong><p>'+esc(answer[1])+'</p>'
}
const casePages={speed:[12,11,10],churn:[12,0,0],bridges:[9,5,15],web:[0,9,0],alarms:[6,4,11],repair:[7,10,9],disguise:[2,6,12]}
function caseSourceLink(id,i,k){
 const page=casePages[id][i]
 const url=evidenceURL(k,page)
 const label=k==='review'?'Publication record':url.includes('#page=')?'Verify on PDF p. '+page:'Verify in source'
 return '<a class="sourcePin" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+label+' ↗</a>'
}
function casePage(id){
 if(!Object.hasOwn(cases,id))return ideaIndex()
 const c=cases[id]
 return `<article class="pWrap pDetail ideaPage"><a href="#research/ideas">← All seven questions</a>
 ${pageTitle(c.focus,esc(c.title),esc(c.question))}
 <div class="pNav"><button class="outline" onclick="jumpTo('ideaQuiz')">Test a claim</button><button class="outline" onclick="jumpTo('myIdea')">My own question</button></div>
 <h2 class="pSec">1. Compare the evidence</h2>
 ${c.evidence.map(([k,pos,obs],i)=>`<div class="ideaFact"><span>${'ABC'[i]}</span><div><a href="${pGuideLink(k)}">${esc(sources[k].short)} · ${esc(sources[k].venue)} →</a><small>${esc(pos)}</small><p>${esc(obs)}</p>${caseSourceLink(id,i,k)}</div></div>`).join('')}
 ${miniChart({speed:'perf',alarms:'wails',churn:'snow',disguise:'dtls'}[id])}
 <section id="ideaQuiz" tabindex="-1" class="ideaQuiz"><div class="cap purple">2. Test a claim</div><h2>${esc(c.quiz)}</h2>
 ${c.answers.map(([label],i)=>`<button class="ideaOption" aria-pressed="false" onclick="chooseClaim(this,'${id}',${i})"><span>${i+1}</span>${esc(label)}</button>`).join('')}
 <div id="reasoning" role="status" aria-live="polite"></div></section>
 <section id="myIdea" tabindex="-1"><h2>3. Develop your own comparison</h2>
 <p>${esc(c.lesson)}</p>
 ${inputNote('idea_'+id+'_0','What did one source actually measure? Name its figure, date, population and unit.')}
 ${inputNote('idea_'+id+'_1','What does another source add or call into question? What else could explain the observation?')}
 <div class="pInfo"><strong>What evidence would change your mind?</strong><p>${esc(c.test)}</p><small>Suggested follow-up search</small><p>${esc(c.search)}</p><div class="pNav"><a target="_blank" rel="noopener noreferrer" href="https://scholar.google.com/scholar?q=${encodeURIComponent(c.search)}">Search Scholar ↗</a><a href="#survey/methods">Record your search →</a></div></div>
 ${inputNote('idea_'+id+'_2','Write your question in one sentence. Specify a transport, the situation and a measurable outcome.')}
 <details class="fold"><summary>Can I defend this question?</summary><div>Say it aloud. Define what you count and what you compare it against. Point to a specific result in two originals. Give a competing explanation. Say what finding would make you change your conclusion. If you have evidence from only one setting, narrow the claim to that setting.</div></details>
 <div class="finish"><a href="#survey/notes">My notes</a><button class="outline" onclick="exportNotes()">Export notes &amp; log</button></div></section></article>`
}

// These contextual sources have no numbered paper sections.
const fieldLimits={
 intro:'The architecture page defines relay roles. Pair it with §3.1 of the original paper for the historical observer assumptions. The relay receiving your first connection can be unreachable even if every subsequent relay functions.',
 pt:'The specification explains how Tor hands a connection to a separate program. A successful handoff means that the local interface worked. The program still has to find a reachable remote endpoint. A claim about that second step needs a measurement.',
 four:'The support page answers which options a browser user can choose. The 2026 survey compares five designs including Conjure. PTPerf benchmarks twelve systems, including research implementations. Count menu options, survey subjects and test candidates separately.',
 obfs:'The specification describes how the transport is intended to behave when the peer is unknown. A censor acting on a known destination needs no successful conversation with it. To move from design to effectiveness compare Dunna §5.1 with the later Wu §6.',
 web:'At launch the team reported 60 bridges and over 700 daily users. Neither figure tells us the chance that a new connection succeeded. The launch text describes sharing a website, while the later operational report discusses how addresses were distributed.',
 ops:'In the Russia section the team describes success with automatic distribution, rapid listing of bridges in June and a move toward another distribution channel. This sequence supports a distribution problem. The account supplies neither a controlled comparison of channels nor a breakdown of the technique that discovered each bridge.',
 fair:'The October 22 announcement concerns how often volunteers may check in with the broker. Several volunteers can share one public address. Seeing fewer matches for one high-capacity operator can be an expected redistribution of work. To assess the benefit, look for user waiting times and the frequency of usable matches alongside volunteer statistics.',
 region:'The same country can contain providers that apply different rules to fixed and mobile services. Record the date of the recommendation, transport and network type. A help page is designed to get one person connected. It has no denominator of all unsuccessful attempts.',
 oct:'The October team note raises a possible failure at an intermediary used during setup. In Snowflake Figure 2 this would happen before a peer is selected. A healthy volunteer pool would therefore be compatible with failed starts. Investigative notes alone do not prove that the intermediary caused the failures.',
 dec:'The December 17 list includes possible interference and overloaded infrastructure. Separate those hypotheses from confirmed incidents. A fall in usage is compatible with either. A useful follow-up would compare setup failures with delay after successful setup during the same period.',
 ooni:'The report documents signs of blocking on some Russian networks from December 1, 2021. Contrasting outcomes across networks make the provider part of the evidence. A failed direct Tor connection cannot establish the fate of a WebTunnel deployment introduced years later.',
 metrics:'One client connected for four hours can contribute as much session time as four clients connected for one hour each. Figure 5 of the Snowflake paper explains the estimate. A drop in average simultaneous clients may reflect shorter sessions even with the same number of arrivals.',
 call:'Read the time labels on the counts. Sixty at launch and 143 at the later call refer to stock at two moments. The difference of 83 is a net change. It cannot tell you the number joining if some also left.',
 village:'The follow-up reports 207 additions against a target of 200. New additions are a flow over a period, whereas total operating bridges are a stock on a date. An operator campaign can achieve its target while the accessible share in one region remains unknown.',
 prisma:'The flow tracks records, retrieved reports and the studies those reports describe. If a manuscript and proceedings version describe one experiment, record both discovery paths but count the underlying study once. A published bibliography total is never your search total.'
}
function jumpTo(k){const n=el(k);n.focus({preventScroll:true});n.scrollIntoView({block:'start'})}
function evidenceURL(k,page){
 const u=closeReadings[k]?.url||sources[k].url
 return u+(page&&u.endsWith('.pdf')?'#page='+page:'')
}
function paperEvidence(k){
 const r=closeReadings[k]
 if(!r)return '<div class="fieldRead"><b>What can this web source establish?</b><p>'+esc(fieldLimits[k])+'</p></div>'
 const limited=previewGuides.has(k),pdf=r.url.endsWith('.pdf')
 const hint=limited?'Publisher summary only. The full methods and tables still need checking.':k==='review'?'Use PDF pages in your 35-page copy. The DOI opens the publication record.':pdf?'Pages count the cover sheet in the linked PDF. Section and figure labels help if your edition differs.':'Use the named sections in the linked manuscript.'
 return `<section class="pSections closeRead" id="walk" tabindex="-1">
 <div class="pNav pReturn"><h2>${limited?'What the preview supports':'Section by section'}</h2><button class="outline" onclick="pExpand(this)">Expand all</button></div>
 <small>${hint} The headings and explanations are paraphrases. Green boxes are study prompts.</small>
 <div class="folds">${r.rows.map(([page,title,body,prompt],i)=>`<details class="fold" ${i===0?'open':''}><summary><span class="unitNo">${i+1}</span>${esc(title)}</summary>
 <div><p>${esc(body)}</p><div class="readingTask"><strong>Think it through</strong> ${esc(prompt)}</div>
 ${page&&k==='review'?'<b class="surveyPage">Your PDF · p. '+page+'</b>':'<a class="pdfPin" target="_blank" rel="noopener noreferrer" href="'+esc(evidenceURL(k,page))+'">'+(limited?'Publisher preview':pdf&&page?'Check PDF p. '+page:pdf?'Check the paper':'Check the manuscript')+' ↗</a>'}
 ${i+1<r.rows.length?`<button class="nextUnit" onclick="nextEvidence(this)">Next section ↓</button>`:''}</div></details>`).join('')}</div>
 </section>`
}
function nextEvidence(b){
 const n=b.closest('details').nextElementSibling
 if(!n)return
 n.open=true
 n.querySelector('summary').focus({preventScroll:true})
 n.scrollIntoView({block:'start'})
}
const chartSets={
 snow:['How much of the starting pool appeared again?','§4.3 · Figure 7 and accompanying text',12,'%',100,[['1 h later',97.3],['12 h later',68.8],['24 h later',38.2],['40 h later',27.6]],'The windows are each a day long. The bars count repeated addresses, with one vote per address. The remaining user capacity is unknown.'],
 perf:['Same short web task, two periods','§5.3 · Figure 10 and accompanying text',12,' s',5,[['Before Sep 2022',3.42],['After Sep 2022',4.77]],'Means for the Tranco curl test, in seconds. The 1.35-second difference includes whatever else changed between measurement periods.'],
 dtls:['Estimated handshake failures','§4.2 · Table 1',6,'%',30,[['Baseline',12.5],['Mimicry',18.2],['Randomization',27.0],['Chrome extension',25.8]],'Traffic varied across 24-hour observations. A failed handshake alone does not identify a censor.'],
 wails:['How many alerts are correct?','§IV · Table I, entropy and header row',6,'%',100,[['Equal classes',97],['1 per 1,000 normal',3]],'Precision depends on the mix of traffic. Try changing the mix below.'],
 dual:['Of 414 known relays, how many were found?','Table 1',4,'',414,[['Detected',96],['Missed',318]],'These bars describe the target group only. Overall accuracy includes 97,651 other servers.']
}
function miniChart(k){
 const c=chartSets[k]
 if(!c)return ''
 const [title,caption,page,unit,max,bars,body]=c
 return `<figure class="eChart"><figcaption>${esc(title)}</figcaption>${bars.map(([label,val])=>`<div class="eBar"><span>${esc(label)}</span><div aria-hidden="true"><i style="width:${100*val/max}%"></i></div><b>${val}${unit}</b></div>`).join('')}
 <p>${esc(body)}</p><a target="_blank" rel="noopener noreferrer" href="${esc(evidenceURL(k,page))}">${esc(sources[k].short)} · ${esc(caption)} ↗</a>
 ${k==='wails'?`<div class="baseLab"><label for="ratio">For every 100 target flows, how many ordinary flows?</label><select id="ratio" onchange="el('mixResult').innerHTML=mixText(Number(this.value))"><option value="100">100 ordinary</option><option value="1000">1,000 ordinary</option><option value="10000">10,000 ordinary</option><option value="100000" selected>100,000 ordinary</option></select><div id="mixResult" aria-live="polite">${mixText(100000)}</div></div>`:''}</figure>`
}
function mixText(n){
 const wrong=Math.round(.03*n),total=98+wrong
 return `<b>${(9800/total).toFixed(1)}% of alerts are correct.</b> At the rounded rates in the table, 98 targets are recognized. Three percent of the ordinary flows produce ${wrong.toLocaleString('en-US')} false alarms. Divide 98 by the ${total.toLocaleString('en-US')} total alerts. This is a worked example.`
}
function comparePrompt(k){
 const tag=ideaMap[k],c=cases[tag]
 return `<div class="ideaGate"><span class="cap">Bring it into your survey · ${esc(c.focus)}</span><h2>${esc(c.title)}</h2><p>${esc(c.question)}</p><a href="${ideaLink(tag)}">Compare three observations &amp; test a claim →</a></div>`
}
