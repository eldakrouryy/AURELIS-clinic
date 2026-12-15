const fs=require('fs'),path=require('path'),vm=require('vm'),{pathToFileURL}=require('url')
const read=f=>fs.readFileSync(f,'utf8'),write=(f,s)=>fs.writeFileSync('dist/'+f,s)
async function build(){
 const vite=await import(process.env.VITE_LOCAL?pathToFileURL(path.resolve(process.env.VITE_LOCAL,'dist/node/index.js')).href:'vite')
 const parts=['core','header','story','gallery','services','booking','guidance','experience','demo','pages','app']
 const input=parts.map(x=>read('src/'+x+'.ts')).join('\n')
 const compiled=await vite.transformWithEsbuild(input,'main.ts',{target:'es2020',legalComments:'none'})
 const code=compiled.code
 const content=read('dist/content.js')+';'+read('dist/guides.js')
 const [data,entries]=vm.runInNewContext(content+';'+code.slice(code.indexOf('const entries ='),code.indexOf('const route ='))+';[data,entries]')
 write('offline.js','window.demoInfo='+JSON.stringify(JSON.parse(read('dist/clinic.json'))));const pages={index:'مركز أوريليس لزراعة الأسنان بالتجمع الخامس|Aurelis Dental Implant Center New Cairo',...Object.fromEntries(data.map(d=>d.slice(0,2))),...entries}
 write('app.js',code)
 write('style.css',(read('src/base.css')+'\n'+read('src/refine.css')).replaceAll('logo.jpg','logo.webp').replaceAll('studio.jpg','studio.webp'))
 const origin=(process.env.SITE_URL||'http://127.0.0.1:5180').replace(/\/$/,'')
 for(const [key,name] of Object.entries(pages)){
 const title=name.split('|')[0],link=origin+'/'+key+'.html',desc=data.find(d=>d[0]===key)?.[4].split('|')[0]||title+' — أوريليس، التجمع الخامس، القاهرة. للاستفسار 01097000192'
 write(key+'.html',`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | AURELIS</title><meta name="description" content="${desc}"><link rel="canonical" href="${link}"><link rel="alternate" hreflang="ar" href="${link}"><link rel="alternate" hreflang="en" href="${link}?lang=en"><meta property="og:title" content="${title}"><meta property="og:image" content="${origin}/upright.webp"><meta property="og:description" content="${desc}"><link rel="stylesheet" href="style.css">${key==='index'?'<link rel="preload" as="image" href="tooth.webp">':''}<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Dentist',name:'AURELIS',telephone:'+201097000192',address:{'@type':'PostalAddress',addressLocality:'Fifth Settlement, Cairo',addressCountry:'EG'}})}</script></head><body><div id="load">A U R E L I S<div></div></div><div id="root"><a href="tel:+201097000192">Aurelis · 01097000192</a></div>${['react.production.min','react-dom.production.min','content','guides','offline','app'].map(f=>'<script src="'+f+'.js"></script>').join('')}</body></html>`)
 }
 write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.keys(pages).filter(k=>k!=='404').flatMap(k=>['','?lang=en'].map(q=>'<url><loc>'+origin+'/'+k+'.html'+q+'</loc></url>')).join('')+'</urlset>')
 write('robots.txt','User-agent: *\nDisallow: /\nSitemap: '+origin+'/sitemap.xml')
}
build().catch(e=>{console.error(e.message);process.exitCode=1})


