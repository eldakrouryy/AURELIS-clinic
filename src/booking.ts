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
 const defaultService=route==='doctor'||route==='article'?pickId('id',4):route==='case'?caseServices[pickId('id',9)]:Math.max(idx,0)
 const [doctor,chooseDoctor]=React.useState(defaultService),[done,finish]=React.useState(false)
 const days=[[6,1,3],[0,2],[6,2,4],[0,1,4],[1,3,4]]
 const [err,fail]=React.useState({}),[draft,review]=React.useState('')
 React.useEffect(()=>{const clear=()=>review("");document.addEventListener("questionchange",clear);return ()=>document.removeEventListener("questionchange",clear)},[])
 const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Africa/Cairo'})
 function prepare(e){
  e.preventDefault()
  const f=new FormData(e.target),errors={},name=f.get('name').trim(),phone=normalizePhone(f.get('mobile')),date=f.get('date')
  if(name.length<2)errors.name=t('اكتب اسمك بحرفين على الأقل.|Enter at least two characters.')
  if(!/^01[0125]\d{8}$/.test(phone))errors.mobile=t('اكتب رقم موبايل مصري من ١١ رقم يبدأ بـ 01.|Enter an Egyptian mobile number with 11 digits starting with 01.')
  if(date&&date<today())errors.date=t('اختار تاريخ اليوم أو يوم بعده.|Choose today or a future date.')
  if(date&&!errors.date&&!days[doctor].includes(new Date(date+'T12:00:00Z').getUTCDay())) errors.date=t('اختار يوم من المواعيد المتاحة أعلاه.|Choose one of the clinic days above.');fail(errors)
  if(Object.keys(errors).length){e.target.elements[Object.keys(errors)[0]].focus();return}
  const questions=f.getAll('question')
  review([t('أهلًا أوريليس، حابب أحجز استشارة.|Hello Aurelis, I would like to request a consultation.'),name,phone,f.get('service'),t(profiles[doctor][0]),f.get('time'),date||t('أقرب موعد متاح|First available appointment'),...questions].join('\n'))
 }
 const input=(name,label,props)=>h('label',null,t(label),h('input',{name,...props,'aria-invalid':!!err[name],'aria-describedby':err[name]?'err'+name:undefined}),err[name]?h('span',{id:'err'+name,role:'alert'},err[name]):null)
 return h('section',{id:'book',className:'split'},div('',tag(t('القاهرة  /  التجمع الخامس|CAIRO  /  FIFTH SETTLEMENT')),title(t('حدّد أول زيارة|Plan your first visit')),p(t('اعرض رحلة الحجز ببيانات تجريبية. لن يتم إرسال أي رسالة أو حجز موعد حقيقي.|Try the booking flow with sample details. No message will be sent and no real appointment will be made.')),
 a(call,'01097000192','phone'),p(t('السبت للخميس من ١٠ صباحًا إلى ٩ مساءً · التجمع الخامس.|Saturday to Thursday, 10 am to 9 pm · New Cairo.'))),
 div('paper',
 h('form',{id:'visitForm',onSubmit:prepare,noValidate:true,hidden:!!draft,onInput:()=>fail({})},
 input('name','الاسم|Name',{autoComplete:'name',maxLength:75,required:true}),
 input('mobile','رقم الموبايل|Mobile number',{type:'tel',autoComplete:'tel',placeholder:'01XXXXXXXXX',dir:'ltr',required:true}),
 h('label',null,t('الخدمة|Service'),h('select',{name:'service',value:t(data[doctor][1]),onChange:e=>chooseDoctor(e.target.selectedIndex)},...data.map(d=>h('option',{key:d[0]},t(d[1]))))),
 div('chosenDoctor',img(staffPic(doctor)),div('',el('strong','',t(profiles[doctor][0])),tag(t(profiles[doctor][3])))),
 h('label',null,t('فترة الزيارة|Time preference'),h('select',{name:'time'},...['صباحًا|Morning','بعد الظهر|Afternoon','مساءً|Evening'].map(x=>h('option',{key:x},t(x))))),
  input('date','التاريخ المفضّل (اختياري)|Preferred date (optional)',{type:'date',min:today()}),
 el('button','btn',t('مراجعة طلب الحجز|Review request'))),
 done?div('receipt',tag(t('محاكاة ناجحة|DEMO COMPLETE')),title(t('تمت تجربة الحجز|Booking preview complete')),p(t('لم يتم إرسال أي بيانات أو إنشاء موعد حقيقي.|No data was sent and no appointment was created.')),h('button',{className:'btn',onClick:()=>{finish(false);review('');document.getElementById('visitForm').reset();chooseDoctor(defaultService)}},t('تجربة جديدة|Start again'))):draft?h('div',{className:'review',role:'status'},el('h3','',t('راجع رسالتك|Review your message')),el('p','draft',draft),h('button',{className:'btn',onClick:()=>finish(true)},t('تأكيد تجريبي|Confirm demo')),h('button',{className:'under',onClick:()=>review('')},t('تعديل البيانات|Edit details'))):null))
}


