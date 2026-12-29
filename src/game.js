let route=null, chance=0
// Each row corresponds to one decision. The last row is the third scene on the detour.
// T spends time, E spends energy, + is a cooperative move.
const moves=[
 ['ETTE','ETTE','EETE','ETTE','ETTE'],
 ['ETTE','ETTE','ETTE','E+TTE','ETTE'],
 ['ETTE','T+ET+E','ETTE','ETTE','ETTE'],
 ['EET+T+','ETTE','ETT+E','EET+T','ETTE']
]
const boosts=[
 [
 ['Договорюсь с Ивой о совместном подъёме цепи','Ива выбирает слабину лебёдкой, а ты ведёшь лодку. Цепь уходит под воду.'],
 ['Прослежу за сменой прилива у звеньев','На отливе показался второй крюк. Ты освобождаешь его и проходишь в гавань.'],
 ['Перетащу лодку по гальке в соседнюю бухту','Ещё одно усилие — и лодка уже за цепью. По гальке тянется светлая борозда.']
 ],
 [
 ['Поделю с Львом последнюю проверку лодки','Лев проверяет посадку доски, ты — швы. Мастер ставит своё клеймо рядом с твоим.'],
 ['Оставлю лодку на воде до заката и проверю швы','Дно осталось сухим. Теперь можно отплывать без сомнений.'],
 ['Испытаю лодку на встречной волне','Ты выходишь за волнорез. Первый вал разбивается о новый борт. Лодка держит курс.']
 ],
 [
 ['Передам письмо Мире по её сигнальному коду','Два взмаха флажка. Мира подходит к причалу и ставит на конверте печать.'],
 ['Дождусь выемки почты и сверю печать с конвертом','Почтальон достаёт штамп с семью лучами и принимает письмо.'],
 ['Поднимусь к почтовой башне над гаванью','Наверху ветер разворачивает флаг со знакомой звездой. Ты отдаёшь письмо в руки адресату.']
 ],
 [
 ['Договорюсь с Радой о начале в два голоса','Рада зовёт кита из-за ширмы. Ты отвечаешь из зала, и дети поворачиваются на голос.'],
 ['Проверю с последнего ряда, как меняется тень от фонаря','Ты сдвигаешь фонарь на ладонь. Теперь кит заполняет всю ширму, и в зале замирают.'],
 ['Пронесу огромного бумажного кита над рядами','Кит плывёт прямо над зрителями. Ребёнок в первом ряду протягивает ему ладонь.']
 ]
]
function cost(i,v){
 const token=moves[land][i===2&&route==='side'?4:i].match(/[ET]\+?/g)[v]
 return [Number(token[0]==='T'),Number(token[0]==='E'),Number(token.endsWith('+'))]
}
function supplies(){
 let time=4,energy=4,trust=0
 for(let i=0;i<Math.min(4,a.length);i++){
  const [t,e,h]=cost(i,a[i]);time-=t;energy-=e;trust+=h
 }
 if(route==='side'){time--;trust+=2}
 if(route==='direct')time++
 if(trial!==null){if(trial%2)trust++;else time++}
 return [Math.max(0,time),energy,trust]
}
function bonus(v){
 const [time,energy,trust]=supplies()
 return v>0&&[false,trust>=2,time>=3,energy>=3][v]?boosts[land][v-1]:null
}
function consequence(i,v){
 const extra=i===4&&bonus(v)
 if(extra)return extra[1]
 if(route==='side'&&i===2)return detours[land].endings[v]
 return effects[land*5+i][v]
}
function resourceNote(i,v){
 if(i===4)return bonus(v)?['','Доверие','Запас времени','Запас сил'][v]+' · новый ход':''
 const [t,e,h]=cost(i,v)
 if(t&&supplies()[0]===0)return h?'Доверие +1':'Сумерки'
 return (t?'Время -1':'Силы -1')+(h?'\nДоверие +1':'')
}
function hud(){
 const [t,e,h]=supplies()
 const bar=add('div','');bar.className='stocks'
 bar.innerHTML=['Время','Силы','Доверие'].map((name,i)=>'<span>'+name+' <b>'+[t,e,h][i]+'</b></span>').join('')
}
function summary(){
 const [t,e,h]=supplies()
 return 'Время '+t+' · силы '+e+' · доверие '+h+'\n'+(h>=2?guides[land][0]+' на твоей стороне. ':'')+(t>=3?'У тебя есть время понаблюдать за происходящим.':e>=3?'Сил хватит на дальний путь.':t===0?'Уже темнеет. В гавани зажигают фонари.':'Последние лучи солнца ложатся на воду.')
}
function illustrate(sheet,frame,label){
 const panel=el('#picture')
 panel.hidden=false
 panel.setAttribute('aria-label',label)
 panel.dataset.sheet=sheet
 panel.dataset.frame=frame
 el('#painting').className='sheet'+sheet
 el('#painting').style.left=(-100*(frame%3))+'%'
 el('#painting').style.top=(-100*Math.floor(frame/3))+'%'
 frameSize()
 if(panel.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)panel.animate([{opacity:.18},{opacity:1}],{duration:480})
}
function frameSize(){
 const panel=el('#picture')
 if(panel.hidden)return
 const size=Math.max(panel.clientWidth||1,panel.clientHeight||1)*1.018
 el('#crop').style.width=el('#crop').style.height=size+'px'
}

function scenes(){
 const base=[q,repair,strait,echoIsland][land].slice()
 if(route==='side')base[2]=detours[land].scene
 if(a.length>=4){
  base[4]=base[4].slice()
  for(let v=1;v<4;v++){const extra=bonus(v);if(extra)base[4][v+2]=extra[0]}
 }
 return base
}
function result(i){return consequence(i,a[i])}
function inventory(){
  const bag=add('div','')
  bag.className='bag'
  bag.textContent='✦  '+gear[a[0]]+(route==='side'?'  ·  пригодилось в пути':'  ·  в рюкзаке')
}
function meeting(){
  const [name,role,line]=guides[land]
  page('Встреча · '+titles[land],weather[chance][0])
  add('blockquote',result(1))
  add('p',weather[chance][1])
  encounterPortrait(name,role,line)
  inventory()
  if(learned.has(3)){
   const d=add('details','')
   d.innerHTML='<summary>Чтение воды · сравнить пути</summary><p>'+[detours[land].scene,scenes()[2]].map(s=>s[0]+' — '+s[1]).join('<br><br>')+'</p>'
  }
  hud()
  btn(actions[a[0]][0]+' → '+detours[land].scene[0]+' · время -1, доверие +2',()=>{route='side';play()},'go')
  btn('Остаться на курсе → '+scenes()[2][0]+' · время +1',()=>{route='direct';play()})
  trialMenu()
  btn('← Изменить второй ход',undo,'back')
}
function undo(){
  if(a.length===2&&route!==null)route=null
  else {if(a.length<=2)trial=null;a.pop();motives.length=a.length}
  play()
}
function add(t,s){let x=document.createElement(t);x.textContent=s;el('section').append(x);return x}
function btn(s,f,c=''){let b=add('button',s);b.onclick=f;b.className=c;return b}
function field(s,v=''){let x=add('textarea','');x.rows=2;x.placeholder=s;x.value=v;x.maxLength=300;x.setAttribute('aria-label',s);return x}
function page(k,t,p='',done=false){
silence()
el('#picture').hidden=true
landing.hidden=true;el('main').hidden=false;el('#face').hidden=true
if(speech){speech.cancel();speech=null}
if(wide)expandScene(false);paint(done);el('#hiddenLand').style.display='none';el('#beam').style.display=''
el('#stage').style.display=land===3?'':'none';el('#coat').setAttribute('fill',colors[captain]);el('#flag').setAttribute('fill',colors[captain]);atlas.hidden=true;el('aside').className='';el('#story').style.display='';el('#fork').style.display=land===2?'':'none';el('footer').textContent='Личные записи исчезнут при перезагрузке. '+(storageOK?'На устройстве сохраняются только игровой прогресс и выбор капитана.':'Прогресс доступен только в этой вкладке.');clearInterval(timer);el('section').innerHTML=''
el('#tower').style.display=land?'none':'';el('#alt').style.display=land===1?'':'none'
el('#beam').setAttribute('transform',land===3?'translate(-19 70)':land===2?'translate(-22 60)':land?'translate(20 75)':'')
el('#beam path').style.display=land?'none':'';el('#beam').style.opacity=done?1:.08+a.length*.04
let path=el('#route')
path.setAttribute('d',route==='side'?'M115 682C245 704 382 630 327 592S305 506 377 523Q435 540 511 562':'M115 682C245 704 382 630 327 592S418 554 511 562')
let pt=path.getPointAtLength(path.getTotalLength()*(done?1:a.length*.18))
el('#boat').style.transform='translate('+pt.x+'px,'+pt.y+'px)'
el('nav').innerHTML=crew[captain]+' · 0'+(land+1)+' · '+titles[land]+'<span></span>'+a.length+' / 5'
el('#event').innerHTML=!land&&a.length===3?'<circle class="spark" cx="187" cy="483" r="52" fill="url(#halo)"/><circle cx="187" cy="483" r="5" fill="#ffffbf"/>':!land&&a.length===4?'<path d="M383 519Q437 584 551 532" fill="none" stroke="#132431" stroke-width="8" stroke-dasharray="9 3"/>':''
add('small',k);add('h1',t);if(p)add('p',p);scrollTo(0,0)}
