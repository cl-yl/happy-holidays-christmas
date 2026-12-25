const scene=$('#scene'),surprise=$('#surprise'),building=$('#building')
let music=[],finishTimer
function stopMusic(){
 for(const node of music)try{node.stop()}catch{}
 music=[]
}
function carol(){
 stopMusic()
 if(!sound)return
 try{
  audio ||= new AudioContext()
  audio.resume()
  const start=audio.currentTime
  // Jingle Bells refrain, 32 beats at 192 bpm.
  const melody='EEE-EEE-EGCDE---FFFFFEEEGGFDC---'
  const pitches={C:523.25,D:587.33,E:659.25,F:698.46,G:784}
  function bell(hz,t,volume,duration){
   const node=audio.createOscillator(),gain=audio.createGain()
   node.frequency.value=hz
   gain.gain.setValueAtTime(.0001,t)
   gain.gain.exponentialRampToValueAtTime(volume,t+.015)
   gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
   node.connect(gain).connect(audio.destination)
   node.start(t);node.stop(t+duration+.01);music.push(node)
  }
  Array.from(melody).forEach((note,i)=>{
   const t=start+i*10/32
   if(pitches[note]){
    bell(pitches[note],t,.072,.55)
    bell(pitches[note]*2,t,.017,.26)
   }
   if(i%2===0)bell([131,196,131,196,131,196,131,196,175,262,131,196,196,196,131,262][i/2],t,.04,.46)
  })
 }catch{}
}
function closeScene(){
 stopMusic();clearTimeout(finishTimer)
 scene.querySelectorAll('.wing').forEach(el=>el.remove())
 building.style.visibility=''
 building.inert=false
 surprise.hidden=true;surprise.innerHTML=''
 $('#bonus').textContent='A little extra magic'
 $('#count').hidden=false
 $('#house h1').hidden=false
}
function revealGift(){
 if(state.opened.length!==24)return
 closeScene()
 $('#count').hidden=true
 $('#bonus').textContent='Back to the house'
 surprise.hidden=false
 surprise.innerHTML='<button id="last" aria-label="Open">'+present.replaceAll('wrap','lastWrap').replaceAll('satin','lastSatin')+'<span class="cta">Open</span></button>'
 for(const side of ['left','right']){
  const wing=building.cloneNode(true)
  wing.removeAttribute('id')
  wing.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
  wing.className='wing '+side
  wing.inert=true;wing.setAttribute('aria-hidden','true')
  scene.append(wing)
 }
 building.inert=true;building.style.visibility='hidden'
 $('#last').onclick=celebrate
 $('#last').focus({preventScroll:true});scrollTo(0,0)
 play([392,523,659,784],.14,.05,.48)
}
$('#bonus').onclick=()=>surprise.hidden?revealGift():closeScene()
$('#rewrap').onclick=()=>{
 active=null
 show('<h2 id="title">Re-wrap gifts?</h2><p>This clears your toy shelf and shuffles all 24 crackers for a new round.</p><button id="reset" class="cta">Re-wrap gifts</button> <button id="cancel">Keep playing</button>')
 $('#cancel').onclick=()=>modal.close()
 $('#reset').onclick=()=>{
  modal.close();state=deal();$('#home').click();render()
 }
}
$('#libraryBtn').onclick=()=>{
 active=null
 show('<h2 id="title">Jokes &amp; riddles</h2><div class="tabs"><button>50 jokes</button><button>50 riddles</button></div><ol id="book" tabindex="0"></ol>')
 const tabs=inside.querySelectorAll('.tabs button')
 function read(k){
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===k))
  const book=$('#book')
  book.innerHTML=(k?library.riddles:library.jokes).map(([q,a])=>'<li>'+(k?'<details><summary>'+q+'</summary><p>'+a+'</p></details>':q+' '+a)+'</li>').join('')
  book.scrollTop=0
 }
 tabs.forEach((b,i)=>b.onclick=()=>read(i))
 read(0)
}
function celebrate(){
 if(state.opened.length!==24)return
 if(!state.present25Opened){
  state.present25Opened=true;save()
  document.getElementById("extras").hidden=false
 }
 clearTimeout(finishTimer);carol()
 scene.querySelectorAll('.wing').forEach(el=>el.remove())
 $('#house h1').hidden=true
 surprise.innerHTML=`<div id="showtime" role="img" aria-label="Happy Holidays! A dancing gingerbread man lights a Christmas tree surrounded by all 24 toys.">
 <div class="parcel25">${present.replaceAll('wrap','magicWrap').replaceAll('satin','magicSatin')}</div>
 <div class="garland">
 ${state.toys.map((id,i)=>{
  const a=i*Math.PI/12
  return '<div class="keepsake" style="--x:'+43*Math.sin(a)+'cqw;--y:'+(-43*Math.cos(a))+'cqw;--delay:'+(1.6+i*.14)+'s">'+toys[id].svg+'</div>'
 }).join('')}
 <div class="wish">Happy<br>Holidays!</div>
 <div class="magicTree">${svg('0 0 110 150','<path fill="#b7693b" d="M45 122h20v24H45z"/><path fill="#0e866d" stroke="#fff4ce" stroke-width="4" stroke-linejoin="round" d="M55 12L18 62H31L10 95H25L3 131H107L85 95H100L79 62H92Z"/><path d="M30 53Q49 75 83 53M23 87Q49 110 87 86" stroke="#ffd375" stroke-width="5" fill="none"/>'+many(6,i=>'<circle fill="'+(i%2?'#ff737b':'#ffeea5')+'" cx="'+[51,39,65,29,52,80][i]+'" cy="'+[43,78,75,114,118,111][i]+'" r="6"/>'))}</div>
 <div class="magicStar">★</div>
 <div class="baker">${svg('-57 -62 114 124',biscuit)}</div>
 </div>
 <div class="twinkles">${many(16,i=>'<i style="--x:'+Math.cos(i*2.4)*29+'cqw;--y:'+Math.sin(i*2.4)*29+'cqw">✦</i>')}</div>
 <button id="again" hidden>Replay animation</button></div>`
 finishTimer=setTimeout(()=>{
  $('#again').hidden=false;$('#again').onclick=celebrate
 },reduced?0:10000)
}
