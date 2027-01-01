// Schematic of the connection, separate from the papers' measured results.
function connectionFigure(t,failed=false){
 const config=fieldbook[t],at=config.point
 const laptop='<rect x="-18" y="-13" width="36" height="23" rx="3"/><path d="M-18 10l-5 5h46l-5-5M-4 12h8"/><path d="M-5-2l4 4 7-7"/>'
 const monitor='<rect x="-18" y="-14" width="36" height="24" rx="3"/><path d="M0 10v6m-9 0H9"/><circle cx="0" cy="-6" r="4" fill="#ffc76d"/><path d="M-8 6q0-12 8-7 8-5 8 7Z" fill="#7bd3bf"/>'
 const rack='<rect x="-17" y="-15" width="34" height="13" rx="4"/><rect x="-17" y="2" width="34" height="13" rx="4"/><circle cx="-10" cy="-8.5" r="1" fill="#0f7566"/><circle cx="-10" cy="8.5" r="1" fill="#0f7566"/><path d="M0-8.5h11M0 8.5h11"/>'
 const bridge='<path d="M-20 15V-2h40v17M-13 15Q-12 2 0 2t13 13M-15-2v-14M15-2v-14M-15-15Q0 3 15-15M-15-15l-6 10m36-10l6 10M-7-8v6M7-8v6"/><path d="M-21 17q5-4 10 0t10 0 10 0 10 0" stroke="#178674"/>'
 const tor='<circle r="17" fill="#e1d1ff"/><circle r="11" fill="#fff"/><circle r="5" fill="#7044cd"/><path d="M0-17V0l13-11" fill="none"/>'
 const cloud='<path d="M-12 12a9 9 0 0 1-3-18 13 13 0 0 1 25-2 10 10 0 0 1 3 20Z"/><circle r="2" cx="-8" cy="3" fill="#7447c5"/><circle r="2" cy="3" fill="#7447c5"/><circle r="2" cx="8" cy="3" fill="#7447c5"/>'
 const lock='<rect x="-13" y="-3" width="26" height="20" rx="4" fill="#ffd985"/><path d="M-8-3v-6a8 8 0 0 1 16 0v6M0 6v6"/><circle r="1.8" cy="5"/>'
 const codes=Array.from({length:15},(_,i)=>`<rect x="${(i%5)*8-18}" y="${Math.floor(i/5)*9-12}" width="4" height="${[3,7,5,4,7,5,3][i%7]}" stroke="none" fill="${i%3?'#6949b3':'#14816f'}"/>`).join('')
 const introduction=t==='snow'&&failed
 const steps=introduction?['Client','Broker','Volunteer','Bridge']:config.steps
 const glyphs={snow:introduction?[laptop,rack,monitor,bridge]:[laptop,monitor,bridge,tor],obfs:[laptop,codes,bridge,tor],web:[laptop,lock,rack,bridge],meek:[laptop,cloud,rack,tor]}[t]
 let s=`<svg viewBox="0 0 444 116" class="fsNetwork" aria-hidden="true"><defs><pattern id="fpDots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r=".95" fill="#bcb0d4" opacity=".6"/></pattern></defs><rect x="4" y="4" width="436" height="85" rx="20" fill="url(#fpDots)"/>`
 for(let i=0;i<3;i++){
  const stop=failed&&i+1===at
  const arrow=introduction&&i===1?'M26 0H-25M-18-5l-7 5 7 5':'M-26 0H25M18-5l7 5-7 5'
  s+=`<g transform="translate(${109+113*i} 47)" opacity="${failed&&i>=at?.2:1}">
   <path d="${arrow}" fill="none" stroke="${stop?'#ab4529':'#655283'}" stroke-linecap="round" stroke-width="2.2"/>
   ${stop?'<circle r="11" fill="#ffe5cf" stroke="#ad4926" stroke-width="2"/><path d="M-4-4l8 8m0-8l-8 8" stroke="#ad4926" stroke-width="2.5"/>':''}</g>`
 }
 steps.forEach((name,i)=>{
  const risk=failed&&i===at
  s+=`<g transform="translate(${52.5+i*113} 47)">
  <g stroke="#392956" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="white" opacity="${failed&&i>at?.45:1}">
  <circle r="29" cy="3" fill="#d9cfed" stroke="none"/><circle r="29" stroke="${risk?'#b74924':'#6d588d'}" fill="${risk?'#ffe9df':i===1?'#def6ed':i===2?'#efe5ff':'white'}"/>${glyphs[i]}</g>
  <text y="54" text-anchor="middle" fill="#35264c" font-weight="600" font-size="16">${name}</text></g>`
 })
 return s+'</svg>'
}
