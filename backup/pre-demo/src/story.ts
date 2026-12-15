const reduce='(prefers-reduced-motion:reduce),(max-height:510px)'
function Story(){
 const [active,change]=React.useState(0)
 React.useLayoutEffect(()=>{
  const stage=document.querySelector('.stage'), story=stage.parentNode, scenes=stage.querySelectorAll('.scene')
  let frame=0
  function move(){
   frame=0
   const still=matchMedia(reduce).matches
   const q=still?0:Math.max(0,Math.min(2,(stage.getBoundingClientRect().top-story.getBoundingClientRect().top)/Math.max(1,story.offsetHeight-stage.offsetHeight)*2))
   const ease=x=>x*x*(3-2*x),u=ease(Math.min(1,q)),v=ease(Math.max(0,q-1)),m=innerWidth<800
   const landing=ease(Math.max(0,(q-1.64)/.36))
   const values={x:(m?70-40*u+20*v:79-58*u+29*v)+'%',y:(m?69-5*v:46+1*u+13*v)+'%',r:(14-29*u+15*v)+'deg',z:1-.33*v,lift:landing,fade:u,final:v,progress:(q+1)/3}
   for(const [k,val] of Object.entries(values)) stage.style.setProperty('--'+k,val)
   const current=Math.round(q);stage.dataset.step=current
   scenes.forEach((n,i)=>{
    n.inert=!still&&i!==current
    n.style.visibility=n.inert?'hidden':'visible'
    n.style.opacity=still?1:Math.max(0,1-Math.abs(i-q)*2)
   })
   change(current)
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(move)}
  move();window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule)
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)}
 },[])
 function jump(i){
  const zone=document.querySelector('.story'), stage=zone.firstChild
  window.scrollTo({top:scrollY+zone.getBoundingClientRect().top-document.querySelector('header').offsetHeight+(zone.offsetHeight-stage.offsetHeight)*i/2,behavior:'smooth'})
 }
 return div('story',div('stage',div('studio'),div('glow'),div('socket'),div('model',img('tooth.webp',s[1],'heroimg')),div('plinth'),
 div('scene one',tag(t('مركز أوريليس لزراعة الأسنان   /   التجمع الخامس|AURELIS DENTAL IMPLANT CENTER  /  NEW CAIRO')),
 el('h1','',t('كُل براحتك|Enjoy every bite'),el('em','',t('وابتسم بثقة|Smile with confidence'))),
 p(t('زراعة أسنان تراعي طريقة مضغك وشكل ابتسامتك، بخطة يضعها فريق طبي متكامل في القاهرة.|Dental implants planned around your bite and the shape of your smile by a multidisciplinary team in Cairo.')),
 div('actions',book(),a('#services',t('كل الخدمات ↓|All services ↓'),'under'))),
 div('scene two',tag(t('راحة المضغ|CHEWING COMFORT')),title(t('وحشتك أكلة معينة؟|What food do you miss?')),p(t('لو بتاكل على ناحية واحدة بعد فقدان ضرس، احكي لنا إيه اللي اتغيّر. بنراجع العضة ونناقش معاك اختيارات التعويض.|If you chew on one side after losing a tooth, tell us what changed. We check your bite and talk through replacement options.')),a('#steps',t('شوف مراحل الزراعة ↓|See the process ↓'),'under')),
 div('scene three',title(t('ابتسامة تناسب ملامحك|A smile that fits your face')),p(t('لون التاج وشكله وخط اللثة تفاصيل بنختارها معاك.|We plan crown shape, shade and gum line with you.')),a('#gallery',t('استكشف صور قبل وبعد ↓|Explore before and after ↓'),'under')),
 div('chapters',...[0,1,2].map(i=>h('button',{key:i,'aria-current':active===i?'step':undefined,onClick:()=>jump(i)},num(i),el('span','',t(['الزراعة|Implants','المضغ|Comfort','الابتسامة|Smile'][i]))))),
 h('button',{className:'skip',onClick:()=>go('services')},t('تخطَّ العرض  ↓|Skip story  ↓'))))
}

