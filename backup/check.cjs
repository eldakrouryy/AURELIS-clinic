const fs=require('fs'),vm=require('vm'),assert=require('assert')
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const files=new Set(fs.readdirSync('dist'))
for(const id of ['index','implants','ortho','fillings','pain','beauty'])for(const lang of ['ar','en']){
const nodes=[]
const ctx={URLSearchParams,location:{pathname:'/'+id+'.html',search:'?lang='+lang},document:{documentElement:{},getElementById:()=>({})},React:{createElement:(tag,props,...kids)=>{if(typeof tag==='function')return tag();const n={tag,props,kids};nodes.push(n);return n},useEffect:()=>{},useLayoutEffect:()=>{},useState:x=>[x]},ReactDOM:{createRoot:()=>({render:()=>{}})}}
vm.runInNewContext(read('content.js')+';'+read('guides.js')+';'+read('app.js'),ctx)
assert.equal(ctx.document.documentElement.lang,lang)
assert(nodes.some(n=>n.tag==='form'))
assert.equal(nodes.filter(n=>n.tag==='details').length,4)
for(const {props:p} of nodes){if(p?.src)assert(files.has(p.src),p.src)
if(p?.href?.startsWith('#')&&p.href.length>1)assert(nodes.some(n=>n.props?.id===p.href.slice(1)),p.href)
if(p?.href?.includes('.html'))assert(files.has(p.href.split('?')[0]))}
const sections=nodes.filter(n=>n.tag==='section');assert(sections.length>=10);console.log(ctx.document.title,sections.length)
}
assert.equal([...files].filter(f=>f.startsWith('case')).length,20)


