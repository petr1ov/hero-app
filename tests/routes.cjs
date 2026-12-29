// Run with node --test tests/routes.cjs. No network or browser required.
const test=require('node:test')
const assert=require('node:assert/strict')
const vm=require('node:vm')
const html=require('../scripts/build.cjs')()
test('portable copy matches source',()=>assert.ok(html===require('node:fs').readFileSync(__dirname+'/../offline.html','utf8'),'Run node scripts/build.cjs'))
class Element{
  constructor(tag){this.tag=tag;this.dataset={};this.style={};this.items=[]}
  set innerHTML(x){this.items=[]}
  append(x){this.items.push(x)}
  setAttribute(){}
  getTotalLength(){return 1}
  getPointAtLength(){return {x:0,y:0}}
}
const elements={}
const document={createElement:t=>new Element(t),querySelector:t=>elements[t]??=new Element(t)}
let saved=''
const localStorage={getItem(){return saved},setItem(k,data){saved=data}}
test('Every route, all five choices, undo, timer, collection and journal',()=>{
  vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
  const click=i=>el('section').items.filter(x=>x.tag==='button'&&x.id!=='reply').at(i).onclick()
  assert(!landing.hidden&&el('main').hidden)
  el('#how').onclick();assert(!el('#guideText').hidden)
  el('#embark').onclick();assert(landing.hidden&&!el('main').hidden)
  el('#toTitle').onclick();assert(!landing.hidden)
  el('#profile').onclick();assert(landing.hidden)
  home()
  assert(el('#pin2').disabled)
  assert(el('#pin3').disabled)
  assert.equal(charges(),1)
  expandScene(true);assert(el('article').hidden)
  expandScene(false);assert(!el('article').hidden)
  hero()
  el('section').items.find(x=>x.className==='crew').items[2].onclick()
  assert.equal(captain,2)
  home();click(0);click(0);click(0);click(1);click(0);click(4)
  assert(used.has('side'))
  assert(el('section').items.some(x=>x.textContent.includes('Итог — ')))
  click(-1);click(1)
  assert(!el('section').items.some(x=>x.textContent.includes('Итог — ')))
  assert.equal(awards().length,0)
  for(let n=0;n<4;n++)for(let branch=0;branch<2;branch++){
    for(let j=0;j<1024;j++){
      home();assert.equal(el('#pin3').disabled,visited.size<2);click(n);click(0);assert.equal(used.size,0)
      click(j&3);click(j>>2&3)
      assert.equal(route,null)
      if(!j){
        assert(!el('#face').hidden)
        const reply=el('section').items.find(x=>x.id==='reply')
        reply.onclick()
        assert(el('section').items.some(x=>x.textContent.includes(replies[n][1])))
        assert.equal(a.length,2)
      }
      click(branch);click(-1);assert.equal(route,null)
      click(branch);assert.equal(route,branch?'direct':'side')
      assert.equal(scenes()[2][0],branch?[q,repair,strait,echoIsland][n][2][0]:detours[n].scene[0])
      for(let i=2;i<5;i++)click(j>>(2*i)&3)
      assert.equal(a.length,5)
      assert(result(4))
      click(-1);assert.equal(a.length,4);click(j>>8)
      click(j%4);click(0);click(0);click(0);click(2);click(0);assert.equal(left,60);click(1);click(0)
      assert.equal(level(),n+1)
      assert.equal(charges(),[1,2,2,3][n])
      assert(!log.at(-1).includes('undefined'))
      assert(log.at(-1).includes(scenes()[2][0]))
    }
  }
  home();click(0);click(0);click(4);click(0);click(4);click(1);click(0);click(4)
  assert.equal(remaining(),0)
  assert.equal(points(),4)
  buy(2);assert.equal(learned.size,0)
  ;[0,1,3,4].forEach(buy);assert.equal(points(),0)
  assert.equal(charges(),4)
  voyage(0,[0,1,2]);assert.equal(endings.size,0)
  voyage(0,[0,1,0]);assert.equal(points(),1)
  voyage(0,[0,1,0]);assert.equal(points(),1)
  voyage(1,[0,0,1]);assert.equal(points(),2)
  buy(2);buy(5);assert.equal(points(),0)
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)for(let z=0;z<3;z++){
    voyage(i,[]);click(j);click(k);click(z)
    assert(log.at(-1).includes(secrets[i].finals[z][0]))
  }
  assert.equal(endings.size,6);assert(complete())
  learned.clear();endings.clear();restore()
  assert.equal(learned.size,6);assert.equal(endings.size,6)
  learned.clear();assert.equal(points(),6);assert(available(0)&&available(1))
  assert.equal(awards().length,5);assert.equal(deck.size,4);assert.equal(visited.size,4);collection();assert.equal(log.length,8219)
  `,{document,localStorage,innerWidth:1280,innerHeight:800,scrollTo(){},setInterval(){},clearInterval(){},assert})
})
test('Voice playback, mute, replay and scene change',()=>{
 class Audio{
  constructor(src){this.src=src}
  play(){this.active=true}
  pause(){this.active=false}
 }
 vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
   land=0;a=[0,1];meeting()
   const first=playing
   assert(first.active&&first.src.startsWith('data:audio/wav;base64,'))
   el('#dialogueTitle').onclick()
   assert(!first.active&&!dialogueOn)
   meeting();assert.equal(playing,null)
   el('section').items.find(x=>x.className==='lineControls').items[0].onclick()
   assert(playing.active&&dialogueOn)
   home();assert.equal(playing,null)
   land=1;a=[2,2];meeting();assert.equal(Boolean(playing),Boolean(takes.hello1))
 `,{document,Audio,localStorage:{getItem(){return null}},innerWidth:390,innerHeight:844,scrollTo(){},clearInterval(){},assert})
})
test('Embedded recordings agree with the cast manifest',()=>{
 const manifest=require('../voices.json')
 const takes=JSON.parse(html.match(/^const takes=(\{.*\})$/m)[1])
 assert.deepEqual(Object.keys(takes).sort(),manifest.lines.filter(x=>x.generation_id).map(x=>x.key).sort())
 for(const encoded of Object.values(takes)){
  const wav=Buffer.from(encoded,'base64')
  assert.equal(wav.toString('ascii',0,4),'RIFF')
  assert.equal(wav.readUInt32LE(4),wav.length-8)
  assert.equal(wav.toString('ascii',8,12),'WAVE')
 }
})
test('All twelve conversations play captain before mentor and cancel on exit',()=>{
 class Audio{constructor(src){this.src=src} play(){} pause(){}}
 vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
 for(let i=0;i<4;i++)for(let c=0;c<3;c++){
  land=i;captain=c;a=[1,2]
  takes['ask'+(5+c)+i]='question'+c
  takes['reply'+i]='answer'+i
  meeting()
  el('section').items.find(x=>x.id==='reply').onclick()
  assert(playing.src.endsWith('question'+c))
  const stale=playing.onended
  stale()
  assert(playing.src.endsWith('answer'+i))
  home();stale();assert.equal(playing,null)
 }
 `,{document,Audio,localStorage:{getItem(){return null}},innerWidth:390,innerHeight:844,scrollTo(){},clearInterval(){},assert})
})
test('Island art, route reversal and every final resource opportunity',()=>{
 vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
 for(land=0;land<4;land++){
   const reached=new Set()
   for(let j=0;j<256;j++){
     a=[j&3,(j>>2)&3,(j>>4)&3,(j>>6)&3]
     for(route of ['direct','side']){
       const s=supplies()
       assert(s.every(x=>Number.isInteger(x)&&x>=0))
       for(let v=1;v<4;v++){
         assert.equal(!!bonus(v),[false,s[2]>=2,s[0]>=3,s[1]>=3][v])
         if(bonus(v)){
           reached.add(v)
           assert.equal(scenes()[4][v+2],boosts[land][v-1][0])
           assert.equal(consequence(4,v),boosts[land][v-1][1])
         }
       }
     }
   }
   assert.equal(reached.size,3)
   a=[1,0];route=null
   const before=supplies().join()
   route='side';play();assert.equal(el('#picture').dataset.frame,5)
   undo();assert.equal(supplies().join(),before)
   route='direct';play();assert.equal(el('#picture').dataset.frame,2)
   assert.equal(el('#picture').dataset.sheet,land)
   a.push(2);play();undo();assert.equal(a.length,2)
 }
 `,{document,localStorage:{getItem(){return null}},innerWidth:390,innerHeight:844,scrollTo(){},clearInterval(){},assert})
 const frames=Array.from(html.matchAll(/\.sheet[0-4]\{background-image:url\(data:image\/webp;base64,([A-Za-z0-9+/=]+)\)/g))
 assert.equal(frames.length,5)
 for(const [,bytes] of frames)assert.equal(Buffer.from(bytes,'base64').toString('ascii',8,12),'WEBP')
})

test('All motives, ties, skip, practice, undo, journal and aggregate',()=>{
 vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
const click=i=>el('section').items.filter(x=>x.tag==='button').at(i).onclick()
for(let id=0;id<12;id++){
 home();land=0;route='direct';a=[0,1,2,3,0];reveal();click(-2)
 click(id+1);click(0);click((id+1)%12+1);click(0);click(0)
 assert.equal(tallyRoles()[id],1)
 assert.equal(rankRoles(tallyRoles())[1].n,1)
 click(2);click(-1);assert.equal(draft[mode],compassRoles[Math.min(id,(id+1)%12)][4])
 reveal();click(-1);assert.equal(motives.length,4)
 a.push(2);reveal();click(0);click(0);click(1);click(0)
 assert(log.at(-1).includes(compassRoles[id][1]))
}
assert(bearings.every(x=>x===2))
home();showCompass(true);click(1);click(0);click(0);assert.equal(motives.length,0)
 `,{document,localStorage:{getItem(){return null},setItem(){}},innerWidth:390,innerHeight:844,scrollTo(){},clearInterval(){},setInterval(){},assert})
})

test('Personal trials, ties, rollback and local memories',()=>{
 let data={}
 const storage={getItem:k=>data[k],setItem:(k,v)=>data[k]=v}
 vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
 const clickText=s=>el('section').items.find(x=>x.tag==='button'&&x.textContent.startsWith(s)).onclick()
 for(let n=0;n<4;n++)for(let code=0;code<24;code++){
  home();land=n;a=[0,1];route=null;bearings.fill(0);bearings[code>>1]=2
  const base=supplies()
  meeting();clickText('Личное испытание');clickText(trials[code>>1][1+2*(code%2)])
  assert.equal(trial,code)
  assert.equal(supplies()[code%2?2:0],base[code%2?2:0]+1)
  clickText('Отменить испытание');assert.equal(trial,null)
  clickText('Личное испытание');clickText(trials[code>>1][1+2*(code%2)])
  route=code%2?'direct':'side';a.push(0,0,0);mode=0;finish()
  el('section').items.find(x=>x.tag==='button').onclick()
  assert(log.at(-1).includes(trialText(code)))
  home();memories.fill(null);restore();assert.equal(memories[n][1],code)
  land=n;a=[0,1];meeting()
  assert(el('section').items.some(x=>x.textContent.includes(echoes[n][code%2])))
 }
 bearings.fill(1);meeting();clickText('Личное испытание');clickText('Шут');clickText(trials[11][1]);undo()
 assert.equal(trial,null)
 localStorage.setItem(key,'[[0],[1],0,[],[]]');restore();assert(memories.every(x=>x===null))
 `,{document,localStorage:storage,innerWidth:390,innerHeight:844,scrollTo(){},clearInterval(){},assert})
})

test('Second choices survive reload independently of motives and old saves',()=>{
 let data=''
 const storage={getItem:k=>k==='porog-v3-marks'?data:null,setItem:(k,v)=>{data=v}}
 vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
 for(land=0;land<4;land++)for(let v=0;v<4;v++){
  a=[0,v,2,1,0];route='direct';mode=0;motives=[null,5,null,null,null]
  showCompass(false)
  const detail=el('section').items.find(x=>x.tag==='details')
  assert(detail.items[2].textContent.includes('Опекун'))
  record();memories.fill(null);restore()
  assert.equal(memories[land][2],v)
  a=[1,(v+1)%4];route=null;meeting()
  assert(el('section').items.some(x=>x.textContent?.includes(traces[land][v])))
 }
 localStorage.setItem(key,'[[0],[1],0,[],[],[[1,null],[0,null,33]]]')
 restore();assert.equal(memories[0].length,2);assert.equal(memories[1].length,2)
 `,{document,localStorage:storage,innerWidth:390,innerHeight:844,scrollTo(){},clearInterval(){},assert})
})

test('separate scripts load in page order and open the map',()=>{
 const read=file=>require('node:fs').readFileSync(__dirname+'/../'+file,'utf8')
 const context=vm.createContext({document:{createElement:t=>new Element(t),querySelector:(()=>{const nodes={};return t=>nodes[t]??=new Element(t)})()},
  localStorage:{getItem(){return null}},innerWidth:390,innerHeight:844,scrollTo(){},clearInterval(){},assert})
 for(const [,file] of read('index.html').matchAll(/<script src="([^"]+)"/g)){
  vm.runInContext(read(file),context,{filename:file})
 }
 vm.runInContext(`
  assert(!landing.hidden)
  el('#embark').onclick()
  assert(landing.hidden&&!el('main').hidden)
  assert.equal(takes.hello0,'assets/audio/hello0.wav')
 `,context)
})
