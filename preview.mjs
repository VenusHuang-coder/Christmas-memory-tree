import {chimes} from './scripts/chimes.mjs'
import {build} from 'esbuild'
import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
const read=file=>readFileSync(file,'utf8')
const result=await build({
 entryPoints:['main.js'],bundle:true,write:false,format:'esm',minify:true,legalComments:'inline',
 plugins:[{name:'standalone',setup(b){
  b.onResolve({filter:/\?url$/},args=>({path:args.path.slice(0,-4),namespace:'inline'}))
  b.onLoad({filter:/.*/,namespace:'inline'},args=>({contents:('data:application/octet-stream;base64,'+readFileSync(args.path).toString('base64')),loader:'text'}))
  b.onResolve({filter:/Christmas-Tree\.html\?raw$/},()=>({path:'template',namespace:'card'}))
  b.onLoad({filter:/.*/,namespace:'card'},()=>({contents:'export default "<!doctype html>"+document.documentElement.outerHTML'}))
 }}]
})
const music=chimes().toString('base64')
const js=result.outputFiles[0].text
const license=['THIRD_PARTY_NOTICES.md','licenses/Three-MIT.txt','licenses/Apache-2.0.txt'].map(read).join('\n').replaceAll('*/','* /')
writeFileSync('preview.html',read('index.html').replace('<script type="module" src="./main.js"></script>',()=>'<script id="defaultSong" type="application/json">"data:audio/wav;base64,'+music+'"</script><script type="module">/*'+license+'*/\n'+js+'</script>'))

mkdirSync('release',{recursive:true})
copyFileSync('preview.html','release/Christmas-Tree.html')
