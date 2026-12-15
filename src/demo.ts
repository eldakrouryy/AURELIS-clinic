const profiles=[["د. سليم مراد|Dr Salim Mourad","استشاري زراعة وتركيبات الأسنان|Implant & restorative consultant","١٨ سنة خبرة · دكتوراه التركيبات الثابتة|18 years · Doctorate in fixed prosthodontics","السبت والإثنين والأربعاء|Saturday, Monday & Wednesday","تخطيط الزرعة من مكان التاج النهائي، مع اهتمام خاص بتناسق الأسنان الأمامية ودعم المضغ.|Plans implant position around the final crown, with a focus on front-tooth aesthetics and chewing support."],["د. ليلى نادر|Dr Laila Nader","أخصائية تقويم الأسنان|Orthodontist","١٢ سنة خبرة · ماجستير تقويم الأسنان|12 years · MSc Orthodontics","الأحد والثلاثاء|Sunday & Tuesday","تعمل مع البالغين على ترتيب الأسنان وتحسين العضة باستخدام التقويم الثابت والقوالب الشفافة.|Works with adults on alignment and bite using fixed braces and clear aligners."],["د. ياسين رامي|Dr Yassin Ramy","أخصائي العلاج التحفظي|Restorative dentist","٩ سنوات خبرة · ماجستير العلاج التحفظي|9 years · MSc Restorative Dentistry","السبت والثلاثاء والخميس|Saturday, Tuesday & Thursday","يركّز على ترميم الحواف المكسورة واختيار لون الحشو بما يناسب شفافية السن الطبيعية.|Focuses on chipped edges and matching restoration colour to natural translucency."],["د. هالة عادل|Dr Hala Adel","استشارية علاج الجذور|Endodontic consultant","١٥ سنة خبرة · دكتوراه علاج الجذور|15 years · Doctorate in Endodontics","الأحد والإثنين والخميس|Sunday, Monday & Thursday","تبدأ بتحديد مصدر الألم، ثم تشرح خيارات الحفاظ على السن وخطوات العلاج والمتابعة.|Identifies the source of pain and explains tooth preservation, treatment and follow-up."],["د. نور عزمي|Dr Nour Azmy","أخصائية تجميل الأسنان|Cosmetic dentist","١٠ سنوات خبرة · ماجستير التركيبات الثابتة|10 years · MSc Fixed Prosthodontics","الإثنين والأربعاء والخميس|Monday, Wednesday & Thursday","تهتم بتناسق الحواف ودرجات اللون مع حركة الشفاه في الكلام والابتسامة.|Considers tooth contours and shade alongside lip movement when speaking and smiling."]]
const staffPic=i=>'proto'+i+'.webp'
const demoLabel='نموذج عرض · بيانات وصور افتراضية|Concept site · Fictional profiles and imagery'
const rooms=[
 ['الاستقبال|Reception','عند وصولك، يراجع منسّق الزيارة الموعد والتخصص معك.|Your visit coordinator checks the appointment and specialty with you.'],
 ['غرفة العلاج|Treatment suite','مساحة خاصة للفحص ومناقشة الخطة مع الطبيب.|A private space for examination and discussing your plan.'],
 ['منطقة التعقيم|Sterilisation area','مساحة مخصصة لتجهيز الأدوات وتغليفها بين الزيارات.|A dedicated space for instrument preparation and packaging between visits.'],
 ['استراحة الزوار|Guest lounge','استراحة هادئة لك ولمن يرافقك قبل الموعد.|A quiet area for you and your companion before the visit.']]
const experiences=[
 ['ندى م. · ٣٨ سنة|Nada M. · 38','كنت فاكرة إن الحل الوحيد لفراغ السن هو الزراعة. أكتر حاجة ريّحتني إن الدكتور شرح لي البدائل واحدة واحدة قبل ما أختار.|I thought an implant was my only option. What helped most was hearing the alternatives one by one before deciding.',0],
 ['عمر ف. · ٤٢ سنة|Omar F. · 42','كنت قلقان التقويم يبان في اجتماعات الشغل. جرّبنا شكل القالب وناقشنا مواعيد المتابعة قبل البداية.|I worried about braces showing during meetings. We looked at a sample tray and talked through follow-up visits first.',1],
 ['ريم س. · ٣٤ سنة|Reem S. · 34','كان يهمني أصلح طرف السن من غير ما يتغير شكل ضحكتي. شوفنا درجة اللون في ضوء النهار قبل ما نقرر.|I wanted the chipped edge repaired without changing my smile. We checked the shade in daylight before deciding.',2],
 ['كريم ع. · ٤٦ سنة|Karim A. · 46','وقت الكشف عرفت أشرح إمتى الوجع بيزيد. خرجت فاهم الخطوة الجاية وإمتى أرجع للمتابعة.|I could explain when the pain got worse. I left knowing what came next and when to return.',3],
 ['مريم ن. · ٣٦ سنة|Mariam N. · 36','كنت عايزة لون طبيعي، وفرق معايا إننا قارنا درجات مختلفة جنب أسناني.|I wanted a natural look. Comparing shades against my own teeth made the choice easier.',4]]
const studies=[
 ['فراغ ظاهر وقت الكلام|A visible gap when speaking','تخطيط تاج أمامي متناسق مع السن المقابل|Matching a front crown to its neighbour','٤ أشهر|4 months'],
 ['تداخل في الأسنان الأمامية|Overlapping front teeth','تقويم تدريجي مع مرحلة تثبيت|Gradual alignment followed by retention','١٤ شهرًا|14 months'],
 ['كسر في طرف السن|A chipped edge','ترميم موضعي بالكومبوزيت|Local composite repair','زيارة واحدة|1 visit'],
 ['تفاوت درجات اللون|Uneven shade','تبييض تحت إشراف الطبيب|Clinician-supervised whitening','زيارتان|2 visits'],
 ['فراغ بين القاطعين|A central gap','تقويم لتوزيع المسافات ثم التثبيت|Spacing correction and retention','٩ أشهر|9 months'],
 ['ضاحك مفقود|Missing premolar','تخطيط زرعة ومراجعة العضة عند تركيب التاج|Implant planning and crown bite check','٥ أشهر|5 months'],
 ['التفاف سن أمامي|Rotated front tooth','تصحيح موضع السن بالتقويم|Orthodontic realignment','١١ شهرًا|11 months'],
 ['تباين أطوال الحواف|Uneven edges','تشكيل الحواف بالبوندنج|Edge bonding','زيارتان|2 visits'],
 ['صغر القواطع الجانبية|Small lateral incisors','إعادة بناء الشكل بمادة بلون الأسنان|Tooth-coloured contouring','زيارتان|2 visits'],
 ['اختلاف لون سن أمامي|One darker tooth','تقييم سبب التصبغ وتنسيق اللون|Assessing discolouration and matching shade','٣ زيارات|3 visits']]
function Team(){
 return blocks('team','فريق أوريليس  /  شخصيات افتراضية|OUR CLINICIANS  /  FICTIONAL PROFILES','تعرّف على طبيبك|Meet your dentist',h(Published,{field:'team'}),
 div('portraits',...profiles.map((r,i)=>a(detailsUrl('doctor','id',i),div('profile',img(staffPic(i),t(r[0])),el('h3','',t(r[0])),tag(t(r[1])),el('span','',t('الملف والمواعيد ↗|Profile & hours ↗')))))))
}
function Profile({i}){
 const r=profiles[i]
 return h('section',{className:'split bio'},img(staffPic(i),t(r[0])),div('',tag(t(r[1])),title(t('عن الطبيب|Clinical background')),p(t(r[2])),h(Published,{field:'doctor'+i}),el('h3','',t('أيام العيادة|Clinic days')),p(t(r[3])),a('#book',t('جرّب الحجز مع الطبيب|Try booking this dentist'),'btn'),a(url(data[i][0]),t(data[i][1]),'under')))
}
function Tour(){
 const [current,set]=React.useState(0)
 return h('section',{id:'tour',className:'split tour'},div('',tag(t('جولة افتراضية  /  صور مولّدة|VIRTUAL VISIT  /  AI IMAGES')),title(t('داخل أوريليس|Inside Aurelis')),
 ...rooms.map(([name],i)=>h('button',{key:i,'aria-pressed':i===current,onClick:()=>set(i)},el('b','',num(i)),t(name),el('span','',i===current?'●':'○'))),
 h('p',{'aria-live':'polite'},t(rooms[current][1]))),
 h('figure',{key:current},img(staffPic(5+current),t(rooms[current][0]))))
}
function Voices(){
 const [k,choose]=React.useState(Math.max(idx,0)),v=experiences[k]
 return h('section',{className:'voices',id:'reviews'},tag(t('تجارب مكتوبة للديمو · ليست تقييمات حقيقية|FICTIONAL REVIEWS FOR THIS DEMO')),title(t('الزيارة بعيون المريض|In their own words')),
 h('blockquote',{key:k,'aria-live':'polite'},'“'+t(v[1])+'”'),el('strong','',t(v[0])+' · '+t(data[v[2]][1])),div('tabs',...experiences.map((r,i)=>h('button',{key:i,onClick:()=>choose(i),'aria-pressed':k===i},num(i)))),h(Published,{field:'reviews',link:true}))
}
function CaseInfo({i}){
 const row=studies[i],j=caseServices[i]
 return div('caseInfo',...['سبب الزيارة|Concern','الخطة الافتراضية|Illustrative plan','مدة المثال فقط|Example duration'].map((x,k)=>div('',tag(t(x)),p(t(row[k])))),div('',tag(t('الطبيب الافتراضي|Demo dentist')),a(detailsUrl('doctor','id',j),t(profiles[j][0])+' ↗')))
}
function DemoNote(){return div('demoNotice',t(demoLabel))}
function Estimate({selected}){
 const fee=[18500,32000,1550,700,4500][selected]||700
 return div('estimate',tag(t('سعر تجريبي للعرض فقط|SAMPLE PRICE FOR DEMO ONLY')),el('strong','',fee.toLocaleString(en?'en-US':'ar-EG')+t(' جنيه| EGP')),p(t(['للزرعة والتاج في المثال|Implant and crown example','لخطة تقويم ثابت في المثال|Fixed braces example','لترميم سن واحد في المثال|One filling example','للكشف فقط في المثال|Consultation only','لجلسة تبييض في المثال|Whitening session example'][selected])),tag(t('نقدًا أو بالبطاقة · تقسيط تجريبي على ٤ دفعات|Cash or card · Example four-part payment plan')))
}


