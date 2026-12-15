const assert=require('node:assert/strict'),fs=require('fs')
const {JSDOM}=require(process.env.JSDOM_PATH||'jsdom')
const pause=()=>new Promise(r=>setTimeout(r,65))
async function open(path){
 const dom=new JSDOM(fs.readFileSync('dist/'+path.split('?')[0],'utf8'),{url:(process.env.OFFLINE?'file:///demo/':'http://127.0.0.1:5180/')+path,runScripts:'outside-only',pretendToBeVisual:true})
 const w=dom.window
 w.matchMedia=()=>({matches:false})
 w.fetch=async url=>{assert.equal(url,'clinic.json');return {ok:true,json:()=>JSON.parse(fs.readFileSync('dist/clinic.json'))}}
 for(const script of w.document.scripts)if(script.src)require('vm').runInContext(fs.readFileSync('dist/'+script.getAttribute('src'),'utf8'),dom.getInternalVMContext())
 await pause()
 return w
}
;(async()=>{
 for(const lang of ['ar','en']){
 const w=await open('index.html?lang='+lang),d=w.document
 assert.equal(d.querySelector('.stage').style.getPropertyValue('--r'),'0deg')
 assert.equal(d.querySelectorAll('.profile').length,5)
 for(const [i,b] of [...d.querySelectorAll('#tour button')].entries()){b.click();await pause();assert.equal(d.querySelector('#tour img').getAttribute('src'),'proto'+(5+i)+'.webp')}
 assert(!d.querySelector('a[href*="wa.me"]'))
 w.close()
 const v=await open('doctor.html?id=1&lang='+lang),doc=v.document,form=doc.querySelector('form')
 assert(doc.querySelector('.chosenDoctor img').src.endsWith('proto1.webp'))
 form.elements.name.value='Test Demo'
 form.elements.mobile.value='٠١٠٠٠٠٠٠٠٠٠'
 form.elements.date.value='2099-01-02'
 form.querySelector('button').click();await pause()
 assert(doc.querySelector('[role=alert]'))
 form.elements.date.value=''
 form.querySelector('button').click();await pause()
 assert(doc.querySelector('.review'))
 doc.querySelector('.review .btn').click();await pause()
 assert(doc.querySelector('.receipt'))
 doc.querySelector('.receipt button').click();await pause()
 assert.equal(form.elements.name.value,'')
 v.close()
 console.log(lang,'passed')
 }
})().catch(e=>{console.error(e);process.exitCode=1})


