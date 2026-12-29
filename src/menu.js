const landing=el('#titleScreen')
let speech=null
function title(){
silence()
 landing.hidden=false;el('main').hidden=true
 el('#embark').textContent=level()?'Продолжить на карте →':'Начать путешествие →'
 el('#subtitle').textContent=level()?crew[captain]+' · '+tiers[level()]+'\nОстрова '+(level()+Number(finished(0))+Number(finished(1)))+' из 6':'Шесть островов. Одна старая карта.\nКуда приведёт твой первый шаг?'
 el('#soundTitle').textContent=ocean.textContent
 el('#soundTitle').setAttribute('aria-pressed',String(!!ctx&&ctx.state==='running'))
 el('#guideText').hidden=true;el('#how').textContent='Как играть';scrollTo(0,0)
}
el('#soundTitle').onclick=async()=>{await ocean.onclick();el('#soundTitle').textContent=ocean.textContent;el('#soundTitle').setAttribute('aria-pressed',String(!!ctx&&ctx.state==='running'))}
el('#how').onclick=()=>{
 const panel=el('#guideText');panel.hidden=!panel.hidden
 el('#how').textContent=panel.hidden?'Как играть':'Свернуть'
 if(!panel.hidden&&panel.scrollIntoView)panel.scrollIntoView({block:'nearest'})
}
el('#embark').onclick=home
el('#profile').onclick=hero
el('#toTitle').onclick=title
const replies=[
 ['Почему один колокол молчит?','Корабли идут на звон. Если замолчал один колокол, целая отмель исчезла с их карты.'],
 ['Зачем хранить старую доску?','По зарубкам на ней я помню каждый ремонт. Теперь на ней появится ещё одна история.'],
 ['Как найти дорогу без карты?','Я смотрю на листья. Там, где рукава сходятся, листья выстраиваются в одну линию.'],
 ['Что делать, если забуду слова?','Оставь на ширме только тень кита. Пусть зрители первыми придумают ему голос.']
]
function speak(box,line){
 if(speech)speech.cancel()
 box.textContent='«'+line+'»'
 if(!box.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 speech=box.animate([{clipPath:'inset(0 100% 0 0)',opacity:.35},{clipPath:'inset(0 0% 0 0)',opacity:1}],{duration:720,easing:'ease-out'})
 box.onclick=()=>speech&&speech.finish()
}
function encounterPortrait(name,role,line){
 el('aside').className='talking'
 const face=el('#face')
 face.hidden=false
 face.style.backgroundPosition=['0% 0%','100% 0%','0% 100%','100% 100%'][land]
 el('#who').innerHTML='<strong>'+name+'</strong><em>'+role+'</em>'
 if(face.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)face.animate([{opacity:0,transform:'translate(-50%,18px)'},{opacity:1,transform:'translate(-50%,0px)'}],{duration:550})
 add('small',name+' · '+role)
 const quote=add('div','');quote.className='voice'
 speak(quote,line)
 controls(["hello"+land],"Слушать · "+name)
 const [question,answer]=replies[land]
 const ask=add('button',question),response=add('div','')
 ask.id='reply'
 ask.onclick=()=>{silence();ask.disabled=true;response.className='voice';speak(response,answer);controls(['ask'+(captain+5)+land,'reply'+land],'Повторить диалог')}
}
const landmarks=[
 '<path fill="#fff1cb" d="M-19 10L-12-68H12L19 10Z"/><path fill="#ce5535" d="M-16-30L14-42 16-23 -17-12ZM-22-77L0-95 22-77Z"/><path fill="#142b36" d="M-20-64H20V-57H-20Z"/><circle cy="-71" r="13" fill="#ffedac"/><circle class="spark" cy="-71" r="57" fill="url(#halo)"/>',
 '<path fill="#864331" d="M-45 14V-37L-14-70 22-34V11ZM18 7V-27L42-48 59-27V7Z"/><path fill="#ffc985" d="M-55-35L-14-81 31-35H19L-14-66 -43-35ZM-33-29H-19V-10H-33ZM-9-29H5V-10H-9ZM30-21H45V-5H30Z"/>',
 '<path d="M-60 13L-49-54 -20-77 28-68 57-29 65 12H30L19-28 1-39 -22-26 -31 12Z" fill="#c6a575"/><path d="M-58 6L-41-44 -9-62 41-41 56 10H30L19-28 1-39 -22-26 -31 12Z" fill="#594a43"/><path fill="#ffdf91" d="M0-102L4-85 20-80 5-76 0-58 -5-76 -20-80 -5-85Z"/>',
 '<path fill="#ffcf89" d="M-44 10V-44H44V10Z"/><path fill="#ac3e39" d="M-57-45L0-87 57-45ZM-45-45H-13L-30-10 -18 13H-45ZM45-45H13L30-10 18 13H45Z"/><path fill="#183040" d="M-20-13Q-18-32 10-19L20-24 18-16 21-10 10-15Q-7-4-20-13"/>'
]
const swells=Array.from({length:125},(_,i)=>'<path d="M'+((i*137)%749)+' '+(54+(i*79)%530)+'q5 4 10 0t10 0" fill="none" stroke="#aadac6" opacity=".16"/>').join('')

