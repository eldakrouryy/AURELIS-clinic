const http=require('http'),fs=require('fs'),path=require('path')
http.createServer((req,res)=>{
 const file=req.url.split('?')[0].slice(1)||'index.html'
 if(!/^[\w.-]+$/.test(file)||file.startsWith('.'))return res.writeHead(404).end()
 fs.readFile(path.join(__dirname,'dist',file),(e,b)=>{
 if(e)return res.writeHead(404).end()
 res.setHeader('Content-Type',({js:'application/javascript',css:'text/css',html:'text/html',jpg:'image/jpeg',png:'image/png'})[file.split('.').pop()]||'text/plain')
 res.end(b)})
}).listen(5180,'127.0.0.1',()=>console.log('http://127.0.0.1:5180'))

