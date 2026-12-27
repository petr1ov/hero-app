// Run with node --test tests/routes.cjs. No network or browser required.
const test=require('node:test')
const assert=require('node:assert/strict')
const vm=require('node:vm')
const html=require('node:fs').readFileSync(__dirname+'/../index.html','utf8')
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
const localStorage={getItem(){},setItem(k,data){assert.match(data,/^\[\[[0-3,]*\],\[[0-3,]*\],[0-2]\]$/)}}
test('Every route, all five choices, undo, timer, collection and journal',()=>{
  vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+`
  const click=i=>el('section').items.filter(x=>x.tag==='button').at(i).onclick()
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
  assert.equal(awards().length,5);assert.equal(deck.size,4);assert.equal(visited.size,4);collection();assert.equal(log.length,8192)
  `,{document,localStorage,innerWidth:1280,innerHeight:800,scrollTo(){},setInterval(){},clearInterval(){},assert})
})
