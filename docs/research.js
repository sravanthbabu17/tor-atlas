const fieldStories=[
 ['Dec 2026','Russia & Iran','Why “under investigation” matters','On 17 December the Tor team was still investigating possible DTLS interference in Russia. Its Iran work listed both proxy overload and possible blocking. It also tracked problems with the distribution of malfunctioning WebTunnel bridges.','These work items identify competing explanations. They do not measure the percentage of users affected.','What evidence would distinguish a bad bridge from network interference?','dec snow','Operator notes'],
 ['Oct 2026','Russia','A working proxy can be hard to find','On 29 October, the Tor team discussed a suspected block affecting a CDN edge during Snowflake setup. In the same month, Tor’s regional guidance described several transports working on some networks.','A setup problem affecting some connections is compatible with successful sessions elsewhere. The exact cause and scope remained uncertain.','What if a classifier never sees the proxy connection because matching fails first?','oct region','Operational lead'],
 ['2026 manuscript','WebTunnel','When HTTPS has a recognizable shape','CenKL compares nine proxy configurations with a real TLS baseline. For its WebTunnel test, both the server’s TLS behavior and the upgrade into a tunnel contributed distinct patterns.','This is a testbed diagnosis and depends on configuration. The authors list IEEE S&P 2027, which is forthcoming at this guide’s cutoff.','How would you test whether the same pattern survives software and server changes?','cen web','Forthcoming research'],
 ['2026 · Issue 4','Bridge distribution','Can checking for blocks expose a bridge?','Troll Patrol proposes anonymous user reports to help decide which bridges warrant verification. Scanning every bridge can disclose addresses that a censor had not learned.','The new proposal addresses measurement and abuse. It does not show the Tor network deployed the full scheme.','Could a system learn about failures without revealing either users or still-working bridges?','troll lox','Research design'],
 ['Jun 2025','Russia','Why a convincing website can still disappear','Tor reports that censors began listing most of its distributed WebTunnel bridges. It adapted how it distributed them. This suggests that endpoint discovery can defeat access even when a server looks ordinary.','This account describes an operational response. It does not prove which discovery method was used or that every private bridge failed.','Compare software-bundled addresses with privately distributed addresses. What else changed at the same time?','ops web delay','Operator report'],
 ['2025 paper','Iran','One country, different networks','Alaraj and Wustrow examined hundreds of millions of proxy connections over 20 months from the infrastructure side. They observed differences between providers in Iran.','The observations are for refraction networking. Treat them as evidence about that deployment and the importance of vantage point.','Would a single national success rate hide conflicting experiences?','iran con','Field measurement'],
 ['Oct 2022 – Sep 2023','Iran & shared infrastructure','Three explanations for lost users','The Snowflake paper describes a TLS fingerprint block in Iran, a performance bug during a high-load period and a later cloud infrastructure change. The graph alone could not tell them apart.','These are dated incidents with distinct contexts. They cannot explain every later decline in user counts.','Read the deployment history next to PTPerf. Which conclusions about speed survive the comparison?','snow perf','Deployment study'],
 ['Nov 2021 · study published 2023','China','Random-looking traffic can stand out','Wu et al. found evidence of a passive filter affecting fully encrypted traffic including obfs4. Certain traffic was exempted. The researchers tested the inferred rules against a separate sample of ordinary traffic.','They estimated possible collateral damage of roughly 0.6% under broad application on that sample. This is not a nationwide measurement.','Which parts are observed filtering, which are inferred rules, and which are simulated consequences?','wu wails','Measurement and simulation']
]
const fullTitle='Tor Pluggable Transports: Censorship Resistance, Attacks, and Defenses'
const rq1='Which observable patterns and infrastructure dependencies help a censor recognize or block a Tor transport?'
const rq2='Which defenses preserve access, and what do users pay in time, bandwidth or reliability?'
const plan=[
 ['½ page','Question and motivation','Describe a person who has a working internet connection but cannot reach a public entry. State what is at stake and the two questions. Make the contribution a comparison you can actually support.','intro sok review'],
 ['¾ page','Scope, threat model and method','Define a local on-path censor, its possible actions and what you leave out. Choose a justified set of transports. Explain dates, databases and selection rules. Credit the 2026 review and explain your different comparison.','review prisma'],
 ['1½ pages','RQ1 · How access fails','Organize by failure point. Compare address discovery with recognizable traffic and failed rendezvous. Use at least two transports in each comparison where evidence permits. Separate a vulnerability from an observed block.','wu tls ops snow'],
 ['1½ pages','RQ2 · Which defense helps, at what cost?','Pair each failure with a defense, a residual risk and a measurable cost. A compact table can show which studies actually measured reachability, latency, throughput or recovery. Leave unavailable cells explicitly unmeasured.','perf snow lox troll'],
 ['¾ page','Limitations, open problems and conclusion','Choose two unanswered questions. Say which measurements could change the answer. Revisit both research questions and limit conclusions to the studied settings.','cen iran wails'],
 ['1 page','References and final checks','Reserve space for references until your instructor clarifies the page rule. Check metadata, citations, page count and readability in the ACM two-column proceedings template. Cite the overlapping survey explicitly.','review']
]
const pairs=[
 ['Stable or exposed?', 'snow','enumeration','Which measurements describe the number of volunteers, and which describe how much the service depends on a few of them?'],
 ['Evidence after a change','enumeration','fair','Can a distribution change announced in October 2026 be evaluated by observations from 2025? Propose a before-and-after measure.'],
 ['Design and maintenance','early','dtls','What changed between the old application sample and the later prototype?'],
 ['Supply or access?', 'village','ops','Can a successful volunteer campaign coexist with poor access on a particular network?'],
 ['Speed or software bug?','perf','snow','Compare the calendar periods and tasks. A bug is a plausible contributor. Can the two sources isolate its effect?'],
 ['Does blending in protect an address?','web','ops','Which mechanism does the design address? What happened after addresses circulated? What remains uncertain?'],
 ['Did the censor deploy it?','wu','tls','Compare the observer, network and outcome. Which paper measures censorship and which tests a possible technique?'],
 ['Who learns a bridge?','lox','troll','Distinguish giving out addresses from verifying that they still work. What could each stage reveal?'],
 ['Newer WebTunnel evidence','review','cen','What could the 2026 survey infer from design and operational reports? Which test configuration does the advance paper add?']
]
let comparePair=['perf','snow']
function researchPage(){
 switch(item){
 case 'fields':return pageTitle('Evidence · 29 December 2026','From research to real networks','A dated reading guide to reported events, measured results and open investigations. The newest operational note here is from 17 December 2026.')+
 keyIdea('Read the evidence in two passes','First identify what happened and where. Then decide how strongly the source supports a cause. This is a curated snapshot, not a live availability monitor.')+
 `<div class="filters"><label for="fieldSelect">Show cases for</label><select id="fieldSelect" onchange="showFields(this.value)">${['All topics','Russia','Iran','China','WebTunnel','Bridge distribution','Snowflake'].map(x=>'<option>'+x+'</option>').join('')}</select></div><div id="fieldCards">${fieldCards('All topics')}</div><a class="primary" href="#evidence/compare">Compare sources</a>`
 case 'papers':return pageTitle('Evidence','Reading list','Open a source for its finding, limits and a reading task. Mark it read once you have checked the original.')+
 `<div class="flex"><button class="outline" onclick="coreFilter()">Start with six sources</button><button class="outline" onclick="clearFilters()">Show all</button></div><div class="filters"><input type="search" aria-label="Filter sources" id="filter" placeholder="Find an author, topic or venue" oninput="listPapers()"><select id="kind" aria-label="Source type" onchange="listPapers()">${['All types','Research','Survey','Operations','Documentation','Preprint','Extended abstract','Forthcoming','Method','First six','Read','Unread'].map(x=>'<option>'+x+'</option>').join('')}</select></div><div id="papers"></div>`
 case 'compare':return pageTitle('Evidence','Compare two sources','Choose a pairing or pick any two sources. Use the difference between them to develop your own argument.')+
 `<div class="picks">${pairs.map(([s],i)=>`<button onclick="choosePair(${i})">${s}</button>`).join('')}</div>
 <div class="pair">${comparePair.map((v,i)=>`<label class="field">Source ${i+1}<select id="pair${i}" onchange="manualPair(${i},this.value)">${Object.values(sources).map(s=>`<option value="${s.id}" ${v===s.id?'selected':''}>${s.short} · ${s.venue}</option>`).join('')}</select></label>`).join('')}</div><div id="pairOutput"></div>`
 case 'plan':return pageTitle('Survey desk · Study plan','Your six-page survey','Use the research questions as your filter for every paper. Write the argument yourself and use the evidence checks to test it.')+
 `<section class="lab"><div class="cap purple">Privacy in Distributed Systems</div><h2>${fullTitle}</h2><h3 class="section">RQ1 · Detection and blocking</h3><p>${rq1}</p><h3>RQ2 · Effectiveness and cost</h3><p>${rq2}</p></section>`+
 section('A comparison worth testing','Try organizing the survey around the earliest step that fails. This is a suggested lens. Follow the evidence if it points elsewhere.')+
 cards([['Finding an entry','Can a user obtain a working address or contact the broker? Compare obfs4 distribution, WebTunnel listings and Snowflake rendezvous.'],['Starting a connection','Does the first exchange stand out? Compare random-looking traffic, a library-specific fingerprint and a web tunnel’s shape.'],['Keeping a session usable','Can it recover from a lost proxy? How long does a page take? Separate failure frequency from delay among successful sessions.']])+
 keyIdea('Keep the scope manageable','One option is to compare obfs4, Snowflake and WebTunnel in depth, using meek and Conjure as contrasts. Explain your inclusion rule. Treat implementation fingerprints as distinct within your discussion of structural clues. Keep traffic correlation as a scope boundary.')+
 section('A suggested page budget','This plan counts references within six pages. Adjust it to your professor’s rule. Check the reference requirements for your course and support every claim.')+
 rows(plan.map(([space,t,body,ids])=>['<span class="pg">'+space+'</span>'+t,body+refs(ids)]))+
 section('Build one paragraph from evidence','Use these prompts to make a connection between studies. A summary of one paper at a time will not answer either research question.')+
 `<div class="pad">${[['argument','What precise claim are you investigating?'],['support','Which two studies support or qualify it? Record pages and measurements.'],['difference','What differs in date, task, traffic mix, or type of observer?'],['limit','What cannot be concluded, and what evidence would change your mind?']].map(x=>inputNote(...x)).join('')}</div><div class="flex"><a class="primary" href="#evidence/compare">Compare two papers</a><a class="outline" href="#survey/check">Check citation examples</a></div>`
 case 'methods':return methodsPage()
 case 'check':return pageTitle('Survey desk','How to check citations','Eleven examples of how to check records and scope. Check the original venue record and whether the experiment actually answers your question before citing it.')+
 `<div class="pad"><h3>[1] Domain fronting</h3><p>David Fifield, Chang Lan, Rod Hynes, Percy Wegmann and Vern Paxson. PoPETs, 2015. Use this paper for domain fronting. Use a Tor architecture source for onion routing.</p>${refs('front intro')}<hr><h3>[3] Snowflake</h3><p>Cecylia Bocovich, Arlo Breault, David Fifield, Serene and Xiaokang Wang. USENIX Security, 2024. The published title is “Snowflake, a censorship circumvention system using temporary WebRTC proxies.”</p>${refs('snow')}<hr><h3>[7] The 35-page survey</h3><p>Ban Alomar and Zouheir Trabelsi. IEEE Open Journal of the Communications Society, 2026. DOI 10.1109/OJCOMS.2026.3744697. Verify the authors on the first page of the paper.</p>${refs('review')}</div>`+
 citationChecks()+
 section('A practical verification routine')+rows([['1. Match the record','Find the official proceedings entry or DOI. Compare every author, title, venue and year. Download the publisher’s BibTeX and check capitalization of Tor, WebRTC and transport names.'],['2. Check the actual claim','Read the experiment, figure caption, data dates and limitations. Record the page number. Cite the review for its synthesis and the primary source for its measurements.'],['3. Defend the sentence','Close the paper. State the problem, who observed what, the main result and one exception in your own words. Reopen it and check what you missed.']])+
 '<a class="primary" href="#evidence/papers">Open reading list</a>'
 case 'notes':return notesPage()
 }
}
function fieldCards(q){return fieldStories.filter(a=>q==='All topics'||a.slice(1,5).join(' ').includes(q)).map(([d,place,t,obs,lim,question,ids,kind])=>`<article class="pad"><div class="between"><span class="tag">${kind}</span><small>${place} · ${d}</small></div><h2 style="margin-top:16px">${t}</h2><p>${obs}</p><p><strong>Limit</strong> · ${lim}</p><div class="model">${question}</div>${refs(ids)}</article>`).join('')}
function showFields(q){el('fieldCards').innerHTML=fieldCards(q)}
const firstSix=['review','snow','wu','perf','wails','troll']
function coreFilter(){el('kind').value='First six';el('filter').value='';listPapers()}
function clearFilters(){el('kind').value='All types';el('filter').value='';listPapers()}
function listPapers(){
 let q=el('filter').value.trim().toLowerCase(),k=el('kind').value
 let subset=(k==='First six'?firstSix.map(id=>sources[id]):Object.values(sources)).filter(s=>(['All types','First six'].includes(k)||k===s.kind||k==='Read'&&data.read.includes(s.id)||k==='Unread'&&!data.read.includes(s.id))&&Object.values(s).join(' ').toLowerCase().includes(q))
 el('papers').innerHTML=`<small>${subset.length} shown · ${data.read.length} of ${Object.keys(sources).length} originals marked read</small>`+subset.map(s=>`<article class="paper"><div class="between"><span class="tag ${data.read.includes(s.id)?'ok':''}">${data.read.includes(s.id)?'Read · ':''}${s.kind}</span><span>${s.short} · ${s.venue}</span></div><h3>${s.title}</h3><p>${s.result}</p><button onclick="openSource('${s.id}')">${icon('book')} Source notes</button> · <a href="#research/guides/${s.id}">Read full guide</a></article>`).join('')+(subset.length?'':'<p>No match. Try another term or choose Show all.</p>')
}
function choosePair(i){comparePair=pairs[i].slice(1,3);comparePair.forEach((v,j)=>el('pair'+j).value=v);comparison()}
function manualPair(i,v){comparePair[i]=v;comparison()}
function comparison(){
 let [a,b]=comparePair
 if(a===b){el('pairOutput').innerHTML='<p>Pick a different second source to compare.</p>';return}
 let suggest=pairs.find(p=>p.slice(1,3).includes(a)&&p.slice(1,3).includes(b))
 el('pairOutput').innerHTML=`<div class="pair">${[a,b].map(id=>{let s=sources[id];return `<section class="pad"><span class="tag">${s.kind}</span><h3>${s.title}</h3><p>${s.result}</p><h3>Claim boundary</h3><p>${s.caution}</p>${refs(id)}</section>`}).join('')}</div>`+keyIdea('Question to test',suggest?suggest[3]:'What common claim could these sources support? Check that their settings and units are comparable. If they differ, explain why.')+inputNote('pair_'+[a,b].sort().join('_'),'Record a connection and one limitation in your own words.')
}
function methodsPage(){
 return pageTitle('Survey desk','Keep a search log','Use PRISMA’s reporting ideas to document what you actually searched. Start with the academic venues in your course brief.')+
 keyIdea('State what you did','A structured narrative survey can explain its search and selection choices. Use the term “systematic review” only if your method and reporting support it. Never reuse the 35-page survey’s counts.')+
 rows([['Where should I look?','Start with USENIX Security, ACM CCS, IEEE S&P, PETS and NDSS. Search DBLP and publisher archives, check related IMC work, and follow citations from your anchor studies. Check course eligibility for additional venues. Use operational notes to verify dates, clearly labeled as such.'],
 ['What should I search?','Try (“obfs4” OR “Snowflake” OR “WebTunnel”) AND (“censorship” OR “blocking” OR “performance”). Repeat with “bridge distribution”, “false positives”, “rendezvous” and “reachability”. Search each name separately where Boolean queries are unavailable. Check June–December 2026 separately and record your actual end date.'],
 ['How do I choose?','Include a paper when its adversary, experiment or user cost helps answer RQ1 or RQ2. Tag designs, measurements and operational reports separately. Deduplicate versions. Record a reason for excluding pure deanonymization studies or work without a relevant transport link.']])+refs('prisma review')+
 `<a class="outline" href="#research/export">Review selections &amp; export Excel</a><form class="pad" id="logForm" onsubmit="addLog(event)"><h2>Record one search</h2><div class="pair"><label class="field">Date<input name="date" type="date" required></label><label class="field">Database or venue<input name="venue" required placeholder="USENIX Security"></label></div><label class="field" style="margin-top:16px">Exact query or browsing method<textarea name="q" rows="2" required></textarea></label><div class="pair"><label class="field">Records found<input name="found" type="number" min="0" required></label><label class="field">New records retained<input name="kept" type="number" min="0" required></label></div><label class="field" style="margin:15px 0">Papers kept, duplicates and reasons for exclusion<textarea name="why" rows="3" required></textarea></label><p role="alert" id="logError"></p><button class="primary">Save search</button></form>
 <div id="logs">${logs()}</div>${inputNote('method','Describe screening, full-text exclusions and your final unique paper count.')}<div class="finish"><button class="outline" onclick="exportNotes()">Export notes & log</button></div>`
}
function addLog(e){
 e.preventDefault();let entry=Object.fromEntries(new FormData(e.target));if(+entry.kept>+entry.found){el('logError').textContent='Retained count cannot exceed the number found.';return}
 data.log.push(entry);save();e.target.reset();el('logError').textContent='';el('logs').innerHTML=logs();notify('Search added')
}
function logs(){return '<h2 class="section">Saved searches · '+data.log.length+'</h2>'+data.log.map((a,i)=>`<div class="paper log"><div class="between"><b>${esc(a.venue)}</b><small>${esc(a.date)}</small></div><p>${esc(a.q)}</p><span class="tag">${a.found} found · ${a.kept} retained</span><p>${esc(a.why)}</p><button onclick="removeSearch(${i},this)">Remove</button></div>`).join('')}
function removeSearch(i,b){if(!b.dataset.ok){b.dataset.ok='1';b.textContent='Confirm removal';return}data.log.splice(i,1);save();el('logs').innerHTML=logs()}
function noteTitle(k){
 if(k.startsWith('idea_'))return ideaTitle(k)
 if(sources[k])return sources[k].short+' · '+sources[k].title
 if(k.startsWith('lesson'))return lessons[Number(k.slice(6))][0]
 if(k.startsWith('oral'))return oral[Number(k.slice(4))][0]
 if(k.startsWith('pair_'))return k.split('_').slice(1).map(s=>sources[s].short).join(' and ')
 return ({own:'Notebook',method:'Search method',argument:'Claim',support:'Evidence',difference:'Comparison',limit:'Limitations'})[k]||k
}
function notesPage(){return pageTitle('Survey desk','My notes','Your lesson notes, source checks, comparisons and viva prompts stay in this browser. Download a copy before switching devices or clearing browser data.')+
 `<button class="primary" onclick="exportNotes()">${icon('download')} Export notes & log</button><section class="pad">${inputNote('own','Questions, ideas and next steps')}</section>`+
 rows(Object.keys(data.notes).filter(k=>k!=='own'&&data.notes[k].trim()).map(k=>[noteTitle(k),inputNote(k,'Edit this note')]))+logs()+'<a class="outline" href="#survey/methods">Open search log</a>'}
function exportNotes(){
 let out='# '+fullTitle+'\n\n'+rq1+'\n\n'+rq2+'\n\n## My notes\n'
 for(let [k,v] of Object.entries(data.notes)){if(v.trim())out+='\n### '+noteTitle(k)+'\n'+(sources[k]?sources[k].url+'\n':'')+'\n'+v+'\n'}
 out+='\n## Search log\n'
 for(let a of data.log)out+='\n### '+a.date+' · '+a.venue+'\n\n'+a.q+'\n\n'+a.found+' found, '+a.kept+' retained\n\n'+a.why+'\n'
 out+='\n## Originals marked read\n\n'+data.read.map(id=>'- '+sources[id].title+' · '+sources[id].url).join('\n')
 out+='\n\n## Questions to review\n\n'+quiz.filter((q,i)=>data.review[i]===false).map(q=>'- '+q[1]).join('\n')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out],{type:'text/markdown;charset=utf-8'}));a.download='Tor-Atlas-notes.md';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function citationChecks(){
 const check=[
 ['[2] Framework · matching record','Khattak et al., PoPETs 2016, is a useful conceptual source. Pair a deployment claim with a study that actually measured it.','sok'],
 ['[4] Measurement survey · check the venue','Check the venue carefully. A related work by Wendzel et al. is “A survey of internet censorship and its measurement: Methodology, trends, and challenges” in Computers & Security. Read it independently before choosing whether it fits.','https://doi.org/10.1016/j.cose.2025.104732'],
 ['[5] Future architectures · check the scope','A related paper is “SoK: The Spectre of Surveillance and Censorship in Future Internet Architectures” by Michael Wrana, Diogo Barradas and N Asokan, PoPETs 2025. It has a broader scope than Tor transports.','https://doi.org/10.56553/popets-2025-0073'],
 ['[6] Traffic splitting · check the publication type','The matching record by Anna Harbluk Lorimer, Rob Jansen and Nick Feamster is an extended abstract at FOCI 2024. The authors outline a design and planned evaluation. It cannot support a measured performance gain.','https://www.petsymposium.org/foci/2024/foci-2024-0004.php'],
 ['[8] Post-quantum proposal · check review status','A manuscript by Ban AlOmar and Zouheir Trabelsi was posted on SSRN on 7 October 2026. A preprint record alone does not establish peer review or deployment. Avoid relying on the claim without independent support.','https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7576640'],
 ['[9] MUFFLER · different threat model','Seo et al., IEEE INFOCOM 2025. The paper addresses flow correlation. Use it only to explain the boundary with deanonymization unless you verify a claim directly about censorship resistance.','https://doi.org/10.1109/INFOCOM55648.2025.11044472'],
 ['[10] Brewing Under Pressure · title correction','The CCS 2026 title is “Brewing Under Pressure: More Realistic Tor Flow Correlation Considering Low FPRs” by Jeon et al. It studies flow correlation. For false alerts in circumvention detection, start with Wails et al. instead.','https://www.robgjansen.com/publications/espresso-ccs2026.html'],
 ['[11] RECTor · check the year and relevance','The indexed issue is IEEE Communications Magazine 64(11), pp. 27–33, 2026. Distinguish the final issue year from earlier versions. This study concerns correlation. It cannot establish transport performance in a censorship event.','https://doi.org/10.1109/MCOM.001.2500251']]
 return section('Eight more verification examples','A related publication is a lead to read. It is not automatically a replacement citation.')+
 rows(check.map(([title,desc,url])=>[title,'<p>'+desc+'</p>'+(sources[url]?refs(url):ext(url,'Check record'))]))+refs('wails wu')
}
