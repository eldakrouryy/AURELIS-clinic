function App(){
const cards=(start)=>div('cards',...[0,1,2].map(i=>h('article',{key:i},el('b','',num(i)),el('h3','',s[start+i*2]),p(s[start+i*2+1]))))
return h(React.Fragment,null,h(Header),home?h(Story):div('intro split',div('',tag('AURELIS  /  '+t('التجمع الخامس|NEW CAIRO')),el('h1','',s[1],el('em','',s[2])),p(s[4]),div('actions',book(),a('#options',t('اعرف الأنواع ↓|Explore options ↓'),'under'))),img(idx?'s'+(idx-1)+'.webp':'0.webp',s[1],'heroimg')),
!home?div('quick',a('#why',t('الأسباب|Why')),a('#options',t('الأنواع|Options')),a('#steps',t('المراحل|Stages')),a('#gallery',t('النتائج|Gallery')),a('#cost',t('التكلفة|Fees'))):null,home?h(React.Fragment,null,h(Trust),h(Services)):el('section','needs',tag(s[1]),title(home?t('أكتر من مجرد تعويض سن|Beyond replacing a tooth'):t('إيه اللي حابب تغيّره؟|What brings you in?')),cards(5)),
h(Why),idx<=0?h(Anatomy):null,idx===3?h(Impact):null,h(Options),h(Steps),idx===3?null:h(Impact),
h(Gallery),h(Stories),h(Follow),!home?h(Services):null,h('section',{id:'team',className:'split'},div('',img('s4.webp','','team'),el('small','',t('صورة توضيحية مولّدة|Illustrative AI image'))),div('',tag(t('فريق أوريليس الطبي|OUR CLINICAL TEAM')),title(t('تخصصات مختلفة، وخطة واحدة|Many disciplines, one plan')),p(t('لو محتاج تعويض سن مع تعديل العضة، ترتيب الخطوات مهم. طبيب التقويم بيراجع المساحة، وطبيب الزراعة بيدرس مكان الزرعة، وطبيب التركيبات بيخطط لشكل التاج وتلامسه مع باقي الأسنان.|When a missing tooth and bite alignment overlap, the sequence matters. Orthodontics reviews space, implant dentistry assesses placement, and restorative dentistry plans the crown and its contacts.')),p(t('في الاستشارة بنسمع أولوياتك ونوضح مين مسؤول عن كل مرحلة وإمتى تحتاج متابعة.|Your consultation covers your priorities, who handles each stage and when to return.')),book())),
h(Technology),h(Clinic),h(Safety),h(Reviews),h(Costs),h(Library),h('section',{id:'faq'},tag('FAQ'),title(t('قبل ما تحجز|Before you book')),...[[s[17],s[18]],[s[19],s[20]],[t('التكلفة بتتحدد إزاي؟|How is cost determined?'),t('حسب الفحص وعدد الأسنان والخامات ومراحل العلاج. اطلب تفصيل تكلفة كل مرحلة في الاستشارة.|Cost varies with the examination, teeth involved, materials and stages. Ask for an itemised estimate at your consultation.')],[t('فين المركز؟|Where are you located?'),t('التجمع الخامس، القاهرة. تواصل معانا لتأكيد الموعد واستلام موقع العيادة بالتفصيل.|Fifth Settlement, Cairo. Contact us for appointment confirmation and exact directions.')]].map(([q,r])=>h('details',{key:q},h('summary',null,q),p(r)))),
h(Visit),h(Form),h(Footer))
}
ReactDOM.createRoot(document.getElementById('root')).render(h(entries[route]?Page:App))




if(typeof window!=='undefined'){
 const canonical=document.querySelector('link[rel=canonical]')
 const share=new URL(canonical.href)
 if(['article','case','doctor'].includes(route))share.searchParams.set('id',String(pickId('id',route==='case'?9:4)))
 document.querySelectorAll('link[hreflang]').forEach((el:any)=>{const target=new URL(share);if(el.hreflang==='en')target.searchParams.set('lang','en');el.href=target.href})
 if(en){
  share.searchParams.set('lang','en')
  const desc=t(entries[route]||data[Math.max(idx,0)][1])+' · Aurelis Dental Implant Center, Fifth Settlement, Cairo. 01097000192'
  document.querySelector('meta[name=description]').content=desc
  document.querySelector('meta[property="og:description"]').content=desc
  document.querySelector('meta[property="og:title"]').content=desc.split(' · ')[0]
 }
 canonical.href=share.href
 document.addEventListener('click',event=>{
  const link=(event.target as Element).closest('a')
  if(!link)return
  const category=link.href.startsWith('tel:')?'call':link.href.startsWith('https://wa.me/')?'whatsapp':link.hash==='#book'?'booking':null
  if(category)try{const key='aurelis:'+category;sessionStorage.setItem(key,String(Number(sessionStorage.getItem(key)||0)+1))}catch{}
 })
}
if(typeof window!=='undefined'&&route==='index'&&location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView())
