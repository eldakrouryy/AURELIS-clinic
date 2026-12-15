const h=React.createElement,el=(tag,c,...kids)=>h(tag,{className:c},...kids),div=(...x)=>el('div',...x),a=(href,label,c='')=>h('a',{href,className:c},label),img=(src,alt='',c='')=>h('img',{src,alt,className:c,loading:c==='heroimg'?'eager':'lazy'})
const en=new URLSearchParams(location.search).get('lang')==='en',t=x=>x.split('|')[+en],suffix=en?'?lang=en':'',url=id=>id+'.html'+suffix
const idx=data.findIndex(x=>location.pathname.endsWith('/'+x[0]+'.html')),home=idx<0,s=data[Math.max(idx,0)].map((x,i)=>i?t(x):x),title=x=>el('h2','',x),p=x=>el('p','',x),tag=x=>el('small','',x),book=()=>a('#book',t('احجز استشارتك  ↙|Book a consultation  ↘'),'btn'),num=i=>String(i+1).padStart(2,'0')
document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';document.title='AURELIS • '+(home?t('مركز زراعة الأسنان بالتجمع الخامس|Dental Implant Center · New Cairo'):s[1])
const call='tel:+201097000192'
const go=(id)=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
function Header(){
 const [open,set]=React.useState(false)
 React.useEffect(()=>{
  function close(e){if(e.key==='Escape'||e.type==='pointerdown'&&!e.target.closest('header'))set(false)}
  document.addEventListener('keydown',close);document.addEventListener('pointerdown',close)
  return ()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',close)}
 },[])
 return h('header',null,h('a',{className:'logo',href:url('index'),'aria-label':'Aurelis'}),
 h('nav',{id:'menu',className:open?'open':'',onClick:()=>set(false)},
 a(url('index'),t('الرئيسية|Home')),a(url('implants'),t('زراعة الأسنان|Implants')),a('#services',t('خدماتنا|Services')),a('#gallery',t('قبل وبعد|Before & after')),a('#team',t('الفريق الطبي|Team')),a('#faq',t('أسئلة شائعة|FAQ'))),
 div('tools',h('a',{className:'lang',href:en?'?lang=ar':'?lang=en',onClick:e=>{e.preventDefault();location.href=e.currentTarget.href+location.hash}},en?'عربي':'EN'),
 a('#book',t('احجز الآن|Book now'),'btn'),
 h('button',{'aria-expanded':open,'aria-controls':'menu','aria-label':t('القائمة|Menu'),onClick:()=>set(!open)},open?'×':'☰')))
}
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
    n.style.opacity=still?1:Math.max(.52,1-Math.abs(i-q))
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
 return div('story',div('stage',div('studio'),div('glow'),div('socket'),div('model',img('tooth.png',s[1],'heroimg')),div('plinth'),
 div('scene one',tag(t('مركز أوريليس لزراعة الأسنان   /   التجمع الخامس|AURELIS DENTAL IMPLANT CENTER  /  NEW CAIRO')),
 el('h1','',t('كُل براحتك|Enjoy every bite'),el('em','',t('وابتسم بثقة|Smile with confidence'))),
 p(t('زراعة أسنان تراعي طريقة مضغك وشكل ابتسامتك، بخطة يضعها فريق طبي متكامل في القاهرة.|Dental implants planned around your bite and the shape of your smile by a multidisciplinary team in Cairo.')),
 div('actions',book(),a('#services',t('كل الخدمات ↓|All services ↓'),'under'))),
 div('scene two',tag(t('راحة المضغ|CHEWING COMFORT')),title(t('وحشتك أكلة معينة؟|What food do you miss?')),p(t('لو بتاكل على ناحية واحدة بعد فقدان ضرس، احكي لنا إيه اللي اتغيّر. بنراجع العضة ونناقش معاك اختيارات التعويض.|If you chew on one side after losing a tooth, tell us what changed. We check your bite and talk through replacement options.')),a('#steps',t('شوف مراحل الزراعة ↓|See the process ↓'),'under')),
 div('scene three',title(t('ابتسامة تناسب ملامحك|A smile that fits your face')),p(t('لون التاج وشكله وخط اللثة تفاصيل بنختارها معاك.|We plan crown shape, shade and gum line with you.')),a('#gallery',t('استكشف صور قبل وبعد ↓|Explore before and after ↓'),'under')),
 div('chapters',...[0,1,2].map(i=>h('button',{key:i,'aria-current':active===i?'step':undefined,onClick:()=>jump(i)},num(i),el('span','',t(['الزراعة|Implants','المضغ|Comfort','الابتسامة|Smile'][i]))))),
 h('button',{className:'skip',onClick:()=>go('services')},t('تخطَّ العرض  ↓|Skip story  ↓'))))
}
const cases=['تعويض سن أمامي|Front tooth replacement','تزاحم الأسنان|Crowding','ترميم حافة السن|Edge repair','درجة اللون|Shade change','فراغ أمامي|Central gap','تعويض ضاحك|Premolar replacement','دوران الأسنان|Rotation','تناسق الحواف|Edge alignment','حجم الأسنان الجانبية|Lateral proportions','توحيد اللون|Shade matching']
function Gallery(){
 const [i,set]=React.useState([0,1,2,5,3][idx]||0),[mode,view]=React.useState('both')
 const label=t(cases[i]), control=(x,f,c='')=>h('button',{onClick:f,className:c},x)
 function choose(n){set((n+10)%10)}
 return h('section',{id:'gallery'},tag(t('قبل وبعد  /  ١٠ أمثلة|BEFORE & AFTER  /  10 STUDIES')),
 title(t('تفاصيل الابتسامة|A closer look')),p(t('أمثلة توضيحية مولّدة بالذكاء الاصطناعي. لا تمثّل مرضى المركز أو نتيجة مضمونة.|AI-generated illustrations. These are not clinic patients or promised outcomes.')),
 div('compareModes',...['both','before','after'].map((id,k)=>h('button',{key:id,'aria-pressed':mode===id,onClick:()=>view(id)},t(['مقارنة|Compare','قبل فقط|Before','بعد فقط|After'][k])))),
 div('frames '+mode,...[0,1].filter(n=>mode==='both'||mode===(n?'after':'before')).map(n=>h('figure',{key:i+'-'+n},img('case'+i+'-'+n+'.jpg',label),el('figcaption','',n?t('بعد|After'):t('قبل|Before'))))),
 div('switch',control(t('→ السابق|← Previous'),()=>choose(i-1)),h('strong',{'aria-live':'polite'},num(i)+' / '+label),control(t('التالي ←|Next →'),()=>choose(i+1))),
 div('rail',...cases.map((x,k)=>h('button',{key:k,onClick:()=>choose(k),'aria-label':t(x),'aria-pressed':i===k},img('case'+k+'-1.jpg'),num(k)))),
 a(url(data[[0,1,2,4,1,0,1,4,4,4][i]][0]),t('تعرّف على الخدمة المرتبطة بالمثال ↖|Explore the related service ↗'),'under'))
}
const concerns=[
'فقدت سن أو ضرس|I have a missing tooth',
'عندي تزاحم أو فراغات|My teeth overlap or have gaps',
'عندي كسر أو حشو قديم|I have a chip or old filling',
'عندي وجع في أسناني|I have tooth pain',
'عايز أغيّر شكل ابتسامتي|I want to change my smile']
const descriptions=[
'نقارن طرق تعويض السن بناءً على حالة اللثة والعظم ومكان الفراغ.|Explore ways to replace a tooth based on your gums, bone and the position of the gap.',
'نراجع ترتيب الأسنان والعضة، ونقارن التقويم الشفاف والثابت.|Review your bite and alignment, and compare clear aligners with fixed braces.',
'نفحص مكان التلف ونوضح إمتى ينفع إصلاح الحشو أو استبداله.|Find out what can be repaired and when a replacement might be needed.',
'بداية الزيارة هتكون عن توقيت الوجع وإيه اللي بيزوّده، ثم فحص المنطقة.|We start with when the pain occurs and what triggers it, followed by a focused examination.',
'نناقش درجة اللون وشكل الحواف والتناسق مع الشفاه قبل اختيار الإجراء.|Discuss shade, edges and proportions before deciding on a cosmetic option.']
function Services(){
 const [choice,pick]=React.useState(idx<0?0:idx)
 const d=data[choice]
 return h('section',{id:'services'},
 tag(t('تخصصات أوريليس  /  دليل الخدمات|AURELIS  /  SERVICE GUIDE')),title(t('إيه اللي جابك النهارده؟|What brings you here?')),
 div('finder',div('choices',...concerns.map((item,i)=>h('button',{key:i,'aria-pressed':i===choice,onClick:()=>pick(i)},el('span','',t(item)),el('span','',i===choice?'−':'+')))),
 h('article',{key:choice,className:'feature','aria-live':'polite'},img(choice?'s'+(choice-1)+'.jpg':'0.jpg'),div('caption',el('h3','',t(d[1])),p(t(descriptions[choice])),a(url(d[0]),t('استكشف الخدمة ↖|Explore service ↗'),'btn'),choice===3?a(call,t('اتصل بالمركز|Call us'),'under'):null))),
 div('directory',...data.map(d=>a(url(d[0]),t(d[1])))))
}
function Steps(){
 const [step,set]=React.useState(0)
 const pics=idx<=0?['s2.jpg','0.jpg','s3.jpg']:['s2.jpg','s'+(idx-1)+'.jpg','s4.jpg']
 return h('section',{id:'steps',className:'split'},
 div('',tag(t('رحلة العلاج|THE TREATMENT JOURNEY')),title(s[1]+t(' في ٣ مراحل| in three stages')),
 ...[0,1,2].map(i=>div('milestone',h('button',{onClick:()=>set(i),'aria-expanded':step===i,'aria-controls':'phase'+i},el('b','',num(i)),s[11+i*2],el('span','',i===step?'−':'+')),h('p',{id:'phase'+i,hidden:step!==i},s[12+2*i]))),book()),
 h('figure',{key:step,className:'processPhoto'},img(pics[step],s[11+step*2]),el('figcaption','',num(step)+' / 03')))
}
const topics=[
 ['هل الزراعة تناسبني؟|Could implants suit me?','إيه الفرق بين تعويض سن واحد وتعويض كذا سن في حالتي؟|How would treatment differ for one missing tooth or several in my case?','هل هحتاج تركيبة مؤقتة لحد تركيب التاج؟|Will I need a temporary tooth before my crown?'],
 ['إيه اللي يناسب يومي؟|What fits my routine?','كام مرة هحتاج أزور المركز لضبط التقويم؟|How often would I need adjustments?','إيه المطلوب مني بعد انتهاء التقويم؟|What follow-up will I need after alignment?'],
 ['إيه اختيارات الترميم؟|Which repairs can I consider?','هل أقدر أصلّح الحشو الموجود؟|Can my current filling be repaired?','إزاي هنتأكد إن ارتفاع الحشو مناسب؟|How will you check the bite after a filling?'],
 ['أوصف الوجع إزاي؟|How can I describe my pain?','إمتى بدأ الوجع؟ وهل بيستمر بعد الأكل أو الشرب؟|When did it start and does it persist after meals or drinks?','هل فيه علاج سابق في نفس المكان؟|Has this area been treated before?'],
 ['إيه التغيير اللي يهمني؟|What matters most to me?','هل هدفي لون مختلف ولا تعديل الحواف؟|Would I prefer a shade change or a different contour?','إزاي أحافظ على النتيجة بعد التجميل؟|What care will my preferred option need?']]
function Visit(){
 const list=topics[Math.max(idx,0)].map(t)
 const [selected,mark]=React.useState([])
 const items=[list[1],list[2],t('إيه تكلفة كل مرحلة وإيه اللي شاملها السعر؟|What does each stage cost and what is included?')]
 return h('section',{id:'visit',className:'split'},
 div('',tag(t('قبل الزيارة  /  قائمة شخصية|VISIT PLANNER')),title(list[0]),p(t('اختار الأسئلة اللي عايز تناقشها مع الطبيب. تقدر تاخد لقطة للشاشة أو تضيفها لطلب الحجز.|Choose questions to discuss with your dentist. Take a screenshot or include your selection in the booking request.'))),
 div('checklist',...items.map((x,i)=>h('label',{key:i},h('input',{type:'checkbox',value:x,name:'question',form:'visitForm',checked:selected.includes(i),onChange:()=>{document.dispatchEvent(new Event('questionchange'));mark(selected.includes(i)?selected.filter(n=>n!==i):[...selected,i])}}),x)),
 a('#book',selected.length?t('الحجز مع الأسئلة المختارة|Book with selected questions'):t('احجز استشارة|Book a consultation'),'under')))
}
function normalizePhone(value){
 return value.replace(/[٠-٩۰-۹]/g,x=>String(x.charCodeAt(0)&15)).replace(/[\s()-]/g,'').replace(/^(?:0020|\+20|20)0?/,'0')
}
function Form(){
 const [err,fail]=React.useState({}),[draft,review]=React.useState('')
 React.useEffect(()=>{const clear=()=>review("");document.addEventListener("questionchange",clear);return ()=>document.removeEventListener("questionchange",clear)},[])
 const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Africa/Cairo'})
 function prepare(e){
  e.preventDefault()
  const f=new FormData(e.target),errors={},name=f.get('name').trim(),phone=normalizePhone(f.get('mobile')),date=f.get('date')
  if(name.length<2)errors.name=t('اكتب اسمك بحرفين على الأقل.|Enter at least two characters.')
  if(!/^01[0125]\d{8}$/.test(phone))errors.mobile=t('اكتب رقم موبايل مصري من ١١ رقم يبدأ بـ 01.|Enter an Egyptian mobile number with 11 digits starting with 01.')
  if(date&&date<today())errors.date=t('اختار تاريخ اليوم أو يوم بعده.|Choose today or a future date.')
  fail(errors)
  if(Object.keys(errors).length){e.target.elements[Object.keys(errors)[0]].focus();return}
  const questions=f.getAll('question')
  review([t('أهلًا أوريليس، حابب أحجز استشارة.|Hello Aurelis, I would like to request a consultation.'),name,phone,f.get('service'),date||t('أقرب موعد متاح|First available appointment'),...questions].join('\n'))
 }
 const input=(name,label,props)=>h('label',null,t(label),h('input',{name,...props,'aria-invalid':!!err[name],'aria-describedby':err[name]?'err'+name:undefined}),err[name]?h('span',{id:'err'+name,role:'alert'},err[name]):null)
 return h('section',{id:'book',className:'split'},div('',tag(t('القاهرة  /  التجمع الخامس|CAIRO  /  FIFTH SETTLEMENT')),title(t('حدّد أول زيارة|Plan your first visit')),p(t('هنجهّز رسالة تراجعها بنفسك قبل ما تفتح واتساب. الموعد يتأكد بعد إرسال الرسالة ورد المركز.|Review your request before opening WhatsApp. Send the message and wait for the centre to confirm your visit.')),
 a(call,'01097000192','phone'),p(t('للاستفسار عن مواعيد العمل والعنوان التفصيلي، اتصل بالمركز.|Call for opening hours and exact directions.'))),
 div('paper',
 h('form',{id:'visitForm',onSubmit:prepare,noValidate:true,hidden:!!draft,onInput:()=>fail({})},
 input('name','الاسم|Name',{autoComplete:'name',maxLength:75,required:true}),
 input('mobile','رقم الموبايل|Mobile number',{type:'tel',autoComplete:'tel',placeholder:'01XXXXXXXXX',dir:'ltr',required:true}),
 h('label',null,t('الخدمة|Service'),h('select',{name:'service',defaultValue:s[1]},...data.map(d=>h('option',{key:d[0]},t(d[1]))),h('option',null,t('استشارة عامة|General consultation')))),
 input('date','التاريخ المفضّل (اختياري)|Preferred date (optional)',{type:'date',min:today()}),
 el('button','btn',t('مراجعة طلب الحجز|Review request'))),
 draft?h('div',{className:'review',role:'status'},el('h3','',t('راجع رسالتك|Review your message')),el('p','draft',draft),p(t('لم يتم الإرسال بعد. عند فتح واتساب ستنتقل هذه البيانات إليه.|Not sent yet. Opening WhatsApp shares these details with WhatsApp.')),h('a',{href:'https://wa.me/201097000192?text='+encodeURIComponent(draft),className:'btn',target:'_blank',rel:'noreferrer'},t('فتح واتساب ↗|Open WhatsApp ↗')),h('button',{className:'under',onClick:()=>review('')},t('تعديل البيانات|Edit details'))):null))
}
const guide=guides[Math.max(idx,0)]
function Why(){
 return h('section',{id:'why',className:'split explanation'},div('',tag(t('سبب الزيارة|YOUR REASON FOR VISITING')),title(t(guide[0])),p(t(guide[1])),a('#options',t('قارن الخيارات ↓|Compare options ↓'),'under')),img(idx===3?'s2.jpg':idx===1?'s0.jpg':idx===2?'s1.jpg':'s3.jpg',s[1]))
}
function Options(){
 return h('section',{id:'options'},tag(s[1]),title(t(guide[2])),
 div('optionsList',...guide[3].map(([label,copy],i)=>h('article',{key:i},el('b','',num(i)),el('h3','',t(label)),p(t(copy))))),
 p(t('الخيارات دي للتوعية. اسأل المركز عن المتاح، والطبيب عن الأنسب بعد الفحص.|These options are for information. Confirm availability with the centre and suitability with your dentist.')))
}
function Impact(){
 const n=guide[8]
 return h('section',{id:'impact',className:n<0?'urgent':'split'},
 div('',tag(t(n<0?'تنبيه مهم|Important':'النتيجة المتوقعة|WHAT MAY CHANGE')),title(t(guide[4])),p(t(guide[5])),n<0?null:a('#gallery',t('استعرض المقارنات ↓|Explore the gallery ↓'),'under')),
 n<0?null:div('sample',img('case'+n+'-1.jpg',t(cases[n])),tag(t('محاكاة بالذكاء الاصطناعي|AI illustration'))))
}
function Follow(){
 return h('section',{id:'follow',className:'split'},div('',tag(t('المتابعة|AFTERCARE')),title(t(guide[6]))),div('',p(t(guide[7])),a(call,t('اتصل بالمركز  01097000192|Call  01097000192'),'under')))
}
function App(){
const cards=(start)=>div('cards',...[0,1,2].map(i=>h('article',{key:i},el('b','',num(i)),el('h3','',s[start+i*2]),p(s[start+i*2+1]))))
return h(React.Fragment,null,h(Header),home?h(Story):div('intro split',div('',tag('AURELIS  /  '+t('التجمع الخامس|NEW CAIRO')),el('h1','',s[1],el('em','',s[2])),p(s[4]),div('actions',book(),a('#options',t('اعرف الأنواع ↓|Explore options ↓'),'under'))),img(idx?'s'+(idx-1)+'.jpg':'0.jpg',s[1],'heroimg')),
home?h(Services):el('section','needs',tag(s[1]),title(home?t('أكتر من مجرد تعويض سن|Beyond replacing a tooth'):t('إيه اللي حابب تغيّره؟|What brings you in?')),cards(5)),
h(Why),idx===3?h(Impact):null,h(Options),h(Steps),idx===3?null:h(Impact),
h(Gallery),h(Follow),!home?h(Services):null,h('section',{id:'team',className:'split'},div('',img('s4.jpg','','team'),el('small','',t('صورة توضيحية مولّدة|Illustrative AI image'))),div('',tag(t('فريق أوريليس الطبي|OUR CLINICAL TEAM')),title(t('تخصصات مختلفة، وخطة واحدة|Many disciplines, one plan')),p(t('لو محتاج تعويض سن مع تعديل العضة، ترتيب الخطوات مهم. طبيب التقويم بيراجع المساحة، وطبيب الزراعة بيدرس مكان الزرعة، وطبيب التركيبات بيخطط لشكل التاج وتلامسه مع باقي الأسنان.|When a missing tooth and bite alignment overlap, the sequence matters. Orthodontics reviews space, implant dentistry assesses placement, and restorative dentistry plans the crown and its contacts.')),p(t('في الاستشارة بنسمع أولوياتك ونوضح مين مسؤول عن كل مرحلة وإمتى تحتاج متابعة.|Your consultation covers your priorities, who handles each stage and when to return.')),book())),
h('section',{id:'faq'},tag('FAQ'),title(t('قبل ما تحجز|Before you book')),...[[s[17],s[18]],[s[19],s[20]],[t('التكلفة بتتحدد إزاي؟|How is cost determined?'),t('حسب الفحص وعدد الأسنان والخامات ومراحل العلاج. اطلب تفصيل تكلفة كل مرحلة في الاستشارة.|Cost varies with the examination, teeth involved, materials and stages. Ask for an itemised estimate at your consultation.')],[t('فين المركز؟|Where are you located?'),t('التجمع الخامس، القاهرة. تواصل معانا لتأكيد الموعد واستلام موقع العيادة بالتفصيل.|Fifth Settlement, Cairo. Contact us for appointment confirmation and exact directions.')]].map(([q,r])=>h('details',{key:q},h('summary',null,q),p(r)))),
h(Visit),h(Form),el('footer','',a(url('index'),'A U R E L I S'),a('tel:+201097000192','01097000192'),a('#',t('للأعلى ↑|Top ↑'))))
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App))



