// A schematic web circuit. Every path and device is drawn locally.
const routes = {
  direct:[
   ['You','laptop','Your device','Your browser connects to the website’s server. HTTPS protects the contents while your network still sees the server’s address.'],
   ['Website','globe','The website','The server sees your public IP address. That address can be shared by multiple people, so it does not automatically identify a person.']],
  tor:[
   ['You','laptop','Your device','Tor wraps your request in three layers of encryption, one for each relay. Think of a letter inside three sealed envelopes.'],
   ['Guard','guard','The guard relay','This first relay sees your IP address and the next relay. It removes one layer, but the final website is still hidden.'],
   ['Middle','middle','The middle relay','It knows the guard and exit on either side. It passes the request along without learning your IP address or the destination from the routing instructions.'],
   ['Exit','exit','The exit relay','The exit removes the last Tor layer and connects to the website. It sees the destination, while HTTPS still protects the page contents from the exit.'],
   ['Website','globe','The website','The site sees the exit’s address. It can still recognize you if you sign in. The reply returns along the circuit in reverse.']],
  bridge:[
   ['You','laptop','Tor with an obfs4 bridge','The three Tor layers remain. An extra transport changes how the first link looks to your network. Only this first link uses obfs4.'],
   ['Bridge','guard','The bridge','A bridge is a less publicly listed entry relay. It accepts the transport connection and plays the guard’s role here. Its address can still be blocked if discovered.'],
   ['Middle','middle','The middle relay','The transport has already done its job. The middle handles ordinary Tor traffic between the bridge and exit.'],
   ['Exit','exit','The exit relay','The exit connects to the destination just as it would on a standard web circuit. Using a bridge does not add protection on this link.'],
   ['Website','globe','The website','The website sees an exit address in either Tor mode. The transport primarily changes access from your local network.']]
}
const models={
laptop:`<g stroke="#35285e" stroke-width="2.6" stroke-linejoin="round">
<path fill="#6957ca" d="M-51 -23L-54 -85Q-54 -91-47 -93L17 -102Q21 -102 24 -96L30 -36Z"/>
<path fill="#433575" d="M-46 -20L-50 -83Q-51 -88-45 -89L19 -99Q24 -99 25 -93L31 -32Z"/>
<path fill="url(#screen)" stroke="#271e5d" stroke-width="1.7" d="M-42 -30L-46 -83L19 -93L25 -42Z"/>
<path fill="white" opacity=".22" stroke="none" d="M-46 -83L-5 -89L-37 -31H-42Z"/>
<path fill="#8872d4" d="M-51 -23L30 -37L62 -17L62 -12Q62 -9 56 -7L-17 8Q-21 9 -26 6L-51 -16Z"/>
<path fill="#ebe5ff" d="M-51 -23L30 -37L62 -17L-19 1Z"/>
<path fill="#51448e" stroke-width="1" d="M-37 -22L26 -33L45 -22L-18 -10Z"/>
<path fill="none" stroke="#cec8ff" stroke-width="1.1" d="M-30 -18L31 -29M-24 -14L37 -25M-28 -24L-10 -12M-18 -26L0 -14M-8 -27L10 -16M2 -29L20 -18M12 -31L30 -20"/>
<path stroke-width="1" fill="#c6bcf0" stroke="#9987cc" d="M1 -10L19 -14L26 -10L8 -6Z"/>
<g transform="translate(-10,-61) skewY(-9)"><path fill="none" stroke="white" stroke-width="4" d="M-7 0V-7a7 7 0 0 1 14 0V0"/><rect x="-12" y="-3" width="24" height="19" rx="4" fill="white" stroke="none"/><path stroke="#7050ca" stroke-width="4" stroke-linecap="round" d="M0 4v5"/></g></g>`,
globe:`<g stroke="#33285f" stroke-width="2.7" stroke-linejoin="round">
<path fill="#9181db" d="M-29 -7Q-29 -20 29 -12V-5Q28 5 0 5T-29 -7Z"/><ellipse cy="-11" rx="29" ry="9" fill="#ece7ff"/>
<path d="M0 -13V-32M-30 -106L31 -26M-37 -99C-82 -48 -5 12 35 -28" fill="none" stroke-width="7"/>
<path d="M-37 -99C-82 -48 -5 12 35 -28" fill="none" stroke="#b09af8" stroke-width="2"/>
<circle cy="-65" r="44" fill="url(#sea)"/>
<g fill="#85e0d0" stroke="#397989" stroke-width="1.5"><path d="M-31 -95L-17 -98L-14 -91L-21 -87L-9 -85L-6 -73L-16 -71L-18 -64L-24 -67L-23 -60L-10 -53L-9 -46L-20 -50L-25 -56L-35 -60L-42 -73Q-41 -86 -31 -95Z"/><path d="M-7 -55L4 -57L14 -51L20 -50L17 -40L9 -35L5 -25L-1 -27L-1 -37L-9 -45Z"/>
<path d="M-9 -106L10 -107L5 -96L-3 -94Z M15 -102L24 -100Q45 -88 43 -60L35 -51L29 -57L27 -70L17 -72L17 -80L24 -84L16 -89L10 -88L8 -96Z"/></g><path fill="none" stroke="white" opacity=".6" stroke-width="4.3" stroke-linecap="round" d="M-35 -80Q-29 -95 -12 -101"/><circle cy="-65" r="44" fill="none"/></g>`
}
function stack(type){
 let layers=''
 for(let i=0;i<3;i++) layers+=`<g transform="translate(0 ${-i*24})">
 <path fill="#8a70de" d="M-44 -20L0 -38L44 -20V-4L0 14L-44 -4Z"/>
 <path fill="url(#serverLeft)" d="M-44 -23L0 -5V13L-44 -5Z"/>
 <path fill="#4a3788" d="M0 -5L44 -23V-5L0 13Z"/>
 <path fill="#e1dcff" d="M-44 -23L0 -40L44 -23L0 -5Z"/>
 <path d="M6 -1L36 -13" stroke="#261d52" stroke-width="4" stroke-linecap="round"/>
 <path d="M9 -2L15 -4" stroke="#8ef1db" stroke-width="2.5" stroke-linecap="round"/>
 <circle cx="-35" cy="-10" r="2.4" fill="#4b367f" stroke="none"/><circle cx="-28" cy="-7" r="2.4" fill="#4b367f" stroke="none"/>
 </g>`
 const badge={guard:'<path fill="#9875fa" d="M-26 -45Q-17 -34 -2 -32Q-1 -2 -26 5Q-51 -3 -50 -32Q-36 -34 -26 -45Z"/><path fill="#7451dc" stroke="white" stroke-width="1.7" d="M-26 -38Q-17 -30 -8 -29Q-9 -6 -26 -1Q-43 -6 -44 -29Q-35 -30 -26 -38Z"/><path fill="none" d="M-34 -20L-28 -14L-17 -25" stroke="white" stroke-width="4" stroke-linecap="round"/>',
 middle:'<g fill="#aa98fa" stroke-width="1.6"><path d="M-16 -72L0 -79L16 -72L0 -65Z"/><path d="M0 -79V-65M-16 -72H16" stroke="#6447b6"/></g>',
 exit:'<path fill="#7361c9" d="M-44 -10L-44 -45L-16 -34L-16 2Z"/><path fill="#b68afa" d="M-44 -45L-28 -52V-15L-44 -10Z"/><path stroke="#fff" fill="none" stroke-width="3.6" stroke-linecap="round" d="M-23 -19L-5 -12M-8 -22L-4 -12L-11 -7"/>'}
 return `<g stroke="#362866" stroke-width="2.5" stroke-linejoin="round" transform="translate(0 -10)">${layers}${badge[type]}</g>`
}
function device(type){
 return `<svg viewBox="-80 -128 160 156" aria-hidden="true"><ellipse cy="3" rx="61" ry="14" fill="#7150bc" opacity=".2"/><ellipse class="halo" cy="3" rx="72" ry="20" fill="#cab6ff" stroke="#8655ed" stroke-width="2.1"/>${models[type]||stack(type)}</svg>`
}
function scenery(){
 let firs=(x,y,n,gap,col,scale)=>Array.from({length:n},(_,i)=>`<use href="#fir" transform="translate(${x+i*gap} ${y+Math.sin(i*7)*9}) scale(${(0.35+0.65*(Math.sin(i*5.2)+1)/2)*scale})" fill="${col}"/>`).join('')
 return `<svg class="sky" viewBox="0 0 1000 384" preserveAspectRatio="none" aria-hidden="true">
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#dfd7ff"/><stop offset=".44" stop-color="#f8efff"/><stop offset=".8" stop-color="#ffcdbc"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#ffddba"/><stop offset="1" stop-color="#ffdbc2" stop-opacity="0"/></radialGradient>
 <linearGradient id="screen" x2=".8" y2="1"><stop stop-color="#af9cff"/><stop offset="1" stop-color="#6e52d4"/></linearGradient>
 <radialGradient id="sea" cx=".23" cy=".2" r=".92"><stop stop-color="#b3ecff"/><stop offset=".67" stop-color="#87a9f6"/><stop offset="1" stop-color="#7862da"/></radialGradient>
 <linearGradient id="serverLeft" x2="1" y2=".3"><stop stop-color="#efeaff"/><stop offset="1" stop-color="#b5a4f5"/></linearGradient>
 <path id="fir" d="M0 0L-1 -12H-17L-9 -23L-14 -22L-6 -35L-11 -33L-4 -47L-7 -46L0 -70L7 -46L4 -47L11 -33L6 -35L14 -22L9 -23L17 -12H1L1 0Z"/>
 <g id="cloud" fill="white"><path d="M0 0Q1 -10 19 -10C19 -30 47 -34 55 -20Q71 -24 74 -11Q90 -12 96 0Z"/><rect x="83" y="-3" width="27" height="3" rx="2"/><rect x="-11" y="-3" width="17" height="3" rx="2"/></g>
 </defs>
 <path fill="url(#sky)" d="M0 0H1000V384H0Z"/><ellipse cx="808" cy="164" rx="235" ry="174" fill="url(#glow)"/>
 <circle fill="#fff6de" cx="810" cy="145" r="55"/>
 <g opacity=".68"><use href="#cloud" transform="translate(33,123) scale(.93)"/><use href="#cloud" transform="translate(190,85) scale(.44)"/><use href="#cloud" transform="translate(678,94) scale(.63)"/><use href="#cloud" transform="translate(824,138) scale(1.13)"/><use href="#cloud" transform="translate(365,146) scale(.42)"/></g>
 <g fill="#fff">${[32,142,247,372,422,554,592,640,748,908,955,802,475,278,176].map((x,i)=>`<path transform="translate(${x},${68+(i*39)%77}) scale(${i%3===0?1:.5})" d="M0 -7L1 -1L7 0L1 1L0 7L-1 1L-7 0L-1 -1Z"/>`).join('')}</g>
 <g fill="none" stroke="#9880c5" stroke-width="1.65" stroke-linecap="round"><path d="M614 113q6 -1 9 4q2 -6 9 -7M636 100q5 0 7 3q2 -5 7 -5M113 145q6 -2 9 3q2 -5 7 -7"/></g>
 <path fill="#ded1f7" d="M0 173L60 197L105 169L122 171L152 144L214 197L267 186L287 207L344 203L396 230L503 192L580 212L665 163L692 179L718 167L753 195L796 180L840 201L921 151L948 167L981 140L1000 146V384H0Z"/>
 <path fill="#f3e5ff" d="M152 144L214 197L170 172L165 180ZM665 163L692 179L682 178L700 196ZM921 151L948 167L933 164L908 184Z"/>
 <path fill="#cabcfa" d="M0 151L33 168L69 197L131 222L203 181L232 192L292 239L382 232L413 193L445 211L479 233L549 221L605 178L642 202L662 191L721 241L792 221L855 188L878 184L949 209L1000 160V384H0Z"/>
 <path fill="#b8a5ee" d="M0 188Q53 204 84 235T186 261Q271 210 345 248T515 252Q578 227 657 256T838 235T1000 201V393H0Z"/>
 <path fill="#a38cdb" d="M0 232Q69 229 144 281T297 269Q371 243 433 272T592 279Q705 245 786 271Q880 304 1000 206V384H0Z"/>
 <path fill="#e3d6fd" d="M0 286Q182 268 295 288T530 282Q647 264 1000 283V384H0Z"/>
 <path fill="#c8b7f2" d="M0 270Q150 248 348 311Q219 327 309 344L0 378ZM1000 256Q848 270 671 313Q775 320 600 349L1000 369Z"/>
 <path fill="#b198e2" d="M0 309Q175 282 407 357L317 384H0ZM1000 289Q918 291 810 334L626 374L573 384H1000Z"/>
 ${firs(-8,308,14,12,'#a087da',.88)}${firs(871,305,13,12,'#9b80d7',.96)}
 <path d="M0 290Q63 328 161 335T383 384H0ZM1000 283Q900 319 814 342T646 384H1000Z" fill="#9277cc"/>
 ${firs(-8,360,16,15,'#8664c2',1.18)}${firs(813,360,14,15,'#8567c6',1.19)}
 <path d="M0 325Q90 332 145 352T323 384H0ZM1000 319Q941 349 888 349T668 384H1000Z" fill="#7355b1"/>
 ${firs(0,395,9,24,'#684ca2',1.36)}${firs(835,393,9,24,'#694da6',1.48)}
 <path fill="#62479d" d="M0 353L176 384H0ZM1000 354L815 384H1000Z"/>
 </svg>`
}
let route='tor',stopIndex=0,stopped=matchMedia('(prefers-reduced-motion: reduce)').matches
function mapBox(){
 return `<div class="mapBox"><div id="land" class="land">${scenery()}
 <div class="skyControls"><div class="switch">${[['direct','Direct'],['tor','Tor'],['bridge','Tor + bridge']].map(([r,n])=>`<button onclick="changeRoute('${r}')" aria-pressed="${r===route}">${n}</button>`).join('')}</div>
 <button class="sound" id="pause" aria-label="Pause animation" title="Pause animation" onclick="toggleAnimation()">${icon(stopped?'play':'pause')}</button></div>
 <div id="diagram"></div></div><div id="explain" aria-live="polite"></div></div>`
}
function changeRoute(r){route=r;stopIndex=0;document.querySelectorAll('.switch button').forEach((el,i)=>el.setAttribute('aria-pressed',String(Object.keys(routes)[i]===route)));drawMap()}
function toggleAnimation(){stopped=!stopped;animateState()}
function animateState(){
 let svg=document.getElementById('links');if(!svg)return
 if(stopped)svg.pauseAnimations();else svg.unpauseAnimations()
 let b=document.getElementById('pause')
 b.innerHTML=icon(stopped?'play':'pause');b.title=stopped?'Play animation':'Pause animation';b.setAttribute('aria-label',b.title)
}
function drawMap(){
 if(!document.getElementById('diagram'))return
 let nodes=routes[route],xy=route==='direct'?[[15,62],[85,62]]:[[10.8,64],[30.4,52],[50,44],[69.6,52],[89.2,64]]
 let path=xy.map(([x,y],i)=>{if(!i)return 'M'+x*10+' '+(y*3.84-32);let [u,v]=xy[i-1];return 'Q'+(u+x)*5+' '+(Math.min(y,v)*3.84-96)+' '+x*10+' '+(y*3.84-32)}).join(' ')
 let packet=(t)=>`<g><circle r="13" fill="#7139eb" opacity=".18"/><circle r="8" fill="#7940ef" stroke="white" stroke-width="2.7"/><animateMotion dur="7s" repeatCount="indefinite" begin="${t}s" path="${path}"/></g>`
 document.getElementById('diagram').innerHTML=`<svg id="links" viewBox="0 0 1000 384" preserveAspectRatio="none" aria-hidden="true"><path d="${path}" fill="none" stroke="white" stroke-width="5"/><path d="${path}" fill="none" stroke="#6034c6" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="6 8"/>${packet(-.9)}${packet(-4.4)}</svg>`+
 nodes.map(([name,type],i)=>`<button class="device" style="left:${xy[i][0]}%;top:${xy[i][1]}%" onclick="selectStop(${i})" aria-label="Explore ${name}">${device(type)}<span>${name}</span></button>`).join('')
 selectStop(stopIndex);animateState()
}
function selectStop(i){
 stopIndex=i
 let stops=routes[route],[,,title,detail]=stops[i],end=i===stops.length-1
 document.querySelectorAll('.device').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 document.getElementById('explain').innerHTML=`<div class="stopcopy"><div class="stopTitle"><b>${title}</b><span>Stop ${i+1} of ${stops.length}</span></div><p>${detail}</p></div><button class="primary" onclick="selectStop(${end?0:i+1})">${icon(end?'again':'play')}${end?'Start over':'Next stop'}</button>`
}

