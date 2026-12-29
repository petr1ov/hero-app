const cottage='<path fill="#243b54" d="M470 481V392L536 340 603 392V450Z"/><path d="M450 400L536 321 620 397 602 402 536 349 471 407Z" fill="#3972ad"/><path fill="#ffd89a" d="M490 404h22v28h-22zm42 4h26v47h-26zm40-4h18v27h-18Z"/><path d="M531 461L437 529M550 461L456 529" stroke="#efbc7a" stroke-width="8" stroke-dasharray="5 3"/>'
const observatory='<path d="M461 479V383A80 80 0 0 1 621 383V447Z" fill="#13283b"/><path d="M458 383A83 83 0 0 1 624 383Z" fill="#517299"/><path d="M541 307V381M456 384H626M462 411H615" stroke="#fdd79c" stroke-width="6"/><path d="M542 354L448 267" stroke="#efbe89" stroke-width="26"/><circle cx="448" cy="267" r="52" fill="url(#halo)" class="spark"/><g fill="#ffdd97"><circle cx="497" cy="436" r="9"/><circle cx="541" cy="436" r="9"/><circle cx="585" cy="436" r="9"/></g>'
function record(){memories[land]=[Number(route==="direct"),trial,a[1]];visited.add(land);deck.add(mode);persist()}
function persist(){try{localStorage.setItem(key,JSON.stringify([[...visited],[...deck],captain,[...learned],[...endings],memories]))}catch(e){storageOK=false}}
const atlas=el('#atlas'),ocean=el('#ocean')
const tiers=['Юнга','Матрос','Штурман','Старпом','Капитан архипелага']
const level=()=>Math.min(4,visited.size)
restore()
const charges=()=>1+Math.floor(level()/2)+Number(learned.has(0))
const used=new Set()
const remaining=()=>charges()-used.size
let wide=false,flight=null,oldScroll=0
const panorama=el('#wide')
function expandScene(value){
  wide=value
  el('aside').className=wide?'wide':el('#face').hidden?'':'talking'
  el('article').hidden=wide
  if(wide){oldScroll=globalThis.scrollY||0;scrollTo(0,0)}else scrollTo(0,oldScroll)
  panorama.textContent=wide?'К игре':'Панорама'
  panorama.setAttribute('aria-expanded',String(wide))
  fit();frameSize()
}
panorama.onclick=()=>expandScene(!wide)
if(document.addEventListener)document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&speech&&speech.playState==='running'){speech.finish();return}
  if(e.key==='Escape'&&flight&&flight.playState==='running')el('#sailing').onclick();else if(e.key==='Escape'&&wide){expandScene(false);panorama.focus()}
})
function transition(label){
  const screen=el('#sailing')
  if(!screen.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  if(flight)flight.cancel();screen.style.pointerEvents='auto'
  el('#destination').textContent=label
  flight=screen.animate([{opacity:0},{opacity:1,offset:.18},{opacity:1,offset:.68},{opacity:0}],{duration:1650,easing:'ease-in-out'})
  const stop=()=>{screen.style.pointerEvents='none'}
  flight.onfinish=stop
  screen.onclick=()=>{flight.cancel();stop()}
  el('#transit').animate([{transform:'translateX(-105px)'},{transform:'translateX(110px)'}],{duration:1650,easing:'ease-out'})
}
const palettes=[
 ['#071c32','#456685','#e89480','#ffe2a6','#7695ad','#225d74','#071b2c'],
 ['#201b32','#9c5660','#e98651','#ffce7e','#db955b','#744559','#191a30'],
 ['#041c31','#146574','#6eb5a6','#eaeab9','#6fb4aa','#145265','#061d2c'],
 ['#0c102c','#393269','#966899','#ffb18e','#876994','#423763','#0b142d']
]
function paint(done){
  const art=['cape','forge','arch','festival']
  art.forEach((id,i)=>el('#'+id).style.display=i===land?'':'none')
  palettes[land].forEach((color,i)=>el('#tone'+i).setAttribute('stop-color',color))
  el('#emblem').style.opacity=level()>=1?1:0
  el('#pennants').style.opacity=level()>=3?1:0
  el('#medallion').style.opacity=level()===4?1:0
  el('#sun').setAttribute('cy',[409,385,338,350][land]+a.length*7)
  el('#sun').setAttribute('r',land===3?35:52)
  el('#sun').setAttribute('fill',land===3?'#fbf2ee':'#ffebbc')
  el('#story').setAttribute('aria-label',titles[land]+' · '+['Маяк на закате','Верфь с подвешенной лодкой','Скальная арка над проливом','Плавучий театр под фонариками'][land])
  el('#celebrate').style.opacity=done?1:0
}
draw('highStars',270,i=>'<circle fill="#f3e5bf" opacity="'+(.25+r()*.65)+'" cx="'+760*r()+'" cy="'+(-r()*750)+'" r="'+(r()*1.8)+'"/>')
draw('lamps',13,i=>{
  let t=(i+1)/14,x=(1-t)**2*(-410)+2*(1-t)*t*(-31)+t*t*263,y=(1-t)**2*293+2*(1-t)*t*480+t*t*309
  return '<g transform="translate('+x+' '+y+')"><path d="M0 0V15" stroke="#19253c"/><circle cy="20" r="36" fill="url(#halo)" class="spark"/><rect x="-7" y="12" width="14" height="18" rx="5" fill="#ffd47a"/></g>'
})
draw('celebrate',44,i=>'<circle class="ember" style="animation-delay:-'+r()*5+'s" cx="'+(340+r()*335)+'" cy="'+(430+r()*105)+'" r="'+(r()*2+1)+'" fill="#ffdf94"/>')
fit()
function enter(i){if(!locked(i)){land=i;start();transition(titles[i])}}
const shapes=['M-86 12L-70-12 -43-15 -28-40 2-36 19-60 45-49 57-18 83-6 69 26 39 29 6 47 -30 32 -62 43Z','M-84 0L-57-33 -32-23 -7-46 12-36 50-54 70-18 91 5 61 15 34 44 -12 33 -39 46 -68 32Z','M-72-23L-41-44 -9-35 10-53 53-40 87-9 58 26 25 41 12 11 -16 6 -27 43 -65 29 -85 6Z']
shapes.push('M-87-8L-49-33 -14-27 4-51 49-41 74-8 54 28 11 43 -23 28 -52 45Z')
function makeMap(){
el("#chart").onclick=e=>{let g=e.target.closest("[data-island]");if(g)enter(Number(g.dataset.island))}
let chart=swells+'<path class="mapTrack" d="M75 558 Q300 547 184 196 Q355 85 560 186 Q707 336 550 443 Q428 544 190 459" stroke="#f1c88d" stroke-width="2" fill="none" stroke-dasharray="5 10"/>'
;[[184,196],[560,186],[550,443],[190,459]].forEach(([x,y],i)=>{
let closed=locked(i)
chart+='<g data-island="'+i+'" style="cursor:pointer" transform="translate('+x+' '+y+')" opacity="'+(closed?.52:1)+'">'+[1.52,1.34,1.18,1].map((s,k)=>'<path d="'+shapes[i]+'" transform="scale('+s+')" stroke="'+(k===3?'#ffe0ab':'#71b9b5')+'" opacity="'+[.18,.34,.6,1][k]+'" fill="'+(k===3?'#dbb980':'#1f626b')+'"/>').join('')+'<path d="'+shapes[i]+'" transform="scale(.89)" fill="#347568"/><path d="M-61 16L-30-24 -20-15 0-48 38 14Z" fill="#163c46"/><path d="M-19-15L0-48 17-20 1-27 -5-21 -10-25Z" fill="#f3deb7"/>'
for(let j=0;j<8;j++)chart+='<use href="#pine" transform="translate('+(j*13-49)+' '+(-12+Math.sin(j*2)*9)+') scale(.48)" fill="#112e39"/>'
chart+=landmarks[i]+'<g transform="translate(60 29) scale(.8)"><circle cy="-12" r="31"  fill="#0b2331" stroke="#ffda91" stroke-width="3"/><text y="-1" text-anchor="middle" fill="#ffe2aa" font-size="33">'+(closed?'?':visited.has(i)?'✓':'0'+(i+1))+'</text></g></g>'
})
secrets.forEach((s,i)=>{
 const b=el('#hiddenPin'+i);b.hidden=!available(i);b.onclick=()=>voyage(i,[])
 b.textContent=(finished(i)?'✓ ':'')+(i?'Прилив':'Отражения')
})
if(typeof matchMedia==='function'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 chart+='<g pointer-events="none"><path fill="#ffe5aa" d="M-14-4H15L9 2H-9ZM-1-26V-7H-12ZM2-21V-7H12Z"/><animateMotion dur="32s" repeatCount="indefinite" path="M252 151Q368 81 490 143Q703 285 625 395Q378 565 253 439Q42 321 111 222Q134 174 252 151Z"/></g>'
}
el('#chart').innerHTML=chart
for(let i=0;i<4;i++){let b=el('#pin'+i);b.disabled=locked(i);b.onclick=()=>enter(i);b.textContent=titles[i]}
}
function home(){trial=null;motives=[];if(a.length===5)transition('Архипелаг');route=null;a=[];goal='';draft=[];page('Морской дневник · 10–15 минут','Выбери остров','Мама оставила тебе карту с четырьмя вырезанными окнами. В каждом порту хранится её фрагмент.')
el('aside').className='map';atlas.hidden=false;el('#story').style.display='none';makeMap()
el('nav').innerHTML='<button id="quickSkills">Навыки · '+points()+'</button><span></span>Острова '+(level()+Number(finished(0))+Number(finished(1)))+' / 6'
el('#quickSkills').onclick=skills
titles.forEach((s,i)=>{let b=btn('',()=>enter(i));b.disabled=locked(i);b.innerHTML='<strong>'+(visited.has(i)?'✓ ':'0'+(i+1)+'　')+s+'</strong><em>'+['Хочу начать, но всё откладываю','Начал и застрял на полпути',b.disabled?'Откроется после первого путешествия':'Не могу выбрать между двумя путями',b.disabled?'Откроется после двух разных островов':'Боюсь показать свою работу'][i]+'</em>'})
btn('Карта поведения · 12 архетипов',()=>showCompass(true))
btn('Карта матери · '+level()+' / 4 фрагмента',chronicle,'storyLink')
btn('Дерево навыков · '+points()+' очк.',skills)
btn('Капитан '+crew[captain]+'　✦ '+awards().length+' / 5',hero)
btn('Коллекция карт　'+deck.size+' / 4',collection,'go')
if(log.length)btn('Скачать дневник · '+log.length,save)
}
const icons=['M30 7V45H7Q24 31 30 7ZM36 18L52 45H36ZM5 51H55','M30 18V53M15 24H45M7 36Q10 51 30 53Q51 51 53 36M4 42L7 35 14 39M46 39L53 35 56 42M30 6a6 6 0 1 0 .1 0','M25 7a18 18 0 1 0 .1 0M38 38L54 54M14 25Q15 16 24 15','M30 4a26 26 0 1 0 .1 0M17 45L25 25 43 15 35 35Z M25 25L35 35']
function collection(){
page('Архипелаг · '+deck.size+' / 4','Коллекция карт','Заверши путешествие с выбранной картой, чтобы открыть её. Одну и ту же карту можно брать снова.')
let grid=add('div','');grid.className='grid'
cards.forEach((s,i)=>{let b=btn('',()=>{page('Коллекция · '+names[i],s,questions[i]);add('blockquote',tasks[i]);btn('← Все карты',collection);btn('К островам',home,'go')});grid.append(b);b.disabled=!deck.has(i);b.innerHTML='<svg viewBox="0 0 60 60"><path d="'+icons[i]+'" stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round"/></svg><strong>'+s+'</strong><em>'+names[i]+(b.disabled?' · закрыто':'')+'</em>'})
btn('← К островам',home,'back')}
let ctx
ocean.onclick=async()=>{try{
if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)()
let buf=ctx.createBuffer(1,ctx.sampleRate*8,ctx.sampleRate),data=buf.getChannelData(0)
for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
for(let j of [0,1]){let src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),wave=ctx.createOscillator(),depth=ctx.createGain()
src.buffer=buf;src.loop=true;filter.frequency.value=j?1250:390;gain.gain.value=j?.035:.12;wave.frequency.value=j?.13:.087;depth.gain.value=gain.gain.value*.77;wave.connect(depth);depth.connect(gain.gain);src.connect(filter);filter.connect(gain);gain.connect(ctx.destination);wave.start();src.start(0,j*3)}
await ctx.resume()}else if(ctx.state==='running')await ctx.suspend();else await ctx.resume()
let on=ctx.state==='running';ocean.textContent=on?'Море · вкл':'Море · выкл';ocean.setAttribute('aria-pressed',on)
}catch(e){ocean.textContent='Звук недоступен'}}
function start(){page('Зов · '+titles[land],land===3?'Что ты пока не решаешься показать?':land===2?'Между чем выбираешь?':land?'Что осталось доделать?':'Что давно хочется начать?','Запиши одно дело или просто держи его в уме.')
add('blockquote','К последнему ходу запас в 3 единицы времени или сил открывает особый вариант. При доверии от 2 поможет наставник. Пройти можно с любым запасом.')
let x=field(land===3?'Например, черновик первого ролика':land===2?'Например, показать демо или ещё доработать':land?'Например, закончить первый уровень':'Например, показать идею игры',goal)
btn('Отчалить →',()=>{goal=x.value.trim();used.clear();chance=Math.floor(Math.random()*weather.length);route=null;play()},'go');btn('← К островам',home,'back')}

function play(){let i=a.length;if(i===2&&route===null)return meeting();if(i===5)return reveal()
let [t,p,...opts]=scenes()[i];page((i<2?'Зов':'Порог')+' · '+(i+1)+' / 5',t)
illustrate(land,i===2&&route==='side'?5:i,t)
hud()
if(i===1){inventory()}
if(i)add('blockquote',i===2?(route==='side'?actions[a[0]][1]:'Вы прощаетесь. Лодка возвращается на прежний курс.'):result(i-1))
if(i===4){
 const extras=[1,2,3].filter(v=>bonus(v)).map(v=>['','помощь наставника','время на проверку','дальний путь'][v])
 add('em',extras.length?'Открыто · '+extras.join(' · ')+'.':'Солнце садится. Придётся обойтись тем, что есть под рукой.')
}
add('p',p)
for(let j=0;j<4;j++){let v=(j+i+land)%4;const b=btn(opts[v]+(used.has(sceneKey(i))?"\nИтог — "+consequence(i,v):""),()=>{a.push(v);play()},'choice');b.dataset.change=resourceNote(i,v);if(i===4&&bonus(v))b.className+=' special';b.dataset.i=['1','2','3','4'][j]}
if(remaining()>0&&!used.has(sceneKey(i)))btn('Подзорная труба · показать исходы ('+remaining()+' из '+charges()+')',()=>{used.add(sceneKey(i));play()},'back')
btn(i?'← Изменить ход':'← К делу',i?undo:start,'back')}
