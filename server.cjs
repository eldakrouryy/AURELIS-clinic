const http=require('http'),fs=require('fs'),path=require('path')
const mime={js:'application/javascript',css:'text/css',html:'text/html',jpg:'image/jpeg',png:'image/png',webp:'image/webp',avif:'image/avif',json:'application/json',xml:'application/xml',txt:'text/plain'}
const server=http.createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1)||'index.html'
 const valid=/^[\w-]+(?:\.[\w-]+)*$/.test(name)&&fs.existsSync(path.join(__dirname,'dist',name))
 const file=valid?name:'404.html'
 res.statusCode=valid?200:404
 res.setHeader('Content-Type',mime[file.split('.').pop()]||'application/octet-stream')
 res.setHeader('Cache-Control',/\.(webp|avif|jpg|png)$/.test(file)?'private,max-age=86400':'no-cache')
 res.setHeader('Referrer-Policy','no-referrer')
 const stream=fs.createReadStream(path.join(__dirname,'dist',file))
 stream.on('error',()=>res.end());stream.pipe(res)
})
const host='127.0.0.1'
let port=Number(process.env.PORT||5180)
server.on('error',err=>{
 if(err.code!=='EADDRINUSE'||!port)throw err
 console.warn('Port '+port+' is busy. Trying another port.')
 port=port>=5199?0:port===5180?5182:port+1
 server.listen(port,host)
})
server.once('listening',()=>console.log('AURELIS: http://'+host+':'+server.address().port+'/'))
server.listen(port,host)
module.exports=server
