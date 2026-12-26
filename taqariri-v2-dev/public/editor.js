
const $=id=>document.getElementById(id),logo='data:image/webp;base64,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',seed=JSON.parse($('seed').textContent),key='school-editor-v3-'+(seed?.id||'main'),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7)
const fresh=()=>({id:uid(),position:'',seal:'',multi:false,rec:'',url:'',digits:'ar',iso:'',water:false,wm:'',locked:false,profile:'',mono:false,look:'classic',school:'',title:'',teacher:'',date:'',audience:'',number:'',place:'',goal:'',desc:'',proof:'الشواهد التوعوية',gender:'f',role:'safety',person:'',principal:'',n:6,size:16,font:'SansA',color:'#006b74',calendar:'h',hide:['place'],caps:true,images:Array.from({length:6},()=>({src:'',caption:'',fit:false})),marks:['','','','']})
let storageUser='anonymous',activeKey=key;
const localIndexKey=()=>`taqariri-reports-index-v1:${storageUser}`;
const dashboardKey=()=>`taqariri-dashboard-v1:${storageUser}`;
let d=upgrade(seed||fresh()),db,ready=false,timer,docs=[],busy=0,drag=-1,cloud={enabled:false,userId:null,id:null,revision:null,timer:null,saving:false,pending:false}
function cloudStatus(text){let e=$('note');if(e)e.textContent=text}
function cloudKey(id){return 'taqariri-sync:'+cloud.userId+':'+id}
function cloudQueueKey(id){return 'taqariri-sync-queue:'+cloud.userId+':'+id}
function readCloudLink(id){if(!cloud.userId)return null;try{return JSON.parse(localStorage.getItem(cloudKey(id))||'null')}catch{return null}}
function setCloudLink(id,revision){if(!cloud.userId)return;cloud.id=id;cloud.revision=revision;try{localStorage.setItem(cloudKey(id),JSON.stringify({id,revision}))}catch{}}
function queueCloud(){if(!cloud.enabled||!cloud.userId)return;try{localStorage.setItem(cloudQueueKey(d.id),JSON.stringify({id:d.id,title:String(d.title||'تقرير').slice(0,200),content:snap(d),revision:cloud.revision}))}catch{}cloudStatus('غير متصل — حُفظ محليًا وسيُزامن عند عودة الاتصال')}
async function sendCloud(payload,link,retry=false){let path=link?.id?'/api/reports/'+encodeURIComponent(link.id):'/api/reports',body={title:payload.title,content:payload.content};if(link?.id)body.revision=link.revision;let response;try{response=await fetch(path,{method:link?.id?'PUT':'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})}catch{queueCloud();return null}if(response.status===409&&!retry){try{let remote=await fetch('/api/reports/'+encodeURIComponent(link.id),{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null);try{localStorage.setItem('taqariri-sync-conflict:'+d.id,JSON.stringify({local:payload,remote}))}catch{}if(remote&&confirm('حدث تعارض في التقرير السحابي. اضغط موافق لاعتماد نسخة هذا الجهاز، أو إلغاء للاحتفاظ بالنسخة المحلية.')){cloud.revision=remote.revision;return sendCloud(payload,{id:remote.id,revision:remote.revision},true)}cloudStatus('يوجد تعارض — بقيت نسختك المحلية محفوظة')}catch{cloudStatus('تعذر حل التعارض — بقيت نسختك المحلية محفوظة')}return null}if(!response.ok){if(response.status===403)cloudStatus('الحفظ السحابي غير متاح لهذه الباقة');else if(response.status===409)cloudStatus('تجاوزت حصة التخزين — لم تُحذف بياناتك');else cloudStatus('تعذر الحفظ السحابي — بقيت النسخة المحلية');return null}return response.json()}
async function cloudSave(){if(!cloud.enabled||cloud.saving||!ready)return;cloud.saving=true;cloudStatus('جارٍ الحفظ السحابي…');let payload={title:String(d.title||'تقرير').slice(0,200),content:snap(d)},link=cloud.id?{id:cloud.id,revision:cloud.revision}:readCloudLink(d.id);try{let result=await sendCloud(payload,link);if(result){setCloudLink(result.id,result.revision);try{localStorage.removeItem(cloudQueueKey(d.id))}catch{}cloudStatus('تم الحفظ السحابي · الإصدار '+result.revision)}}finally{cloud.saving=false}}
function scheduleCloud(){if(!cloud.enabled)return;clearTimeout(cloud.timer);cloud.timer=setTimeout(()=>{if(navigator.onLine)cloudSave();else queueCloud()},1200)}
async function setupCloud(){try{let account=await fetch('/api/account',{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null),entitlements=await fetch('/api/entitlements',{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null);if(!account?.authenticated||!entitlements?.cloud_reports)return;cloud.enabled=true;cloud.userId=account.user.id;let link=readCloudLink(d.id);if(link){cloud.id=link.id;cloud.revision=link.revision}cloudStatus('الحفظ السحابي التلقائي متاح');if(navigator.onLine&&localStorage.getItem(cloudQueueKey(d.id)))cloudSave()}catch{}}
window.addEventListener('online',()=>{if(cloud.enabled)cloudSave()})
const labels=()=>({position:'اسمك',rec:'التوصيات',school:'اسم المدرسة',title:'اسم البرنامج',teacher:d.gender==='f'?'اسم المنفذة':'اسم المنفذ',date:'تاريخ التنفيذ',audience:'الفئة المستهدفة',number:d.gender==='f'?'عدد المستفيدات':'عدد المستفيدين',place:'المكان',goal:'الهدف',desc:'الوصف',proof:'عنوان الشواهد',person:d.gender==='f'?'اسم الموقّعة':'اسم الموقّع',principal:d.gender==='f'?'مديرة المدرسة':'مدير المدرسة'})
const optional=['teacher','date','audience','number','place','goal','desc'],shown=k=>!d.hide.includes(k),active=()=>d.images.slice(0,d.n),marks=['التوقيع','الختم']
function fail(){report14('storage');note('تعذّر الحفظ التلقائي. صدّر التقرير إلى Word قبل الإغلاق.')}
function persist(){
 clearTimeout(timer);if(!ready)return
 let index=docs.findIndex(x=>x.id===d.id),meta={id:d.id,title:d.title||'تقرير بلا عنوان'}
 if(index<0)docs.unshift(meta);else docs[index]=meta
 try{localStorage.setItem(localIndexKey(),JSON.stringify(docs))}catch{}
 try{if(!db){localStorage.setItem(activeKey+d.id,JSON.stringify(d));localStorage.setItem(activeKey,JSON.stringify({docs,id:d.id,profiles}));return}
 let tx=db.transaction('reports','readwrite'),o=tx.objectStore('reports');o.put(d,d.id);o.put({docs,id:d.id,profiles},'list');tx.onabort=fail
 }catch{fail()}
}
function changed(){track();render();clearTimeout(timer);timer=setTimeout(persist,280);scheduleCloud()}
async function resolveStorageScope(){try{const account=await fetch('/api/account',{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null);if(account?.authenticated&&account.user?.id){storageUser=account.user.id;activeKey='school-editor-v3-'+storageUser;cloud.userId=storageUser}}catch{}}
async function boot(){
 await resolveStorageScope();
 function show(){d=upgrade(d);ready=true;setup();track(true);persist();panel();render();setupCloud();
 const q=new URLSearchParams(location.search),id=q.get('report'),template=q.get('template');
 const sync=q.get('sync');if(sync&&/^[a-zA-Z0-9_-]{1,80}$/.test(sync)){history.replaceState(null,'',location.pathname);openSync(sync);return}
 const cloud=q.get('cloud');if(cloud&&/^[a-zA-Z0-9_-]{1,80}$/.test(cloud)){history.replaceState(null,'',location.pathname);openCloud(cloud);return}
 if(id||q.get('new')==='1'){history.replaceState(null,'',location.pathname);if(id&&docs.some(x=>x.id===id))loadDoc(id);else if(id)note('التقرير غير موجود في هذا المتصفح.');else start(false,template);}
 }
 function fallback(){db=null;try{let s=JSON.parse(localStorage.getItem(activeKey));if(s){docs=s.docs;profiles=s.profiles||[];d=s.d||JSON.parse(localStorage.getItem(activeKey+s.id))||fresh()}}catch{}show()}
 try{let req=indexedDB.open(activeKey,1);req.onupgradeneeded=()=>req.result.createObjectStore('reports');req.onerror=fallback;req.onsuccess=()=>{db=req.result;let a=db.transaction('reports').objectStore('reports').get('list');a.onsuccess=()=>{if(!a.result)return show();docs=a.result.docs;profiles=a.result.profiles||[];if(!a.result.id){d=fresh();return show()}let b=db.transaction('reports').objectStore('reports').get(a.result.id);b.onsuccess=()=>{if(b.result){d=b.result;checkpoint14(d)}show()};b.onerror=fallback};a.onerror=fallback}}catch{fallback()}
}
window.addEventListener('pagehide',persist);document.addEventListener('visibilitychange',()=>{if(document.hidden)persist()})
function switchTo(x){if(!x)return;d=upgrade(x);if(cloud.userId){let link=readCloudLink(d.id);cloud.id=link?.id||null;cloud.revision=link?.revision||null}track(true);persist();panel();render();scrollTo(0,0)}
function loadDoc(id){if(busy||!docs.some(t=>t.id===id))return;closeMenu();persist();if(!db){try{switchTo(JSON.parse(localStorage.getItem(activeKey+id)))}catch{fail()}return}let a=db.transaction('reports').objectStore('reports').get(id);a.onsuccess=()=>{checkpoint14(a.result);switchTo(a.result)}}
function start(copy,template){if(!ready||busy)return;persist();let x=fresh();if(copy){x=JSON.parse(JSON.stringify(d));x.id=uid();x.locked=false;x.title=(d.title||'تقرير')+' (نسخة)'}else{for(let k of ['person','principal','position','gender','role','font','size','color','calendar','hide','caps','n','proof','look','mono','multi','wm','water','digits','profile'])x[k]=d[k]??x[k];try{const p=JSON.parse(localStorage.getItem('taqariri-dashboard-v1'))?.profile||{};x.school=p.school||d.school||'';x.teacher=p.teacher||d.teacher||''}catch{x.school=d.school||'';x.teacher=d.teacher||''} const t={visit:['تقرير زيارة صفية','متابعة أداء الدرس وتوثيق الملاحظات','وصف الزيارة والملاحظات والإجراءات'],activity:['تقرير نشاط مدرسي','توثيق تنفيذ النشاط وتحقيق أهدافه','وصف النشاط والفئة المستهدفة والنتائج'],followup:['تقرير متابعة طالب','متابعة التقدم وتحديد خطوات الدعم','وصف المتابعة والإجراءات المقترحة']};if(Object.hasOwn(t,template)){[x.title,x.goal,x.desc]=t[template];}}switchTo(x)}
function resetPage(){if(!busy&&confirm('مسح كل بيانات التقرير الحالي وصوره وتواقيعه وإعادة إعداداته؟ تبقى التقارير الأخرى محفوظة.')){d={...fresh(),id:d.id};refresh();persist()}}
function set(k,v,rebuild=false){if(d.locked)return;d[k]=v;if(k==='date')d.iso=parseDate(v,d.calendar);if(rebuild)panel();changed()}
function opts(obj,v){return Object.entries(obj).map(([k,t])=>'<option value="'+k+'" '+(k==v?'selected':'')+'>'+esc(t)+'</option>').join('')}
function sel(k,obj,re=false){return '<select aria-label="'+k+'" onchange="set(\''+k+'\',this.value,'+re+')">'+opts(obj,d[k])+'</select>'}
function field(k){let a=(k==='number'?' inputmode="numeric" maxlength="7"':k==='date'?' maxlength="24"':'')+' oninput="set(\''+k+'\',this.value)"';return '<label>'+labels()[k]+(['goal','desc','rec'].includes(k)?'<textarea rows="3"'+a+'>'+esc(d[k])+'</textarea>':'<input'+a+' value="'+esc(d[k])+'">')+'</label>'}
function tab8(name){
 let m=$('services');m.dataset.page=name
 m.querySelectorAll('[role=tab]').forEach((el,i)=>el.setAttribute('aria-selected',String(['report','design','photos','settings'][i]===name)))
 m.querySelector('.drawerBody').scrollTop=0
}
function seg8(k,t,values){
 return '<div class="mini8">'+t+'</div><div class="seg8" role="group" aria-label="'+t+'">'+Object.entries(values).map(([v,txt])=>{
 let action=k==='look'?"changeLook('"+v+"')":'set(\''+k+'\','+(k==='multi'||k==='n'?v:"'"+v+"'")+',true)'
 return '<button aria-pressed="'+(String(d[k])===v)+'" onclick="'+action+'">'+txt+'</button>'
 }).join('')+'</div>'
}
const palette9=[['#006b74','الأساسي'],['#28507b','كحلي'],['#705486','بنفسجي'],['#28644b','أخضر'],['#874357','عنابي']]
function colors9(){return '<div class="mini8">لون التقرير</div><div class="colors9" role="group" aria-label="لون التقرير">'+palette9.map(([color,label])=>'<button aria-pressed="'+(d.color===color)+'" onclick="set(\'color\',\''+color+'\',true)"><span style="background:'+color+'">'+(d.color===color?'✓':'')+'</span>'+label+'</button>').join('')+'</div>'}

function design8(){
return '<div data-area="design">'+seg8('look','القالب',{classic:'رسمي',clean:'بسيط',band:'شريط'})+colors9()+seg8('digits','الأرقام',{ar:'١٢٣',en:'123'})+'<label class="switch8">أبيض وأسود<input type="checkbox" '+(d.mono?'checked':'')+' onchange="set(\'mono\',this.checked)"></label></div>'
}

function panel(){
 let openGroups=[...document.querySelectorAll('#panel details[open]')].map(x=>x.dataset.group),pos=$('panel').scrollTop
 function group(i,t,b){
 let area=['report','report','photos','report','design','settings','design'][i],icon=['<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>','<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/></svg>','','<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M13 21h8"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/></svg>','<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/></svg>','','<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>'][i]
 if(i===2)return '<div data-area="photos">'+b+'</div>'
 return '<details name="accordion8" data-group="'+i+'" data-area="'+area+'" '+(openGroups.includes(String(i))?'open':'')+'><summary>'+icon+t+'</summary>'+b+'</details>'
 }
 $('panel').innerHTML='<section data-area="report">'+seg8('gender','الصيغة',{f:'معلمة',m:'معلم'})+'<div class="mini8">التقارير المحفوظة</div><select id="archive" aria-label="التقارير" onchange="loadDoc(this.value)">'+opts(Object.fromEntries(docs.map((a,i)=>[a.id,(a.id===d.id?d.title:a.title)||'تقرير بلا عنوان '+(docs.length-i)])),d.id)+'</select></section>'+design8()+
 group(0,'بيانات التقرير',field('school')+field('title')+optional.filter(shown).map(k=>field(k)+(k==='date'?'<div class="row">'+'<select aria-label="التقويم" onchange="changeCal(this.value)">'+opts({h:'هجري',g:'ميلادي'},d.calendar)+'</select><input type="date" value="'+esc(d.iso)+'" aria-label="اختر يومًا ميلاديًا" onchange="pickDate(this.value)"></div><small id="dateHelp"></small>':'')).join('')+(d.rec.trim()?field('rec'):''))+
 group(6,'الرابط والعلامة المائية','<label>رابط QR<input dir="ltr" type="url" maxlength="650" aria-label="رابط الشاهد" placeholder="https://…" value="'+esc(d.url)+'" oninput="set(\'url\',this.value)"></label><small id="qrHelp"></small><div class="row"><button onclick="watermarkFile()">رفع شعار المدرسة</button></div>'+(d.wm?'<label><input type="checkbox" '+(d.water?'checked':'')+' onchange="set(\'water\',this.checked)"> إظهار العلامة المائية</label><button onclick="d.wm=\'\';d.water=false;refresh()">حذف الشعار</button>':''))+
 group(1,'الحقول الظاهرة' ,'<div class="checks">'+optional.map(k=>'<label><input type="checkbox" '+(shown(k)?'checked':'')+' onchange="set(\'hide\',this.checked?d.hide.filter(x=>x!==\''+k+'\'):[...d.hide,\''+k+'\'],true)">'+labels()[k]+'</label>').join('')+'</div>')+
 group(2,'الصور والشواهد',field('proof')+seg8('n','عدد الصور',{1:nums(1),2:nums(2),3:nums(3),4:nums(4),5:nums(5),6:nums(6)})+'<label class="switch8">إظهار التعليقات<input type="checkbox" '+(d.caps?'checked':'')+' onchange="set(\'caps\',this.checked,true)"></label><div class="row"><button onclick="pick(0,true)">اختيار عدة صور</button></div><div class="sub">للتبديل اضغط على الصورة في التقرير. يبدأ الاختيار المتعدد من الإطار الأول.</div><div id="photoList">'+active().map((p,i)=>p.src?'<div class="toolsLine"><b>أدوات الشاهد '+nums(i+1)+'</b>'+buttons(i)+'<button onclick="improve('+i+')">تحسين</button><button onclick="blurEdit('+i+')">تغبيش</button><button onclick="fitPhoto('+i+')">'+(p.fit?'ملء الإطار':'عرض كامل الصورة')+'</button></div>':'').join('')+'</div>')+
 '<details name="accordion8" data-group="seal" data-area="report" '+(openGroups.includes('seal')?'open':'')+'><summary><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21h16M3 17v-2a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2H3ZM9 13v-2c0-2-1-3-1-5a4 4 0 1 1 8 0c0 2-1 3-1 5v2"/></svg>الختم</summary>'+(d.seal?'<img class="sealPreview" alt="الختم الحالي" src="'+d.seal+'">':'')+'<div class="row"><button class="primary" onclick="chooseSeal()">'+(d.seal?'تغيير الختم':'إضافة صورة الختم')+'</button>'+(d.seal?'<button onclick="clearSeal()">إزالة الختم</button>':'')+'</div></details>'+
 group(3,'الأسماء والتواقيع',field('position')+['person','principal'].map((k,j)=>field(k)+'<div class="row">'+marks.map((s,m)=>{let i=2*j+m;return '<button onclick="pick('+i+',false,true)">'+(d.marks[i]?'تغيير ':'رفع ')+s+'</button>'+(d.marks[i]?'<button onclick="d.marks['+i+']=\'\';refresh()">حذف</button>':'')}).join('')+'</div>').join(''))+
 group(4,'نوع الخط وحجمه','<label>نوع الخط'+sel('font',{SansA:'نوتو عربي',Kufi:'نوتو كوفي',Naskh:'نوتو نسخ',Tajawal:'Tajawal (إذا كان مثبتًا)',Cairo:'Cairo (إذا كان مثبتًا)',Arial:'Arial'})+'</label><div class="row"><button onclick="set(\'size\',Math.max(11,d.size-1),true)">−</button><b style="text-align:center">'+d.size+' px</b><button onclick="set(\'size\',Math.min(24,d.size+1),true)">＋</button></div>')+
 '<button data-area="settings" class="danger" onclick="resetPage()">إعادة ضبط التقرير</button>'
 $('panel').scrollTop=pos
}
function refresh(){panel();changed()}
function buttons(i){return '<button title="السابق" '+(!i?'disabled data-stop':'')+' onclick="move('+i+','+(i-1)+')">→</button><button title="التالي" '+(i===d.n-1?'disabled data-stop':'')+' onclick="move('+i+','+(i+1)+')">←</button>'+(d.images[i].src?'<button title="إزالة" onclick="d.images['+i+']={src:\'\',caption:\'\',fit:false};refresh()">×</button>':'')}
function move(i,j){if(i<0||j<0||i>=d.n||j>=d.n)return;[d.images[i],d.images[j]]=[d.images[j],d.images[i]];refresh()}
function fitPhoto(i){d.images[i].fit=!d.images[i].fit;refresh()}
function ink(){if(d.mono)return "#ffffff";let [r,g,b]=d.color.slice(1).match(/../g).map(v=>parseInt(v,16));return r*.299+g*.587+b*.114>150?'#102d32':'#ffffff'}
function layout(n){return n<=3?[n,1]:n===4?[2,2]:[3,2]}
function showMenu(){if(!ready)return;
 panel();render();let m=$('services');tab8('report');m.showModal();requestAnimationFrame(scale)
}
function bindDirect(p){
 for(let el of p.querySelectorAll('.val')){
  const k=el.dataset.field,i=Number(el.dataset.photo),caption=k==='caption',label=caption?'تعليق اختياري':labels()[k]
  const get=()=>caption?d.images[i].caption:d[k]
  const setText=()=>{el.textContent=nums(get());el.classList.toggle('empty',!get().trim())}
  el.dataset.placeholder=label;setText();el.setAttribute('role','textbox');el.setAttribute('aria-label',label)
  if(d.locked)continue
  el.setAttribute('contenteditable','plaintext-only');if(!el.isContentEditable)el.contentEditable='true'
  el.spellcheck=false
  const multiline=['desc','goal','rec'].includes(k)
  el.setAttribute('aria-multiline',String(multiline))
  el.onkeydown=e=>{if(e.key==='Enter'&&!multiline&&!e.isComposing){e.preventDefault();el.blur()}}
  el.onpaste=e=>{e.preventDefault();let s=e.clipboardData.getData('text/plain');document.execCommand('insertText',false,multiline?s:s.replace(/[\n\r]+/g,' '))}
  el.ondrop=e=>e.preventDefault()
  let last=0
  el.oninput=()=>{
   if(d.locked)return
   let s=el.innerText.replace(/\r/g,'');if(!s.trim())s=''
   if(caption){d.images[i].caption=s;let img=el.parentElement?.querySelector('img');if(img)img.alt=s||'شاهد '+nums(i+1)}else d[k]=s
   if(k==='date')d.iso=parseDate(s,d.calendar)
   el.classList.toggle('empty',!s)
   if(k==='title')p.querySelectorAll('.brief').forEach(t=>t.textContent=nums(s||'تقرير البرنامج'))
   if(Date.now()-last>700)track();else lastState=snap(d)
   last=Date.now();clearTimeout(timer);timer=setTimeout(persist,280)
   let v=missingFields();$('completion').value=v.percent;$('pct').textContent=nums('اكتمل '+v.percent+'%');scale()
  }
  el.onblur=()=>{if(!el.isConnected)return;setText();last=0;persist();scale()}
 }
}

function closeMenu(){$('services').close();requestAnimationFrame(scale)}
function centerSeal(){
 return d.seal?'<div class="sealBox filled"><img alt="الختم" src="'+d.seal+'"></div>':'<div class="sealBox blank"></div>'
}
function clearSeal(){if(d.locked||busy)return;d.seal='';refresh();persist()}
function chooseSeal(){
 if(d.locked||busy)return
 let f=document.createElement('input'),id=d.id
 f.type='file';f.accept='image/png,image/jpeg,image/webp'
 f.onchange=async()=>{
 if(!f.files.length||d.locked||d.id!==id||busy||!allowImage14(f.files[0]))return
 let u=URL.createObjectURL(f.files[0]);busy++
 try{let image=await raster(u,550,550,'resize',true);if(d.id===id&&!d.locked){d.seal=image;refresh();persist()}}
 catch{alert('تعذّر فتح الختم. اختر صورة PNG أو JPG أو WebP.')}
 finally{busy--;URL.revokeObjectURL(u)}
 };f.click()
}
function reportMarkup(){
 const v=(k,a='div')=>'<'+a+' class="val '+(!d[k]?'empty':'')+'" tabindex="0" data-field="'+k+'">'+esc(nums(d[k]||labels()[k]))+'</'+a+'>'
 let [cols,rows]=layout(d.n),groups=[optional.slice(0,5).filter(shown),optional.slice(5).filter(shown)],count=groups.filter(g=>g.length).length
 return '<header><img src="'+logo+'" alt="وزارة التعليم"><div>المملكة العربية السعودية<br>وزارة التعليم</div>'+v('school','b')+'</header><div class="topic"><b>العنوان</b>'+v('title')+'</div>'+
 (count?'<div class="meta" style="grid-template-columns:'+(count===2?'1fr 1fr':'1fr')+'">'+groups.map((g,i)=>g.length?'<div class="'+(i?'wide':'')+'">'+g.map(k=>'<section2><strong>'+labels()[k]+'</strong>'+v(k)+'</section2>').join('')+'</div>':'').join('')+'</div>':'')+
 '<div class="proof">'+v('proof','b')+'<div class="gallery" style="grid-template-columns:repeat('+(d.n===5?6:cols)+',minmax(0,1fr));grid-template-rows:repeat('+rows+',minmax(0,1fr))">'+active().map((a,i)=>'<div class="tile" style="grid-column:span '+(d.n===5?(i<3?2:3):1)+'"><div tabindex="0" class="slot '+(a.src?'full':'')+'" draggable="'+!!a.src+'" onclick="pick('+i+')" ondragstart="drag='+i+';event.dataTransfer.setData(\'text/plain\',drag)" ondragend="drag=-1" ondragover="event.preventDefault();this.classList.add(\'over\')" ondragleave="this.classList.remove(\'over\')" ondrop="drop(event,'+i+')">'+(a.src?'<img alt="'+esc(a.caption||('شاهد '+nums(i+1)))+'" draggable="false" style="object-fit:'+(a.fit?'contain':'cover')+'" src="'+a.src+'">':'<span>إضافة صورة</span>')+'</div>'+(d.caps?'<div tabindex="0" class="val cap '+(!a.caption?'empty':'')+'" data-field="caption" data-photo="'+i+'">'+esc(nums(a.caption||'تعليق اختياري'))+'</div>':'')+'</div>').join('')+'</div></div><footer>'+['person','principal'].map((k,j)=>'<div>'+(j===0?v('position','b'):'<b>'+labels()[k]+'</b>')+v(k)+d.marks.slice(j*2,j*2+2).map(s=>s?'<img alt="توقيع أو ختم" src="'+s+'">':'').join('')+'</div>').join(centerSeal())+'</footer>'
}
window.onresize=scale;if(document.fonts)document.fonts.onloadingdone=scale
document.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)&&e.target.matches('.slot')){e.preventDefault();e.target.click()}})
function pick(i,multiple=false,mark=false){let f=document.createElement('input');f.type='file';f.accept='image/png,image/jpeg,image/webp';f.multiple=multiple;f.onchange=()=>upload([...f.files],i,mark);f.click()}
function drop(e,i){e.preventDefault();e.currentTarget.classList.remove('over');if(e.dataTransfer.files.length)upload([...e.dataTransfer.files],i,false);else move(drag,i);drag=-1}
async function raster(src,w,h,mode='contain',png=false){
 let im=new Image();im.src=src;await im.decode();if(!im.naturalWidth||im.naturalWidth*im.naturalHeight>48000000)throw Error('image size');let c=document.createElement('canvas'),x=c.getContext('2d'),a=im.naturalWidth,b=im.naturalHeight,t=(mode==='cover'?Math.max:Math.min)(w/a,h/b)
 if(mode==='resize'){t=Math.min(1,t);w=Math.max(1,Math.round(a*t));h=Math.max(1,Math.round(b*t))}
 c.width=w;c.height=h;if(!png){x.fillStyle='white';x.fillRect(0,0,w,h)}x.drawImage(im,(w-a*t)/2,(h-b*t)/2,a*t,b*t);if(d.mono&&mode!=='resize'){let img=x.getImageData(0,0,w,h),a=img.data;for(let i=0;i<a.length;i+=4)a[i]=a[i+1]=a[i+2]=.299*a[i]+.587*a[i+1]+.114*a[i+2];x.putImageData(img,0,0)}return c.toDataURL(png?'image/png':'image/jpeg',.83)
}
async function upload(files,i,mark){
 if(d.locked||!files.length||!files.every(allowImage14))return
 if(busy)return;busy++;try{
 if(!mark&&files.length>d.n-i){if(!confirm('سيتم استخدام أول '+(d.n-i)+' صور حسب عدد الإطارات المتاحة. متابعة؟'))return;files=files.slice(0,d.n-i)}
 for(let file of files){let url=URL.createObjectURL(file);try{let src=await raster(url,mark?520:1400,mark?240:1400,'resize',mark);if(mark)d.marks[i]=src;else d.images[i].src=src;i++}finally{URL.revokeObjectURL(url)}}
 }catch{alert('تعذّر فتح إحدى الصور. جرّب صورة PNG أو JPG.')}finally{busy--;refresh();persist()}
}
function download(blob,name){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),40000)}
function filename(){return (d.title||'تقرير مدرسي').replace(/[^\p{L}\p{N} _-]/gu,'').slice(0,65)||'تقرير'}
function saveFile(){
 if(!ready||busy)return alert('انتظر اكتمال تحميل الصور والبيانات')
 persist();download(new Blob([htmlCopy(d)],{type:'text/html;charset=utf-8'}),filename()+'.html')
}
function htmlCopy(item){
 let copy=document.documentElement.cloneNode(true);for(let id of ['panel','paper','warning','results','profiles','combined','found','pct'])copy.querySelector('#'+id).textContent=''
 copy.querySelector('body').className='';copy.querySelector('#archive')?.remove();copy.querySelector('#note').textContent='';copy.querySelectorAll('dialog').forEach(el=>el.removeAttribute('open'));copy.querySelector('#seed').textContent=JSON.stringify({...item,id:uid()}).replaceAll('<','\\u003c')
 return '<!doctype html>'+copy.outerHTML
}
function printPage(){
 if(!ready||busy)return alert('انتظر اكتمال التحميل');if(!validate14())return;document.body.classList.remove('batch')
 scale();if($('warning').textContent)return alert($('warning').textContent)
 let {missing}=missingFields()
 if(!missing.length||confirm('الحقول الفارغة هي '+missing.join('، ')+'\nهل تريد الطباعة على أي حال؟'))window.print()
}
function pack(files){
 let enc=new TextEncoder(),parts=[],central=[],offset=0,sz=0
 function num(a,n){return Array.from({length:n},(_,i)=>(a>>>(8*i))&255)}
 for(let [path,data] of Object.entries(files)){
 let name=enc.encode(path),bytes=typeof data==='string'?enc.encode(data):data,c=-1
 for(let b of bytes){c^=b;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}
 let common=[20,0,0,0,0,0,0,0,33,0,...num(~c,4),...num(bytes.length,4),...num(bytes.length,4),...num(name.length,2),0,0],local=new Uint8Array([80,75,3,4,...common,...name]),dir=new Uint8Array([80,75,1,2,20,0,...common,...Array(10).fill(0),...num(offset,4),...name])
 parts.push(local,bytes);central.push(dir);offset+=local.length+bytes.length;sz+=dir.length
 }
 return new Blob([...parts,...central,new Uint8Array([80,75,5,6,0,0,0,0,...num(central.length,2),...num(central.length,2),...num(sz,4),...num(offset,4),0,0])],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
}
async function word(){
 if(busy||!ready||!validate14())return
 let missing=missingFields().missing;if(missing.length&&!confirm('خانات فارغة — '+missing.join('، ')+'\nهل ترغب في التصدير؟'))return
 busy++;try{
 let files={},rels='',idx=0,base='http://schemas.openxmlformats.org/',r=base+'officeDocument/2006/relationships',pr=base+'package/2006/relationships',font=({SansA:'Arial',Kufi:'Arial',Naskh:'Traditional Arabic'})[d.font]||d.font
 function para(t,b=false,color='19383B',pics=''){if(d.mono&&color==='19383B')color='000000';let size=Math.round(d.size*1.45);return '<w:p><w:pPr><w:bidi/><w:spacing w:before="30" w:after="30"/><w:jc w:val="center"/></w:pPr>'+pics+'<w:r><w:rPr><w:rFonts w:ascii="'+font+'" w:cs="'+font+'"/>'+(b?'<w:b/><w:bCs/>':'')+'<w:color w:val="'+color+'"/><w:sz w:val="'+size+'"/><w:szCs w:val="'+size+'"/><w:rtl/></w:rPr><w:t xml:space="preserve">'+esc(nums(t)).replaceAll('\n','</w:t><w:br/><w:t>')+'</w:t></w:r></w:p>'}
 async function pic(src,w,h,cover=false){
 if(!src)return ''
 let id=++idx,file='media/i'+id+'.jpg',x=w*9525,y=h*9525,img=await raster(src,w*3,h*3,cover?'cover':'contain')
 files['word/'+file]=Uint8Array.from(atob(img.split(',')[1]),v=>v.charCodeAt(0));rels+='<Relationship Id="r'+id+'" Type="'+r+'/image" Target="'+file+'"/>'
 return '<w:r><w:drawing><wp:inline><wp:extent cx="'+x+'" cy="'+y+'"/><wp:docPr id="'+id+'" name="Image '+id+'"/><a:graphic><a:graphicData uri="'+base+'drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+id+'" name="Image"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="r'+id+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+x+'" cy="'+y+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>'
 }
 const cell=(content,n=1,fill='FFFFFF')=>'<w:tc><w:tcPr><w:tcW w:w="'+900*n+'" w:type="dxa"/><w:gridSpan w:val="'+n+'"/><w:shd w:fill="'+fill+'"/><w:vAlign w:val="center"/></w:tcPr>'+content+'</w:tc>',row=s=>'<w:tr>'+s+'</w:tr>',head=(s,n)=>cell(para(s,true,ink().slice(1)),n,(d.mono?'111111':d.color.slice(1)))
 let content=row(cell(para('',false,'000000',await pic(logo,98,75)),2)+head('المملكة العربية السعودية\nوزارة التعليم\n'+d.school,10))+row(head('العنوان',3)+cell(para(d.title,true),9))
 let keys=optional.slice(0,5).filter(shown)
 for(let i=0;i<keys.length;i+=2)content+=row(keys.slice(i,i+2).map(k=>head(labels()[k],3)+cell(para(d[k]),i+1<keys.length?3:9)).join(''))
 for(let k of ['goal','desc'])if(shown(k))content+=row(head(labels()[k],3)+cell(para(d[k]),9))
 if(qrCode(d.url))content+=row(cell(para('',false,'000000',await pic(qrCode(d.url),120,120)),12))
 
 content+=row(cell(para(d.proof,true),12))
 let [cols,rows]=layout(d.n)
 for(let i=0;i<d.n;i+=cols){let arr=active().slice(i,i+cols),str='';for(let a of arr)str+=cell(para('',false,'000000',await pic(a.src,Math.floor(680/arr.length),rows===1?325:177,!a.fit))+(d.caps&&a.caption?para(a.caption):''),12/arr.length);content+=row(str)}
 if(d.rec.trim())content+=row(head('التوصيات',12))+row(cell(para(d.rec),12));let footer='';for(let [j,k] of ['person','principal'].entries()){if(j===1)footer+=cell(para('',false,'000000',d.seal?await pic(d.seal,106,86):''),2);footer+=cell(para(j===0?d.position:labels()[k],true)+para(d[k])+para('',false,'000000',await pic(d.marks[j*2],90,40)+await pic(d.marks[j*2+1],90,40)),5)}
 files['word/document.xml']='<w:document xmlns:w="'+base+'wordprocessingml/2006/main" xmlns:r="'+r+'" xmlns:wp="'+base+'drawingml/2006/wordprocessingDrawing" xmlns:a="'+base+'drawingml/2006/main" xmlns:pic="'+base+'drawingml/2006/picture"><w:body><w:tbl><w:tblPr><w:bidiVisual/><w:tblW w:w="10800" w:type="dxa"/><w:tblBorders>'+['top','left','bottom','right','insideH','insideV'].map(x=>'<w:'+x+' w:val="single" w:sz="5" w:color="BCD1D0"/>').join('')+'</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>'+'<w:gridCol w:w="900"/>'.repeat(12)+'</w:tblGrid>'+content+row(footer)+'</w:tbl><w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="520" w:right="550" w:bottom="520" w:left="550" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>'
 files['_rels/.rels']='<Relationships xmlns="'+pr+'"><Relationship Id="doc" Type="'+r+'/officeDocument" Target="word/document.xml"/></Relationships>'
 files['word/_rels/document.xml.rels']='<Relationships xmlns="'+pr+'">'+rels+'</Relationships>'
 files['[Content_Types].xml']='<Types xmlns="'+base+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'
 if(d.water&&d.wm){
 let wm=await raster(d.wm,700,700,'contain'),im=new Image();im.src=wm;await im.decode()
 let canvas=document.createElement('canvas');canvas.width=canvas.height=700;let ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,700,700);ctx.globalAlpha=.09;ctx.drawImage(im,0,0)
 files['word/media/water.jpg']=Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.96).split(',')[1]),v=>v.charCodeAt(0))
 files['word/header1.xml']='<w:hdr xmlns:w="'+base+'wordprocessingml/2006/main" xmlns:r="'+r+'" xmlns:v="urn:schemas-microsoft-com:vml"><w:p><w:r><w:pict><v:rect id="watermark" filled="f" stroked="f" style="position:absolute;width:270pt;height:270pt;z-index:-251654144;mso-position-horizontal:center;mso-position-horizontal-relative:page;mso-position-vertical:center;mso-position-vertical-relative:page"><v:imagedata r:id="logo"/></v:rect></w:pict></w:r></w:p></w:hdr>'
 files['word/_rels/header1.xml.rels']='<Relationships xmlns="'+pr+'"><Relationship Id="logo" Type="'+r+'/image" Target="media/water.jpg"/></Relationships>'
 files['word/_rels/document.xml.rels']=files['word/_rels/document.xml.rels'].replace('</Relationships>','<Relationship Id="water" Type="'+r+'/header" Target="header1.xml"/></Relationships>')
 files['word/document.xml']=files['word/document.xml'].replace('<w:sectPr>','<w:sectPr><w:headerReference w:type="default" r:id="water"/>').replaceAll('w:fill="FFFFFF"','w:fill="auto"')
 files['[Content_Types].xml']=files['[Content_Types].xml'].replace('</Types>','<Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/></Types>')
 }
 if(d.mono)files['word/document.xml']=files['word/document.xml'].replaceAll('BCD1D0','444444');download(pack(files),filename()+'.docx')
 }catch(e){report14('word_export');alert('تعذّر إنشاء ملف Word. أعد المحاولة بعد اكتمال تحميل الصور.')}finally{busy--}
}
let stack=[],lastState,toastID,tourIndex=0,brushImage,brushAt,painting=false,lastPoint
function note(t){$('note').textContent=t;clearTimeout(toastID);toastID=setTimeout(()=>$('note').textContent='',3000)}
function snap(x){return {...x,hide:[...x.hide],marks:[...x.marks],images:x.images.map(p=>({...p}))}}
function track(start=false){
 if(start||!lastState||lastState.id!==d.id)stack=[]
 else{stack.push(lastState);if(stack.length>40)stack.shift()}
 lastState=snap(d);$('undoBtn').disabled=!stack.length
}
function undoEdit(){if(d.locked||!stack.length||busy)return;d=stack.pop();lastState=snap(d);$('undoBtn').disabled=!stack.length;panel();render();persist();note('تم التراجع عن آخر تعديل')}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!e.shiftKey&&!e.target.isContentEditable&&!e.target.matches('input,textarea')&&!document.querySelector('dialog[open]')){e.preventDefault();undoEdit()}})
function guideStep(n){
 const m=$('tour'),steps=[['ابدأ ببيانات المدرسة','اختر الصيغة من تبويب التقرير، ثم اكتب اسم المدرسة والعنوان. اضغط على أي نص في الورقة لتعديله. يحفظ المتصفح التعديلات تلقائيًا إذا سمح بالتخزين.'],['أضف شواهدك','افتح «الشواهد» واختر من صورة إلى ست صور. أضف تعليقًا لكل صورة، ورتّبها بالأسهم أو بالسحب. استخدم «تغبيش» لإخفاء الوجوه يدويًا.'],['راجع وصدّر','من «التنسيق» اختر قالبًا وجرّب الأبيض والأسود. احفظ التقرير بصيغة Word أو اطبعه بصيغة PDF. يمكنك تعديل اسمك مباشرة أسفل التقرير.']]
 if(n<0||n>2){m.close();try{localStorage.setItem('tourDone4','1')}catch{}return}
 tourIndex=n;$('step').textContent='جولة سريعة • '+(n+1)+' من 3';$('progress').value=n+1;$('topicHelp').textContent=steps[n][0];$('guide').textContent=steps[n][1];$('prev').hidden=n===0;$('next').textContent=n===2?'ابدأ الآن':'التالي';if(!m.open)m.showModal()
}
function changeLook(v){d.look=v;refresh()}
async function fetchImg(i){let im=new Image();im.src=d.images[i].src;await im.decode();return im}
async function improve(i){
 if(busy)return;busy++
 try{let im=await fetchImg(i),c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight
 let x=c.getContext('2d');x.drawImage(im,0,0);let data=x.getImageData(0,0,c.width,c.height),a=data.data,sum=0
 for(let j=0;j<a.length;j+=4)sum+=.299*a[j]+.587*a[j+1]+.114*a[j+2]
 let gamma=Math.max(.74,Math.min(1.23,1+(sum*4/a.length-132)/350))
 for(let j=0;j<a.length;j+=4){let gray=(a[j]+a[j+1]+a[j+2])/3;for(let k=j;k<j+3;k++)a[k]=((Math.pow(a[k]/255,gamma)*255-128)*1.055+128)+.055*(a[k]-gray)}
 x.putImageData(data,0,0);d.images[i].src=c.toDataURL('image/jpeg',.92);refresh();note('تم ضبط الإضاءة والتباين. يمكنك التراجع.')}catch{alert('تعذّر تحسين الصورة')}finally{busy--}
}
async function blurEdit(i){if(busy)return;busy++;try{brushAt=i;brushImage=await fetchImg(i);redraw();$('brushBox').showModal()}catch{alert('تعذّر فتح الصورة')}finally{busy--}}
function redraw(){let c=$('brush');c.width=brushImage.naturalWidth;c.height=brushImage.naturalHeight;c.getContext('2d').drawImage(brushImage,0,0);lastPoint=null;painting=false}
function stamp(x,y,r){
 let c=$('brush'),g=c.getContext('2d'),s=Math.max(4,Math.round(r*.55)),l=Math.max(0,Math.floor((x-r)/s)*s),t=Math.max(0,Math.floor((y-r)/s)*s),w=Math.min(c.width-l,Math.ceil(2*r/s+2)*s),h=Math.min(c.height-t,Math.ceil(2*r/s+2)*s)
 if(w<=0||h<=0)return
 let tiny=document.createElement('canvas');tiny.width=Math.max(1,Math.round(w/s));tiny.height=Math.max(1,Math.round(h/s))
 let ctx=tiny.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(c,l,t,w,h,0,0,tiny.width,tiny.height)
 g.save();g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.clip();g.imageSmoothingEnabled=false;g.drawImage(tiny,l,t,w,h);g.restore()
}
function paint(e){if(!painting)return;let c=$('brush'),b=c.getBoundingClientRect(),x=(e.clientX-b.left)*c.width/b.width,y=(e.clientY-b.top)*c.height/b.height,r=Math.max(5,Math.min(c.width,c.height)*$('radius').value/100)
 let [u,v]=lastPoint||[x,y],steps=Math.max(1,Math.ceil(Math.hypot(x-u,y-v)/r*2))
 for(let i=1;i<=steps;i++)stamp(u+(x-u)*i/steps,v+(y-v)*i/steps,r);lastPoint=[x,y]}
$('brush').onpointerdown=e=>{painting=true;lastPoint=null;e.currentTarget.setPointerCapture(e.pointerId);paint(e)}
$('brush').onpointermove=paint;$('brush').onlostpointercapture=$('brush').onpointerup=$('brush').onpointercancel=()=>painting=false
function commitBlur(){d.images[brushAt].src=$('brush').toDataURL('image/jpeg',.92);$('brushBox').close();refresh();persist();note('تم تطبيق التغبيش على الصورة')}
async function openSync(id){if(!ready||busy)return;busy++;try{
 const [r,a]=await Promise.all([fetch('/api/reports/'+encodeURIComponent(id),{credentials:'same-origin',cache:'no-store'}),fetch('/api/account',{credentials:'same-origin',cache:'no-store'})]);if(!r.ok||!a.ok)throw Error();const info=await a.json(),remote=await r.json();if(!info.authenticated||!info.user?.id||remote.id!==id||!Number.isInteger(remote.revision))throw Error();
 const report=validate(remote.content);if(confirm('فتح نسخة محلية مرتبطة بالتقرير السحابي؟ لن تُحذف أي نسخة موجودة على هذا الجهاز.')){persist();localStorage.setItem('taqariri-sync:'+info.user.id+':'+report.id,JSON.stringify({id:remote.id,revision:remote.revision}));switchTo(report);note('تم فتح الإصدار '+remote.revision+' من التقرير السحابي')}
 }catch{alert('تعذّر فتح التقرير السحابي. تحقق من الحساب والاشتراك.')}finally{busy--}}
async function openCloud(id){if(!ready||busy)return;busy++;try{const r=await fetch('/api/backups/'+encodeURIComponent(id),{credentials:'same-origin',cache:'no-store'});if(!r.ok)throw Error();const report=validate(await r.json());if(confirm('استعادة النسخة السحابية كتقرير مستقل على هذا الجهاز؟')){persist();switchTo(report);note('تمت استعادة النسخة السحابية')}}catch{alert('تعذّر فتح النسخة السحابية. تحقق من الحساب والاشتراك.')}finally{busy--}}
function getAll(){if(!db)return Promise.resolve(docs.map(a=>JSON.parse(localStorage.getItem(activeKey+a.id))));return new Promise((ok,no)=>{let r=db.transaction('reports').objectStore('reports').getAll();r.onsuccess=()=>ok(r.result.filter(a=>a.images&&docs.some(x=>x.id===a.id)));r.onerror=no})}
async function backupAll(){if(busy||!ready)return;persist();busy++;try{let reports=await getAll();if(!reports.length||reports.some(a=>!a)||docs.some(meta=>meta.id!==d.id&&!reports.some(x=>x.id===meta.id)))throw Error();let i=reports.findIndex(a=>a.id===d.id);if(i<0)reports.push(snap(d));else reports[i]=snap(d)
download(new Blob([JSON.stringify({format:'taqariri-v4',reports,profiles,current:d.id})],{type:'application/json'}),'تقاريري-'+new Date().toISOString().slice(0,10)+'.json');note('تم تجهيز نسخة تضم '+reports.length+' من التقارير')}catch{alert('تعذّر جمع التقارير. احفظ التقرير الحالي بصيغة HTML.')}finally{busy--}}
function validate(a){
 let x=fresh(),bad=()=>{throw Error('invalid')},image=s=>{if(typeof s!=='string'||(s&&!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(s)))bad();return s}
 for(let k of Object.keys(x))if(typeof x[k]==='string'&&k!=='id'&&k in a){if(typeof a[k]!=='string')bad();x[k]=a[k]}
 if(!['classic','clean','band'].includes(x.look)||!['SansA','Kufi','Naskh','Cairo','Tajawal','Arial'].includes(x.font)||!/^#[a-f0-9]{6}$/i.test(x.color)||!Number.isInteger(a.n)||a.n<1||a.n>6||!Number.isInteger(a.size)||a.size<11||a.size>24||a.images.length!==6||a.marks.length!==4)bad()
 x.seal=image(x.seal);x.wm=image(x.wm);x.locked=!!a.locked;x.multi=!!a.multi;x.water=!!a.water;x.iso=/^\d{4}-\d{2}-\d{2}$/.test(x.iso)&&parseDate(x.iso,'g')?x.iso:'';x.n=a.n;x.size=a.size;x.caps=!!a.caps;x.mono=!!a.mono;x.hide=a.hide.filter(k=>optional.includes(k));x.images=a.images.map(p=>({src:image(p.src),caption:String(p.caption),fit:!!p.fit}));x.marks=a.marks.map(image);return x
}
function restoreAll(){if(busy||!ready)return;let f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{
 if(!f.files[0])return;busy++;try{
 let pack=JSON.parse(await f.files[0].text());if(pack.format!=='taqariri-v4'||!pack.reports.length)throw Error()
 let incoming=(pack.profiles||[]).map(p=>({name:String(p.name),values:profileData(validate({...fresh(),...p.values}))}));let list=pack.reports.map(validate),cur=list[pack.reports.findIndex(x=>x.id===pack.current)]||list[0]
 if(!confirm('إضافة '+list.length+' تقرير إلى هذا الجهاز؟ ستبقى تقاريرك الحالية محفوظة.'))return
 persist();let merged=profiles.slice();for(let p of incoming){while(merged.some(q=>q.name===p.name))p.name+=' (نسخة)';merged.push(p)}let meta=[...list.map(x=>({id:x.id,title:x.title||'تقرير بلا عنوان'})),...docs]
 if(db)await new Promise((ok,no)=>{let t=db.transaction('reports','readwrite'),o=t.objectStore('reports');t.oncomplete=ok;t.onabort=no;list.forEach(x=>o.put(x,x.id));o.put({docs:meta,id:cur.id,profiles:merged},'list')})
 else{try{list.forEach(x=>localStorage.setItem(activeKey+x.id,JSON.stringify(x)));localStorage.setItem(activeKey,JSON.stringify({docs:meta,id:cur.id,profiles:merged}))}catch(e){list.forEach(x=>localStorage.removeItem(activeKey+x.id));throw e}}
 docs=meta;profiles=merged;refreshProfiles();switchTo(cur);note('تمت الاستعادة بنجاح')
 }catch{alert('تعذّرت الاستعادة. تحقق من ملف النسخة الاحتياطية والمساحة المتاحة.')}finally{busy--}
};f.click()}
/*
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

==============================================================
This product also include the following software:
==============================================================

 QRCode for JavaScript

 Copyright (c) 2009 Kazuhiko Arase

 URL: http://www.d-project.com/

 Licensed under the MIT license:
   http://www.opensource.org/licenses/mit-license.php

 The word "QR Code" is registered trademark of 
 DENSO WAVE INCORPORATED
   http://www.denso-wave.com/qrcode/faqpatent-e.html

Located in ./vendor/QRCode
- project has been modified to work in Node and some refactoring was done for code cleanup

Copyright (c) 2009 Kazuhiko Arase
*/
/*
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
const LocalQR=(()=>{let mods={},cache={};function require(id){if(!cache[id]){let m=cache[id]={exports:{}};mods[id](m)}return cache[id].exports}
mods['./QR8bitByte']=function(module){
var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;

}
mods['./QRBitBuffer']=function(module){
function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;

}
mods['./QRErrorCorrectLevel']=function(module){
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


}
mods['./QRMaskPattern']=function(module){
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

}
mods['./QRMath']=function(module){
var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;

}
mods['./QRMode']=function(module){
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

}
mods['./QRPolynomial']=function(module){
var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;

}
mods['./QRRSBlock']=function(module){
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;

}
mods['./QRUtil']=function(module){
var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;

}
mods['./index']=function(module){
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;

}
return require('./index')})();
async function compressed(files){
 let enc=new TextEncoder(),parts=[],central=[],offset=0,sz=0
 function num(a,n){return Array.from({length:n},(_,i)=>(a>>>(8*i))&255)}
 for(let [path,data] of Object.entries(files)){
 let name=enc.encode(path),bytes=typeof data==='string'?enc.encode(data):data,c=-1
 for(let b of bytes){c^=b;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}
 let payload=bytes,method=0
 if(typeof CompressionStream!=='undefined')try{let cs=new CompressionStream('deflate-raw');payload=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(cs)).arrayBuffer());method=8}catch{}
 let common=[20,0,0,0,method,0,0,0,33,0,...num(~c,4),...num(payload.length,4),...num(bytes.length,4),...num(name.length,2),0,0],local=new Uint8Array([80,75,3,4,...common,...name]),dir=new Uint8Array([80,75,1,2,20,0,...common,...Array(10).fill(0),...num(offset,4),...name])
 parts.push(local,payload);central.push(dir);offset+=local.length+payload.length;sz+=dir.length
 }
 return new Blob([...parts,...central,new Uint8Array([80,75,5,6,0,0,0,0,...num(central.length,2),...num(central.length,2),...num(sz,4),...num(offset,4),0,0])],{type:'application/zip'})
}
let profiles=[],catalog=[],selection=new Set(),qrCache='',qrValue=''
function upgrade(a){return Object.assign({position:'',seal:'',multi:false,rec:'',url:'',digits:'ar',iso:'',wm:'',water:false,locked:false,profile:''},a)}
const latin=s=>String(s).replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x))
function nums(s,a=d){return a.digits==='ar'?String(s).replace(/[0-9]/g,x=>'٠١٢٣٤٥٦٧٨٩'[x]):latin(s)}
const hijri=new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura-nu-latn',{day:'2-digit',month:'2-digit',year:'numeric',timeZone:'UTC'})
function parts(iso){let p=Object.fromEntries(hijri.formatToParts(new Date(iso+'T12:00:00Z')).map(i=>[i.type,i.value]));return [p.year,p.month,p.day].join('-')}
function parseDate(t,cal){
 let z=latin(t).trim().replace(/[\u200e\u200fهـم\s]/g,'').split(/[./-]/)
 if(z.length!==3||z.some(s=>!/^\d{1,4}$/.test(s)))return ''
 if(z[2].length===4)z.reverse()
 let [y,m,b]=z.map(Number),s=[y,String(m).padStart(2,'0'),String(b).padStart(2,'0')].join('-')
 if(y<1200||y>2300||m<1||m>12||b<1||b>31)return ''
 if(cal==='g'){let x=new Date(s+'T12:00:00Z');return +x&&x.toISOString().slice(0,10)===s?s:''}
 let lo=Math.floor(Date.UTC(1780,0,1)/86400000),hi=Math.floor(Date.UTC(2900,0,1)/86400000)
 while(lo<=hi){let mid=Math.floor((hi+lo)/2),iso=new Date(mid*86400000).toISOString().slice(0,10),v=parts(iso);if(v===s)return iso;if(v<s)lo=mid+1;else hi=mid-1}
 return ''
}
function dateText(iso,cal){return (cal==='h'?parts(iso):iso).replaceAll('-','/')+(cal==='h'?' هـ':' م')}
function pickDate(s){if(!s)return;d.iso=s;d.date=dateText(s,d.calendar);refresh()}
function changeCal(cal){let iso=d.iso||parseDate(d.date,d.calendar);if(d.date&&!iso){alert('اكتب التاريخ بالأرقام بصيغة سنة/شهر/يوم أو اختر اليوم من التقويم.');panel();return}d.calendar=cal;if(iso)pickDate(iso);else refresh()}
function dateHelp(){let b=$('dateHelp');if(b)b.textContent=d.iso?nums('الموافق '+dateText(d.iso,d.calendar==='h'?'g':'h')):d.date?'تحقق من اليوم والشهر والسنة لتفعيل التحويل.':'اختر التقويم ثم اكتب سنة/شهر/يوم أو اختر يومًا ميلاديًا.'}
function qrGrid(url){if(!/^https?:\/\//i.test(url))throw Error();let u=new URL(url);if(!['https:','http:'].includes(u.protocol)||u.href.length>650||u.username||u.password)throw Error();let q=new LocalQR(-1,0);q.addData(u.href);q.make();return q.modules}
function qrCode(s){if(!s.trim())return '';if(s===qrCache)return qrValue;qrCache=s;qrValue=''
 try{let a=qrGrid(s.trim()),c=document.createElement('canvas');c.width=c.height=(a.length+8)*7;let ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='black';a.forEach((row,y)=>row.forEach((on,x)=>{if(on)ctx.fillRect((x+4)*7,(y+4)*7,7,7)}));qrValue=c.toDataURL('image/png')}catch{}return qrValue}
function pageHTML(){
 let raw=reportMarkup(),head=raw.slice(0,raw.indexOf('<div class="topic"')),cover=raw.slice(head.length,raw.indexOf('<div class="proof"')),proof=raw.slice(raw.indexOf('<div class="proof"'),raw.indexOf('<footer>')),foot=raw.slice(raw.indexOf('<footer>'))
 let qr=qrCode(d.url),stamp=qr?'<img class="qr" alt="رمز رابط التقرير" src="'+qr+'">':''
 if(qr)head=head.replace('</header>',stamp+'</header>')
 let rec='<div class="recommend"><h2>التوصيات</h2><div class="val '+(d.rec?'':'empty')+'" tabindex="0" data-field="rec">'+esc(nums(d.rec||'اضغط هنا لكتابة التوصيات'))+'</div></div>'
 let title='<div class="brief">'+esc(nums(d.title||'تقرير البرنامج'))+'</div>'
 return [head+cover+proof+(d.rec.trim()?rec:'')+foot]
}
function pageStyle(){return '--safe:'+(ink()==='#ffffff'?d.color:'#163139')+';--c:'+d.color+';--ink:'+ink()+';font-family:'+d.font+',SansA,Arial;font-size:'+d.size+'px'}
function sheets(){let pages=pageHTML();return pages.map((v,i)=>'<div class="sheet '+(d.mono?'mono':'')+'" data-look="'+d.look+'" style="'+pageStyle()+'">'+v+(d.water&&d.wm?'<img class="watermark" alt="" src="'+d.wm+'">':'')+'<div class="folio">'+(pages.length>1?nums('صفحة '+(i+1)+' من '+pages.length):'')+'</div></div>').join('')}
function missingFields(){let keys=['school','title',...optional.filter(shown),'proof','position','person','principal'],missing=keys.filter(k=>!d[k].trim()).map(k=>labels()[k]);active().forEach((a,i)=>{if(!a.src)missing.push('صورة '+(i+1))});let total=keys.length+d.n
 if(d.url.trim()){total++;if(!qrCode(d.url))missing.push('رابط QR')}
 if(shown('date')&&d.date.trim()&&!d.iso&&!parseDate(d.date,d.calendar))missing.push('صيغة التاريخ')
 return {missing,percent:Math.round((total-missing.length)*100/total)}}
function render(){
 let p=$('paper');p.innerHTML=sheets();
 let {missing,percent}=missingFields();$('completion').value=percent;$('pct').textContent=nums('اكتمل '+percent+'%');$('pct').title=missing.join('، ');$('lockBtn').textContent=d.locked?'فك القفل':'اعتماد'
 let o=$('archive')?.selectedOptions[0];if(o&&o.value===d.id)o.textContent=d.title||'تقرير بلا عنوان'
 for(let e of document.querySelectorAll('#panel input,#panel textarea,#panel button,#panel select,.quick input,.quick select,#undoBtn'))if(e.id!=='archive')e.disabled=d.locked||(e.id==='undoBtn'&&!stack.length)||e.hasAttribute('data-stop')
 p.inert=d.locked;bindDirect(p);for(let el of p.querySelectorAll('.slot')){el.setAttribute('role','button');el.setAttribute('aria-label',el.classList.contains('slot')?'إضافة أو تغيير صورة':'تعديل '+el.textContent)}dateHelp();if($('qrHelp'))$('qrHelp').textContent=d.url&&!qrCode(d.url)?'أدخل رابطًا كاملًا يبدأ بـ https:// أو استخدم رابطًا أقصر.':'يظهر الرمز أعلى التقرير عند إدخال الرابط.'
 scale()
}
function tooTall(el){return [...el.querySelectorAll('.sheet')].some(p=>p.scrollHeight>1123||[...p.querySelectorAll('.tile')].some(t=>t.firstChild.offsetHeight<34))}
function scale(){let p=$('paper'),s=p.parentNode,z=Math.min(1,s.parentNode.clientWidth/794);s.style.width=794*z+'px';s.style.height=1122*z+'px';p.style.transform='scale('+z+')';$('warning').textContent=tooTall(p)?'المحتوى يتجاوز حدود الورقة. قلّل الخط أو اختصر النص قبل الطباعة.':''}
function toggleLock(){if(!ready||busy||(!d.locked&&!validate14()))return;if(!confirm(d.locked?'فك الاعتماد للسماح بتعديل التقرير؟':'اعتماد التقرير ومنع تعديله بالخطأ؟ '+(missingFields().missing.length?'توجد حقول غير مكتملة.':'')))return;d.locked=!d.locked;switchTo(d)}
async function watermarkFile(){let f=document.createElement('input');f.type='file';f.accept='image/png,image/jpeg,image/webp';f.onchange=async()=>{if(!f.files.length||d.locked||!allowImage14(f.files[0]))return;let url=URL.createObjectURL(f.files[0]);busy++;try{d.wm=await raster(url,680,680,'resize',true);d.water=true;refresh()}catch{alert('تعذّر فتح الشعار')}finally{busy--;URL.revokeObjectURL(url)}};f.click()}
const identity=['school','teacher','person','principal','position','gender','role','look','color','font','size','wm','water','digits','calendar']
function profileData(a){return Object.fromEntries(identity.map(k=>[k,a[k]]))}
function saveProfile(){if(!ready||busy)return;let name=prompt('اسم الملف التعريفي',d.profile||[d.school,d.teacher].filter(Boolean).join(' • '))?.trim();if(!name)return;if(name.length>100)return alert('اختر اسمًا لا يتجاوز 100 حرف.')
 if(profiles.some(x=>x.name===name)&&!confirm('تحديث بيانات هذا الملف؟ لن تتغير التقارير السابقة.'))return
 profiles=profiles.filter(x=>x.name!==name);profiles.push({name,values:profileData(d)});if(!d.locked)d.profile=name;persist();refreshProfiles();note('تم حفظ الملف التعريفي')}
function refreshProfiles(){$('profiles').innerHTML='<option value="">تقرير من ملف تعريفي…</option>'+profiles.map((p,i)=>'<option value="'+i+'">'+esc(p.name)+'</option>').join('')}
function fromProfile(i){if(i===''||busy||!ready)return;persist();let p=profiles[i];switchTo({...fresh(),...p.values,profile:p.name});refreshProfiles()}
function theme(dark){document.body.classList.toggle('dark',dark);$('themeBtn').textContent=dark?'الوضع الفاتح':'الوضع الداكن';try{localStorage.setItem('schoolTheme',dark?'dark':'light')}catch{}}
function setup(){refreshProfiles();try{theme(localStorage.getItem('schoolTheme')==='dark')}catch{}}
function dateOf(x){return x.iso||parseDate(x.date,x.calendar)}
async function openArchive(){
 if(busy||!ready)return;persist();try{catalog=(await getAll()).map(upgrade);if(docs.some(meta=>!catalog.some(x=>x.id===meta.id)))throw Error();catalog.sort((a,b)=>dateOf(b).localeCompare(dateOf(a)));selection.clear();$('filterForm').reset();drawList();$('libraryBox').showModal()}catch{alert('تعذّر فتح الأرشيف. تأكد من السماح بالتخزين المحلي.')}}
function filtered(){let q=$('query').value.trim().toLowerCase(),a=$('fromDay').value,b=$('toDay').value;return catalog.filter(x=>{let date=dateOf(x);return [x.title,x.school,x.teacher,x.profile].join(' ').toLowerCase().includes(q)&&(!a||date>=a)&&(!b||date&&date<=b)})}
function drawList(){if($('fromDay').value&&$('toDay').value&&$('fromDay').value>$('toDay').value){$('results').textContent='تاريخ البداية بعد تاريخ النهاية.';return}let arr=filtered();$('found').textContent=arr.length+' تقرير • المحدد '+selection.size
 $('results').innerHTML=arr.map(x=>{let i=catalog.indexOf(x);return '<div class="docrow"><label><input type="checkbox" '+(selection.has(i)?'checked':'')+' onchange="markReport('+i+',this.checked)"><span><b>'+esc(x.title||'تقرير بلا عنوان')+'</b><br><small>'+esc([x.school,x.profile,x.date,x.locked?'معتمد':'مسودة'].filter(Boolean).join(' • '))+'</small></span></label><button onclick="openItem('+i+')">فتح</button></div>'}).join('')||'<p>لا توجد تقارير مطابقة.</p>'}
function markReport(i,v){if(v)selection.add(i);else selection.delete(i);$('found').textContent=filtered().length+' تقرير • المحدد '+selection.size}
function selectVisible(){let ids=filtered().map(x=>catalog.indexOf(x)),all=ids.every(i=>selection.has(i));ids.forEach(i=>markReport(i,!all));drawList()}
function openItem(i){let x=catalog[i];$('libraryBox').close();switchTo(x)}
async function combined(){
 if(!selection.size)return alert('حدّد التقارير المراد دمجها أولًا.')
 let current=d,html='',list=[...selection].map(i=>catalog[i]);try{for(let x of list){d=x;html+=sheets()}}finally{d=current}
 let root=$('combined');root.innerHTML=html;let pages=root.querySelectorAll('.sheet')
 pages.forEach((p,i)=>p.querySelector('.folio').textContent=pages.length>1?nums('صفحة '+(i+1)+' من '+pages.length):'')
 try{await document.fonts.ready;await Promise.all([...root.querySelectorAll('img')].map(img=>img.decode()))}catch{root.innerHTML='';return alert('تعذّر تجهيز الصور للطباعة.')}
 if(tooTall(root)){root.innerHTML='';return alert('يوجد تقرير يتجاوز حدود الصفحة. راجع حجم النص قبل الدمج.')}
 $('libraryBox').close();document.body.classList.add('batch');window.print()
}
window.addEventListener('afterprint',()=>{document.body.classList.remove('batch');$('combined').textContent=''})
async function archiveZIP(){if(!catalog.length||busy)return;busy++;let btn=$('zipBtn');btn.disabled=true
 try{let files={},i=0;for(let item of catalog){btn.textContent='تجهيز '+(++i)+' / '+catalog.length;let name=String(i).padStart(3,'0')+'-'+(dateOf(item)||'report');files[name+'.html']=htmlCopy(item);await new Promise(ok=>setTimeout(ok,1))}
 files['restore.json']=JSON.stringify({format:'taqariri-v4',reports:catalog,profiles,current:d.id});download(await compressed(files),'reports-'+new Date().toISOString().slice(0,10)+'.zip')
 }catch{alert('تعذّر ضغط الملفات. جرّب النسخة الاحتياطية من القائمة.')}finally{busy--;btn.disabled=false;btn.textContent='تصدير الكل ZIP'}}

document.addEventListener('keydown',e=>{
 if(!e.target.matches('[role=tab]')||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
 let tabs=[...document.querySelectorAll('[role=tab]')],i=tabs.indexOf(e.target)
 let j=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowLeft'?1:-1)+tabs.length)%tabs.length
 e.preventDefault();tabs[j].click();tabs[j].focus()
})
const prefKey='taqariri.consent.v1',online14=location.protocol==='https:'
let consent14='',reported14=new Set()
try{consent14=localStorage.getItem(prefKey)||''}catch{}
function report14(type){
 if(reported14.has(type))return;reported14.add(type)
 try{sessionStorage.setItem('taqariri.diagnostics',JSON.stringify([...reported14]))}catch{}
 if(consent14==='yes'&&online14&&window.va)window.va('event',{name:'editor_'+type})
}
window.addEventListener('error',e=>{if(e.error)report14('error')})
window.addEventListener('unhandledrejection',()=>report14('promise'))
function analytics14(){
 if(!online14||consent14!=='yes'||document.getElementById('metrics14'))return
 window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}
 window.va('beforeSend',e=>consent14==='yes'?{...e,url:location.origin+'/'}:null)
 let script=document.createElement('script');script.id='metrics14';script.defer=true;script.src='/_vercel/insights/script.js';script.onerror=()=>report14('analytics_unavailable');document.head.append(script)
}
function choose14(choice){
 let previous=consent14;consent14=choice;try{localStorage.setItem(prefKey,choice)}catch{}
 $('privacyChoice').close()
 if(choice==='yes')analytics14()
 else if(previous==='yes'){persist();location.reload()}
}
function init14(){
 if(!online14)return
 if(!['yes','no'].includes(consent14))$('privacyChoice').showModal()
 else analytics14()
}
function validImage14(file){return file&&file.size>0&&file.size<=15*1024*1024&&/^image\/(jpeg|png|webp)$/i.test(file.type)}
function allowImage14(file){if(validImage14(file))return true;alert('اختر صورة بصيغة JPG أو PNG أو WebP بحجم لا يتجاوز 15 ميجابايت.');return false}
function validate14(){
 let bad=[]
 if(shown('number')&&d.number.trim()&&!/^[0-9]{1,7}$/.test(latin(d.number.trim())))bad.push('العدد يجب أن يكون رقمًا صحيحًا من ٠ إلى ٩٩٩٩٩٩٩.')
 if(shown('date')&&d.date.trim()&&!parseDate(d.date,d.calendar))bad.push('راجع تاريخ التنفيذ واكتبه بصيغة سنة/شهر/يوم حسب التقويم المختار.')
 if(d.url.trim()&&!qrCode(d.url))bad.push('أدخل رابطًا صالحًا يبدأ بـ https:// أو امسح خانة الرابط.')
 if(bad.length){alert(bad.join('\n'));return false}return true
}
const copied14=new Set()
function checkpoint14(doc){
 if(!db||!doc||copied14.has(doc.id))return
 copied14.add(doc.id)
 try{let t=db.transaction('reports','readwrite'),o=t.objectStore('reports')
 o.put({snapshot:snap(doc)},'recovery-'+doc.id)
 t.onabort=()=>{report14('recovery_write');note('تعذّر حفظ نسخة الاسترداد المحلية.')}}
 catch{report14('recovery_write')}
}
function recover14(){
 if(!db||!ready||busy)return alert('التخزين المحلي المتقدم غير متاح في هذا المتصفح.')
 let id=d.id,r=db.transaction('reports').objectStore('reports').get('recovery-'+id)
 r.onsuccess=()=>{if(d.id!==id)return;let old=r.result?.snapshot
 if(!old)return alert('لا توجد نسخة سابقة لهذا التقرير بعد. تتوفر بعد إعادة فتح التقرير المحفوظ.')
 if(confirm('فتح النسخة السابقة كتقرير مستقل مع الاحتفاظ بالتقرير الحالي؟')){persist();closeMenu();switchTo({...old,id:uid(),title:(old.title||'تقرير')+' (مسترد)'})}}
 r.onerror=()=>alert('تعذّر فتح النسخة السابقة.')
}

function setCloudLink(localId,remoteId,revision){if(!cloud.userId)return;cloud.id=remoteId;cloud.revision=revision;try{localStorage.setItem(cloudKey(localId),JSON.stringify({id:remoteId,revision}))}catch{}}
function queueCloud(payload={title:String(d.title||'تقرير').slice(0,200),content:snap(d)},link=null,localId=d.id){if(!cloud.enabled||!cloud.userId)return;try{localStorage.setItem(cloudQueueKey(localId),JSON.stringify({local_id:localId,remote_id:link?.id||cloud.id||null,revision:link?.revision??cloud.revision,title:payload.title,content:payload.content}))}catch{}cloudStatus('غير متصل — حُفظ محليًا وسيُزامن عند عودة الاتصال')}
async function sendCloud(payload,link,retry=false,localId=d.id){const path=link?.id?'/api/reports/'+encodeURIComponent(link.id):'/api/reports',body={title:payload.title,content:payload.content};if(link?.id)body.revision=link.revision;let response;try{response=await fetch(path,{method:link?.id?'PUT':'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})}catch{queueCloud(payload,link,localId);return null}if(response.status===409&&link?.id&&!retry){try{let remote=await fetch('/api/reports/'+encodeURIComponent(link.id),{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null);try{localStorage.setItem('taqariri-sync-conflict:'+cloud.userId+':'+localId,JSON.stringify({local:payload,remote}))}catch{}if(remote&&confirm('حدث تعارض في التقرير السحابي. اضغط موافق لاعتماد نسخة هذا الجهاز، أو إلغاء للاحتفاظ بالنسخة المحلية.'))return sendCloud(payload,{id:remote.id,revision:remote.revision},true,localId);cloudStatus('يوجد تعارض — بقيت نسختك المحلية محفوظة')}catch{cloudStatus('تعذر حل التعارض — بقيت نسختك المحلية محفوظة')}return null}if(!response.ok){if(response.status===503)queueCloud(payload,link,localId);if(response.status===403)cloudStatus('الحفظ السحابي غير متاح لهذه الباقة');else if(response.status===409)cloudStatus('تعذر الحفظ السحابي — بقيت النسخة المحلية محفوظة');else cloudStatus('تعذر الحفظ السحابي — بقيت النسخة المحلية');return null}return response.json()}
async function flushCloudQueue(){if(!cloud.enabled||!cloud.userId||!navigator.onLine)return;const prefix='taqariri-sync-queue:'+cloud.userId+':',items=[];for(let i=0;i<localStorage.length;i++){const storageKey=localStorage.key(i);if(!storageKey?.startsWith(prefix))continue;try{const item=JSON.parse(localStorage.getItem(storageKey));if(item?.local_id&&item?.content)items.push(item)}catch{}}for(const item of items){const result=await sendCloud({title:item.title,content:item.content},item.remote_id?{id:item.remote_id,revision:item.revision}:null,false,item.local_id);if(result){setCloudLink(item.local_id,result.id,result.revision);try{localStorage.removeItem(cloudQueueKey(item.local_id))}catch{}}}}
async function cloudSave(){if(!cloud.enabled||!ready)return;if(cloud.saving){cloud.pending=true;return}cloud.saving=true;cloudStatus('جارٍ الحفظ السحابي…');const localId=d.id,payload={title:String(d.title||'تقرير').slice(0,200),content:snap(d)},link=cloud.id?{id:cloud.id,revision:cloud.revision}:readCloudLink(localId);try{const result=await sendCloud(payload,link,false,localId);if(result){setCloudLink(localId,result.id,result.revision);try{localStorage.removeItem(cloudQueueKey(localId))}catch{}cloudStatus('تم الحفظ السحابي · الإصدار '+result.revision)}}finally{cloud.saving=false;if(cloud.pending){cloud.pending=false;scheduleCloud()}}}
function scheduleCloud(){if(!cloud.enabled)return;cloud.pending=true;clearTimeout(cloud.timer);cloud.timer=setTimeout(()=>{cloud.pending=false;if(navigator.onLine)void cloudSave();else queueCloud()},1200)}
async function setupCloud(){try{const account=await fetch('/api/account',{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null),entitlements=await fetch('/api/entitlements',{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null);if(!account?.authenticated||!entitlements?.cloud_reports)return;cloud.enabled=true;cloud.userId=account.user.id;const link=readCloudLink(d.id);if(link){cloud.id=link.id;cloud.revision=link.revision}cloudStatus('الحفظ السحابي التلقائي متاح');if(navigator.onLine)void flushCloudQueue().then(()=>cloudSave())}catch{}}
async function openSync(id){if(!ready||busy)return;busy++;try{const [r,a]=await Promise.all([fetch('/api/reports/'+encodeURIComponent(id),{credentials:'same-origin',cache:'no-store'}),fetch('/api/account',{credentials:'same-origin',cache:'no-store'})]);if(!r.ok||!a.ok)throw Error();const info=await a.json(),remote=await r.json();if(!info.authenticated||!info.user?.id||remote.id!==id||!Number.isInteger(remote.revision))throw Error();const report=validate(remote.content);if(confirm('فتح نسخة محلية مرتبطة بالتقرير السحابي؟ لن تُحذف أي نسخة موجودة على هذا الجهاز.')){persist();const local={...report,id:uid()};switchTo(local);setCloudLink(local.id,remote.id,remote.revision);note('تم فتح الإصدار '+remote.revision+' من التقرير السحابي')}}catch{alert('تعذّر فتح التقرير السحابي. تحقق من الحساب والاشتراك.')}finally{busy--}}
window.addEventListener('online',()=>{if(cloud.enabled)void flushCloudQueue().then(()=>cloudSave())})
boot();init14()
