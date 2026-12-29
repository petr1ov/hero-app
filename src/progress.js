const crew=['Луч','Волна','Искра'],colors=['#ffc26b','#77dfca','#ff9186']
let captain=0
const sceneKey=i=>i===2?route:i
const badges=[
 ['Первый огонь','Заверши одно путешествие.',()=>visited.size>=1],
 ['За горизонтом','Посети два разных острова.',()=>visited.size>=2],
 ['Свой голос','Сыграй спектакль на Острове эха.',()=>visited.has(3)],
 ['Весь архипелаг','Заверши все четыре истории.',()=>visited.size===4],
 ['Четыре пути','Собери четыре карты.',()=>deck.size===4]
]
const awards=()=>badges.filter(b=>b[2]())
function locked(i){return visited.size<Math.max(0,i-1)}
function hero(){
 page('Команда · '+awards().length+' из 5 наград','Капитан '+crew[captain],tiers[level()]+' · Острова '+level()+' / 4'+'\nПодзорная труба показывает исходы четырёх ходов. Доступно за путешествие — '+charges()+'.')
 let row=add('div','');row.className='crew'
 crew.forEach((name,i)=>{
  let b=btn('',()=>{captain=i;persist();hero()})
  row.append(b);b.setAttribute('aria-pressed',String(i===captain))
  b.innerHTML='<svg viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="44" fill="#204853"/><path fill="#0b2333" d="M12 72Q24 52 23 37Q21 13 45 12T67 39L78 72Q45 104 12 72Z"/><path d="M30 33Q31 65 48 59L57 53 60 33Z" fill="'+['#ffa978','#be7356','#ffce9d'][i]+'"/><path fill="'+colors[i]+'" d="'+['M18 29Q44 0 70 27L55 36H24Z','M21 37Q18 7 47 10T68 37Z','M12 36L29 23 36 13H57L65 27 80 36Z'][i]+'M20 78L31 57Q45 70 58 57L71 78Q45 97 20 78Z"/><path d="M39 42h1m13 0h1M45 51q3 2 6 0" stroke="#092132" stroke-width="3" stroke-linecap="round"/></svg>'+name
 })
 btn('← На карту',home,'go')
 add('small','Путь капитана')
 tiers.forEach((name,i)=>{const line=add('div','');line.className='medal'+(i<=level()?' earned':'');line.textContent=(i===level()?'◆ ':i+' · ')+name+' — '+['первая труба','ромб на парусе','вторая подсказка','второй вымпел','третья подсказка и золото на мачте'][i]})
 add('small','Награды')
 badges.forEach(([title,desc,won])=>{let b=add('div','');b.className='medal'+(won()?' earned':'');b.innerHTML='<b>'+(won()?'✦ ':'◇ ')+title+'</b><em>'+desc+'</em>'})
}

const key='porog-v3-marks',visited=new Set(),deck=new Set()
let storageOK=true
// The chart records only unlocked skills and numeric ending IDs.
const scraps=[
 'Ива отдаёт тебе промасленный конверт. «Если в полночь маяк ответит самому себе, ищи второй огонь под водой». В углу знакомая подпись — мама.',
 'Под рубанком Льва лежит лист с рисунком твоей первой лодки. «Мы строили её вместе. Помнишь полую мачту? В ней спрятан ключ».',
 'Мира достаёт из сумки недоставленную открытку. «У западных скал дождись отлива. Там, где обнажится дорога, я оставила наш старый дом».',
 'Рада разворачивает бумажного кита. Сквозь тонкую бумагу проступают слова. «На обороте карты осталось место для твоей истории».'
]
const prologue='В детстве вы с мамой рисовали карты за кухонным столом. Она отмечала глубины, а за тобой оставались названия островов. Сегодня из её старого тубуса выпала карта с четырьмя вырезанными окнами. В каждом порту кто-то хранит кусочек бумаги.'
const talents=[
 ['Оптика','Ещё одно использование подзорной трубы в каждом путешествии.'],
 ['Звёздный курс','Открывает Остров отражений.'],
 ['Полярная звезда','Открывает третий финал на Острове отражений.'],
 ['Чтение воды','При встрече с наставником можно заранее прочитать оба испытания.'],
 ['След отлива','Открывает Остров прилива.'],
 ['Хранитель ключа','Открывает третий финал на Острове прилива.']
]
const learned=new Set(),endings=new Set()
const secrets=[
 {name:'Остров отражений',intro:'Над чёрной водой вспыхивает маяк. На мгновение из глубины ему отвечает другой. Точно так, как на полях маминой карты.',
  first:['Нырнуть взглядом в отражение','Направить фонарь в небо'],
  next:['Внизу видна стеклянная крыша. Когда лодка касается её конька, поднимается лестница в обсерваторию. Внутри — мамин телескоп.','Купол обсерватории поворачивается за лучом. Механическая птица приносит тебе на палубу медную зрительную трубу.'],
  second:['Найти созвездие детства','Рассмотреть далёкий берег'],
  clues:['Семь звёзд сложились в бумажного кита. На его хвосте мерцает точка. Это твоя лодка.','В окне далёкого дома горит лампа. За столом девочка рисует карту и никак не может начать.'],
  prompt:'В механизме есть место для одной линзы. Куда направить её свет?',
  choices:['Указать путь к дому','Осветить открытое море','Зажечь созвездие над всем архипелагом'],
  finals:[['Окно на берегу','Луч скользит по крышам. В каждом окне на секунду появляется силуэт кита. В эту ночь все лодки находят дорогу домой.'],['За краем листа','Свет уходит за последнюю отметку глубины. Ты переворачиваешь карту и рисуешь на чистой стороне первый мыс.'],['Семь огней','Ты вставляешь полярную линзу. Семь лучей ложатся на воду. С разных островов выходят лодки и впервые встречаются в центре созвездия.']]},
 {name:'Остров прилива',intro:'Море отступает от западных скал. К дому с синей крышей ведут ступени, поросшие водорослями. У порога стоят твои детские сапоги.',
  first:['Пройти через кухню','Открыть сарай с лодками'],
  next:['На кухне всё тот же круглый стол. Под клеёнкой лежит незаконченная карта бухты.','На боку старой лодки вырезана береговая линия. На месте бухты оставлен пробел.'],
  second:['Обвести берег по памяти','Выйти на скалы и посмотреть заново'],
  clues:['Карандаш сам находит тропу к песчаной косе. Здесь вы когда-то запускали кораблики из коры.','За годы море вымыло в скале арку. Через неё теперь видно освещённые окна соседней деревни.'],
  prompt:'Вода уже на нижней ступеньке. На столе лежит табличка для двери. Что на ней написать?',
  choices:['«Дом картографа»','«Открытая мастерская»','Достать из мачты ключ от второго причала'],
  finals:[['Тихая гавань','В доме снова пахнет бумагой. Вечером ты дописываешь первую карту и оставляешь на столе второй карандаш.'],['За общим столом','Утром приходят рыбаки, дети и почтальонка. К полудню на одной карте уже восемь почерков.'],['Дом двух морей','Ключ из мачты открывает ставни со стороны воды. За ними второй причал. Ты вешаешь старую вывеску между дверями. Теперь в дом можно попасть с обоих берегов.']]}
]
const finished=i=>[0,1,2].some(j=>endings.has(i*3+j))
const available=i=>finished(i)||learned.has(i*3+1)
const points=()=>level()+Number(finished(0))+Number(finished(1))-learned.size
const complete=()=>level()===4&&finished(0)&&finished(1)
function buy(i){
 if(!talents[i]||learned.has(i)||points()<1||(i%3&&!learned.has(i-1)))return
 learned.add(i);persist()
}
let trial=null,memories=[null,null,null,null]
function restore(){
 try{
  const [v,d,c,l=[],f=[],m=[]]=JSON.parse(localStorage.getItem(key)||'[[],[]]')
  const valid=(xs,n)=>Array.isArray(xs)?xs.filter(i=>Number.isInteger(i)&&i>=0&&i<n):[]
  memories=Array.from({length:4},(_,i)=>{
   const p=m?.[i]
   return Array.isArray(p)&&[0,1].includes(p[0])&&(p[1]===null||valid([p[1]],24).length)?p.slice(0,[0,1,2,3].includes(p[2])?3:2):null
  })
  valid(v,4).forEach(i=>visited.add(i));valid(d,4).forEach(i=>deck.add(i))
  if([0,1,2].includes(c))captain=c
  valid(f,6).forEach(i=>endings.add(i))
  for(const i of valid(l,6).sort())if(points()>0&&(!(i%3)||learned.has(i-1)))learned.add(i)
 }catch(e){storageOK=false}
}
function skills(){
 page('Навыки · свободно '+points(),'Две школы','Каждый новый остров даёт одно очко. Выбери навык за одно очко. В каждой ветке двигайся сверху вниз.')
 const row=add('div','');row.className='schools'
 for(let n=0;n<2;n++){
  const column=add('div','');row.append(column)
  column.innerHTML='<small>'+['Звёзды','Приливы'][n]+'</small>'
  for(let i=n*3;i<n*3+3;i++){
   const b=btn('',()=>{buy(i);skills()})
   b.disabled=learned.has(i)||points()<1||!!(i%3&&!learned.has(i-1))
   b.className=learned.has(i)?'trained':''
   b.innerHTML='<b>'+(learned.has(i)?'✓ ':'')+talents[i][0]+'</b><em>'+talents[i][1]+'</em>'
   column.append(b)
  }
 }
 btn('К тайным островам',chronicle,'go')
 if(learned.size)btn('Вернуть все очки',()=>{learned.clear();persist();skills()},'back')
 btn('← На карту',home,'back')
}
function chronicle(){
 page('История · '+level()+' / 4 фрагмента','Карта матери',prologue)
 if(complete())add('blockquote','На просвет четыре листка складываются в портрет. За кухонным столом вы вдвоём. Под рисунком маминой рукой выведено «Теперь ты знаешь дорогу. Нарисуй её для кого-нибудь ещё».')
 if(complete())controls(['letter4'],'Последнее послание',false)
 secrets.forEach((s,i)=>{
  let b=btn(available(i)?s.name+' · '+[0,1,2].filter(j=>endings.has(i*3+j)).length+' / 3':'Нужен навык «'+talents[3*i+1][0]+'»',()=>voyage(i,[]))
  b.disabled=!available(i)
  s.finals.forEach(([title,line],j)=>{if(endings.has(i*3+j)){let d=add('details','');d.innerHTML='<summary>'+title+'</summary><p>'+line+'</p>'}})
 })
 btn('Дерево навыков · '+points()+' очк.',skills,'go')
 btn('← На карту',home,'back')
 titles.forEach((t,i)=>{add('small',t);add('p',visited.has(i)?scraps[i]:'Фрагмент ещё не найден.');if(visited.has(i))controls(['letter'+i],'Письмо матери',false)})
}
function voyage(i,path){
 if(!available(i))return
 const s=secrets[i],n=path.length
 if(n===0)transition(s.name)
 if(n===3){
  if(path[2]===2&&!learned.has(3*i+2))return
  const id=i*3+path[2],fresh=!finished(i),[title,line]=s.finals[path[2]]
  endings.add(id);persist()
  page(s.name+' · финал',title,line,true)
  log.push([s.name,s.first[path[0]],s.second[path[1]],s.choices[path[2]],title,line].join('\n'))
  if(fresh)add('blockquote','Первое возвращение · +1 очко навыков')
  if(complete())add('p','Карта собрана. В истории капитана открыто последнее послание.')
  btn('Прочитать историю',chronicle,'go');btn('Скачать дневник',save);btn('На карту',home)
 }else{
  page('Тайный маршрут · '+(n+1)+' / 3',s.name,[s.intro,s.next[path[0]],s.clues[path[1]]+'\n\n'+s.prompt][n])
  if(n===2)add('blockquote',path[0]===0?['С купола виден весь архипелаг.','Детская карта осталась на столе.'][i]:['Птица всё ещё ждёт у борта.','Со двора доносится скрип старых вёсел.'][i])
  ;[s.first,s.second,s.choices][n].forEach((choice,j)=>{
    const lock=j===2&&!learned.has(i*3+2)
    btn(lock?'Нужен навык «'+talents[i*3+2][0]+'»':choice,()=>voyage(i,[...path,j])).disabled=lock
  })
  btn(n?'← Назад':'← К истории',()=>n?voyage(i,path.slice(0,-1)):chronicle(),'back')
 }
 illustrate(4,i*3+Math.min(n,2),s.name)
 el('#hiddenLand').style.display=''
 el('#hiddenLand').setAttribute('transform',i?'translate(0 0)':'translate(0 -8)')
 el('#hiddenLand').innerHTML=i?cottage:observatory
 for(const name of ['tower','alt','fork','stage','cape','forge','arch','festival','beam'])el('#'+name).style.display='none'
 palettes[i?1:3].forEach((color,j)=>el('#tone'+j).setAttribute('stop-color',color))
 el('#story').setAttribute('aria-label',s.name)
 el('nav').textContent=s.name+' · '+Math.min(3,n+1)+' / 3'
 const line=el('#route'),pt=line.getPointAtLength(line.getTotalLength()*n/3)
 el('#boat').style.transform='translate('+pt.x+'px,'+pt.y+'px)'
}
