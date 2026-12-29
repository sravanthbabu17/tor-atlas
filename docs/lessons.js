const lessons=[
['Tor basics','How Tor works','Follow a request through the Tor network. Select a stop to see what each relay knows.',4,'',
['Does Tor hide everything from everyone?', 'No. The guard sees the client, the exit knows the destination, and a site may know who signed in. Tor separates knowledge. A powerful observer watching both ends may still connect patterns.'], 'intro pt'],
['Bridges & blocking','Why encryption isn’t enough','A network can refuse delivery without reading a single word of your message.',5,'',
['Why can an encrypted obfs4 bridge still be blocked?', 'Sending a packet requires a destination address. Knowing that address may be enough to discard the traffic. Obfuscation changes how traffic looks. The address stays visible for routing.'], 'four delay wu active'],
['Pluggable transports','Five ways to reach Tor','Switch the transport. Watch which part of the route changes and which dependency remains.',9,'',
['Why would Snowflake and WebTunnel fail in different ways?', 'Snowflake needs a working way to find and contact a volunteer. WebTunnel needs a reachable web endpoint and a working HTTPS tunnel. Both can also fail if the shared infrastructure behind them breaks.'], 'pt four snow web front con review'],
['Censorship tactics','What can a censor learn?','Start with the censor’s goal. Then ask what it can observe and whether it has to send anything.',8,'',
['Is a block after observation an active probe?', 'Observing an existing flow is passive detection. Dropping traffic is an enforcement action. A probe requires a new interaction to elicit information. A system can combine all three.'], 'review active wu tls rtt'],
['False positives','Why a good detector can be wrong','A false positive is an ordinary connection flagged by mistake. Try changing how rare the target is.',6,'',
['Why is “99% accurate” insufficient?', 'If one in a hundred connections is a target, a detector that always says ordinary has 99% accuracy and catches nothing. Ask for the base rate, recall, false-positive rate and precision.'], 'wails wu'],
['Defenses & costs','What does each defense buy?','Choose a failure. Match it to a defense, a remaining risk and a cost a user could notice.',7,'',
['Why can a hard-to-recognize transport still be a poor choice?', 'The address or broker may already be blocked. The route might also be slow or unstable. Measure successful setup and recovery as well as how obvious the traffic looks.'], 'sok perf snow lox troll huma'],
['Reading the evidence','What counts as proof?','Trace the same symptom through several possible explanations before you decide what to claim.',6,'',
['Could an ISP experiment prove that a government uses a detector?', 'It can show feasibility in a realistic traffic mix. Establishing censorship needs evidence of actual interference or deployment, with place, period and alternative causes examined.'], 'review snow wails iran dec'],
['The 35-page survey','Read the survey in layers','Use the page guide to connect the authors’ argument to your two research questions.',15,'',
['What will your six pages add?', 'Choose a defensible comparison. For example, organize findings by where a connection first fails, then pair each defense with a user cost and an evidence limit. Cite the original taxonomy and test it against later work.'], 'review troll cen region dec']
]
const terms={
'Tor':'A network of volunteer relays that separates your network address from where your traffic leaves. It helps anonymity. Access to it can still be censored.',
'IP address':'An address used to route packets to a network endpoint. An address does not necessarily identify a single person or service.',
'ISP':'Internet service provider. It carries a user’s connection and may implement filtering.',
'Packet':'A small unit of data sent across a network. Headers help it reach its destination. Contents can be encrypted.',
'Flow':'A sequence of packets treated as one communication, usually grouped by endpoint addresses, ports and protocol.',
'Metadata':'Information around a message, such as when it travelled, how long it was and which server received it.',
'Encryption':'Protecting content so an observer without the key cannot read it. Some surrounding information may remain visible.',
'Obfuscation':'Changing what traffic looks like to an observer. The connection can still have a visible address, size and timing.',
'Onion routing':'Wrapping a request in multiple layers so that each relay can remove its own layer and forward it to the next stop.',
'Relay / guard / exit':'A relay forwards traffic. A guard is the first relay in a typical circuit. The exit is the last one before a public website.',
'Circuit':'A path through Tor relays. A typical circuit to a public website uses a guard, a middle and an exit.',
'Bridge':'An entry relay omitted from the main public relay list. Some are distributed widely enough for a censor to learn their addresses.',
'PT · pluggable transport':'Replaceable software that changes the channel carrying a connection into Tor. A bridge is a relay. A PT is a way of reaching one.',
'obfs4':'A transport that makes traffic look like random bytes and makes it harder for strangers without bridge details to confirm the service.',
'WebTunnel':'A transport that carries the Tor connection over HTTPS and can share a host with an ordinary site.',
'Snowflake':'A Tor transport using a broker and temporary volunteer proxies. WebRTC connects the client to a proxy.',
'meek':'A transport that carries traffic in web requests through shared infrastructure. Historically associated with domain fronting.',
'Conjure':'A refraction networking design that depends on participating networks to turn apparently unused addresses into proxy connections.',
'Proxy':'A go-between that makes a connection on behalf of someone else. It need not be a Tor relay.',
'Broker / rendezvous':'A meeting service, or the process of finding a peer. Snowflake’s broker matches a client to a proxy without carrying the browsing session.',
'Bootstrap':'The steps required to get connected and ready to use Tor. Failure can happen before a normal circuit is established.',
'HTTPS / TLS':'HTTPS carries web traffic using TLS, a protocol for securing a connection. Encrypted web data still has sizes, timings and an endpoint.',
'Handshake':'The initial exchange in which two programs agree on how to communicate. Their choices can sometimes reveal the software family.',
'WebRTC / DTLS':'WebRTC supports real-time connections and data channels. DTLS protects communication carried in separate datagrams. Snowflake can use a WebRTC data channel without sending video.',
'ICE / STUN':'ICE helps peers find a working path through restrictive networks. STUN helps a device learn how its address appears to others.',
'CDN':'A content delivery network serves content from distributed infrastructure, often shared by many websites.',
'Domain fronting':'A historical technique where the name visible outside a secure web connection differs from the internal service selected inside it. Provider cooperation or policy matters.',
'DNS / SNI':'DNS resolves a name into an address. SNI is a server name indication during setup. Visibility depends on the protocols and configuration.',
'TCP / QUIC':'Two ways to carry data on networks. QUIC has a different connection setup. Changing the transport alone cannot guarantee that no metadata is visible.',
'DPI':'Deep packet inspection. A filtering system examines traffic beyond basic addresses, including protocol fields or patterns. It need not decrypt the message.',
'Entropy':'A measure of uncertainty in a distribution. Uniform-looking bytes can stand out among common protocols. They do not prove Tor use.',
'Fingerprint':'A recognizable property or pattern. It can reflect a design, a software choice or statistics across many packets.',
'Passive / active':'A passive observer studies existing communication. An active probe creates a new interaction to learn how something responds.',
'Enumeration':'Collecting a list of endpoints. Learning a list can let a censor block addresses without recognizing the traffic on each one.',
'Unobservability':'The goal of making circumvention difficult to recognize against ordinary traffic in a specified setting.',
'Unblockability':'The goal of keeping access possible even when the censor knows about the system. It is relative to the censor’s resources and willingness to disrupt unrelated services.',
'Collateral damage':'Ordinary communication disrupted as a side effect of a block. It depends on what gets blocked and who shares it.',
'RTT / latency':'Round-trip time is the delay until a reply returns. Latency is delay more generally. One slow reply alone rarely proves a cause.',
'Bandwidth / goodput':'Bandwidth describes capacity. Goodput is the useful application data delivered per second, excluding overhead and retransmissions.',
'Padding / shaping':'Padding adds extra bytes. Shaping changes sizes, timing or both. Each can consume bandwidth or add delay.',
'Base rate':'How common the target is before making predictions. If 10 connections out of 10,000 are targets, the base rate is 0.1%.',
'Precision / recall':'Precision asks how many alerts are correct. Recall asks how many real targets are found. These use different totals.',
'False-positive rate':'The fraction of all ordinary connections that trigger a false alert. The fraction of alerts that are wrong uses a different denominator.',
'Closed / open world':'A closed test restricts the choices to a set known in advance. An open test adds unfamiliar background examples. Check whether their mixture is realistic.',
'Website fingerprinting':'Inferring which site a user may have visited from features of encrypted traffic. A different goal from detecting the use of Tor.',
'Traffic correlation':'Matching patterns at different observation points to link flows, such as the two ends of a Tor circuit. It typically requires more visibility than local censorship.',
'PRISMA':'A reporting guideline for systematic reviews. It helps document the search and selection process. A flow diagram alone does not make a review systematic.'
}
function keyIdea(heading,body){return `<section class="idea"><div>${icon('key')}</div><div><h3>${heading}</h3><p>${body}</p></div></section>`}
function rows(items,first=false){return `<div class="folds">${items.map(([t,d],i)=>`<details class="fold" ${first&&i===0?'open':''}><summary>${t}</summary><div>${d}</div></details>`).join('')}</div>`}
function section(h,p=''){return '<h2 class="section">'+h+'</h2>'+(p?'<p>'+p+'</p>':'')}
function picks(list,fn,idx=0){return `<div class="picks">${list.map((n,i)=>`<button aria-pressed="${idx===i}" onclick="choose(this,${fn},${i})">${n}</button>`).join('')}</div>`}
function choose(b,fn,i){[...b.parentNode.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));fn(i)}
function lab(list,fn,content){return `<section class="lab">${picks(list,fn)}<div id="output" aria-live="polite">${content}</div></section>`}
function cards(a){return `<div class="cells">${a.map(([name,body])=>`<article><b>${name}</b><p>${body}</p></article>`).join('')}</div>`}
function chain(steps,index=-1){return '<div class="chain">'+steps.map((x,i)=>`<div class="${i===index?'red':''}">${icon(i===index?'close':i===0?'notes':i===steps.length-1?'globe':'evidence')}<b>${x}</b></div>`).join('')+'</div>'}
const transport=[
 ['obfs4','A sealed parcel with no familiar markings',['You','obfs4 bridge','Tor'], 'The outside looks random. The bridge expects the right connection details before it behaves like an obfs4 service. This complicates casual active tests.', 'Uniform-looking traffic can itself stand out. A known bridge address still gives the censor a target.', 'How often can a user obtain a working address, and how long does setup take?', 'wu delay'],
 ['Snowflake','A changing pick-up point',['You','Volunteer','Bridge','Tor'],'First a broker matches you with a temporary volunteer. Then data travels by WebRTC to that proxy and onward to a bridge. A session can survive a proxy change with a suitable continuity layer. The broker is separate from this data path.', 'A changing proxy pool helps against fixed address lists. Broker reachability, connection setup patterns and capacity still matter.', 'Count how often matching succeeds and how long a session stalls during a proxy change.', 'snow dec'],
 ['WebTunnel','A private entrance in a working café',['You','HTTPS host','Bridge','Tor'],'A web server can serve an ordinary page to a visitor and carry a Tor tunnel for an authorized client. A normal visit therefore gives little evidence of the private service. Host and bridge are logical roles and may share a machine.', 'Address discovery and unusual flow patterns can remain. Matching the appearance of HTTPS does not guarantee identical traffic statistics.', 'Measure reachability over time for comparable distribution channels and hosting providers.', 'web httpt ops cen'],
 ['meek','A shared reception desk',['You','Shared web service','Bridge','Tor'],'In a classic deployment, web requests travel through a shared provider to the hidden service. Domain fronting makes the visible service costly to block if many other sites rely on it.', 'A provider can stop forwarding this traffic. A censor may accept disruption of unrelated services. Shared infrastructure also adds dependencies.', 'Measure latency and throughput under the actual provider policy of that period.', 'front perf'],
 ['Conjure','A meeting point along the road',['You','Partner network','Proxy service','Tor'],'In a Tor-use example, a cooperating network recognizes a registered connection to an apparently unused address and handles it as a proxy path. The endpoint does not need to be an ordinary fixed proxy server.', 'The right network must be on the path. Registration and network interference are separate concerns. The original paper evaluates a general design.', 'Ask what fraction of paths can use a partner, then compare success by network.', 'con iran']
]
function transportCard(i){
 let [name,hook,steps,how,risk,cost,ids]=transport[i]
 return `<div class="model"><span class="tag">${name}</span><h2>${hook}</h2>${chain(steps)}<p>${how}</p></div>${cards([['What can still fail',risk],['What to measure',cost]])}${refs(ids)}`
}
function setTransport(i){el('output').innerHTML=transportCard(i)}
const blocks=[
 ['Public guard',['You','Guard','Tor'],'The first relay’s address is publicly listed. A filter can refuse that destination even when the contents are perfectly encrypted.','The packet has an address on the outside.',1],
 ['Unlisted bridge',['You','Bridge','Tor'],'A bridge is left out of the main public relay list. Under an address-only filter that has never seen this bridge, you can get through. A bridge without a transport may still speak recognizable Tor.','This assumes the censor only checks known addresses.',-1],
 ['Bridge + obfs4',['You','obfs4 bridge','Tor'],'Now the first link looks different as well. A censor relying only on a familiar Tor handshake and its old list may miss this connection. The bridge still has an address.','Two distinct defenses are working together.',-1],
 ['Address exposed',['You','obfs4 bridge','Tor'],'The censor has learned the same bridge’s address. It blocks that destination. No one needs to decrypt the random-looking stream or prove that it carries Tor.','The disguise stayed the same. Reachability changed.',1]
]
function blockCard(i){let [name,steps,body,foot,blocked]=blocks[i];return `<div class="model"><span class="tag ${blocked>0?'alert':''}">${blocked>0?'Blocked':'Reachable'} in this example</span>${chain(steps,blocked)}<p>${body}</p><b>${foot}</b></div>`}
function setBlock(i){el('output').innerHTML=blockCard(i)}
const tactics=[
 ['Passive analysis','Watch existing traffic','A censor examines connection setup, sizes or timing without sending anything new. A learning system can classify these patterns from examples, but errors depend on the background traffic.','A1 · Fully encrypted traffic','A filter can recognize some ordinary formats, exempt them and apply other simple rules to the remaining traffic. Wu et al. measured specific rules in China. “Everything unknown is blocked” goes beyond their evidence.','wu wails'],
 ['Active probing','Ask a suspected service','The observer starts another connection to learn how the service behaves. A test and the decision to block are separate steps.','A13–A16 · Confirmation','Requiring connection details or responding like an ordinary website can make confirmation harder. A non-response has many possible causes.','active httpt'],
 ['Enumeration','Collect addresses','A censor learns bridge addresses from distribution channels or public releases. It may never need to classify individual flows.','A20 · Default bridges','Watching when published bridges become unreachable helps distinguish a distribution problem from an immediate protocol-wide block. Other causes still need testing.','delay ops'],
 ['Manipulation','Interfere with delivery','A network may slow, reset or selectively drop traffic. This can prevent a useful session even when the first contact succeeds.','A26 · Interference in Iran','Operators of refraction infrastructure observed different interference across ISPs. Compare ordinary failures before assigning intent.','iran'],
 ['Flow correlation','Connect two views','An observer compares timing and volume at different positions, for example near both ends of a circuit. Linking the two flows can threaten anonymity.','A17–A19 · Surveillance','A first-link transport does not promise to erase end-to-end patterns. Keep this as a boundary on your claims. This guide focuses on access.','review'],
 ['Website fingerprinting','Guess a destination','An observer uses patterns in one encrypted trace to infer a page from possible candidates. It may not need to watch the exit.','A31–A33 · Surveillance','Guessing a visited site differs from recognizing that a transport is in use. The required labels and evaluation are different.','review']
]
function tacticCard(i){let [name,goal,body,ex,desc,ids]=tactics[i];return `<div class="model"><span class="tag">${i<4?'Blocking model · TM-B':'Surveillance extension · TM-S'}</span><h2>${goal}</h2><p>${body}</p><h3>${ex}</h3><p>${desc}</p></div>${refs(ids)}`}
function setTactic(i){el('output').innerHTML=tacticCard(i)}
const defenses=[
 ['Listed address','Address resilience','Limit how many bridges any source learns or vary the entry proxy over time.','An invitation scheme can exclude a first-time user. Temporary proxies still need coordination.','Successful first connections, bridge lifetime and time spent obtaining a replacement.','lox troll snow'],
 ['Recognizable traffic','Obfuscation or tunneling','Change the outer pattern, for example by making bytes look random or by carrying data in HTTPS.','Random data can stand out. HTTPS can still show unusual timing. Extra wrapping may add traffic.','Detection at a stated false-positive rate, latency, extra bytes and comparison with ordinary traffic.','wu web cen'],
 ['Suspicious replies','Probe resistance','A bridge can require correct connection details. A web front end can offer normal content to visitors.','Distribution of details becomes sensitive. The server address remains visible.','Ease of confirmation by an outsider and legitimate user setup failures.','httpt web'],
 ['Dropped proxy','Session resilience','A session layer can keep state while the client switches to another volunteer proxy.','A user can still face a pause. Losing access to the matching service can prevent recovery.','How many sessions recover and the distribution of interruption times.','snow'],
 ['Timing signal','Traffic shaping','Some designs add padding or delay transmissions. Huma experiments with sending hidden content in a later web exchange.','Delays can hurt interactive use. A defense for page response time might leave cross-layer timing untouched.','Useful bytes per second, added delay and detection under the same observation model.','rtt huma']
]
function defenseCard(i){let [n,def,body,cost,test,ids]=defenses[i];return `<div class="model"><h2>${def}</h2><p>${body}</p></div>${cards([['What it costs or leaves exposed',cost],['What a fair test measures',test]])}${refs(ids)}`}
function setDefense(i){el('output').innerHTML=defenseCard(i)}

function metricLab(){
 return `<section class="lab"><div class="labhead"><b>10,000 connections</b><span class="tag">Illustrative data</span></div>
 <div class="rangeGrid"><div>
 <label for="base">Real targets <b id="numTargets"></b></label><input id="base" type="range" min="0" max="5" step="1" value="0" oninput="calc()">
 <label for="rec">Targets caught · recall <b id="numRec"></b></label><input type="range" id="rec" min="0" max="100" step="10" value="90" oninput="calc()">
 <label for="fpr">Ordinary flows flagged <b id="numFpr"></b></label><input type="range" id="fpr" min="0" max="5" step=".1" value="1" oninput="calc()"></div>
 <div class="model" id="calcResult" aria-live="polite"></div></div>
 <p class="muted">Try moving only the first slider to 50%. The detector is unchanged. Watch what happens to the fraction of trustworthy alerts.</p></section>`
}
function calc(){
 let t=[10,20,50,100,1000,5000][+el('base').value],r=+el('rec').value,f=+el('fpr').value,tp=Math.round(t*r/100),fp=Math.round((10000-t)*f/100),total=tp+fp,p=total?100*tp/total:0
 el('numTargets').textContent=t+' ('+t/100+'%)';el('base').setAttribute('aria-valuetext',t+' targets out of 10000')
 el('numRec').textContent=r+'%';el('numFpr').textContent=f+'%'
 el('calcResult').innerHTML=`<span class="cap">Precision</span><strong class="metric">${total?p.toFixed(1)+'%':'Undefined'}</strong>
 <div class="bar" style="background:${total?'#ed936f':'#ddd'}"><div style="width:${p}%"></div></div>
 <p><b>${tp} correct</b> and <b>${fp} false</b> alerts.</p>
 <p>${total?'Divide '+tp+' by '+total+' alerts to find the share that is correct.':'No alerts were raised, so there is no share to calculate.'} ${t-tp} true ${t-tp===1?'target was':'targets were'} missed.</p>`
}
const pages=[
 ['1–4','Why write another survey?','The authors argue that studying one transport at a time misses shared problems. They connect 34 weaknesses, 33 attack entries and 30 defenses across five designs. These are categories assembled from studies, not counts of attacks happening today.','Read the abstract, contributions and Table 1. Circle the claim about enumeration. What would count as contrary evidence?','review'],
 ['5–8','Where does a transport fit?','Follow one request from a user to a bridge, then into Tor. The authors group designs as randomization, mimicry, distributed proxying and refraction networking. Multiple transports can share a family. Table 2 compares properties.','Draw the Snowflake broker separately from the path taken by the website data. Which party sees the client address?','snow pt'],
 ['8–12','How was the evidence selected?','The primary question is blocking, called TM-B. TM-S adds surveillance goals or capabilities. The authors report 1,142 records, 954 after deduplication, 449 after initial screening and 194 assessed in full. They exclude 71 and separate four non-research sources, leaving 119 core works. The bibliography has 138 entries including 19 supporting references.','Inspect Figure 8 and Tables 3–5. Why can a real operational report receive E4? Which search ended in May?','review prisma'],
 ['12–15','What makes a connection recognizable?','Table 6 handles borderline classifications. Table 7 is the catalog. For obfs4, random-looking traffic, inherited timing and how users get bridge details are separate issues. A fix to one need not fix another.','Look up V17, V20 and V27. Label each as a traffic property or an infrastructure issue. Which survives a new payload disguise?','wu rtt tls'],
 ['16–18','Which weaknesses are shared?','meek depends on providers. Snowflake has a matching service and WebRTC implementation. WebTunnel can share a normal site but has a distribution channel. Conjure depends on participating routes. One design can move the vulnerable step elsewhere.','Pick two transports. What would break first if addresses became public? Which still depends on a shared service?','front snow web con'],
 ['18–22','How do observation and probing differ?','Table 8 organizes attacks and study conditions. Table 9 records incidents. Passive approaches inspect existing flows. Active probes seek new evidence. Some classifiers use learned patterns while other detectors are simple rules.','Read one row of Table 8 beside a real incident. Do they concern the same protocol version, place, time and adversary?','wu active wails'],
 ['23–26','What goal is the attacker pursuing?','Correlation links flows. Enumeration finds infrastructure. Manipulation disrupts delivery. Website fingerprinting tries to identify content. The authors also discuss commercial inspection tools. A capability in a product alone cannot establish that a state deployed it against this transport.','Separate the surveillance sections from your blocking question. Look at §IV-H before quoting any accuracy figure.','iran wails review'],
 ['26–29','What does each defense protect?','Table 10 connects defenses to attacks. Group them by recognition, replies to probes, address distribution and survival of an interrupted session. Evidence for effectiveness and actual adoption are separate columns.','Choose one defense. Name the attack it targets, one remaining weakness, its status and one cost to a user.','sok lox snow huma'],
 ['30–32','Which conclusions can you defend?','Tables 11–12 summarize gaps and supporting evidence. The authors emphasize enumeration, shared proxy patterns, commercial filtering capability and limited adoption of website-fingerprinting defenses. They discuss future protocol changes, bridge distribution and more realistic tests. Their geographic coverage is uneven.','Compare the discussion of timing defenses on pp. 26 and 30. Does an optional setting show that users receive protection by default? Check the primary evidence before deciding.','rtt troll cen'],
 ['32–35','How to follow the references','Separate original measurements from design papers, operational notes and later surveys. The symbols next to references distinguish supporting material and preprints. Use the original paper for the result, and cite this survey for the organizing idea you borrowed.','Trace references 16, 19, 88 and 119. Write the population, measurement and limitation for each in My notes.','snow wu perf wails']
]
function pageMap(){
 return `<section class="lab"><div class="cap purple">Reading companion</div><h2>Security of Tor Pluggable Transports</h2><p>Ban Alomar and Zouheir Trabelsi · IEEE Open Journal of the Communications Society, 2026</p><p>The page numbers below refer to the published PDF. The printed page numbers start at 13405. The 15 minutes above cover this guide. Reading the original takes longer.</p>
 <div class="flex">${ext(sources.review.url,'Publisher record')}</div></section>
 ${section('A route through all 35 pages','Open a range and explain the question before moving on. The ranges overlap where sections share a page.')}
 ${rows(pages.map(([pg,title,body,task,ids])=>['<span class="pg">pp. '+pg+'</span>'+title,'<p>'+body+'</p><p><b>Reading task</b> · '+task+'</p>'+refs(ids)]),true)}
 ${keyIdea('Keep the cutoff in view','The paper appeared in October 2026. Its update search ended on 31 May 2026. A later source may add a new observation, qualify one conclusion, or simply repeat earlier work. Check which.')}
 <a class="outline" href="#evidence/fields">Explore the field reports</a>`
}
function lessonBody(i){
 switch(i){
 case 0:return mapBox()+keyIdea('The key idea','The guard sees <strong>your IP address</strong>. The exit sees <strong>where you’re going</strong>. No single relay normally learns both from this circuit.')+
 section('What is Tor?','Tor is a network that helps hide where a connection comes from. Your browser sends a request through a chain of volunteer-run computers called relays. Each handles just one part of the trip. The name “onion routing” comes from the layers of encryption around the message.')+
 section('Try the three routes','Imagine opening a news site over HTTPS, the secure form of web browsing. Select Direct, Tor and Tor + bridge in the illustration. Compare what changes at the first stop and what stays the same at the website.')+
 rows([['What is a relay?','A volunteer-run server that forwards traffic. A circuit is the path formed by several relays. In a typical Tor connection to a public website there are three. A packet is one small piece of the traffic.'],
 ['What can a local internet provider see?','Your provider sees the address you contact first, times and traffic volumes. On the direct route that may reveal the website’s server. With Tor it sees the guard or bridge, which is why the first link is the focus of your survey.'],
 ['Why keep HTTPS if Tor encrypts the request?','The exit removes the final Tor layer. HTTPS supplies a separate protected connection between your browser and the website, including the stretch beyond the exit. Without it, that last stretch could reveal the page contents.'],
 ['What does this drawing leave out?','It shows the outward leg of a typical web request. Replies travel back. Tor can reuse circuits, guards usually persist, and onion services use a different design. The moving dots are illustrative. No live traffic is sent.']])
 case 1:return lab(blocks.map(x=>x[0]),'setBlock',blockCard(0))+keyIdea('Address, appearance, access','Think of a parcel. Encryption seals the letter. A transport changes the wrapping. A bridge changes where the parcel goes first. A blocked address can stop delivery regardless of the wrapping.')+
 section('Three different questions')+cards([['Can it be recognized?','Unobservability asks whether an observer can tell that someone is using a circumvention tool.'],['Can it still be reached?','Unblockability asks how hard it is to stop access, given the censor’s power and tolerance for side effects.'],['Can it be used?','Even a reachable service can be too slow or unreliable. A practical study measures the experience after connection.']])+
 section('The distribution dilemma','A bridge needs to reach legitimate users without handing the whole list to a censor. Default bridges are convenient, yet easy to learn. Private distribution reduces exposure but can leave newcomers without a trusted contact.')
 case 2:return lab(transport.map(x=>x[0]),'setTransport',transportCard(0))+keyIdea('Why the counts disagree','Four is the list on Tor’s support page. Five is the scope of Alomar and Trabelsi, including Conjure. Twelve is the experimental set in PTPerf, which included candidates. Each number answers a different question.')+
 section('What “pluggable” means','Tor provides an interface for adding a transport without redesigning onion routing. A program near the user wraps the connection. A receiving component recovers it. The diagrams simplify the setup steps and show the data path.')+
 rows([['What does WebRTC do?','It supports real-time data connections, including those used for calls. Snowflake uses a data channel. It need not send a video. ICE and STUN help peers find a path. DTLS protects communication carried in datagrams.'],
 ['What is the difference between meek and WebTunnel?','Both use web technology. Classic meek relies on a shared provider forwarding requests, which makes the provider’s rules important. WebTunnel can place the tunnel alongside a normal website, so the web endpoint and its distribution matter.'],
 ['Why does the survey name four families for five transports?','obfs4 represents randomization. The survey groups meek and WebTunnel with mimicry and tunneling. Snowflake represents distributed proxying. Conjure represents refraction networking. These are broad organizing choices.']])+refs('perf')
 case 3:return lab(tactics.map(x=>x[0]),'setTactic',tacticCard(0))+section('Four kinds of weakness','A weakness is a property. An attack uses the property. A defense changes it or limits the damage. These four terms come from the 2026 survey’s classification.')+
 rows([['Protocol artifact · PA','A recognizable feature follows from the design, such as a required sequence of setup messages. An implementation following the same design may share it.'],
 ['Statistical deviation · SD','A pattern emerges from measurements such as packet sizes, directions or delays. One packet can look ordinary while a series looks unusual.'],
 ['Implementation fingerprint · IF','A particular library or version behaves distinctively, for example in its choice of handshake options. Ask whether a software change could remove the clue while keeping the protocol. A patch alone does not prove the cause.'],
 ['Architectural weakness · AV','The exposure comes from how the service is organized. A publicly distributed set of bridge addresses can be blocked even if the traffic disguise is perfect.']])+
 section('Two clues that can cross protocols')+cards([['Nested TLS','Imagine hearing a familiar knock through a wall. The words are hidden, but a second connection setup inside the tunnel can leave a familiar pattern of bursts.'],['Round-trip timing','A local proxy may acknowledge a message quickly while a farther website takes longer to reply. That gap can suggest an intermediate hop. Congestion can also affect timing.']])
 case 4:return metricLab()+keyIdea('Always ask “out of what?”','A false-positive rate of 1% uses all ordinary connections as its denominator. Precision uses only the alerts. With many ordinary connections, a small error rate can create many wrong alerts.')+
 section('Read the experiment backwards','At the starting values, 10 connections are real targets. Nine are caught. Of the 9,990 ordinary ones, around 100 are flagged. Of 109 alerts, just 9 are correct. That is about 8.3% precision. Counts are rounded to whole connections.')+
 section('A result from an actual paper','Wails et al. revisited a particular flow classifier. When target prevalence fell from 50% to 0.1%, precision fell from 97% to 3%. They also tested combining information over time at the server level. Those are different experiments from the sliders above.')+
 rows([['Why would a censor care?','Blocking every alert might disrupt legitimate communication. The cost depends on whether the action affects one flow, an entire address or a shared provider. Censors differ in their willingness to accept those side effects.'],['Why might a lab score look better?','A closed-world experiment can offer a small, familiar set of classes. An open-world evaluation includes unfamiliar ordinary examples. Also check prevalence, time, software versions and whether the same endpoints appear in training and testing.']])
 case 5:return lab(defenses.map(x=>x[0]),'setDefense',defenseCard(0))+section('Read a performance chart carefully','In the PTPerf browser experiment, the median page-load time was the middle of the measured times. Half the observations fall on either side. Lower is faster in that test.')+
 `<div class="lab chartBox"><span class="cap">Median page load · PTPerf, Figure 2b</span><p>Snowflake <b>32 s</b></p><div class="bar"><div style="width:100%"></div></div><p>Conjure <b>13.7 s</b></p><div class="bar"><div style="width:42.8125%"></div></div><p>The bars share a zero baseline. The authors also tested simpler downloads. The ordering changed.</p>${refs('perf snow')}</div>`+
 keyIdea('A useful disagreement to investigate','The Snowflake paper describes a performance bug during part of PTPerf’s testing. This qualifies the comparison. It does not show how much of the difference the bug caused. Look for measurements after the fix.')+
 section('A fair comparison','Compare like tasks and dates. Track failed connections separately from the speed of successful ones. A fast average can conceal users who never connected.')
 case 6:return `<div class="lab"><div class="cap purple">Case study · Snowflake</div><h2>The user count suddenly drops.</h2><p>What could have happened? Open each explanation before you decide.</p>${rows([['A censorship event','In October 2022 the Snowflake authors linked a drop in Iran to a TLS fingerprint during connection setup. Client fixes were followed by a recovery.'],['A performance problem','A separate bug worsened under higher load and was fixed in March 2023. Capacity problems can resemble censorship.'],['An infrastructure change','On 20 September 2023 a change in cloud infrastructure disrupted rendezvous. The authors attributed this event to the provider change.']])}${refs('snow')}</div>`+
 section('How the 35-page paper grades evidence','These are the authors’ E1–E4 labels on pp. 10–11. The grades describe support for a result. The grade and actual deployment of a defense are distinct.')+
 cards([['E1 · Live operation','Peer-reviewed operational or population evidence. Ask which place, system and period it covers.'],['E2 · Open world','Realistic background traffic under evaluation, with no demonstrated censor deployment.'],['E3 · Closed lab','A bounded test with known classes. It can reveal a weakness without predicting how often a real block occurs.'],['E4 · Other reports','Evidence rests primarily on non-peer-reviewed sources. A current operator note can still be essential for a deployment date.']])+
 keyIdea('Separate the observation from its explanation','Write down the measured symptom first. Add the proposed cause, another plausible cause and the missing test. A drop in estimated users is weaker evidence than a controlled comparison across networks and versions.')
 case 7:return pageMap()
 }
}

