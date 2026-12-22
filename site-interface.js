(() => {
  if (typeof document === "undefined") return;

const $=s=>document.querySelector(s), ar=()=>document.documentElement.lang==='ar';
const art={
 medicine:'<path d="M6 4H4v6a6 6 0 0 0 12 0V4h-2M6 3v3m8-3v3M10 16v3a6 6 0 0 0 12 0v-3"/><circle cx="22" cy="12.5" r="3.2"/>',
 surgery:'<path d="m13 13 9-10a2.15 2.15 0 0 1 3 3l-10 9M10 13l-7 8c3 3 8 3 11 0l3-4-5-5zM7 20l4-4M4 5h6M7 2v6"/>',
 community:'<circle cx="14" cy="9" r="4"/><path d="M7 23v-1a7 6 0 1 1 14 0v1zM6 7a3 3 0 0 0 0 6M22 7a3 3 0 0 1 0 6M6 16q-4 0-4 5M22 16q4 0 4 5"/>',
 informatics:'<rect x="3" y="4" width="22" height="16" rx="3"/><path d="M14 21v3m-5 0h10M6 13h4l2-5 3.5 8 2.5-5 1 2h3"/>',
 research:'<path d="M10 3h8M12 3v8L4 22q-1 3 2.5 3h15q3.5 0 2-3L16 11V3M8 17q3-2 6 0t6 0M12 21h.1M16 21h.1"/>',
 radiology:'<path d="M3 9V5q0-2 2-2h4m10 0h4q2 0 2 2v4M3 19v4q0 2 2 2h4m10 0h4q2 0 2-2v-4M14 6v16M11 8q-5 0-5 4m11-4q5 0 5 4M11 12q-5 0-5 4m11-4q5 0 5 4M11 16q-4 0-4 4m10-4q4 0 4 4"/>'
};
const words = {
  medicine: 'باطنة الباطنة باطنه الباطنه ميديسن مديسن',
  surgery: 'جراحة الجراحة جراحه الجراحه سيرجري السيرجري',
  community: 'طب المجتمع مجتمع كميونتي كوميونتي الكميونتي',
  informatics: 'المعلوماتية معلوماتية الانفورماتكس انفورماتكس انفورماتيكس المعلوماتية الطبية',
  research: 'البحث الابحاث بحث ريسيرش الريسيرش',
  radiology: 'اشعة الاشعة راديولوجي الراديولوجي راديو الراديو'
};
const aliases = [
  [/^(Mock|تجريبي) /i,'mock تجريبي'],
  [/^AI in Healthcare|artificial intelligence/i, 'ai ذكاء اصطناعي'],
  [/electronic health records/i,'ehr'], [/clinical decision support/i,'cds'],
  [/^hypertension$/i,'htn الضغط'], [/^acute coronary syndromes/i,'acs'],
  [/^multiple sclerosis/i,'ms'], [/^acute kidney injury/i,'aki'],
  [/^chronic kidney disease/i,'ckd'], [/systemic lupus erythematosus/i,'sle'],
  [/^heart failure/i,'hf فشل القلب'], [/^asthma$/i,'ربو الربو'],
  [/^arrhythmias/i,'اضطرابات النظم'], [/^liver cirrhosis/i,'تليف الكبد'],
  [/^pulmonary embolism/i,'pe'], [/^community.acquired pneumonia/i,'cap'],
  [/^telemedicine/i,'طب عن بعد']
];
const normalize = s=>String(s).toLowerCase()
  .replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[ً-ْـ]/g,'')
  .replace(/[٠-٩]/g,ch=>String(ch.charCodeAt(0)-1632))
  .replace(/[^a-z0-9ء-ي]+/g,' ').trim();
const byId = new Map(SUBJECTS.map(s=>[s.id,s]));
const icon = id=>'<span class="glyph" aria-hidden="true"><svg viewBox="0 0 28 28">'+art[id]+'</svg></span>';
const arrow='<svg class="jump" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const countLabel=n=>'<bdi dir="ltr">'+n.toLocaleString('en')+'</bdi> <span class="ar">سؤال</span><span class="en">questions</span>';
const pick=(a,b)=>ar()?a:b;
const index=window.GIFT445_ORIGINAL_BATCH_INDEX;
const field=$('#lookup'), results=$('#matches');
const bell=$('.news'), updates=$('#updates');
let opened=false;
let catalog, hits=[], focused=-1;
for (const s of SUBJECTS) {
  const b=$('[data-subject="'+s.id+'"]');
  const n=Object.values(index[s.id]).reduce((a,v)=>a+v.length,0);
  b.innerHTML='<span class="tilehead">'+icon(s.id)+'<span class="code" lang="en">'+s.code+'</span></span><h3><bdi dir="ltr">'+s.name+'</bdi></h3><span class="bottomrow"><span class="count">'+countLabel(n)+'</span>'+arrow+'</span>';
}
function makeCatalog(){
 const data=[];
 for(const s of SUBJECTS){
  const {id,name}=s;
  const bank=id==='informatics'?window.GIFT445_INFORMATICS_BANK:null;
  const questions=bank?bank.entries(QUESTION_BANK):questionsFor(id).filter(q=>isQuestionAvailableInLecture(q,id));
  const groups=(id==='surgery'&&window.GIFT445_SURGERY_COURSE_CATALOG)||window['GIFT445_'+id.toUpperCase()+'_CATALOG']||[];
  data.push({id,kind:'subject',name,desc:s.code,alias:words[id]+' '+s.code,go:()=>openSubject(id)});
  const totals=new Map();
  if(!bank) for(const q of questions){
    for(const lecture of new Set(lectureTitlesForQuestion(q,id))){
      const key=(q.cycle||'')+'|'+lecture;
      totals.set(key,(totals.get(key)||0)+1);
    }
  }
  for(const {block,assessment,lectures} of groups)for(const title of lectures){
    const cycle=id==='medicine'?block:null;
    const count=bank?bank.lecture(questions,[title],assessment).length:totals.get((cycle||'')+'|'+title);
    if(!count)continue;
    const label=lectureDisplayName(id,title);
    const alias=aliases.filter(([pattern])=>pattern.test(label)).map(([,v])=>v).join(' ');
    data.push({id,kind:'lecture',name:label,count,assessment,alias,group:block,
      desc:[name,cycle,assessment].filter(Boolean).join(' · '),
      go:()=>openLecture(id,cycle,title,false,bank?assessment:null)});
  }
  const sets=Object.entries(index[id]).sort(([a],[b])=>parseInt(b.split('|')[1])-parseInt(a.split('|')[1]));
  for(const [key,ids] of sets){
    if(!ids.length)continue;
    const [assessment,batch]=key.split('|');
    data.push({id,kind:'batch',name:batchDisplayName(id,batch,assessment),count:ids.length,assessment,
       alias:'دفعة باتش '+(batch.endsWith('resit')?'اعادة اعاده':''),desc:name,group:assessment,
       go:()=>openCollection(id,'batch',assessment,batch)});
  }
 }
 for(const r of data){
  const term=r.assessment==='Midterm'?'ميد الميد':r.assessment==='Final'?'فاينل الفاينل':'';
  r.title=normalize(r.name);r.extra=normalize(r.alias);
  r.meta=normalize([r.desc,byId.get(r.id).code,words[r.id],r.group||'',term].join(' '));
 }
 return data;
}
function rank(row,query){
 if(row.title===query)return 0;
 let price=0;
 for(const part of query.split(' ')){
   const a=row.title.split(' '), b=row.extra.split(' '), c=row.meta.split(' ');
   if(a.includes(part))price+=1;
   else if(b.includes(part))price+=2;
   else if(a.some(x=>x.startsWith(part)))price+=4;
   else if(c.includes(part))price+=7;
   else if(part.length>=3 && (row.title.includes(part)||row.extra.includes(part)))price+=10;
   else if(part.length>=3 && row.meta.includes(part))price+=14;
   else return Infinity;
 }
 return price + (row.kind==='subject' ? 0 : row.kind==='lecture' ? 0.1 : 0.2);
}
function rowButton(row){
 const button=document.createElement('button');
 button.type='button';button.className='result';
 button.style.setProperty('--subject-color',byId.get(row.id).color);
 button.innerHTML=icon(row.id)+'<span class="item-copy" dir="ltr"><b></b><small></small></span>'+arrow;
 button.querySelector('b').textContent=row.name;
 button.querySelector('small').textContent=row.desc;
 button.onclick=()=>{
   dismiss();field.value='';field.blur();
   row.go();
   const title=workspaceElement.querySelector('.workspace-head h2');
   if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
 };
 return button;
}
function dismiss(){
 results.hidden=true;field.setAttribute('aria-expanded','false');
 field.removeAttribute('aria-activedescendant');focused=-1;
 $('#hit-count').textContent='';
}
function highlight(i,scroll){
 if(!hits.length)return;
 if(focused>=0)results.children[focused]?.setAttribute('aria-selected','false');
 focused=(i+hits.length)%hits.length;
 const b=results.children[focused];
 b.setAttribute('aria-selected','true');
 field.setAttribute('aria-activedescendant',b.id);
 if(scroll)b.scrollIntoView({block:'nearest'});
}
function search(){
 const query=normalize(field.value);
 if(!query)return dismiss();
 catalog??=makeCatalog();
 hits=catalog.map(row=>({row,score:rank(row,query)})).filter(r=>Number.isFinite(r.score))
   .sort((a,b)=>a.score-b.score).map(r=>r.row);
 if(/^[a-z]{2}$/.test(query)){
   const exact=hits.filter(x=>x.title.split(' ').includes(query)||x.extra.split(' ').includes(query));
   if(exact.length)hits=exact;
 }
 const frag=document.createDocumentFragment();
 for(const [i,row] of hits.entries()){
   const b=rowButton(row);b.tabIndex=-1;b.id='hit-'+i;
   b.setAttribute('role','option');b.setAttribute('aria-selected','false');
   b.onpointermove=e=>{if(e.pointerType==='mouse'&&focused!==i)highlight(i,false)};
   b.onmousedown=e=>e.preventDefault();
   frag.append(b);
 }
 const empty=pick('ما لقينا نتيجة. جرّب جزءًا من اسم المحاضرة بالإنجليزية.','No results. Try a shorter lecture title.');
 if(!hits.length)frag.append(empty);
 results.replaceChildren(frag);results.hidden=false;results.scrollTop=0;
 field.setAttribute('aria-expanded','true');focused=-1;field.removeAttribute('aria-activedescendant');
 $('#hit-count').textContent=hits.length?pick('عدد النتائج '+hits.length,hits.length+' results'):empty;
 if(hits.length)highlight(0,false);
}
field.oninput=field.onfocus=search;
field.onclick=()=>{if(results.hidden)search()};
field.onkeydown=e=>{
 if(e.isComposing)return;
 if(e.key==='Tab')return dismiss();
 if(e.key==='Escape'){e.preventDefault();dismiss();field.blur();return}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();
   if(results.hidden)search();
   else highlight(focused+(e.key==='ArrowDown'?1:-1),true);
 }
 if(e.key==='Enter'&&!results.hidden&&focused!==-1){e.preventDefault();results.children[focused].click()}
};
const news=v=>{updates.hidden=!v;bell.setAttribute('aria-expanded',String(v))};
bell.onclick=()=>news(updates.hidden);
$('.miss').onclick=()=>showMistakes();
function countMissed(){
 const n=availableMistakes().filter(r=>!r.entry.mastered).length;
 $('.miss b').textContent=n;$('.miss b').hidden=!n;
}
new MutationObserver(countMissed).observe(mistakesPanel,{childList:true});countMissed();
$('.home').onclick=()=>{closeWorkspace();field.value='';dismiss();window.scrollTo(0,0)};
function labels(){
 field.placeholder=pick('ابحث عن مادة أو محاضرة أو دفعة','Subject, lecture or batch');
 field.setAttribute('aria-label',field.placeholder);
 results.setAttribute('aria-label',pick('نتائج البحث','Search results'));
 bell.setAttribute('aria-label',pick('التحديثات','Updates'));
 if(!results.hidden)search();
 $('.meter')?.setAttribute('aria-label',pick('تقدّم الحل','Quiz progress'));
 if($('.open-map'))$('.open-map').title=pick('خريطة الأسئلة','Question map');
}
labels();new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('click',e=>{
 if(!e.target.closest('.find-area'))dismiss();
 if(!e.target.closest('#updates,.news'))news(false);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!updates.hidden){news(false);bell.focus()}
 if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.closest('input,select,textarea')&&!$('.workspace.visible')){
   e.preventDefault();field.focus();field.select();
 }
});

// Non-quiz screens use the bank's own buttons, order and event handlers.
const ws=workspaceElement;
const duo=(a,b)=>'<span class="ar">'+a+'</span><span class="en">'+b+'</span>';
const stroke=d=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
const symbols={
  pencil:stroke('m15 5 4 4M4 20l4.5-1L21 6.5a1.4 1.4 0 0 0 0-2L19.5 3a1.4 1.4 0 0 0-2 0L5 15.5 4 20ZM13 20h7'),
  book:stroke('M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14'),
  paper:stroke('M5 3h10l4 4v14H5zM14 3v6h5M9 12h6m-6 4h5'),
  groups:stroke('m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5'),
  mix:stroke('M3 6h2q3 0 7 6t7 6h2m-3 3 3-3-3-3M3 18h2q2 0 4-3M15 9q2-3 4-3h2m-3-3 3 3-3 3'),
  clock:stroke('M20 12a8 8 0 1 1-8-8 8 8 0 0 1 8 8M12 7v5l3 2'),
  down:stroke('m6 9 6 6 6-6'),
  lens:stroke('M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6'),
  grid:stroke('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z')
};
function node(tag,cls,markup=''){
 const el=document.createElement(tag);el.className=cls;el.innerHTML=markup;return el;
}
function decorate(head,id){
 const s=byId.get(id);
 ws.style.setProperty('--subject-color',s.color);
 head.prepend(node('div','course-icon',icon(id)));
 if(head.dataset.course){
   const all=Object.values(index[id]).reduce((n,ids)=>n+ids.length,0);
   const source=id==='surgery' ? duo(' في دفعات القيفت',' in Gift batches') : duo(' في اختبارات الدفعات',' in batch exams');
   const label=head.querySelector('.workspace-label');
   label.remove();
   head.querySelector('h2').after(node('div','course-info',countLabel(all)+source));
 }
}
function simpleTotal(n){
 return '<bdi dir="ltr">'+n.toLocaleString('en')+'</bdi>';
}
function searchWithin(area,items,options={}){
 const bar=node('div','scope-filter');
 const box=node('label','filter-entry',symbols.lens);
 const input=node('input','within');
 input.type='search';input.dir='auto';input.autocomplete='off';input.spellcheck=false;
 input.dataset.en=options.batch?'Find a batch':'Find a lecture';
 input.dataset.ar=options.batch?'ابحث برقم الدفعة':'ابحث عن محاضرة';
 input.placeholder=pick(input.dataset.ar,input.dataset.en);
 input.setAttribute('aria-label',input.placeholder);
 box.append(input);bar.append(box);
 let term;
 if(options.batch){
  term=node('select','paper-type');
  term.setAttribute('aria-label',pick('نوع الاختبار','Exam type'));
  for(const v of ['',...new Set(items.map(e=>e.dataset.assessment))]){
   const o=new Option(v||'All exams',v);term.add(o);
  }
  bar.append(term);
 }
 const empty=node('p','filter-empty',duo('لا توجد نتائج مطابقة.','No matching results.'));
 empty.hidden=true;
 const groupNodes=[...area.querySelectorAll('.lecture-mix-group,.batch-group')];
 const records=items.map(e=>{
   const title=e.dataset.lecture||e.querySelector('input')?.dataset.lecture||e.querySelector('strong')?.textContent||'';
   const alias=aliases.filter(([test])=>test.test(title)).map(([,a])=>a).join(' ');
   const group=e.closest('.lecture-mix-group')?.querySelector('h3')?.textContent||'';
   // Mock IDs track saved attempts, not the number shown in the menu.
   const batch=e.dataset.batch||'';
   return {el:e,key:normalize([title,alias,group,batch.startsWith('mock-')?'':batch].join(' '))};
 });
 function filter(){
  const parts=normalize(input.value).split(' ').filter(Boolean);
  let n=0;
  for(const {el,key} of records){
    el.hidden=Boolean(term?.value && term.value!==el.dataset.assessment)||!parts.every(q=>q.length<=2?(options.batch?key.includes(q):key.split(' ').some(x=>x.startsWith(q))):key.includes(q));
    if(!el.hidden)n++;
  }
  for(const g of groupNodes)g.hidden=!g.querySelector(':is(.direct-lecture-card,.lecture-mix-option,.batch-card):not([hidden])');
  empty.hidden=n>0;
 }
 input.oninput=filter;
 if(term)term.onchange=filter;
 if(options.mixer)area.before(bar,empty);
 else area.prepend(bar,empty);
}
function localFilters(){
 for(const input of ws.querySelectorAll('.within')){
   input.placeholder=pick(input.dataset.ar,input.dataset.en);
   input.setAttribute('aria-label',input.placeholder);
 }
 for(const sel of ws.querySelectorAll('.paper-type')){
   sel.setAttribute('aria-label',pick('نوع الاختبار','Exam type'));
   for(const opt of sel.options)opt.textContent=({Midterm:pick('الميد','Midterm'),Final:pick('الفاينل','Final'),'':pick('كل الاختبارات','All exams')})[opt.value]||opt.value;
 }
}
new MutationObserver(localFilters).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
function foldContent(id,css,symbol,label,summary,panel,existing){
 const btn=existing||node('button','');
 btn.type='button';btn.classList.add('fold-trigger');
 panel.id=id;panel.classList.add('fold-body');panel.hidden=true;
 btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls',id);
 const caption=btn.querySelector('.batch-toggle-state');
 btn.innerHTML=symbol+'<span class="fold-title">'+label+'</span><span class="fold-count">'+summary+'</span><i>'+symbols.down+'</i>';
 // The existing batch-toggle handler also updates its accessible status.
 if(caption){caption.classList.add('sr');btn.append(caption)}
 else btn.onclick=()=>{panel.hidden=!panel.hidden;btn.setAttribute('aria-expanded',String(!panel.hidden))};
 const wrapper=node('section','fold '+css);
 wrapper.append(btn,panel);
 return wrapper;
}
// Move the existing buttons so opening a mock still follows normal batch navigation.
function groupSurgeryBatches(panel,items){
 const mocks=items.filter(card=>card.dataset.batch.startsWith('mock-'));
 if(!mocks.length)return;
 const originalGrid=panel.querySelector('.route-grid');
 const mockGrid=node('div','route-grid');
 for(const card of mocks){
   card.insertAdjacentHTML('beforeend',arrow);
   mockGrid.append(card);
 }
 function group(id,icon,title,grid){
   const section=node('section','batch-group '+id);
   const heading=node('h3','',icon+title);
   heading.id=id+'-title';
   section.setAttribute('aria-labelledby',heading.id);
   section.append(heading,grid);
   return section;
 }
 panel.append(
   group('mock-batches',symbols.pencil,duo('نماذج تجريبية','Mock sets'),mockGrid),
   group('gift-batches',symbols.groups,duo('دفعات القيفت','Gift batches'),originalGrid)
 );
}
function upgradeCourse(head){
 const id=head.dataset.course;
 const quick=ws.querySelector('.collection-card')?.closest('.route-section');
 const lect=ws.querySelector('.lecture-assessment-picker')?.closest('.route-section');
 const mix=ws.querySelector('.lecture-mix-card');
 const batch=ws.querySelector('.batch-toggle');
 const cycles=ws.querySelector('.cycle-card')?.closest('.route-grid');
 const note=ws.querySelector(':scope > .source-note');
 const sections=[...ws.querySelectorAll(':scope > .route-section')];
 const fragment=document.createDocumentFragment();
 if(lect){
   lect.classList.add('by-lecture');
   const label=lect.querySelector('h3');
   label.innerHTML=symbols.book+duo('المحاضرات','Lectures');
   lect.querySelector('.route-section-head p').remove();
   if(mix){
     const start=node('span','mix-name',duo('دمج المحاضرات','Mix lectures'));
     mix.classList.remove('featured','route-card');
     mix.classList.add('mix-link');
     mix.replaceChildren(node('i','',symbols.mix),start);
     lect.querySelector('.route-section-head').append(mix);
   }
   for(const b of lect.querySelectorAll('.lecture-assessment-card')){
     const term=b.dataset.lectureAssessment;
     const area=lect.querySelector('[data-lecture-panel="'+CSS.escape(term)+'"]');
     area.id='lectures-'+term;
     b.setAttribute('aria-controls',area.id);
     const cards=[...area.querySelectorAll('.direct-lecture-card')];
     const enabled=cards.filter(el=>!el.disabled);
     const amount=enabled.length?simpleTotal(cards.length)+duo(' محاضرة',' lectures'):duo('عناوين فقط','Titles only');
     b.innerHTML='<strong>'+duo(term==='Midterm'?'الميد':'الفاينل',term)+'</strong><span>'+amount+'</span><i>'+symbols.down+'</i>';
     if(cards.length>=8)searchWithin(area,cards);
     for(const c of cards)c.insertAdjacentHTML('beforeend',c.disabled?'':arrow);
   }
   fragment.append(lect);
 }
 if(batch){
   const panel=ws.querySelector('#batch-list');
   const items=[...panel.querySelectorAll('.batch-card')];
   const info=panel.querySelector('.source-note');
   if(id==='surgery'){
     info?.remove();
     groupSurgeryBatches(panel,items);
   }
   else if(info)info.innerHTML=duo('الأسئلة والمفاتيح بترتيبها في القيفت الأصلي.','Questions and keys in the original Gift order.');
   if(id==='community'){
     const grid=panel.querySelector('.route-grid');
     for(const term of ['Midterm','Final']){
       const cards=items.filter(card=>card.dataset.assessment===term);
       if(!cards.length)continue;
       const section=node('section','batch-group community-batches');
       section.dataset.term=term;
       const list=node('div','route-grid');
       list.append(...cards);
       section.append(node('h3','',symbols.groups+duo(term==='Midterm'?'دفعات الميد':'دفعات الفاينل',term+' batches')),list);
       panel.append(section);
     }
     if(!grid.childElementCount)grid.remove();
   }
   searchWithin(panel,items,{batch:true});
   const unit=id==='surgery' ? duo(' مجموعة',' sets') : duo(' اختبار',' exams');
   fragment.append(foldContent('batch-list','by-batch',symbols.paper,duo('اختبارات الدفعات','Batch exams'),simpleTotal(items.length)+unit,panel,batch));
 }
 if(cycles){
   const grid=node('div','cycle-options');grid.append(cycles);
   fragment.append(foldContent('unit-list','by-cycle',symbols.groups,duo('التدريب حسب الوحدة','Practice by block'),simpleTotal(cycles.children.length)+duo(' وحدات',' blocks'),grid));
 }
 if(quick){
   quick.classList.add('quick');
   quick.querySelector('h3').insertAdjacentHTML('afterbegin',symbols.clock);
   quick.querySelector('.route-section-head p').remove();
   const all=quick.querySelector('[data-mode="all"]');
   if(all){
     all.querySelector('strong').innerHTML=duo('كل الأسئلة','All questions');
     const bank=id==='informatics'?window.GIFT445_INFORMATICS_BANK:null;
     const size=bank?bank.practice(bank.entries(QUESTION_BANK)).length:questionsFor(id).length;
     all.querySelector(':scope > span').innerHTML=countLabel(size);
   }
   for(const c of quick.querySelectorAll('[data-mode="assessment"]:not(:disabled)')){
     c.querySelector('span').innerHTML=countLabel(questionsForAssessment(id,c.dataset.assessment).length);
   }
   fragment.append(quick);
 }
 if(note){
   if(id==='informatics')note.innerHTML=duo('أسئلة المحاضرات من الميد والفاينل، وتبدأ بأحدث دفعة. كل اختبار دفعة يحتفظ بالأسئلة الأصلية وترتيبها.','Lecture practice uses both exams and starts with the newest batch. Batch exams keep the original question order.');
   if(id==='surgery')note.innerHTML=duo('محاضرات الميد مرتبة حسب جدول دفعة ٤٤٥.','Midterm lectures follow the 445 schedule.');
   if(id==='community')note.innerHTML=duo('المحاضرات مرتبة حسب جدول ٤٤٥ وتشمل الأسئلة المرتبطة بها من الميد والفاينل. في قسم الدفعات، كل اختبار بترتيبه الأصلي.','Lectures follow the 445 schedule and include relevant questions from both exams. Batch exams keep the original order.');
   if(['research','radiology'].includes(id)){
     note.innerHTML=duo('تضم محاضرات الميد أسئلتها من اختبارات الميد والفاينل. محاضرات الفاينل عناوين فقط، والاختبارات كاملة في قسم الدفعات.','Midterm lectures include relevant questions from both exams. Final lectures show titles only. Open Batch exams to see each exam in full.');
   }
   fragment.append(note);
 }
 for(const el of sections)if(el.parentNode===ws)el.remove();
 ws.append(fragment);
 localFilters();
}
function upgradeMenu(head){
 const id=head.dataset.course||head.dataset.cycle||head.dataset.mixer;
 if(!id)return;
 decorate(head,id);
 if(head.dataset.course)upgradeCourse(head);
 if(head.dataset.mixer){
   const area=ws.querySelector('.lecture-mix-groups');
   const items=[...area.querySelectorAll('.lecture-mix-option')];
   if(items.length>6)searchWithin(area,items,{mixer:true});
 }
}
function resumeProgress(){
 const copy=resumePanel.querySelector('.resume-copy');
 if(!copy||copy.querySelector('.resume-meter'))return;
 const ids=appState.quiz.questionIds.filter(id=>questionById.has(id));
 const done=ids.filter(id=>appState.quiz.answers[id]).length;
 const text=copy.querySelector('span');
 if(text){
   const nav=appState.navigation;
   const name=byId.get(nav.subjectId)?.name;
   text.replaceChildren(node('bdi','last-route',escapeHtml([name,nav.title||nav.lecture||nav.cycle].filter(Boolean).join(' · '))));
   text.querySelector('bdi').dir='ltr';
 }
 const block=node('div','resume-meter');
 block.innerHTML='<progress max="'+ids.length+'" value="'+done+'"></progress><bdi dir="ltr">'+done+' / '+ids.length+'</bdi>';
 copy.append(block);
}
new MutationObserver(resumeProgress).observe(resumePanel,{childList:true});
resumeProgress();
// Open on request only. Navigation always goes through the existing quiz handler.
function openMap(){
 const {answers,currentIndex}=appState.quiz;
 const questionIds=appState.quiz.questionIds.filter(id=>questionById.has(id));
 const dialog=node('dialog','question-map');
 dialog.setAttribute('aria-labelledby','map-name');
 const total=questionIds.length;
 const answered=questionIds.filter(id=>answers[id]).length;
 dialog.innerHTML='<header><h2 id="map-name">'+duo('خريطة الأسئلة','Question map')+'</h2><button type="button" class="close-button" aria-label="'+pick('إغلاق','Close')+'">×</button></header>'+
   '<div class="map-summary">'+duo('تمت الإجابة عن '+answered+' من '+total,answered+' of '+total+' answered')+'</div>'+
   '<form><input type="text" enterkeyhint="go" inputmode="numeric" required autocomplete="off" placeholder="'+pick('رقم السؤال','Question number')+'" aria-label="'+pick('رقم السؤال','Question number')+'"><button class="primary-button">'+duo('انتقال','Go')+'</button></form>'+
   '<label><input type="checkbox">'+duo('بدون إجابة فقط','Unanswered only')+'</label>'+
   '<div class="question-numbers"></div><p hidden>'+duo('أجبت عن كل الأسئلة.','All questions answered.')+'</p>';
 const grid=dialog.querySelector('.question-numbers'), box=dialog.querySelector('input[type=checkbox]');
 const input=dialog.querySelector('form input');
 function jump(i){
   dialog.close();
   if(i!==currentIndex)moveQuestion(i-currentIndex);
   window.scrollTo({top:0,behavior:'instant'});
   const title=ws.querySelector('h2');
   if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
 }
 const numbers=document.createDocumentFragment();
 questionIds.forEach((id,i)=>{
   const b=node('button',answers[id]?'done':'');
   b.type='button';b.textContent=i+1;
   if(i===currentIndex)b.setAttribute('aria-current','step');
   b.setAttribute('aria-label',pick('سؤال ','Question ')+(i+1)+' '+(answers[id]?pick('تمت الإجابة','answered'):pick('بدون إجابة','unanswered')));
   b.onclick=()=>jump(i);numbers.append(b);
 });
 grid.append(numbers);
 box.onchange=()=>{
    grid.classList.toggle('only-pending',box.checked);
    dialog.querySelector('p').hidden=!box.checked||total!==answered;
    grid.scrollTop=0;
 };
 input.oninput=()=>input.setCustomValidity('');
 dialog.querySelector('form').onsubmit=e=>{
   e.preventDefault();
   const value=input.value.trim().replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-1632));
   if(!/^\d+$/.test(value)||Number(value)<1||Number(value)>total){
     input.setCustomValidity(pick('أدخل رقمًا بين 1 و'+total,'Enter a number from 1 to '+total));input.reportValidity();return;
   }
   jump(Number(value)-1);
 };
 dialog.querySelector('button.close-button').onclick=()=>dialog.close();
 dialog.onclose=()=>dialog.remove();
 dialog.onclick=e=>{
   if(e.target!==dialog)return;
   const rect=dialog.getBoundingClientRect();
   if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
 };
 document.body.append(dialog);dialog.showModal();
 const here=grid.querySelector('[aria-current]');
 if(here)grid.scrollTop=here.offsetTop-(grid.clientHeight-here.offsetHeight)/2;
}
function installMap(){
 const counter=ws.querySelector('.quiz-progress');
 if(!counter||ws.querySelector('.mistake-practice'))return;
 const btn=node('button','open-map',symbols.grid);
 btn.type='button';btn.setAttribute('aria-haspopup','dialog');
 btn.append(node('span','sr',duo('خريطة الأسئلة','Question map')));
 counter.before(btn);btn.append(counter);
 btn.title=pick('خريطة الأسئلة','Question map');
 btn.onclick=openMap;
}
// Remember where a student opened a question. Browsing back doesn't restart a quiz.
let origin=null, restore=false;
document.addEventListener('click',e=>{
 const card=e.target.closest('.route-card');
 const head=ws.querySelector('[data-course]');
 if(head && card && !card.matches('.lecture-assessment-card')){
   const area=card.closest('.lecture-assessment-panel,.batch-panel,.cycle-options');
   const key=card.dataset.lecture||card.dataset.batch||card.dataset.cycle;
   origin=area&&key ? {
     id:head.dataset.course, panel:area.id, term:area.dataset.lecturePanel,
     key, assessment:card.dataset.assessment,
     query:area.querySelector('.within')?.value||'', exam:area.querySelector('select')?.value||'',
     offset:card.getBoundingClientRect().top
   } : null;
 }
 if(e.target.closest('.subject-card,.home,.workspace-head .close-button,.result,.miss,.lecture-mix-card'))origin=null;
 if(e.target.closest('[data-action="subject"]'))restore=!!origin;
},true);
function returnToRow(head){
 if(!restore)return;
 restore=false;
 if(!origin||origin.id!==head?.dataset.course)return;
 const trigger=ws.querySelector('[aria-controls="'+CSS.escape(origin.panel)+'"]');
 const area=document.getElementById(origin.panel);
 if(!trigger||!area)return;
 if(area.hidden)trigger.click();
 const input=area.querySelector('.within'), select=area.querySelector('select');
 if(select)select.value=origin.exam;
 if(input){input.value=origin.query;input.dispatchEvent(new Event('input'))}
 const row=[...area.querySelectorAll('.route-card')].find(b=>
   (b.dataset.lecture||b.dataset.batch||b.dataset.cycle)===origin.key&&b.dataset.assessment===origin.assessment
 );
 if(!row||row.hidden)return;
 row.focus({preventScroll:true});
 const offset=Math.max(20,Math.min(innerHeight-row.offsetHeight-15,origin.offset));
 window.scrollTo({top:window.scrollY+row.getBoundingClientRect().top-offset,behavior:'instant'});
}
let current;
new MutationObserver(()=>{
 const head=ws.querySelector('.workspace-head');
 if(head===current)return;
 current=head;
 const visible=ws.classList.contains('visible');
 if(!visible&&opened)renderResumePanel();
 if(head)upgradeMenu(head);
 const meter=ws.querySelector('.meter');
 if(meter){
   installMap();
   const clearButton=ws.querySelector(':scope > [data-action="clear-mistakes"]');
   if(clearButton)ws.append(clearButton);
 }
 if(meter)meter.setAttribute('aria-label',pick('تقدّم الحل','Quiz progress'));
 if(visible||opened)window.scrollTo({top:0,behavior:'instant'});
 returnToRow(head);
 opened=visible;
}).observe(ws,{childList:true});
})();
