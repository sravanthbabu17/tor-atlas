// The quiz is self-contained and records answers locally.
const quiz=[
['Tor basics','A website sees a Tor exit address. What could still identify the visitor to the website?', ['The number of relays','Signing in with a personal account','The guard’s choice of circuit'],1,'Tor separates network addresses. The user can still hand identity information directly to a site.','intro',0],
['Access','A censor knows the IP address of an obfs4 bridge. What is the simplest explanation for a block before the handshake?', ['The address is on a denylist','The Tor layers were decrypted','The exit revealed the client’s identity'],0,'Routing needs a visible destination. An address filter can act before the bridge and client exchange their first application message.','delay',1],
['Randomness','Which statement fits the 2023 Great Firewall study?', ['Every unknown protocol was blocked everywhere','A random stream proves that a user runs Tor','Some traffic was exempted and filtering used simple observable properties'],2,'The researchers inferred particular rules and limits on where those rules were applied. A suspicious pattern is evidence with uncertainty.','wu',3],
['Transports','A Snowflake user cannot reach the broker. Why might adding more volunteers fail to help?', ['The broker is the exit relay','The user cannot get matched to those proxies','Every volunteer has the same IP address'],1,'Rendezvous happens before the data path. Extra capacity after the failed step does not repair it.','snow',2],
['Transport goals','A working session survives switching away from a blocked volunteer. What did that demonstrate most directly?', ['Session resilience and continued access','Proof the censor could never detect the connection','Protection against an observer watching both ends'],0,'Recovering from a block helps unblockability. The censor may still recognize the traffic.','snow',5],
['Classification','A distinctive handshake disappears when one software library changes its defaults, while the protocol stays the same. What fits best?', ['An architectural weakness','An address leak','An implementation fingerprint'],2,'The clue comes from a software choice. Ask whether other implementations of the same protocol share it.','review',3],
['Observation','An observer records existing packet times, then a different machine contacts a service to investigate it. Which sequence fits?', ['Two passive events','Passive observation followed by active probing','Website fingerprinting followed by correlation'],1,'Passive observation creates no new exchange. A deliberate test of the service is active.','active',3],
['Metrics','Nine correct alerts and 100 false alerts. How precise is the detector?', ['About 8.3%','90%','About 1%'],0,'There are 109 alerts. Nine divided by 109 is about 0.083. To calculate recall you also need the missed targets.','wails',4],
['Methods','A detector labels traffic accurately inside a cooperating ISP. Which claim is justified?', ['Every state uses it','It can block every version of the protocol','The detector was evaluated on that network’s traffic'],2,'A realistic evaluation supports feasibility. Attribution to a real censor requires separate evidence.','tls',6],
['Evidence','Four transports in support documentation and twelve in an experiment. What explains this?', ['One counts listed browser options and the other measures a wider set','Eight protocols have necessarily disappeared','Each transport has three modes'],0,'Check the inclusion rule and date before comparing counts. The 2026 review uses a third scope of five designs.','perf',2],
['Interpretation','What should accompany a 2023 Snowflake page-load measurement?', ['A claim that slow pages prove censorship','The task, dates, statistic, load and relevant implementation history','A claim that 2026 users see the same times'],1,'PTPerf and the Snowflake deployment paper together explain why the measurement period matters.','snow',5],
['Scope','Which question most directly addresses the first research question?', ['Can the observer recognize the final web page?','Can an observer link entry and exit flows?','Which observable properties could let a censor recognize or block a transport?'],2,'Your main threat is loss of access. Correlation and website inference set boundaries on the privacy claims.','review',7],
['Research frontier','CenKL finds unusual traffic shapes for one WebTunnel configuration. What follows?', ['A measurable difference merits testing in more settings','A government has deployed the method','Every HTTPS host reveals WebTunnel'],0,'Configuration, reference traffic and the distance measure matter. A measured statistical difference is not a national blocking rate.','cen',6],
['Source quality','A December meeting note lists possible filtering for investigation. How should it appear in a survey?', ['As a proven, nationally deployed attack','As a dated operational lead with uncertainty','As a replacement for a peer-reviewed performance study'],1,'Provisional reports can motivate research. Clearly label the evidence behind the claim.','dec',6]
]
const oral=[
 ['Why do pluggable transports exist if Tor is encrypted?','Start with the visible destination and handshake. Explain the difference between content secrecy and hiding use of the tool. Give a known-address example.','What if the bridge is never advertised but its traffic still stands out?',1,'wu'],
 ['Explain the difference between a bridge, a proxy and a transport without jargon.','A bridge is a less publicly listed entry. A proxy forwards traffic. A transport changes the first connection. Snowflake’s volunteer and bridge are separate roles.','Where does the Snowflake broker fit, and does it carry the website data?',2,'snow'],
 ['Are all unknown protocols blocked by the Great Firewall?','Limit the claim by year and network. Explain the researchers’ evidence for exemptions and other heuristics. Mention ordinary encrypted traffic and collateral damage.','Why is the 0.6% estimate conditional?',3,'wu'],
 ['Compare obfs4, Snowflake and WebTunnel when bridge addresses become public.','Identify the immediate destination for each one. Distinguish shared web hosting, a known fixed bridge and a pool of temporary volunteers. Discuss the shared dependencies that remain.','Does changing the volunteer solve a broker outage?',2,'ops'],
 ['How can an implementation fingerprint differ from a design weakness?','Explain which component produces the signal. Compare one library’s defaults with a required handshake behavior. Consider whether another compliant implementation might avoid it.','What evidence would you need before claiming a patch fixed the weakness?',3,'review'],
 ['Explain the base-rate problem without a formula.','Start with ten targets in ten thousand connections. Nine correct alerts and about a hundred wrong ones give low precision. Explain the denominator and the cost of blocking.','What changes if the evaluation groups many flows per server?',4,'wails'],
 ['Why might different papers rank transport performance differently?','Define the measured task and date. Discuss median page-load time, server load and the reported Snowflake bug. Separate failed attempts from successful ones.','Which experiment would you repeat after the fix?',5,'perf'],
 ['Why include surveillance if your paper is about censorship?','Separate detecting a tool from inferring a destination and linking two ends. Use surveillance to bound privacy claims. Keep the primary analysis about access.','Can a local observer infer a website without seeing the exit?',3,'review'],
 ['What would your survey contribute beyond Alomar and Trabelsi?','Credit their taxonomy, state your narrower comparison and explain how a newer operational report could qualify a claim. Use your own selected evidence.','Which of their claims would be hardest to generalize beyond the studied countries?',7,'review'],
 ['When does a drop in Tor use support a censorship claim?','List rival causes including outages, bugs and load. Ask for controls, multiple networks and evidence that the suspect step failed. Give a specific dated example.','How would the wording change if the evidence were only a meeting note?',6,'dec'],
 ['Which transport is best today?','Ask for a place, period, ability to obtain a bridge, censor model and user task. State which evidence would support a conditional recommendation.','Would the fastest successful download decide your answer if most users could not connect?',5,'region'],
 ['How did you choose papers and avoid cherry-picking?','Give the search date, queries, inclusion rules, duplicate handling and exclusions from your own log. Distinguish operations from research. Mention one unresolved limitation.','What changed after the survey’s May 2026 cutoff?',7,'prisma']
]
let qi=0,oi=0,locked=false
function practicePage(){
 if(item==='review'){
  let missed=quiz.map((q,i)=>data.review[i]===false?i:-1).filter(i=>i>=0)
  return pageTitle('Viva practice','Review queue','Your most recent incorrect answers stay here until you answer them correctly.')+
  (missed.length?missed.map(i=>`<section class="paper"><span class="tag">${quiz[i][0]}</span><h3>${quiz[i][1]}</h3><div class="flex"><button class="outline" onclick="qi=${i};location.hash='viva/quiz'">Try again</button><a class="outline" href="#learn/${quiz[i][6]}">Revisit lesson</a></div></section>`).join(''):'<div class="pad">No questions are waiting for review.</div>')+'<a class="primary" href="#viva/quiz">Open quiz</a>'
 }
 let isQuiz=item==='quiz'
 locked=false
 return pageTitle('Viva practice',isQuiz?'Check your understanding':'Explain it in 60 seconds',isQuiz?'Choose an answer, then explain why the other options fail. Mistakes go into your review queue.':'Say your answer out loud before checking the key points. Try the follow-up without looking at your notes.')+
 `<div id="exercise">${isQuiz?quizView():oralView()}</div>`
}
function quizView(){
 let [theme,q,choices]=quiz[qi],right=Object.values(data.review).filter(Boolean).length
 return `<section class="lab"><div class="between"><span class="tag">${theme}</span><small>Question ${qi+1} of ${quiz.length}</small></div><h2 class="question">${q}</h2>${choices.map((s,i)=>`<button class="opt" onclick="answer(${i})"><b>${'ABC'[i]}</b>${s}</button>`).join('')}<div id="feedback" aria-live="polite"></div><div class="finish"><a href="#viva/review" id="score">${right} of ${quiz.length} correct</a><button class="outline" id="nextQ" onclick="nextQuiz()">Skip question</button></div></section><a href="#viva/oral" class="outline">Practise oral answers</a>`
}
function answer(i){
 if(locked)return
 locked=true
 let [,,choices,correct,why,id,l]=quiz[qi],right=i===correct
 data.review[qi]=right;save()
 document.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(j===correct)b.classList.add('correct');else if(i===j)b.classList.add('wrong')})
 el('feedback').innerHTML=`<div class="model feedback"><h3>${right?'Correct':'Review this one · '+('ABC'[correct])+' is correct'}</h3><p>${why}</p><a href="#learn/${l}">Revisit the lesson</a>${refs(id)}</div>`
 el('score').textContent=Object.values(data.review).filter(Boolean).length+' of '+quiz.length+' correct'
 el('nextQ').textContent=qi===quiz.length-1?'See results':'Next question';el('nextQ').className='primary'
}
function nextQuiz(){
 locked=false
 if(qi===quiz.length-1){
 let right=Object.values(data.review).filter(Boolean).length,wrong=Object.values(data.review).filter(v=>v===false).length
 qi=0;el('exercise').innerHTML=`<section class="lab"><h2>Latest results</h2><p>${right} correct · ${wrong} to revisit · ${quiz.length-right-wrong} unanswered</p><div class="flex"><a href="#viva/review" class="primary">Review mistakes</a><a href="#viva/oral" class="outline">Try the oral exam</a><button class="outline" onclick="render()">Start again</button></div></section>`
 }else{qi++;el('exercise').innerHTML=quizView()}
 el('exercise').scrollIntoView({block:'nearest'})
}
function oralView(){
 let [q,a,f,l,id]=oral[oi]
 return `<section class="lab"><div class="between"><span class="tag">${lessons[l][0]}</span><small>Prompt ${oi+1} of ${oral.length}</small></div><h2 class="question">${q}</h2>${inputNote('oral'+oi,'Optional rehearsal notes')}<details class="fold"><summary>Check the key points</summary><div>${a}${refs(id)}</div></details><details class="fold"><summary>Reveal a follow-up</summary><div>${f}</div></details><div class="finish"><a href="#learn/${l}">Revisit concept</a><button class="primary" onclick="oi=(oi+1)%oral.length;el('exercise').innerHTML=oralView();window.scrollTo(0,0)">${oi===oral.length-1?'First prompt':'Next prompt'}</button></div></section>`
}

