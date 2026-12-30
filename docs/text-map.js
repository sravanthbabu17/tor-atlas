// Local reading aid for unfamiliar text. Keep qualifiers and original wording available.
const TextMap=(()=>{
 const words={
  utilise:'use',utilize:'use',utilises:'uses',utilizes:'uses',utilized:'used',utilised:'used',
  facilitates:'helps with',facilitate:'help with',subsequently:'then',approximately:'about',
  numerous:'many',individuals:'people',demonstrated:'showed',demonstrates:'shows',
  observation:'watching',observe:'watch',observed:'saw',observes:'watches',observers:'watchers',observer:'watcher',
  adversary:'opponent',adversaries:'opponents',identify:'spot',detect:'spot',detects:'spots',detection:'spotting',
  mitigate:'reduce',mitigates:'reduces',increases:'raises',increase:'raise',
  reduces:'lowers',decreases:'drops',reduction:'drop',eliminate:'remove',indicates:'suggests',requires:'needs',
  insufficient:'too little',sufficient:'enough',beneficial:'helpful',construct:'build',
  additional:'extra',frequently:'often',prohibit:'ban',prevent:'stop',proximity:'nearness',potentially:'possibly',
  duration:'length of time',commence:'start',terminate:'end',commonly:'often',encounter:'meet',
  transmit:'send',transmits:'sends',transmitted:'sent',obtain:'get',obtained:'got',
  reveal:'show',reveals:'shows',resemble:'look like',resembles:'looks like',conceal:'hide',conceals:'hides',
  demonstrate:'show',investigate:'study',investigated:'studied',conducted:'ran',evaluation:'test',evaluate:'test',
  evaluated:'tested',measurements:'numbers measured',participants:'people in the study',multiple:'several',
  difficult:'hard',attempt:'try',currently:'now',initially:'at first',various:'different',inaccurate:'wrong',
  verify:'check',predominantly:'mostly',permitted:'allowed',necessitates:'needs',enable:'let',enables:'lets'
 }
 const tidy=s=>s.trim().replace(/\s+/g,' ')
 const easy=s=>tidy(s).replace(/\bin order to\b/gi,'to').replace(/\bdue to the fact that\b/gi,'because')
  .replace(/\ba large number of\b/gi,'many').replace(/\b[A-Za-z]+\b/g,w=>{
   const k=w.toLowerCase()
   if(!Object.hasOwn(words,k)||w===w.toUpperCase())return w
   const v=words[k]
   return /^[A-Z]/.test(w)?v.charAt(0).toUpperCase()+v.slice(1):v
  })
 const clip=(s,n=75)=>s.length<=n?s:s.slice(0,n).trim()+'…'
 function sentences(t){
  if(typeof Intl.Segmenter==='function'){
   const iter=new Intl.Segmenter('en',{granularity:'sentence'}).segment(t)
   return Array.from(iter,x=>tidy(x.segment)).filter(Boolean)
  }
  return t.split(/(?<=[.!?])\s+|\n+/).map(tidy).filter(Boolean)
 }
 function termsIn(t){
  return Object.entries(terms).filter(([name])=>name.split(/ \/ | · /).some(k=>new RegExp('\\b'+k+'\\b','i').test(t)))
 }
 const tile=(icon,label,meaning=label)=>({icon,label,meaning})
 function make(line){
  const basic=easy(line),s=tidy(line).replace(/[.!]$/,'')
  function chain(title,a,b,mid,example,question,answer){
   return {title,simple:basic,steps:[tile('book',clip(easy(a)),a),tile(...mid),tile('star',clip(easy(b)),b)],example,question,answer}
  }
  // Prefer an explicit relationship. Never infer a causal link from a list of events.
  let m=s.match(/^if (.+?)(?:, *(?:then )?| then )(.+)$/i)
  if(m)return chain('An “if” and a “then”',m[1],m[2],['sign','If that happens…','This part connects the condition to a possible result.'],
    'If it rains, the playground may get wet. The word “if” leaves open whether it actually rained.',
    'Which part needs to happen first?',m[1]+' — that is the condition in this sentence.')
  m=s.match(/^because (.+?),\s*(.+)$/i)
  if(!m){
   const parts=s.match(/^(.+?)\s+(?:because|due to)\s+(.+)$/i)
   if(parts)m=[s,parts[2],parts[1]]
  }
  if(m)return chain('A reason and a result',m[1],m[2],['sign','This explains why','The author gives this as a reason. Check the evidence before assuming it is true.'],
   'The toy stopped because its battery ran out. The empty battery is the reason. The toy stopping is the result.',
   'Which part answers “why”?',m[1])
  m=s.match(/^(.+?)\s+(but|whereas|while|however|although)\s+(.+)$/i)
  if(m)return chain('Two things to hold together',m[1],m[3],['eye',m[2],'Look at both parts together. Does the second part put a limit on the first?'],
   'A bag is small, but it is heavy. Saying only “small” leaves out something important.',
   'What would be lost if you only read the first part?',m[3])
  m=s.match(/(?:^|[^\d.,+\-])(\d{1,3})(?:\s*%|\s+percent\b)/i)
  if(m&&+m[1]<=100&&!/\b(?:by|increase|decrease|higher|lower|change|confidence|more|less|than|under|over|up to|from|between)\b/i.test(s)){
   const n=+m[1]
   return {title:'Picture the percentage',simple:basic,percent:n,
    steps:[tile('team','Imagine 100','A percentage uses 100 equal parts as the scale.'),tile('count',n+' out of 100',n+'% means '+n+' parts in each hundred.'),tile('box',(100-n)+' left over','The rest of the hundred is '+(100-n)+'.')],
    example:`Colour ${n} of 100 little squares. Leave ${100-n} blank. The picture shows the share, even if the study had many more than 100 people.`,
    question:'Does the study have to include exactly 100 things?',answer:'No. This picture helps compare shares. Check the paper for the real group size.'}
  }
  m=s.match(/^(.{1,90}?)\s+(is defined as|refers to|means|is|are|can|may|might|must|causes?|helps?|prevents?|uses?|needs?|requires?|leads? to|allows?|makes?|has|have|depends? on|results? in|reduces?|increases?)\s+(.+)$/i)
  if(m){
   const def=/^(means|refers|is defined)/i.test(m[2])
   return chain(def?'A name and its meaning':'Read it in three small parts',m[1],m[3],
    ['sign',easy(m[2]),'The connecting words in the original are “'+m[2]+'”. Keep words like “may” and “can” when you retell it.'],
    def?'“A cub means a baby animal.” The short name is cub. The rest explains it.':'“A seed may grow into a tree.” A seed is the subject. “May” tells us it is possible. Growing into a tree is the idea.',
    'What is the sentence about?',m[1]+' — try saying the rest without looking.')
  }
  const found=termsIn(line)[0],chunks=s.split(/\s+/),size=Math.ceil(chunks.length/3)
  const steps=[0,1,2].map((i)=>tile(['book','eye','ask'][i],clip(easy(chunks.slice(i*size,(i+1)*size).join(' ')))))
  if(!steps[2].label||chunks.length<6){
   steps.splice(0,3,tile('book',clip(s),line),tile('eye','Look for a clue','What does the paragraph around this tell you?'),tile('ask','Add some context','Try a sentence that uses this term or ask for a custom story.'))
  }
  return {title:found?'A word from the Tor glossary':'Read in small pieces',simple:found?found[0]+' — '+found[1]:basic,steps,
   example:'Take “a little red toy car”. Read it a piece at a time. What is it? A car. Which one? The little red toy.',
   question:'How can I check my understanding?',answer:'Cover the text. Say the main idea aloud, give your own example and then check both against the original.'}
 }
 function choices(input){
  const lines=sentences(input)
  const matches=PictureStories.map((story,i)=>{
   const at=lines.findIndex(s=>{
    if(!story.match.test(s))return false
    if(story.title.startsWith('Snowflake')&&/\b(?:ice|winter|cold|melt\w*|crystals?|snow|weather)\b/i.test(s)&&!/\b(?:tor|proxy|proxies|bridge|broker|webrtc)\b/i.test(s))return false
    return true
   })
   return at<0?null:{story,at,i,term:lines[at].match(story.match)[0]}
  }).filter(Boolean).sort((a,b)=>a.at-b.at||a.i-b.i)
  return {lines,matches}
 }
 return {choices,make,clip,termsIn,simplify:easy}
})()
