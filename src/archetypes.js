const compassRoles=[
 ['Маг','Изменить ситуацию одним точным ходом','Замечаешь, как изменить саму задачу.','В поиске прорыва легко пропустить простой шаг.','Попробуй самый обычный способ в течение минуты.'],
 ['Творец','Сделать что-то по-своему','Даёшь идее форму из того, что под рукой.','Доработка может отодвигать первый показ.','Покажи кому-нибудь черновик с одной недоделкой.'],
 ['Бунтарь','Отказаться от навязанного правила','Ставишь под вопрос привычные ограничения.','Спор с правилом может стать самоцелью.','Назови одно правило, которое стоит сохранить.'],
 ['Правитель','Держать ход дела под контролем','Превращаешь неопределённость в понятный порядок.','Когда всё решаешь сам, другим трудно включиться.','Оставь одно решение за напарником.'],
 ['Герой','Справиться с трудностью','Продолжаешь действовать, когда становится трудно.','Можно принять усталость за повод стараться ещё сильнее.','Заранее выбери момент для остановки.'],
 ['Опекун','Позаботиться о ком-то','Замечаешь, кому нужна поддержка.','Можно взять на себя чужую задачу без просьбы.','Спроси, какая помощь действительно нужна.'],
 ['Мудрец','Понять, как всё устроено','Проверяешь догадки наблюдением.','Уточнения могут затянуться, когда данных уже хватает.','Назови один факт, после которого начнёшь действовать.'],
 ['Простодушный','Довериться простому решению','Видишь возможность начать без лишних условий.','Надежда на удачу может заслонить риск.','Придумай запасной ход на случай задержки.'],
 ['Славный малый','Быть частью команды','Находишь общий язык и опору в других.','Ради согласия легко промолчать о сомнении.','Выскажи своё мнение до общего обсуждения.'],
 ['Искатель','Открыть новый путь','Замечаешь возможности за пределами привычного маршрута.','Новый маршрут может увлечь сильнее самой цели.','Доведи один вариант до первой проверки.'],
 ['Любовник','Почувствовать близость или красоту','Видишь, что делает опыт лично значимым.','Желание понравиться может заглушить собственный вкус.','Выбери деталь, которую сохранишь без чужого одобрения.'],
 ['Шут','Вернуть лёгкость и игру','Снимаешь напряжение неожиданным взглядом.','Шутка может оборвать важный разговор.','Скажи прямо, что для тебя сейчас важно.']
]
let motives=[], bearings=compassRoles.map(()=>0)
try{
 const data=JSON.parse(localStorage.getItem('porog-motives-v1'))
 if(Array.isArray(data)&&data.length===12&&data.every(x=>Number.isSafeInteger(x)&&x>=0))bearings=data
}catch{}
function rankRoles(counts){
 return counts.map((n,id)=>({id,n})).sort((x,y)=>y.n-x.n||x.id-y.id)
}
function tallyRoles(){return compassRoles.map((_,id)=>motives.filter(x=>x===id).length)}
function roleLine(id){
 const [name,,gift,risk,task]=compassRoles[id]
 return name+' · '+gift+'\nТень · '+risk+'\nПопробуй · '+task
}
function rememberRoles(){
 if(!motives.some(Number.isInteger))return ''
 const counts=tallyRoles()
 bearings=bearings.map((n,i)=>n+counts[i])
 try{localStorage.setItem('porog-motives-v1',JSON.stringify(bearings))}catch{}
 return '\n\nКарта поведения\n'+motives.map((id,i)=>Number.isInteger(id)?scenes()[i][0]+' — '+compassRoles[id][1]:'').filter(Boolean).join('\n')+'\n'+rankRoles(counts).filter(x=>x.n).map(x=>x.n+' × '+roleLine(x.id)).join('\n')
}
function reflectMove(i){
 if(i===5)return showCompass(false)
 page('Мотив · '+(i+1)+' / 5 · '+scenes()[i][0],'Что было важнее всего?')
 add('blockquote','«'+scenes()[i][2+a[i]]+'»')
 btn('Пропустить этот ход →',()=>{motives[i]=null;reflectMove(i+1)},'back')
 compassRoles.forEach((r,id)=>btn((motives[i]===id?'✓ ':'')+r[1],()=>{motives[i]=id;reflectMove(i+1)}))
 btn(i?'← Предыдущий ход':'← К решениям',i?()=>reflectMove(i-1):reveal,'back')
}
function showCompass(history){
 const counts=history?bearings:tallyRoles(),total=counts.reduce((x,y)=>x+y,0)
 const rows=rankRoles(counts),back=history?home:reveal
 page(history?'Завершённые путешествия':'Отражение · эта партия','Карта поведения',total?'Отмечено мотивов · '+total+'. Один ответ даёт один голос. Тень — возможная ловушка для размышления.':'После пяти ходов выбери «Разобрать мотивы». Здесь соберутся твои ответы за завершённые путешествия.')
 btn(history?'← На карту островов':'Выбрать подход к делу →',back,'go')
 if(!history)btn('Изменить ответы',()=>reflectMove(0),'back')
 if(!history){
  const detail=add('details','')
  const head=document.createElement('summary')
  head.textContent='Пять решений · поступки и мотивы'
  detail.append(head)
  a.forEach((v,i)=>{
   const row=document.createElement('p'),id=motives[i],scene=scenes()[i]
   row.textContent=scene[0]+' · '+scene[2+v]+' → '+(Number.isInteger(id)?compassRoles[id][1]+' ('+compassRoles[id][0]+')':'мотив не указан')
   detail.append(row)
  })
 }
 if(total)add('blockquote',rows.filter(x=>x.n===rows[0].n).map(x=>compassRoles[x.id][0]).join(' · ')+'\nЧаще всего в твоих ответах. Это наблюдение по игре, а не диагноз.')
 for(const {id,n} of rows){
  if(!history&&!n)continue
  const [name,motive]=compassRoles[id]
  const bar=btn(name+'　'+n+'　›',()=>{
    page('Архетип · '+n+' из '+total,name,motive)
    add('blockquote',compassRoles[id][2])
    add('p','Тень · '+compassRoles[id][3])
    add('p','Попробуй · '+compassRoles[id][4])
    if(!history)motives.forEach((v,i)=>{if(v===id)add('blockquote',scenes()[i][0]+' · «'+scenes()[i][2+a[i]]+'»')})
    btn('← Карта поведения',()=>showCompass(history))
    if(!history)btn(draft[Math.floor(id/3)]?'Заменить черновик этим заданием':'Взять задание на 5 минут',()=>{mode=Math.floor(id/3);draft[mode]=compassRoles[id][4];card()},'go')
  })
  bar.style.backgroundImage='linear-gradient(to right,#dcad5838 '+(total?100*n/total:0)+'%,transparent 0)'
 }
 add('em','Нажми на архетип, чтобы увидеть его силу, тень и задание.')
 btn(history?'← На карту островов':'← К решениям',back,'back')
}
