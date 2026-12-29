// Offline only. Import completed ElevenLabs takes, never request a generation.
const fs=require('node:fs')
const path=require('node:path')
const {execFileSync}=require('node:child_process')
const assert=require('node:assert/strict')
const root=path.resolve(__dirname,'..')
const page=path.join(root,'src/clips.js'), manifest=path.join(root,'voices.json')
const html=fs.readFileSync(page,'utf8'), cast=JSON.parse(fs.readFileSync(manifest,'utf8'))
const marker=/^const takes=(\{.*\})$/m
const takes=JSON.parse(html.match(marker)[1])
const actors=new Map(cast.actors.map(x=>[x.name,x.voice_id]))
const lines=new Map(cast.lines.map(x=>[x.key,x]))
const ids=new Set()
assert.equal(lines.size,cast.lines.length)
for(const key of Object.keys(takes))assert(lines.has(key),'Unknown clip '+key)
for(const line of cast.lines){
 assert(actors.has(line.actor))
 assert.equal(Boolean(takes[line.key]),Boolean(line.generation_id),line.key)
 if(line.generation_id){
  assert(!ids.has(line.generation_id))
  ids.add(line.generation_id)
 }
}
if(process.argv[2]){
 const batch=path.resolve(process.argv[2])
 const records=JSON.parse(fs.readFileSync(batch,'utf8'))
 assert(Array.isArray(records)&&records.length)
 const pending=[]
 for(const {key,file,generation_id,voice_id,text} of records){
  const line=lines.get(key)
  assert(line&&!line.generation_id&&!takes[key],'Unknown or already recorded: '+key)
  assert.equal(voice_id,actors.get(line.actor),'Unexpected voice for '+key)
  assert.equal(text,line.text,'Unexpected script for '+key)
  assert(typeof generation_id==='string'&&generation_id.trim()&&!ids.has(generation_id))
  const input=path.resolve(path.dirname(batch),file)
  const audio=execFileSync('ffmpeg',['-nostdin','-v','error','-xerror','-protocol_whitelist','file','-i',input,'-vn','-ac','1','-ar','22050','-c:a','pcm_s16le','-f','wav','pipe:1'],{maxBuffer:8000000})
  assert(audio.length>4410&&audio.toString('ascii',0,4)==='RIFF')
  // Non-seekable WAV output uses placeholder lengths.
  audio.writeUInt32LE(audio.length-8,4)
  const data=audio.indexOf('data',12)
  assert(data>=12)
  audio.writeUInt32LE(audio.length-data-8,data+4)
  assert(/^[a-zA-Z0-9_-]+$/.test(key))
  takes[key]='assets/audio/'+key+'.wav'
  pending.push([path.join(root,takes[key]),audio])
  line.generation_id=generation_id
  ids.add(generation_id)
 }
 for(const [file,audio] of pending)fs.writeFileSync(file,audio)
 fs.writeFileSync(page,html.replace(marker,()=> 'const takes='+JSON.stringify(takes)))
 fs.writeFileSync(manifest,JSON.stringify(cast,null,2)+'\n')
 fs.writeFileSync(path.join(root,'offline.html'),require('./build.cjs')())
}
console.log('Готово',ids.size,'из',lines.size)
for(const line of cast.lines)if(!line.generation_id)console.log(line.key,line.actor,line.text)
