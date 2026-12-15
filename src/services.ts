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
 h('article',{key:choice,className:'feature','aria-live':'polite'},img(choice?'s'+(choice-1)+'.webp':'upright.webp'),div('caption',el('h3','',t(d[1])),p(t(descriptions[choice])),a(url(d[0]),t('استكشف الخدمة ↖|Explore service ↗'),'btn'),choice===3?a(call,t('اتصل بالمركز|Call us'),'under'):null))),
 div('directory',...data.map(d=>a(url(d[0]),t(d[1])))))
}
function Steps(){
 const [step,set]=React.useState(0)
 const pics=idx<=0?['s2.webp','upright.webp','s3.webp']:['s2.webp','s'+(idx-1)+'.webp','s3.webp']
 return h('section',{id:'steps',className:'split'},
 div('',tag(t('رحلة العلاج|THE TREATMENT JOURNEY')),title(s[1]+t(' في ٣ مراحل| in three stages')),
 ...[0,1,2].map(i=>div('milestone',h('button',{onClick:()=>set(i),'aria-expanded':step===i,'aria-controls':'phase'+i},el('b','',num(i)),s[11+i*2],el('span','',i===step?'−':'+')),h('p',{id:'phase'+i,hidden:step!==i},s[12+2*i]))),book()),
 h('figure',{key:step,className:'processPhoto'},img(pics[step],s[11+step*2]),el('figcaption','',num(step)+' / 03')))
}

