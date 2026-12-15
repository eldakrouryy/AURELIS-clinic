const cases=['تعويض سن أمامي|Front tooth replacement','تزاحم الأسنان|Crowding','ترميم حافة السن|Edge repair','درجة اللون|Shade change','فراغ أمامي|Central gap','تعويض ضاحك|Premolar replacement','دوران الأسنان|Rotation','تناسق الحواف|Edge alignment','حجم الأسنان الجانبية|Lateral proportions','توحيد اللون|Shade matching']
function Gallery(){
 const [i,set]=React.useState([0,1,2,5,3][idx]||0),[mode,view]=React.useState('slide'),[group,filter]=React.useState(-1),[wide,expand]=React.useState(false)
 const visible=cases.map((_,n)=>n).filter(n=>group<0||caseServices[n]===group)
 React.useEffect(()=>{const exit=e=>{if(e.key==='Escape')expand(false)};document.addEventListener('keydown',exit);return ()=>document.removeEventListener('keydown',exit)},[])
 const label=t(cases[i]), control=(x,f,c='')=>h('button',{onClick:f,className:c},x)
 function choose(n){set(visible[(visible.indexOf(i)+(n>i?1:-1)+visible.length)%visible.length])}
 return h('section',{id:'gallery'},tag(t('قبل وبعد  /  ١٠ أمثلة|BEFORE & AFTER  /  10 STUDIES')),
 title(t('تفاصيل الابتسامة|A closer look')),p(t('أمثلة توضيحية مولّدة بالذكاء الاصطناعي. لا تمثّل مرضى المركز أو نتيجة مضمونة.|AI-generated illustrations. These are not clinic patients or promised outcomes.')),
 div('compareModes',h('select',{'aria-label':t('تصفية حسب الخدمة|Filter by service'),value:group,onChange:e=>{const k=Number(e.target.value);filter(k);set(k<0?0:caseServices.indexOf(k))}},h('option',{value:-1},t('كل الأمثلة|All examples')),...[0,1,2,4].map(k=>h('option',{value:k,key:k},t(data[k][1])))),...['slide','both','before','after'].map((id,k)=>h('button',{key:id,'aria-pressed':mode===id,onClick:()=>view(id)},t(['اسحب للمقارنة|Slide','مقارنة|Compare','قبل فقط|Before','بعد فقط|After'][k])))),
 div(wide?'lightbox':'viewer',control(wide?t('إغلاق ×|Close ×'):t('تكبير ⤢|Enlarge ⤢'),()=>expand(!wide),'expand'),mode==='slide'?h(Slider,{id:i,key:i}):div('frames '+mode,...[0,1].filter(n=>mode==='both'||mode===(n?'after':'before')).map(n=>h('figure',{key:i+'-'+n},img('case'+i+'-'+n+'.webp',label),el('figcaption','',n?t('بعد|After'):t('قبل|Before')))))),
 div('switch',control(t('→ السابق|← Previous'),()=>choose(i-1)),h('strong',{'aria-live':'polite'},num(i)+' / '+label),control(t('التالي ←|Next →'),()=>choose(i+1))),
 div('rail',...visible.map(k=>h('button',{key:k,onClick:()=>choose(k),'aria-label':t(cases[k]),'aria-pressed':i===k},img('case'+k+'-1-thumb.webp'),num(k)))),
 a(detailsUrl('case','id',i),t('تفاصيل المثال ↗|View example ↗'),'under'),a(url(data[[0,1,2,4,1,0,1,4,4,4][i]][0]),t('تعرّف على الخدمة المرتبطة بالمثال ↖|Explore the related service ↗'),'under'))
}

