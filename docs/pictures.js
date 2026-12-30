// An illustrated vocabulary. Only these local drawings can appear in a picture story.
const Pictures=(()=>{
 const face=`<g fill="#302b48" stroke="none"><circle cx="43" cy="50" r="2.4"/><circle cx="57" cy="50" r="2.4"/></g><path fill="none" d="M47 55q3 4 6 0"/>`
 const person=`<path fill="#9e8af1" d="M20 74q0-26 30-26t30 26z"/><circle cx="50" cy="34" r="24" fill="#ffd7a1"/><path d="M26 36Q16 10 46 8T74 34Q56 28 51 18Q44 33 26 36" fill="#544573"/><g transform="translate(0 -11)">${face}</g>`
 const star=`<path fill="#ffd667" d="M50 6l12 23 26 4-19 18 5 26-24-13-24 13 5-26-19-18 26-4z"/><g transform="translate(0 -7)">${face}</g>`
 const body=`<rect x="22" y="21" width="56" height="53" rx="8" fill="#fff"/><path d="M30 11v17m40-17v17" fill="none"/><path d="M22 35h56"/>`
 const shapes={
  person,star,
  team:`<g transform="translate(0 19) scale(.7)">${person}</g><g transform="translate(35 16) scale(.77)">${person}</g>`,
  note:`<rect x="12" y="20" width="76" height="51" rx="7" fill="#fff"/><path fill="#ffe18a" d="M14 23l36 30 36-30"/><circle cx="50" cy="50" r="8" fill="#ff9288"/>`,
  lock:`<path fill="#fff" fill-rule="evenodd" d="M28 42V28a22 22 0 0 1 44 0v14H61V28a11 11 0 0 0-22 0v14z"/><rect x="20" y="32" width="60" height="42" rx="10" fill="#ffcc57"/>${face}`,
  door:`<path d="M12 73h76M20 73V10h60v63" fill="#fff"/><path d="M29 73V18h42v55z" fill="#ac9afa"/><circle cx="60" cy="46" r="4" fill="#ffe078"/><path d="M41 28h18"/>`,
  house:`<path d="M22 37v35h56V37" fill="#fff"/><path d="M10 40L50 7l40 33z" fill="#ff9485"/><path d="M43 72V51h14v21z" fill="#77d7c6"/>`,
  stop:`<circle cx="50" cy="41" r="33" fill="#ff8d86"/><rect x="27" y="35" rx="4" width="46" height="12" fill="white"/>`,
  sign:`<path fill="#fff" d="M45 9h10v65H45z"/><path d="M13 18h59l14 14-14 14H13z" fill="#ffdc7f"/><path d="M31 32h32m-7-6 7 6-7 6" fill="none"/>`,
  eye:`<path d="M8 42Q50-8 92 42Q50 94 8 42" fill="#fff"/><circle cx="50" cy="42" r="17" fill="#7bdcca"/><circle cx="50" cy="42" r="8" fill="#302b48"/><circle cx="55" cy="37" r="4" stroke="none" fill="white"/><path d="M50 8v-6m-20 11-3-6m43 6 3-6"/>`,
  box:`<path d="M14 22L50 8l36 14v41L50 77 14 63z" fill="#ffd47e"/><path d="M14 22l36 14 36-14M50 36v41M32 15l36 14v15" fill="none"/><path d="M23 45l16 6v9l-16-6z" fill="#fff"/>`,
  mask:`<path fill="#a89afa" d="M6 22q24-9 44 4 20-13 44-4 0 61-44 34Q6 83 6 22z"/><path fill="#fff" d="M21 36q11-5 20 7-16 7-20-7m58 0q-11-5-20 7 16 7 20-7"/>`,
  clock:`<circle cx="50" cy="42" r="34" fill="#9c8bfb"/><circle cx="50" cy="42" r="27" fill="white"/><path d="M50 22v20l13 9" fill="none"/><circle cx="50" cy="42" r="3" fill="#fd936e"/>`,
  bell:`<circle cx="50" cy="63" r="11" fill="#ffa35c"/><path d="M18 61q10-8 10-26a22 22 0 0 1 44 0q0 18 10 26z" fill="#ffdc6b"/><path d="M50 13V6M18 25l-8-6m72 6 8-6" fill="none"/><g transform="translate(0 -10)">${face}</g>`,
  book:`<path d="M10 17q20-9 40 4 20-13 40-4v49q-20-9-40 4-20-13-40-4z" fill="#fff"/><path d="M50 21v49M20 30l18 3m-18 9 18 3m24-12 17-3M62 45l17-3" fill="none"/>`,
  count:`${body}<path d="M35 61V50m15 11V45m15 16V40" stroke="#6747ce" stroke-width="7"/>`,
  yes:`<circle cx="50" cy="41" r="33" fill="#87e1c4"/><path d="M32 42l13 12 23-26" stroke-width="7" fill="none"/>`,
  ask:`<path d="M25 12h50a13 13 0 0 1 13 13v24a13 13 0 0 1-13 13H48L30 76V62h-5a13 13 0 0 1-13-13V25a13 13 0 0 1 13-13z" fill="white"/><path d="M42 31a9 9 0 1 1 13 8l-5 3v2m0 8v.4" fill="none" stroke-width="5"/>`,
  sun:`<path d="M50 4v7m0 60v7M13 41h7m60 0h7M24 15l5 5m42 42 5 5m0-52-5 5M29 62l-5 5"/><circle cx="50" cy="41" r="23" fill="#ffcf54"/><g transform="translate(0 -10)">${face}</g>`,
  plant:`<path d="M50 72V43C21 52 15 24 15 17q36-1 35 26Q47 11 85 10 84 41 50 43" fill="#7bd9a3"/><path d="M23 72q27-29 54 0z" fill="#f3b585"/>`,
  cloud:`<path d="M26 62a15 15 0 0 1 0-30 21 21 0 0 1 41-4 17 17 0 1 1 6 34z" fill="#fff"/><g transform="translate(0 -8)">${face}</g>`,
  drop:`<path d="M50 6Q26 34 26 49a24 24 0 0 0 48 0Q74 34 50 6" fill="#86d5fa"/><path d="M36 42l3-6" stroke="white" stroke-width="4"/>${face}`
 }
 function draw(name){
  const shape=Object.hasOwn(shapes,name)?shapes[name]:shapes.book
  return `<svg class="vxArt" viewBox="0 0 100 85" aria-hidden="true"><ellipse cx="50" cy="76" rx="34" ry="5" fill="#3b2865" opacity=".09"/><g fill="none" stroke="#302b48" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round">${shape}</g></svg>`
 }
 return {draw,icons:Object.keys(shapes)}
})()
