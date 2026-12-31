import fs from 'node:fs'
import path from 'node:path'
const read=p=>fs.readFileSync('sion/'+p,'utf8')
const b64=p=>fs.readFileSync('sion/'+p).toString('base64')
const index=read('index.html')
if(!index.includes('SION.shared-look.1')||!read('ui.js').includes('original.html'))throw Error('Incomplete kitchen build')
const orig='dist/original.html'
fs.renameSync('dist/index.html',orig)
fs.cpSync('sion','dist',{recursive:true})
const photos={}
for(const p of fs.readdirSync('sion',{recursive:true}).sort()){
 if(p.endsWith('.webp'))photos[p.split(path.sep).join('/')]='data:image/webp;base64,'+b64(p)
}
if(Object.keys(photos).length<750)throw Error('Missing images')
const tag=s=>'<script>'+s.replaceAll('</script','<\\/script')+'</script>'
const page=index.split('<script src=')[0]+tag('window.OFFLINE=true;window.PHOTOS='+JSON.stringify(photos)+';')+['recipes.js','scene.js','ui.js'].map(p=>tag(read(p))).join('')+'</body></html>'
fs.writeFileSync('dist/Sion-Kitchen.html',page.replaceAll('href="Sion-Own.html"','href="data:text/html;base64,'+b64('Sion-Own.html')+'" download="Sion-Own.html"'))
console.log('Kitchen build',Object.keys(photos).length,fs.statSync(orig).size)
