function reveal(){let c=names.map((_,j)=>a.filter(v=>v===j).length),top=names.map((_,j)=>j).filter(j=>c[j]===Math.max(...c))
page('Отражение · пять решений',top.map(j=>names[j]).join(' и '))
add('blockquote',result(4));add('em',summary())
top.forEach(j=>add('p',names[j]+' · '+c[j]+' из 5 раз ты выбираешь '+ways[j]+'.\n«'+scenes()[a.indexOf(j)][2+j]+'»'))
add('p','Это итог одной партии. Какой подход попробуешь в своём деле?')
names.forEach((s,j)=>btn(s+' · '+ways[j],()=>{mode=j;card()}));btn(motives.some(Number.isInteger)?'Открыть карту поведения':'Разобрать мотивы · 5 ходов',()=>motives.some(Number.isInteger)?showCompass(false):reflectMove(0),'go');btn('← Изменить ход',undo,'back')}
function card(tiny=false){page('Карта «'+cards[mode]+'» · '+names[mode],questions[mode],goal)
let example=land===3?(tiny?['Запиши одну реплику.','Выбери один кадр.','Запиши вопрос зрителю.','Посмотри на первую строку глазами друга.']:echoTasks)[mode]:land===2?(tiny?['Назови третий вариант.','Выбери один критерий.','Запиши главный вопрос.','Представь один день после выбора.']:['Придумай пробный шаг, который объединяет оба пути.','Сравни оба варианта по одному важному для тебя критерию.','Выбери спорное предположение и найди один факт, который его проверит.','Представь, что выбор уже сделан. Опиши первый час на каждом пути.'])[mode]:tiny?['Надиктуй одну фразу.','Напиши только заголовок.','Проверь один факт.','Сделай один набросок от руки.'][mode]:land?['Замени недостающую деталь временной и посмотри на целое.','Назови один обязательный штрих и сделай только его.','Проверь уже готовую часть на одном примере.','Попробуй пройти свой проект глазами новичка.'][mode]:tasks[mode]
add('blockquote',example)
let x=field(tiny?'Что можно сделать за минуту?':'Мой шаг за пять минут',draft[mode]||'')
x.oninput=()=>draft[mode]=x.value
btn('Начать · '+(tiny?'1 минута':'5 минут'),()=>{step=x.value.trim()||example;act(tiny?60:300)},'go')
btn('← Сменить подход',reveal,'back')}
function act(seconds){page('Испытание · '+cards[mode],'Время попробовать',step)
let out=add('output','');out.setAttribute('aria-live','off')
left=seconds;end=Date.now()+left*1000
let pause=btn('Пауза',()=>{if(end){tick();if(!left)return;end=0;pause.textContent='Продолжить'}else{end=Date.now()+left*1000;pause.textContent='Пауза'}})
function tick(){if(!end)return;left=Math.max(0,Math.ceil((end-Date.now())/1000));out.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(!left){clearInterval(timer);pause.hidden=true;out.textContent='Время вышло';out.style.fontSize='32px'}}
timer=setInterval(tick,250);tick()
btn('Вернуться в гавань',finish,'go');btn('Уменьшить шаг до минуты',()=>card(true),'back');btn('Сменить подход',reveal,'back')}
function finish(){page('Возвращение','Что произошло?','Даже если не получилось, что ты теперь знаешь о своём деле?')
let x=field('Я заметил…'),y=field('В следующий раз я…')
btn(land===3?'Открыть занавес':land===2?'Зажечь звезду':land?'Зажечь огни мастерской':'Зажечь маяк',()=>{
let note=[goal,names[mode]+' · '+step,x.value&&'Наблюдение — '+x.value,y.value&&'Следующий шаг — '+y.value].filter(Boolean).join('\n\n')
log.push([titles[land],guides[land][0]+' · '+weather[chance][0]+' · '+gear[a[0]]+' · '+(route==='side'?actions[a[0]][0]:'Остаться на курсе'),...a.map((v,i)=>scenes()[i][0]+' · '+scenes()[i][2+v]+' — '+result(i)),summary(),note+(trial===null?'':'\n\nНа пристани · '+trialText(trial))+rememberRoles()].join('\n\n'))
const previous=awards(),oldLevel=level();let unlocked=!visited.size,newCard=!deck.has(mode);record();page('Дневник · '+titles[land],land===3?'Первый показ состоялся':land===2?'Звезда зажглась':land?'В окнах горит свет':'Маяк зажжён',note,true)
add('blockquote',guides[land][0]+' · «'+(route==='side'?['Завтра проверю крепление третьего колокола. Спасибо за разведку.','Теперь в твоей лодке есть частичка моей.','Нарисуешь мне новый рукав на карте?','Грот всё ещё повторяет твои слова.']:['Твой огонь видно с самой отмели.','Завтра с утра можем выйти вместе.','Теперь ты тоже знаешь дорогу к почте.','А я ведь тоже волнуюсь перед каждым выходом.'])[land]+'»')
controls([route+land],'Слушать · '+guides[land][0])
if(level()>oldLevel){add('p',scraps[land]);controls(['letter'+land],'Письмо матери',false);add('small','+1 очко навыков · на карте')}
if(level()>oldLevel)add('blockquote','Новое звание · '+tiers[level()]+(level()%2===0?'\nПодзорная труба теперь доступна '+charges()+' раза за путешествие.':''))
for(const badge of awards())if(!previous.includes(badge))add('p','✦ Новая награда · '+badge[0])
if(visited.size===2&&!previous.includes(badges[1]))add('blockquote','На карте открылся Остров эха.')
if(unlocked)add('blockquote','На карте появился Остров развилки.');if(newCard)add('p','В коллекции новая карта «'+cards[mode]+'».');btn('Скачать дневник',save,'go');btn('Карта островов',home);btn('История капитана',()=>{a=[];route=null;goal='';draft=[];chronicle()})},'go')}
function save(){let b=document.createElement('a');b.href=URL.createObjectURL(new Blob(['\ufeffПОРОГ\n\n'+log.join('\n\n✦\n\n')],{type:'text/plain;charset=utf-8'}));b.download='Porog-diary.txt';b.click();setTimeout(()=>URL.revokeObjectURL(b.href),5000)}
