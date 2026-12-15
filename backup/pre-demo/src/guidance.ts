const guide=guides[Math.max(idx,0)]
function Why(){
 return h('section',{id:'why',className:'split explanation'},div('',tag(t('سبب الزيارة|YOUR REASON FOR VISITING')),title(t(guide[0])),p(t(guide[1])),a('#options',t('قارن الخيارات ↓|Compare options ↓'),'under')),img(idx===3?'s2.webp':idx===1?'s0.webp':idx===2?'s1.webp':'s3.webp',s[1]))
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
 n<0?null:div('sample',img('case'+n+'-1.webp',t(cases[n])),tag(t('محاكاة بالذكاء الاصطناعي|AI illustration'))))
}
function Follow(){
 return h('section',{id:'follow',className:'split'},div('',tag(t('المتابعة|AFTERCARE')),title(t(guide[6]))),div('',p(t(guide[7])),a(call,t('اتصل بالمركز  01097000192|Call  01097000192'),'under')))
}

