const fs=require('fs'),path=require('path'),assert=require('assert'),spawn=require('child_process').spawn
const root=fs.mkdtempSync(path.join(require('os').tmpdir(),'aurelis-test-'))
fs.mkdirSync(path.join(root,'admin'));fs.mkdirSync(path.join(root,'dist'))
fs.copyFileSync('admin/index.php',path.join(root,'admin/index.php'))
fs.writeFileSync(path.join(root,'dist/clinic.json'),'{}')
const key=require('crypto').randomUUID()
const server=spawn('C:/xampp/php/php.exe',['-S','127.0.0.1:5181','-t',path.join(root,'admin')],{env:{...process.env,AURELIS_KEY:key}})
let cookie='',token=''
async function step(body){
 let r=await fetch('http://127.0.0.1:5181/',{headers:{cookie},method:body?'POST':'GET',body:body?new URLSearchParams({token,...body}):undefined})
 cookie=r.headers.get('set-cookie')?.split(';')[0]||cookie
 const html=await r.text()
 token=html.match(/name="token" value="([^"]+)"/)?.[1]||''
 return html
}
server.stderr.once('data',async msg=>{
 try{
 assert(msg.toString().includes('started'))
 assert((await step()).includes('password'))
 assert((await step({key:'invalid'})).includes('password'))
 assert((await step({key})).includes('addressAr'))
 await step({addressAr:'test'})
 assert.equal(JSON.parse(fs.readFileSync(path.join(root,'dist/clinic.json'))).addressAr,'test')
 console.log('Admin login and save passed')
 }catch(e){console.error(e.message);process.exitCode=1}finally{server.kill()}
})


