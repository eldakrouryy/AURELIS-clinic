function Header(){
 const [open,set]=React.useState(false)
 React.useEffect(()=>{
  function close(e){if(e.key==='Escape'||e.type==='pointerdown'&&!e.target.closest('header'))set(false)}
  document.addEventListener('keydown',close);document.addEventListener('pointerdown',close)
  return ()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',close)}
 },[])
 return h('header',null,h('a',{className:'logo',href:url('index'),'aria-label':'Aurelis'}),
 h('nav',{id:'menu',className:open?'open':'',onClick:()=>set(false)},
 a(url('clinic'),t('جولة بالمركز|Clinic tour')),a(url('implants'),t('زراعة الأسنان|Implants')),a((entries[route]?url('index'):'')+'#services',t('خدماتنا|Services')),a(url('gallery'),t('قبل وبعد|Before & after')),a(url('doctors'),t('الفريق الطبي|Team')),a((entries[route]?url('index'):'')+'#faq',t('أسئلة شائعة|FAQ'))),
 div('tools',h('a',{className:'lang',href:en?'?lang=ar':'?lang=en',onClick:e=>{e.preventDefault();const u=new URL(location.href);u.searchParams.set('lang',en?'ar':'en');location.href=u.href}},en?'عربي':'EN'),
 a(policies[route]?url('booking'):'#book',t('احجز الآن|Book now'),'btn'),
 h('button',{'aria-expanded':open,'aria-controls':'menu','aria-label':t('القائمة|Menu'),onClick:()=>set(!open)},open?'×':'☰')))
}

