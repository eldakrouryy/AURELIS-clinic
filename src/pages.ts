let info:Promise<any>
function Published({field,link=false}){
 const [content,set]=React.useState('')
 React.useEffect(()=>{
  info??=location.protocol==='file:'?Promise.resolve(window['demoInfo']||{}):fetch('clinic.json',{cache:'no-store'}).then(r=>r.ok?r.json():{}).catch(()=>({}))
  info.then(x=>set(x[field+(link?'':en?'En':'Ar')]||''))
 },[field])
 if(!content)return null
 return link?(/^https:\/\//.test(content)?a(content,t(field==='tour'?'جولة داخل المركز ↗|Clinic tour ↗':field==='map'?'موقع المركز ↗|Directions ↗':'تقييمات جوجل ↗|Google reviews ↗'),'under'):null):p(content)
}
const policies={
 privacy:['نموذج عرض فقط. استخدم بيانات تجريبية. الحجز محلي ولا يرسل بياناتك لأي جهة. عدّادات الضغطات داخل التبويب فقط.|Demo only. Use sample data. Booking is simulated locally and sends no personal data. Click counts stay in this tab.'],
 terms:['كل الأسماء والصور والأسعار والمواعيد والتقييمات افتراضية. لا يترتب على تجربة الحجز أي التزام.|All names, images, prices, schedules and reviews are fictional. Demo bookings create no obligation.'],
 medical:['المعلومات للتوعية ولا تغني عن فحص طبيب الأسنان. الصور التوضيحية مولدة بالذكاء الاصطناعي ولا تضمن نتيجة محددة. في الطوارئ توجّه للرعاية العاجلة ولا تنتظر رد الموقع.|This educational material cannot replace a dental examination. AI illustrations do not guarantee results. In an emergency seek urgent care rather than awaiting a website reply.'],
 '404':['الرابط غير متاح. ارجع للرئيسية لاختيار الخدمة.|This link is unavailable. Return home to find a service.']}
const observations=['المثال بيقارن فراغ أمامي بشكله بعد التعويض.|Compare an anterior gap with a simulated replacement.','لاحظ تداخل الحواف، ثم انتظامها في الصورة الثانية.|Notice the overlapping edges and their alignment in the second image.','قارن طول الحافة المكسورة بالسن المجاور.|Compare the chipped edge with the neighbouring tooth.','قارن درجة اللون في الصورتين.|Compare the shade across both images.','ركّز على المسافة بين القاطعين.|Look at the gap between the central incisors.','لاحظ الفراغ الجانبي في صف الأسنان.|Look at the side gap in the dental arch.','قارن اتجاه سطح السن الأمامي.|Compare the angle of the front tooth.','تابع خط الحواف أثناء الابتسام.|Follow the line of the incisal edges.','قارن عرض الأسنان الجانبية.|Compare the width of the lateral teeth.','لاحظ درجة لون السن بالنسبة لجيرانه.|Compare tooth colour with adjacent teeth.']
function Page(){
 const i=pickId('id',route==='case'?9:4),g=guides[i],d=data[i]
 const heading=route==='case'?cases[i]:route==='article'?g[0]:route==='doctor'?profiles[i][0]:entries[route]
 document.title=t(heading)+' • AURELIS'
 let body
 switch(route){
 case 'gallery':body=h(Gallery);break
 case 'case':body=h('section',null,p(t('محاكاة تعليمية بالذكاء الاصطناعي وليست حالة من المركز. حرّك الفاصل للمقارنة.|AI illustration, not a clinic patient. Drag to compare.')),h(Slider,{id:i}),h(CaseInfo,{i}),p(t(observations[i])),a(url(data[caseServices[i]][0]),t(data[caseServices[i]][1]),'btn'),linkPage('gallery'));break
 case 'doctors':body=h(Team);break
 case 'doctor':body=h(Profile,{i});break
 case 'technology':body=h(React.Fragment,null,h(Anatomy),h(Steps),h(Safety));break
 case 'clinic':body=h(React.Fragment,null,h(Tour),h(Clinic),h(Published,{field:'tour',link:true}),h(Safety));break
 case 'blog':body=h(Library);break
 case 'article':body=h('section',null,p(t(g[1])),title(t(g[2])),...g[3].map(([q,r])=>div('',el('h3','',t(q)),p(t(r)))),title(t(g[4])),p(t(g[5])),title(t(g[6])),p(t(g[7])),a(url(d[0]),t(d[1]),'btn'),linkPage('blog'));break
 case 'contact':body=h(Clinic);break
 case 'booking':body=h(Costs);break
 case 'about':body=h(React.Fragment,null,h(Why),h(Options),h(Team),h(Stories),h(Voices),h(Tour),h(Clinic));break
 default:body=h('section',null,p(t((policies[route]||policies['404'])[0])),a(url('index'),t('الرئيسية|Home'),'btn'))
 }
 return h(React.Fragment,null,h(DemoNote),h(Header),h('main',null,div('pageTop',tag('AURELIS'),el('h1','',t(heading))),body,!policies[route]?h(Form):null),h(Footer))
}






