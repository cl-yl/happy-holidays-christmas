const $=s=>document.querySelector(s)
const key='cracker-house-2026-v1'
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function shuffled(n){
 const a=Array.from({length:n},(_,i)=>i)
 for(let i=n-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a.slice(0,24)
}
function deal(){
 return {toys:shuffled(toys.length),jokes:shuffled(library.jokes.length),riddles:shuffled(library.riddles.length),opened:[],unwrapped:false,present25Opened:false}
}
let state
try{state=JSON.parse(localStorage.getItem(key) || localStorage.getItem('cracker-house-2027-v1'))}catch{}
if(!state || !Array.isArray(state.opened))state=deal()
let timer
function notify(s){
 $('#status').textContent=s
 clearTimeout(timer)
 timer=setTimeout(()=>$('#status').textContent='',4000)
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(state))}catch{notify('Your browser can only keep these toys until you close the page.')}
}
let sound=true,audio, pendingGift=false
function play(notes,step=.075,volume=.11,decay=.34){
 if(!sound)return
 try{
  audio ||= new AudioContext()
  audio.resume()
  notes.forEach((hz,i)=>{
   const a=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*step
   a.frequency.value=hz
   g.gain.setValueAtTime(.001,t)
   g.gain.exponentialRampToValueAtTime(volume,t+.012)
   g.gain.exponentialRampToValueAtTime(.001,t+decay)
   a.connect(g).connect(audio.destination)
   a.start(t);a.stop(t+decay+.02)
  })
 }catch{}
}
$('#sound').onclick=()=>{
 sound=!sound
 $('#sound').setAttribute('aria-checked',sound)
 if(!sound)stopMusic()
 play([660,880])
}
$('#share').onclick=async()=>{
 const url='https://gingerbread-gifts.cl-yl.chatgpt.site/2026/'
 try{
  if(navigator.share)await navigator.share({title:'Happy Holidays!',url})
  else{await navigator.clipboard.writeText(url);notify('Gift link copied!')}
 }catch(err){if(err.name!=='AbortError')prompt('Copy this gift link',url)}
}
$('.village').innerHTML=forest()
$('.snow').innerHTML=many(58,i=>'<span style="left:'+Math.random()*98+'%;font-size:'+(9+Math.random()*15)+'px;opacity:'+(0.3+Math.random()*.6)+';animation-duration:'+(10+Math.random()*17)+'s;animation-delay:-'+Math.random()*28+'s">'+(i%6?'•':'✦')+'</span>')
$('#parcel').innerHTML=present
$('#roof').innerHTML=roof
const modal=$('#modal'),inside=$('#inside')
function confetti(where){
 if(reduced)return
 for(let i=0;i<34;i++){
  const bit=document.createElement('i')
  bit.className='confetti'
  bit.style.cssText='left:'+Math.random()*96+'%;background:'+['#e53d53','#ffd358','#30bf90','#ff97a7'][i%4]+';animation-delay:'+Math.random()*.45+'s'
  where.append(bit);setTimeout(()=>bit.remove(),1900)
 }
}
function burst(stage){
 if(reduced)return
 const width=stage.clientWidth
 for(let i=0;i<64;i++){
  const bit=document.createElement('i')
  const dx=(i%2?1:-1)*width*(.15+Math.random()*.30)
  const rise=35+Math.random()*(48+width*.12)
  const star=i%3===0
  bit.className=star?'spark star':'spark'
  bit.style.width=(star?18+Math.random()*15:7+Math.random()*7)+'px'
  bit.style.height=star?bit.style.width:(13+Math.random()*10)+'px'
  bit.style.background=['#ff4367','#ffa91b','#14b993','#729aff','#ffca28','#ea65c2','#66c4f5'][i%7]
  stage.append(bit)
  const spin=(i%2?1:-1)*(360+Math.random()*420)
  const frames=Array.from({length:21},(_,k)=>{
   const t=k/20
   const x=dx*(1-(1-t)**2)
   const y=rise*((t/.4-1)**2-1)
   return {transform:'translate('+x+'px,'+y+'px) rotate('+spin*t+'deg) scale('+Math.min(1,.28+t*3.6)+')',opacity:Math.min(1,(1-t)*2.6)}
  })
  bit.animate(frames,{delay:60+Math.random()*145,duration:1240+Math.random()*340,fill:'forwards'}).onfinish=()=>bit.remove()
 }
}
function render(){
 const n=state.opened.length
 $('#count').textContent=n===24?'All 24 toys found! Merry Christmas!':'Pick any window · '+n+' of 24 opened'
 $('#wall').innerHTML=many(24,door)
 $('#bonus').hidden=n!==24
 $('#extras').hidden=n!==24 || !state.present25Opened
 $('#shelf').textContent='My toys · '+n+'/24'
}
function showHouse(){
 $('#home').hidden=false
 $('#start').hidden=true;$('#house').hidden=false
 render()
}
$('#home').onclick=()=>{
 closeScene()
 $('#house').hidden=true
 $('#home').hidden=true
 $('#start').hidden=false
 $('#gift').classList.remove('unwrap')
 $('#gift').disabled=false
 state.unwrapped=false
 save()
 $('#gift').focus({preventScroll:true})
 scrollTo(0,0)
}
if(state.unwrapped)showHouse()
$('#gift').onclick=()=>{
 $('#gift').disabled=true
 $('#gift').classList.add('unwrap')
 confetti(document.body);play([523,659,784,1046])
 state.unwrapped=true;save()
 setTimeout(()=>{showHouse();$('#house h1').focus({preventScroll:true});scrollTo(0,0)},reduced?0:720)
}
let active,delay
$('.close').onclick=()=>modal.close()
modal.onclose=()=>{
 clearTimeout(delay)
 if(pendingGift){pendingGift=false;revealGift();return}
 if(active!=null)$('#wall [data-i="'+active+'"]').focus({preventScroll:true})
}
function show(html){
 inside.innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function paper(title,question,label){
 if(title==='Joke')return '<article><b>Joke</b><div>'+question.join(' ')+'</div></article>'
 const [prompt,answer]=question
 return '<article><b>'+title+'</b><div>'+prompt+'</div><details><summary>'+label+'</summary><p>'+answer+'</p></details></article>'
}
function prize(i,fresh){
 const toy=toys[state.toys[i]]
 const count=state.opened.length
 const result='<h2 id="title">'+toy.name+'</h2>'+paper('Joke',library.jokes[state.jokes[i]])+paper('Riddle',library.riddles[state.riddles[i]],'Reveal answer')+'<button class="cta" id="back">Back to the house</button>'
 function showResult(){
  const caption=fresh&&count===24?'Full collection!':'Window '+(i+1)
  show('<div class="kicker">'+caption+'</div><div class="prize">'+toy.svg+'</div>'+result)
  $('#back').onclick=()=>modal.close()
 }
 if(fresh){
  const stage=$('#stage')
  const cracker=$('#pull svg')
  const heading=$('#title')
  heading.textContent='Pop!'
  stage.nextElementSibling.remove()
  stage.replaceChildren(cracker)
  stage.classList.add('pop')
  burst(stage)
  stage.insertAdjacentHTML('beforeend','<div class="prize drop">'+toy.svg+'</div>')
  delay=setTimeout(()=>{
   showResult()
   if(pendingGift)$('#back').textContent='Return to the house'
   confetti(modal)
   play(count===24?[523,659,784,1047,1319]:[523,659,784,1047],.105,.065,.52)
  },reduced?0:2150)
 }else showResult()
}
function openWindow(i){
 active=i
 if(state.opened.includes(i)){prize(i,false);return}
 show('<div class="kicker">Window '+(i+1)+'</div><h2 id="title">Ready, set…</h2><div id="stage"><button id="pull">'+wrapper(i)+'<span class="cta">Pull the cracker!</span></button></div><p>Tap or drag an end outwards.</p>')
 const pull=$('#pull')
 let start
 function pop(){
  if(pull.disabled)return
  pull.disabled=true
  state.opened.push(i);pendingGift=state.opened.length===24;save();render()
  play([165,1046])
  prize(i,true)
 }
 pull.onclick=pop
 pull.onpointerdown=e=>{start=e.clientX;pull.setPointerCapture(e.pointerId)}
 pull.onpointermove=e=>{
  if(start==null||pull.disabled)return
  const d=Math.abs(e.clientX-start)
  pull.style.setProperty('--stretch',1+Math.min(d,50)/1000)
  if(d>50)pop()
 }
 pull.onpointerup=pull.onpointercancel=()=>{start=null;pull.style.removeProperty('--stretch')}
}
function selectWindow(e){
 const b=e.target.closest('button[data-i]')
 if(b&&!b.disabled)openWindow(Number(b.dataset.i))
}
$('#wall').onclick=selectWindow
function shelfRow(i){
 const number=i+1
 if(!state.opened.includes(i)){
  return '<tr><th scope="row"><button disabled aria-label="Window '+number+', unopened">'+number+'</button></th><td></td></tr>'
 }
 const toy=toys[state.toys[i]]
 const joke=paper('Joke',library.jokes[state.jokes[i]])
 const riddle=paper('Riddle',library.riddles[state.riddles[i]],'Reveal answer')
 return '<tr><th scope="row"><button data-i="'+i+'" aria-label="Window '+number+', '+toy.name+'">'+toy.svg+'</button><span>'+number+' · '+toy.name+'</span></th><td>'+joke+riddle+'</td></tr>'
}
$('#shelf').onclick=()=>{
 active=null
 show('<div class="kicker">'+state.opened.length+' of 24</div><h2 id="title">My toys</h2>'+
  (state.opened.length?'':'<p>Pull a cracker to collect your first toy!</p>')+
  '<div class="shelf-scroll" tabindex="0"><table class="collection" aria-labelledby="title"><thead><tr><th scope="col">Toy</th><th scope="col">Joke &amp; riddle</th></tr></thead><tbody>'+many(24,shelfRow)+'</tbody></table></div>')
 $('.collection').onclick=selectWindow
}
