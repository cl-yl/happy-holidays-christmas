const svg=(box,art)=>'<svg aria-hidden="true" viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg">'+art+'</svg>'
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const sweet=(x,y,r)=>'<g transform="translate('+x+' '+y+') scale('+r/20+')"><circle r="20" fill="ivory" stroke="#af3b36" stroke-width="2"/>'+many(7,i=>'<path transform="rotate('+i*360/7+')" fill="#ea3448" d="M0 0Q0 -12 0 -20A20 20 0 0 1 9 -18Q9 -8 0 0"/>')+'</g>'
const biscuit='<g fill="#804121" stroke="#804121" stroke-width="3"><path fill="#ca753c" d="M-16 -9A23 23 0 1 1 16 -9L33 -14Q49 -12 41 3L23 11L32 34Q32 53 15 48L0 33L-15 48Q-32 53 -32 34L-23 11L-41 3Q-49 -12 -33 -14Z"/><path d="M-25 -10l-3 17M25 -10l3 17M-29 27l19 12M29 27l-19 12" fill="none" stroke="#fff6d5" stroke-width="6"/><circle cy="-27" cx="-9" r="2"/><circle cy="-27" cx="9" r="2"/><path d="M-8 -19Q0 -9 8 -19" stroke="white" fill="none"/><circle cy="6" r="4" fill="#f64452"/><circle cy="20" r="4" fill="#68e1b5"/></g>'
const present=svg('0 0 400 350',`
<defs><pattern id="wrap" width="52" height="52" patternUnits="userSpaceOnUse"><rect width="52" height="52" fill="#f84555"/><path fill="#ffdf9b" d="M13 0Q14 11 25 13Q14 14 13 25Q11 14 1 13Q11 11 13 0"/><circle cx="40" cy="40" r="4" fill="#ff9190"/></pattern>
<linearGradient id="satin"><stop stop-color="#087a63"/><stop offset=".47" stop-color="#51d69b"/><stop offset="1" stop-color="#109171"/></linearGradient></defs>
<ellipse cx="200" cy="321" rx="178" ry="21" fill="#12344f" opacity=".24"/>
<g class="box"><rect x="54" y="132" width="292" height="188" rx="22" fill="url(#wrap)" stroke="#ac283e" stroke-width="6"/><path fill="url(#satin)" d="M166 146h68v173h-68z"/><path fill="#821438" opacity=".36" d="M54 146h292v48H54z"/></g>
<g class="lid">
<path d="M199 110C155 -13 46 3 79 78Q91 112 199 110M202 110C245 -13 354 3 321 78Q309 112 202 110" fill="url(#satin)" stroke="#056451" stroke-width="6"/>
<path d="M186 105Q92 35 91 72Q86 100 186 105M214 105Q308 35 309 72Q314 100 214 105" fill="#056451"/>
<rect x="39" y="105" width="322" height="72" rx="16" fill="url(#wrap)" stroke="#af2441" stroke-width="6"/><path fill="url(#satin)" d="M161 105h78v72h-78z"/>
<path d="M192 101Q211 117 274 178" fill="none" stroke="#ffdf89" stroke-width="5"/><g transform="translate(278 222) rotate(16) scale(1.17)">${biscuit}</g>
${sweet(200,101,32)}</g>`)
const roof=svg('0 0 600 132',`
<path d="M15 112L84 29H516L585 112" fill="#a9492c" stroke="#803727" stroke-width="12"/>
${many(3,i=>'<path d="M'+(75-i*20)+' '+(42+i*21)+'q13 18 26 0'.concat('q13 18 26 0'.repeat(16+i*2))+'" stroke="#e88b54" stroke-width="6" fill="none"/>')}
<path d="M15 107L70 28Q78 14 109 21H495Q521 13 537 40L582 105H20" fill="none" stroke="#fff6df" stroke-width="20" stroke-linejoin="round"/>
${many(23,i=>'<circle cx="'+(14+i*26)+'" cy="105" r="14" fill="#fff6df"/>')}
${many(13,i=>'<circle cx="'+(90+i*35)+'" cy="57" r="9" fill="'+['#ff7787','#ffc342','#6adcc0'][i%3]+'"/>')}
${sweet(45,76,19)}${sweet(555,76,19)}
<path d="M210 108L300 18L390 108" fill="#d87c42" stroke="#773527" stroke-width="12"/>
<path d="M207 106L300 16L393 106" stroke="#fff6df" stroke-linecap="round" stroke-linejoin="round" stroke-width="19" fill="none"/>
${sweet(300,72,26)}`)
function forest(){
 const pine='<path d="M0 -195L-43 -120H-28L-61 -63H-40L-78 0H78L40 -63H61L28 -120H43Z" fill="#117b74"/><path d="M0 -201L-47 -119Q-49 -101 -27 -113Q-20 -123 -7 -112Q5 -103 17 -117Q56 -103 45 -122ZM-28 -108L-65 -62Q-66 -46 -43 -56Q-31 -69 -13 -52Q5 -40 20 -57Q65 -39 65 -62L34 -103Q18 -68 -28 -108Z" fill="#effffd"/><path d="M-45 -44L-85 2Q-68 17 -35 5Q-17 26 13 4Q56 19 85 2L44 -39Q11 -9 -45 -44Z" fill="#fff5ec"/>'
 return svg('0 0 1200 400',`<path d="M0 252Q205 197 480 289T1200 218V400H0Z" fill="#bce7eb"/>${[25,126,222,1002,1100,1200].map((x,i)=>'<g transform="translate('+x+' 310) scale('+[1.4,1,.65,.7,1.25,1.65][i]+')">'+pine+'</g>').join('')}<path d="M0 298Q246 261 600 343Q967 270 1200 318V400H0Z" fill="#fff8ef"/>`)
}
function wrapper(i){
 let color=['#d63650','#108471','#7e53b0','#146798'][i%4]
 return svg('0 0 380 150',`<defs><pattern id="foil" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="${color}"/><path d="M9 1L11 7L17 9L11 11L9 17L7 11L1 9L7 7Z" fill="#ffe194"/><circle cx="24" cy="23" r="3" fill="#ffffff99"/></pattern>
 <g id="whole-wrapper">
 <path d="M8 25H57L79 58L99 25H281L301 58L323 25H372L363 41L372 58L363 75L372 92L363 109L372 125H323L301 92L281 125H99L79 92L57 125H8L17 109L8 92L17 75L8 58L17 41Z" fill="url(#foil)"/>
 <path d="M79 50V100M109 25V125M271 25V125M301 50V100" stroke="#ffca65" stroke-width="9"/>
 <path d="M99 25H281L286 34H94Z" fill="#ffffff55"/>
 <path d="M99 125H281L289 112H91Z" fill="#38103444"/>
 </g>
 <clipPath id="left-piece"><rect width="190" height="150"/></clipPath>
 <clipPath id="right-piece"><rect x="190" width="190" height="150"/></clipPath>
 </defs>
 <use class="intact" href="#whole-wrapper"/>
 <g class="half h0"><use href="#whole-wrapper" clip-path="url(#left-piece)"/></g>
 <g class="half h1"><use href="#whole-wrapper" clip-path="url(#right-piece)"/></g>`)
}
const layout=['AABCCDDD','EEFCCGGH','EEIIJGGH','KLLMJNOP','KLLQRROP','KSSSRRTT','USSSVVTT','WWXXVVTT']
const numbers=[7,19,3,14,22,5,11,1,17,8,21,12,4,16,2,20,9,23,6,24,13,18,10,15]
const icons=[
 biscuit,
 sweet(0,0,43),
 '<path fill="#84e1ae" stroke="#fff8d7" stroke-width="5" d="M0 -45L-28 -9H-17L-38 15H-24L-45 38H45L24 15H38L17 -9H28Z"/><circle r="6" fill="#e33548"/><circle cx="13" cy="24" r="6" fill="#ffca4b"/>',
 '<g fill="none" stroke-width="22" stroke-linecap="round" transform="rotate(24)"><path d="M-18 -17C-18 -50 19 -50 19 -17V39" stroke="ivory"/><path d="M-18 -17C-18 -50 19 -50 19 -17V39" stroke="#ff5160" stroke-width="20" stroke-dasharray="11 11" stroke-linecap="butt"/></g>',
 '<path d="M0 -46L12 -14L46 -13L19 9L29 41L0 23L-29 41L-19 9L-46 -13L-12 -14Z" fill="#ffcb59" stroke="ivory" stroke-width="4"/><circle cx="-9" cy="2" r="4" fill="#653127"/><circle cx="9" cy="2" r="4" fill="#653127"/>',
 '<g fill="#fff7e8" stroke="#c5e8e5" stroke-width="2"><circle cy="15" r="31"/><circle cy="-19" r="24"/></g><path d="M-25 1L25 1L15 11L26 29" stroke="#ea3949" stroke-width="10" fill="none"/><circle cx="-9" cy="-22" r="3"/><circle cx="9" cy="-22" r="3"/><path fill="#fc8339" d="M-1 -17V-9L16 -14Z"/>'
]
function door(i){
 const n=numbers[i],letter=String.fromCharCode(65+i)
 const w=Math.max(...layout.map(row=>row.split(letter).length-1))
 const h=layout.filter(row=>row.includes(letter)).length
 const open=state.opened.includes(n-1),toy=toys[state.toys[n-1]]
 const icon=[0,1,3,5,2,1,4,3,0,2,1,5,3,2,0,5,4,3,2,0,5,1,0,4][i]
 const colour=['berry','pine','honey','mint','berry','mint','honey','pine','berry','honey','mint','pine','mint','berry','pine','berry','honey','pine','berry','pine','mint','pine','berry','mint'][i]
 const art=w*h>1?svg('-55 -55 110 110',icons[icon]):''
 return '<button style="grid-area:'+letter+'" class="window '+colour+' '+(open?'opened':w*h===1?'tiny':w>h?'wide':h>w?'tall':'square')+'" data-i="'+(n-1)+'" aria-label="Window '+n+(open?', '+toy.name:'')+'">'+(open?toy.svg:art+'<b>'+n+'</b>')+'</button>'
}
