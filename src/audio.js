let dialogueOn=true,playing=null,serial=0
function silence(){
 serial++
 if(playing){playing.onended=null;playing.pause();playing=null}
}
function playLines(keys,button){
 silence()
 if(!dialogueOn||typeof Audio==='undefined')return
 const id=serial,queue=keys.filter(k=>takes[k])
 function next(){
  if(id!==serial)return
  const key=queue.shift()
  if(!key){playing=null;return}
  const clip=playing=new Audio(takes[key])
  const fail=()=>{if(serial===id){playing=null;button.textContent='Не удалось включить звук · повторить'}}
  clip.onended=next;clip.onerror=fail
  const pending=clip.play()
  if(pending)pending.catch(fail)
 }
 next()
}
function toggleDialogue(){
 dialogueOn=!dialogueOn
 if(!dialogueOn)silence()
 for(const b of [el('#dialogueTitle'),...(document.querySelectorAll?document.querySelectorAll('.muteLine'):[])]){
  b.textContent=dialogueOn?'Голоса · вкл':'Голоса · выкл'
  b.setAttribute('aria-pressed',String(dialogueOn))
 }
}
function controls(keys,label,auto=true){
 if(!keys.some(k=>takes[k]))return
 const row=add('div','');row.className='lineControls'
 const replay=document.createElement('button'),mute=document.createElement('button')
 replay.textContent=label;mute.textContent=dialogueOn?'Голоса · вкл':'Голоса · выкл'
 row.append(replay);row.append(mute)
 mute.className='muteLine';mute.setAttribute('aria-pressed',String(dialogueOn))
 mute.onclick=toggleDialogue
 replay.onclick=()=>{if(!dialogueOn)toggleDialogue();replay.textContent=label;playLines(keys,replay)}
 if(auto)playLines(keys,replay)
}
el('#dialogueTitle').onclick=toggleDialogue
home();title()
