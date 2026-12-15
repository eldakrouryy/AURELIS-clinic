const h=React.createElement,el=(tag,c,...kids)=>h(tag,{className:c},...kids),div=(...x)=>el('div',...x),a=(href,label,c='')=>h('a',{href,className:c,onClick:href.startsWith('tel:')?e=>{e.preventDefault();alert(t('عرض تجريبي فقط · لم يتم إجراء اتصال.|Demo only · no call was made.'))}:undefined},label),img=(src,alt='',c='')=>h('img',{src,alt,className:c,loading:c==='heroimg'?'eager':'lazy'})
const en=new URLSearchParams(location.search).get('lang')==='en',t=x=>x.split('|')[+en],suffix=en?'?lang=en':'',url=id=>id+'.html'+suffix
const idx=data.findIndex(x=>location.pathname.split('/').pop().split('.')[0]===x[0]),home=idx<0,s=data[Math.max(idx,0)].map((x,i)=>i?t(x):x),title=x=>el('h2','',x),p=x=>el('p','',x),tag=x=>el('small','',x),book=()=>a('#book',t('احجز استشارتك  ↙|Book a consultation  ↘'),'btn'),num=i=>String(i+1).padStart(2,'0')
document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';document.title='AURELIS • '+(home?t('مركز زراعة الأسنان بالتجمع الخامس|Dental Implant Center · New Cairo'):s[1])
const call='tel:+201097000192'
const go=(id)=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})

