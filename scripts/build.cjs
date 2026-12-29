// Build a portable copy with no runtime dependencies.
const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(__dirname, '..')
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
const encode = file => fs.readFileSync(path.join(root, file), 'base64')

function build() {
  const css = read('game.css').replace(/assets\/images\/[\w-]+\.webp/g,
    file => 'data:image/webp;base64,' + encode(file))
  const page = read('index.html')
  const scripts = [...page.matchAll(/<script src="(src\/[\w-]+\.js)"><\/script>/g)]
  if (!scripts.length) throw Error('No scripts found')
  const code = scripts.map(match => read(match[1])).join('')
    .replace(/^const takes=(.*)$/m, (_, json) => {
      const clips = JSON.parse(json)
      for (const key in clips) clips[key] = encode(clips[key])
      return 'const takes=' + JSON.stringify(clips)
    })
    .replace('new Audio(takes[key])', "new Audio('data:audio/wav;base64,'+takes[key])")
    .replace('takes are listed', 'takes are embedded')
  return page.replace('<link rel="stylesheet" href="game.css">', () => '<style>' + css + '</style>')
    .replace(scripts.map(m => m[0]).join('\n'), () => '<script>\n' + code + '</script>')
}
module.exports = build
if (require.main === module) fs.writeFileSync(path.join(root, 'offline.html'), build())
