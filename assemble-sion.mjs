import fs from 'node:fs'
import path from 'node:path'
const read=p=>fs.readFileSync('sion/'+p,'utf8')
const b64=p=>fs.readFileSync('sion/'+p).toString('base64')
const index=read('index.html')
if(!index.includes('SION.shared-look.1')||!read('ui.js').includes('id="look4"')||read('ui.js').includes('original.html'))throw Error('Incomplete kitchen build')
const orig='dist/original.html'
// Retire the previous public UI while keeping its sources and local data intact.
fs.writeFileSync(orig,`<!doctype html><html lang="ko"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>시온집밥</title>
<script>const u=new URL(location.href);u.pathname='/';location.replace(u.href)</script>
</head><body><a href="/">시온집밥 열기</a></body></html>`)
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
