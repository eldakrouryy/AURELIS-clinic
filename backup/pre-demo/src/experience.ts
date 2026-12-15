type Pair = `${string}|${string}`
const requested=location.pathname.split('/').pop().split('.')[0]||'index'
const params=new URLSearchParams(location.search)
const pickId=(key:string,max:number)=>Math.max(0,Math.min(max,Math.trunc(Number(params.get(key))||0)))
const detailsUrl=(page:string,key:string,id:number)=>url(page)+(en?'&':'?')+key+'='+id
const caseServices=[0,1,2,4,1,0,1,4,4,4]
const entries:Record<string,Pair>={
 about:'عن أوريليس|About Aurelis',doctors:'الفريق الطبي|Our doctors',doctor:'التخصص الطبي|Specialist profile',gallery:'معرض الابتسامات|Smile gallery',case:'تفاصيل المثال|Smile study',technology:'تخطيط العلاج|Treatment technology',clinic:'زيارة المركز|Inside Aurelis',blog:'دليل المريض|Patient library',article:'مقال طبي|Patient guide',contact:'تواصل معنا|Contact',booking:'طلب موعد|Appointment request',privacy:'الخصوصية|Privacy',terms:'شروط الاستخدام|Terms',medical:'تنبيه طبي|Medical disclaimer','404':'الصفحة غير موجودة|Page not found'}
const route=Object.hasOwn(entries,requested)||requested==='index'||data.some(d=>d[0]===requested)?requested:'404'
const blocks=(id,eyebrow,name,...body)=>h('section',{id},tag(t(eyebrow)),title(t(name)),...body)
const linkPage=(key)=>a(url(key),t(entries[key]),'under')
function Anatomy(){
 const [part,change]=React.useState(0)
 const pieces=[
 ['التاج|Crown','الجزء الظاهر من السن. بنختار لونه وطوله وشكل سطحه عشان ينسجم مع الابتسامة والعضة.|The visible tooth. Its shade, length and contours are planned around your smile and bite.'],
 ['الدعامة|Abutment','الوصلة بين التاج وجسم الزرعة. تصميمها يراعي مكان خروج التاج من اللثة.|The connector between crown and implant. Its shape helps define how the crown emerges from the gum.'],
 ['جسم الزرعة|Implant body','الجزء المثبّت داخل عظم الفك. مكانه بيتحدد بعد مراجعة العظم والأسنان المجاورة.|The part placed in the jaw. Its position is planned in relation to bone and neighbouring teeth.']]
 return h('section',{id:'anatomy',className:'split'},
 div('specimen',img('tooth.webp',s[1]),...pieces.map(([x],i)=>h('button',{key:i,style:{top:[23,44,72][i]+'%'},'aria-label':t(x),'aria-pressed':part===i,onClick:()=>change(i)},num(i)))),
 div('',tag(t('دليل تفاعلي|INTERACTIVE GUIDE')),title(t('السنّ من جوّه|Inside an implant')),div('tabs',...pieces.map(([x],i)=>h('button',{key:i,'aria-pressed':part===i,onClick:()=>change(i)},t(x)))),h('p',{'aria-live':'polite'},t(pieces[part][1])),a(url('implants'),t('دليل زراعة الأسنان ↗|Implant guide ↗'),'under')))
}
function Slider({id}){
 const [split,adjust]=React.useState(48)
 return div('wipe',img('case'+id+'-1.webp',t('بعد|After')),h('div',{className:'over',style:{clipPath:'inset(0 '+(100-split)+'% 0 0)'}},img('case'+id+'-0.webp',t('قبل|Before'))),h('span',{style:{left:split+'%'}},'↔'),h('input',{type:'range',min:0,max:100,value:split,'aria-label':t('نسبة ظهور صورة قبل|Before image percentage'),onChange:e=>adjust(+e.target.value)}))
}
function Trust(){
 return h('section',{id:'shortcuts'},...[[url('doctors'),'الفريق الطبي|Clinical team'],['#anatomy','مكوّنات الزرعة|Implant guide'],['#cost','تكلفة العلاج|Treatment costs'],[url('clinic'),'التجمع الخامس|New Cairo']].map(([href,x])=>a(href,t(x)+' ↗')))
}
function Stories(){
 return blocks('stories','دراسات توضيحية|ILLUSTRATED EXAMPLES','إيه اللي اتغيّر؟|What changed?',p(t('الأمثلة مولّدة للتوضيح ولا تعرض نتائج مرضى حقيقيين.|AI illustrations, not actual patient outcomes.')),div('cards',...[0,1,3].map(i=>a(detailsUrl('case','id',i),div('',img('case'+i+'-1.webp'),el('h3','',t(cases[i])+' ↗'))))))
}
function Safety(){
 return blocks('safety','قبل أي إجراء|BEFORE TREATMENT','أسئلة عن السلامة والتعقيم|Ask about safety',div('cards',...[
 ['التاريخ الصحي|Health history','حضّر أسماء أدويتك والحساسيات وأي تقارير حديثة لمناقشتها مع الطبيب في العيادة.|Bring medication names, allergies and recent reports for a private discussion with your clinician.'],
 ['تجهيز الأدوات|Instrument preparation','اسأل عن تعقيم الأدوات بين الزيارات وإزاي بيتأكد الفريق من سلامة العبوات.|Ask how instruments are sterilised between visits and how packs are checked.'],
 ['بعد الإجراء|After your visit','اطلب تعليمات مكتوبة ووسيلة تواصل لو ظهرت أعراض محتاجة مراجعة.|Ask for written instructions and a contact for concerns after treatment.']].map(([x,y])=>el('article','',el('h3','',t(x)),p(t(y))))))
}
function Costs(){
 const [selected,select]=React.useState(Math.max(idx,0))
 const rows=[
 'اسأل عن سعر الأشعة والزرعة والدعامة والتاج، وهل التكلفة تشمل التركيبة المؤقتة والمتابعة.|Ask about imaging, implant body, abutment, crown, temporary teeth and follow-up.',
 'قارن سعر الجهاز وزيارات الضبط والمثبّت بعد انتهاء العلاج.|Compare appliance costs, adjustments and retainers.',
 'عدد أسطح السن وحجم الترميم والخامة عوامل بتغيّر التكلفة.|Ask about surfaces involved, material and restoration size.',
 'افصل تكلفة الكشف والأشعة عن الإجراء اللي هيتحدد بعد التشخيص.|Ask separately about consultation, imaging and treatment after diagnosis.',
 'اطلب تكلفة كل سن والبدائل المتاحة وأي صيانة متوقعة.|Request a per-tooth estimate, alternatives and future maintenance.']
 return h('section',{id:'cost',className:'split'},div('',tag(t('التكلفة والدفع|COSTS & PAYMENT')),title(t('إيه اللي داخل في السعر؟|What does the quote include?')),p(t('التكلفة النهائية بعد الفحص. اتصل بالمركز لمعرفة رسوم الزيارة وطرق الدفع المتاحة.|Your estimate follows an examination. Call to confirm visit fees and available payment methods.'))),div('paper',h('select',{'aria-label':t('اختر الخدمة|Choose service'),value:selected,onChange:e=>select(+e.target.value)},...data.map((d,k)=>h('option',{value:k,key:k},t(d[1])))),p(t(rows[selected])),a(call,'01097000192','phone')))
}
function Library(){
 return blocks('library','اقرأ قبل الزيارة|PATIENT LIBRARY','أسئلة تستحق وقتك|Questions worth asking',div('cards',...guides.map((g,i)=>a(detailsUrl('article','id',i),el('article','',tag(t(data[i][1])),el('h3','',t(g[0])+' ↗'))))))
}
function Clinic(){
 return h('section',{id:'clinic',className:'split'},div('',tag(t('القاهرة  /  التجمع الخامس|CAIRO  /  FIFTH SETTLEMENT')),title(t('قبل ما تتحرك|Before you travel')),p(t('اتصل للتأكد من موعدك واطلب اللوكيشن الدقيق وتعليمات الوصول. لو محتاج مساعدة في الدخول، بلّغ الفريق قبل الزيارة.|Confirm your appointment, request a location pin and ask about access before setting out.')),a(call,'01097000192','phone')),div('',el('h3','',t('حضّر معاك|Bring along')),p(t('أشعة سابقة إن وُجدت، وقائمة بالأسئلة اللي عايز تخرج بإجابة عنها.|Any previous imaging and a list of questions you want answered.')),h(Published,{field:'address'}),h(Published,{field:'hours'}),h(Published,{field:'map',link:true}),book()))
}
function Technology(){
 return blocks('planning','من الفحص إلى الخطة|EXAMINATION & PLANNING','إزاي نفهم خطة العلاج؟|Understanding a treatment plan',p(t('اطلب من الطبيب يشرح لك على الأشعة أو الصور مكان المشكلة، وإيه اللي هيتغيّر مع كل بديل. نوع التصوير المطلوب بيتحدد حسب الفحص.|Ask your dentist to point out the area of concern on images and explain how each option changes the plan. Imaging depends on the examination.')),h(Published,{field:'technology'}),linkPage('technology'))
}
function Reviews(){
 return blocks('reviews','اختيار الطبيب|CHOOSING YOUR CLINIC','قبل ما تعتمد على تقييم|Reading patient reviews',p(t('دور على تجربة قريبة من احتياجك. راجع وضوح خطة العلاج وتفاصيل المتابعة، واسأل الطبيب عن حدود النتيجة المتوقعة لحالتك.|Look for experiences relevant to your needs, including how the plan was explained and what follow-up involved. Discuss your own expectations with the dentist.')),h(Published,{field:'reviews',link:true}),linkPage('doctors'))
}
function Footer(){
 return el('footer','',div('',a(url('index'),'A U R E L I S'),p(t('مركز زراعة الأسنان  ·  التجمع الخامس|Dental Implant Center · New Cairo')),a(call,'01097000192')),div('',...data.map(d=>a(url(d[0]),t(d[1])))),div('',...['about','doctors','gallery','technology','clinic','blog'].map(linkPage)),div('',...['booking','contact','privacy','terms','medical'].map(linkPage),a('#',t('للأعلى ↑|Top ↑'))))
}


