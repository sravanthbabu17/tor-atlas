// An interactive companion to Bocovich et al., USENIX Security 2024, section 2.2.
const SnowConnection=(()=>{
 const demo=`In Snowflake, a client needs to reach a volunteer proxy. Even without a censor, NAT and firewall rules can get in the way. Both sides use STUN to find possible public addresses. During rendezvous, the broker helps them exchange candidates in an SDP offer and answer. ICE tests pairs to find a direct WebRTC path.

If that fails, an ordinary application can relay data through TURN. Snowflake can instead try a different proxy. A fixed relay would be an obvious address to block.

Address mapping and filtering affect compatibility. The broker saves scarce unrestricted proxies for restricted clients. A restricted proxy can be assigned to an unrestricted client.

Clients test NAT behaviour with STUN. A browser proxy tries a testing peer. Unknown types count as restricted.

In March 2024 the paper estimated 1.01 rendezvous attempts per match, assuming clients retry until matched.

While setting up WebRTC, the proxy also opens a secure WebSocket to the bridge.`
 const fits=t=>/\bsnowflake\b/i.test(t)&&/\b(?:proxy|proxies)\b/i.test(t)&&/\b(?:STUN|ICE)\b/.test(t)&&/\b(?:NATs?|rendezvous|WebRTC|TURN|SDP)\b/i.test(t)
 const sections=[
  ['Why can two computers miss each other?',
   'Imagine two children in big apartment buildings. Each has a room number inside. A letter sent from outside needs the right building and the right way to reach that room.',
   'A router can share one public IP address among many devices. NAT translates a private address and port into an outside address and port. Firewall rules can refuse incoming messages. A failed connection alone does not prove censorship.'],
  ['How do they find a working path?',
   'Each child asks a friend outside, “What return address do you see on my letter?” They swap lists of possible addresses, then try them to see which pair works.',
   'The client and proxy gather candidates using STUN. Their SDP offer and answer carry the lists through rendezvous. ICE tries pairs of candidates for a direct WebRTC connection. Gathering begins before the introduction is complete. A suggested address may fail.'],
  ['Why try another helper?',
   'On a call with Grandma, only Grandma will do. If you need someone to take a library book back, any willing helper will do.',
   'Some combinations of address and reply rules make a direct route impossible. A TURN server can step in and forward traffic. Relying on those relays gives a censor additional fixed targets. Snowflake can ask the broker to find a different compatible proxy. It still relies on the broker and bridge.'],
  ['Which pairs can talk?',
   'One building changes the return label depending on who receives the letter. Another lets in replies only from someone you wrote to. These two rules can clash.',
   'Mapping decides the outside address and port. Filtering decides whose replies can enter. With endpoint-dependent mapping, the outside address seen by STUN may differ from the one used with a peer. If the other side accepts replies only from the precise IP and port it contacted, the reply can be dropped.'],
  ['Why save the most flexible helpers?',
   'Two children need a lift. One can ride in any car. The other needs a child seat. Give the first child the ordinary car and save the car with the seat for the second.',
   'Endpoint-dependent mapping counts as restricted. For otherwise independent mapping, filtering by address and port counts as restricted on the proxy side but unrestricted on the client side. This shortcut saves flexible proxies. A client with that filter and a proxy with dependent mapping can still fail and need a new match.'],
  ['How do they know their type?',
   'One child can ask the door guard how the rules work. The other tries a practice delivery to a difficult building. If they cannot tell, the organiser plays it safe.',
   'The client uses STUN behaviour discovery. Browser JavaScript lacks those STUN controls, so the proxy tests a WebRTC connection to a special peer behind simulated endpoint-dependent mapping. Success means unrestricted. Failure means restricted. An unknown type is treated as restricted.'],
  ['What did the researchers count?',
   'Count every request for a helper, including the ones that found nobody. Divide by the number of matches. A match is an introduction. The trip might still fail.',
   'The paper counts matched and unmatched rendezvous requests per day. Its estimate assumes people keep retrying until they find a match. It does not measure whether ICE finished, a page loaded or the connection stayed up.'],
  ['Where does the traffic go?',
   'You give the book to your helper. Your helper takes it to the library. The person who introduced you does not carry the book.',
   'The client and proxy communicate over WebRTC. While setting that up, the proxy also opens a secure WebSocket to the bridge. In the paper’s threat model this second leg lies outside the censor’s control. JavaScript support matters there. WebSocket is a design choice.']
 ]
 function topic(s,last){
  if(/1\.01|number of attempts|unmatched|per (?:day|match|success)|absolute number|fraction of the proxy/i.test(s))return 6
  if(/WebSocket|choice of web|outside the censor|bridge connection|open port/.test(s)||last===7&&/protocol|JavaScript|control/i.test(s))return 7
  if(last===5&&/cannot use|otherwise it is|peer, its type/.test(s))return 5
  if(/testing peer|self.assess|STUN features|behavior discovery|behaviour discovery|MassBrowser|simulated NAT|unknown|clients test NAT|browser proxy tries|cannot use the same/i.test(s)&&!/broker.*matches/i.test(s))return 5
  if(last===4&&/conserve|type of NAT|address- and port|incompatible match/i.test(s))return 4
  if(/unrestricted|asymmetr|restricted (?:client|prox)|rare in practice|conserve|heuristic|re-rendezvous/i.test(s))return 4
  if(/TURN|happy to connect|particular pair|another (?:peer|proxy)|different proxy|fixed relay|no guarantee/i.test(s))return 2
  if(last===2&&/some combinations|STUN alone/i.test(s))return 2
  if(/Table 1|mapping|filtering|NAT variation|incompatible/i.test(s))return 3
  if(/\b(?:ICE|STUN|SDP)\b|candidate|offer and answer|WebRTC is designed/.test(s))return 1
  if(/firewall|ingress|even (?:in|without)|after rendezvous|client needs to reach|NATs?\b|assigned proxy/i.test(s))return 0
  return null
 }
 function explain(lines){
  const blocks=[]
  for(const sentence of lines){
   const last=blocks.at(-1),id=topic(sentence,last?.id)
   if(last&&(id===last.id||id===null&&last.lines.length<4)&&last.lines.length<10)last.lines.push(sentence)
   else blocks.push({id,lines:[sentence]})
  }
  if(blocks.length>16)return [] // hand off to a general passage map
  return blocks.map(b=>({text:b.lines.join(' '),id:b.id,lesson:sections[b.id]}))
 }
 const stages=[
  ['Find addresses','What address do others see?','You and a volunteer each ask an outside helper, “What return address do you see?” That helper is a STUN server.','STUN sees a public IP address and port. This is one candidate, not a promise that another computer can reach it. This gathering starts during rendezvous.'],
  ['Meet','Who can work together?','The broker is like a teacher matching two children. They swap possible ways to reach each other.','Rendezvous means the introduction. The broker matches NAT types and passes along setup messages. SDP is the format used for the offer and answer with candidate addresses.'],
  ['Test a path','Can they talk directly?','Try one door, then another. If no door works, ask for a different helper.','ICE checks pairs of addresses. STUN alone cannot make all pairs compatible. A normal call might use a TURN relay. Snowflake can repeat rendezvous because any suitable proxy can help.'],
  ['Send data','Who carries the message?','The volunteer takes your message to the bridge. The teacher who paired you up steps aside.','WebRTC carries data between client and proxy. The proxy also opens a secure WebSocket to the bridge during setup. These links can be set up in parallel. The broker and STUN servers are outside this data path.']
 ]
 function diagram(){
  return `<div class="scBoard">
   <div class="scSwitch" role="group" aria-label="Connection stages">${stages.map(([label],i)=>`<button data-phase="${i}" aria-pressed="${i===0}"><b>${i+1}</b>${label}</button>`).join('')}</div>
   <div class="scScene" data-scene="0">
    <svg viewBox="0 0 600 246" preserveAspectRatio="none" aria-hidden="true">
     <defs><marker id="scHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5 1 9z" fill="#6b4bd1"/></marker></defs>
     <g class="scEdges">
      <path class="scFind" d="M95 126L131 96M267 126L200 96"/>
      <path class="scMeet" d="M115 145L378 66M338 130L398 95"/>
      <path class="scTest" d="M127 174H233"/>
      <path class="scSend" d="M367 174H473"/>
     </g>
    </svg>
    ${[['eye','STUN','Outside view',27,18],['book','Broker','Matchmaker',73,18],['person','Client','You',10,73],['team','Proxy','Volunteer',50,73],['house','Bridge','Into Tor',90,73]].map(([pic,title,name,x,y],i)=>`<div class="scNode scN${i}" style="left:${x}%;top:${y}%">${Pictures.draw(pic)}<strong>${title}</strong><small>${name}</small></div>`).join('')}
    <b class="scTag scLeft"></b><b class="scTag scRight">WebSocket</b>
   </div>
   <div class="scCaption" aria-live="polite"></div>
  </div>`
 }
 function point(root,index){
  const scene=root.querySelector('.scScene'),[name,title,easy,term]=stages[index]
  scene.dataset.scene=index
  scene.setAttribute('aria-label',name)
  root.querySelectorAll('[data-phase]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
  root.querySelector('.scLeft').textContent=index===2?'ICE checks':'WebRTC'
  root.querySelector('.scCaption').innerHTML=`<h3>${title}</h3><p>${easy}</p><details><summary>In technical terms</summary><p>${term}</p></details>`
 }
 function pairTest(){
  return `<section class="scTry"><div class="cap">Try the matching rule</div><h3>Can these two connect?</h3>
   <p>Pick the network rules at each end. Watch what the broker would do.</p>
   <div class="scFields">${['Client','Proxy'].map((name,i)=>`<label>${name}<select id="sc${name}">
   <option value="easy">Unrestricted</option><option value="hard" ${i?'':'selected'}>Restricted</option>
   <option value="unknown">Unknown</option><option value="ap">Strict reply filter only</option>
   <option value="ed">Mapping varies by peer</option></select></label>`).join('')}</div>
   <div class="scVerdict" role="status"></div>
   <button id="scRare" class="wsSmall">Try the rare mismatch →</button>
   <details><summary>Why a match can fail</summary>
   <p>Think of a school front desk. A return label says “desk 4” when you write to Sam, but “desk 8” when you write to Jo. This is <b>mapping</b>. Now imagine Jo accepts replies only from the exact desk she wrote to. This is <b>filtering</b>. If Jo tries desk 4 and the reply comes from desk 8, she may reject it.</p>
   <p>Here “strict reply filter only” means independent mapping with address-and-port-dependent filtering. “Mapping varies by peer” represents endpoint-dependent mapping. This exercise models the paper’s broker rule. Other network conditions can still interfere.</p></details>
  </section>`
 }
 function match(root){
  const c=root.querySelector('#scClient').value,p=root.querySelector('#scProxy').value
  const hardC=!['easy','ap'].includes(c),hardP=p!=='easy',rare=c==='ap'&&p==='ed'
  const [title,why]=hardC&&hardP?['Skip this pair','Both sides count as restricted. The broker looks for an unrestricted proxy for this client.']:
   rare?['Allowed, but the path may fail','This client counts as unrestricted. The proxy’s outside port may change when it talks to the client. A strict reply filter can reject that message. The client can request a new match.']:
   hardC?['Match allowed','The client needs a flexible helper. An unrestricted proxy can serve either type of client.']:
   hardP?['Preferred match','The broker keeps scarce unrestricted proxies for clients with fewer choices. ICE still has to test the path.']:
   ['Allowed, but not preferred','Both are flexible. If a restricted proxy is waiting, the broker prefers that one for this client.']
  const result=root.querySelector('.scVerdict')
  result.classList.toggle('scWarn',rare||hardC&&hardP)
  result.innerHTML=`<b>${title}</b><p>${why}</p>${[c,p].includes('unknown')?'<small>Unknown counts as restricted for matching.</small>':''}`
 }
 function calculator(){
  return `<section class="scTry"><div class="cap">Work through the number</div><h3>Why 1.01 attempts per match?</h3>
   <p>In March 2024, the authors estimated the average number of requests needed to find a proxy. Try these made-up counts that give the same average.</p>
   <div class="scFields"><label>Unmatched requests (U)<input id="scU" type="number" step="1" min="0" max="1000000000" value="1"></label>
   <label>Matched requests (M)<input id="scM" type="number" step="1" min="0" max="1000000000" value="100"></label></div>
   <div id="scMath" class="scVerdict" role="status"></div><small>The estimate assumes people retry until matched. It cannot tell us how many connections succeeded or how many websites loaded.</small>
   </section>`
 }
 function count(root){
  const [u,m]=['U','M'].map(k=>root.querySelector('#sc'+k).valueAsNumber)
  const out=root.querySelector('#scMath')
  if(![u,m].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1e9)){out.textContent='Use whole counts between 0 and 1 billion.';return}
  if(!m){out.textContent='No matches yet. We cannot divide by zero.';return}
  const rate=(u+m)/m,display=Number(rate.toFixed(5))
  out.innerHTML=`<b>(${u} + ${m}) ÷ ${m} ${rate===display?'=':'≈'} ${display} attempts per match</b><p>${u+m} requests in all, divided by ${m} matches. A person makes whole attempts. An average can be a fraction.</p>`
 }
 function bind(root){
  if(root.querySelector('.scScene')){
   root.querySelectorAll('[data-phase]').forEach((b,i)=>b.onclick=()=>point(root,i))
   point(root,0)
  }
  if(root.querySelector('#scClient')){
   root.querySelectorAll('.scFields select').forEach(s=>s.onchange=()=>match(root))
   root.querySelector('#scRare').onclick=()=>{root.querySelector('#scClient').value='ap';root.querySelector('#scProxy').value='ed';match(root)}
   match(root)
  }
  if(root.querySelector('#scMath')){
   root.querySelectorAll('.scFields input').forEach(inp=>inp.oninput=()=>count(root))
   count(root)
  }
 }
 function vocabulary(){
  const terms=[
   ['Client, proxy, bridge','Your app, the volunteer that passes your traffic along, and the entrance to Tor.'],
   ['NAT · Network Address Translation','A router changes an inside address to an outside one. A port is like a numbered desk at that address. A firewall decides which messages may pass.'],
   ['Rendezvous and broker','Rendezvous is the introduction. The broker is the matchmaker.'],
   ['STUN · Session Traversal Utilities for NAT','An outside helper tells your app what return address and port it sees.'],
   ['SDP · Session Description Protocol','A way of writing down connection details. One side sends an offer and the other sends an answer.'],
   ['ICE · Interactive Connectivity Establishment','The process of collecting possible ways to reach each other and checking which pair actually works.'],
   ['TURN · Traversal Using Relays around NAT','A relay can carry the messages when a direct connection fails. Snowflake tries to avoid needing this additional relay.'],
   ['WebRTC and WebSocket','WebRTC connects your app and the volunteer. A secure WebSocket carries data between the volunteer and the bridge.']
  ]
  return `<details class="scWords"><summary>What do NAT, STUN, SDP, ICE and TURN mean?</summary><dl>${terms.map(([name,meaning])=>`<dt>${name}</dt><dd>${meaning}</dd>`).join('')}</dl></details>`
 }
 function extras(text){
  return `${/\brestricted\b|unrestricted|NAT type/i.test(text)?pairTest():''}${/1\.01|unmatched.+matched/i.test(text)?calculator():''}
    <small class="pgCredit">Background for this walkthrough · <a target="_blank" rel="noopener noreferrer" href="https://www.usenix.org/system/files/usenixsecurity24-bocovich.pdf#page=5">Bocovich et al., USENIX Security 2024, section 2.2 and Table 1 ↗</a>. The diagram explains this design. Check your passage for differences.</small>`
 }
 return {demo,fits,explain,diagram,bind,extras,vocabulary}
})()
