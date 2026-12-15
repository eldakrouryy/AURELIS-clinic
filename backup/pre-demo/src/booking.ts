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

