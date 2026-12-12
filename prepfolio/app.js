const icons=['paper','solution','repeat','notes','revision','bookmark','arrow']
const icon=i=>'<span aria-hidden="true" class="symbol symbol-'+icons[i]+'"></span>'
const sections=[
 ['PYQs only','Practise with the original question numbers and marks.'],
 ['PYQs with solutions','Read worked answers, examples and programs.'],
 ['Repeated PYQs','Compare related questions across exam years.'],
 ['Full notes','Explore the syllabus unit by unit.'],
 ['PYQ quick revision','Recall key points, formulas and exam tips.']
]
const $=s=>document.querySelector(s)
const list=$('#results'),subject=$('#subject'),course=$('#course')
const unit=$('#unit'),session=$('#session'),marks=$('#marks'),query=$('#query')
const roman=['','I','II','III','IV']
let mode=0
function add(parent,tag,value='',cls=''){
 const e=document.createElement(tag)
 e.textContent=value
 e.className=cls
 parent.append(e)
 return e
}
function button(parent,label,action,cls){
 const b=add(parent,'button',label,cls)
 b.onclick=action
 return b
}
function panel(parent,label,open=false){
 const box=add(parent,'details')
 add(box,'summary',label)
 box.open=open
 return box
}
function read(key,fallback){
 try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}
}
function persist(key,value){
 try{localStorage.setItem(key,JSON.stringify(value));return true}
 catch{$('#notice').textContent='Browser storage unavailable. Copy your changes before leaving.';return false}
}
const edits=read('prepfolio.answers',{})
const saved=new Set(read('prepfolio',[]).filter(id=>data.some(d=>d.id===id)))
function countSaved(){$('#count').textContent=saved.size}
countSaved()
$('#mark').innerHTML=icon(5)
for(const [s,[name]] of Object.entries(subjects))(subject||course).add(new Option(name,s))
const views=['practice','solutions','repeated','notes','revision','bookmarks','search','syllabus']
const params=new URLSearchParams(location.search)
const topicFilter=checklist.find(t=>t.id===params.get('topic'))
const statusFilter=$('#status')
const topicSort=$('#topic-sort')
function pageUrl(file,values){
 const target=new URL(file,location.href)
 for(const [key,value] of Object.entries(values))if(value)target.searchParams.set(key,value)
 return target
}
function show(next,term='',s=subject?.value,u=''){
 location.assign(pageUrl('study.html',{view:views[next],subject:s,unit:u,q:term}))
}
$('#saved').onclick=()=>show(5,'','')
if(subject){
subject.value=subjects[params.get('subject')]?params.get('subject'):''

const cards=[...sections,['Syllabus only','Track topics by subject and unit, and see how often they appeared.']]
cards.forEach(([name,desc],i)=>{
 const b=button($('.grid'),'',()=>show(i===5?7:i),'card theme-'+(i===5?'tracker':icons[i]))
 b.innerHTML='<span class="arrow">'+icon(6)+'</span><span class="icon">'+icon(i===5?1:i)+'</span>'
 add(b,'strong',name)
 add(b,'span',desc,'desc')
})
subject.onchange=library
$('form').onsubmit=e=>{e.preventDefault();show(6,$('form input').value.trim())}
library()
}
function unique(items){return [...new Set(items)]}
function scope(s){return data.filter(d=>!s||s===d.subject)}
function library(){
 history.replaceState(null,'',pageUrl('website.html',{subject:subject.value}))
 const rows=scope(subject.value)
 $('#stats').textContent=unique(rows.map(d=>d.subject+d.session)).length+' papers · '+unique(rows.map(d=>d.id.split('-').slice(0,2).join('-')+d.ref[0])).length+' questions · '+rows.length+' entries including parts'
 const courses=$('#courses')
 courses.replaceChildren()
 for(const s of unique(rows.map(d=>d.subject))){
  const [name,code,...units]=subjects[s]
  const group=add(courses,'section')
  add(group,'h3',name)
  add(group,'small',code+' · '+({W:'48253',C:'48249',G:'48246'})[s]+' · '+(s==='G'?3:2)+' credits')
  progressMeter(group,checklist.filter(t=>t.subject===s),name)(new Set(read(trackingKey,[])))
  button(group,'View syllabus checklist',()=>show(7,'',s),'trackLink')
  units.forEach((t,i)=>button(group,roman[i+1]+'   '+t,()=>show(3,'',s,i+1)))
 }
}
function sessions(){
 const old=session.value
 session.replaceChildren(new Option('All sessions',''))
 for(const key of unique(scope(course.value).map(d=>d.session)).sort((a,b)=>b.slice(-2)-a.slice(-2))){
  session.add(new Option('20'+key.slice(-2)+' · '+key,key))
 }
 session.value=old
 if(session.selectedIndex<0)session.selectedIndex=0
}
function rich(parent,body){
 let code
 for(const line of body.split('\n')){
  if(line.startsWith('    ')){
   if(!code)code=add(parent,'pre')
   code.textContent+=line.slice(4)+'\n'
  }else{
   code=null
   if(line)add(parent,'p',line,line.length<70&&Object.values(topics).some(t=>t.title===line)?'subhead':'')
  }
 }
}
function solution(item,d){
 const box=panel(item,'',mode===1)
 function draw(){
  box.replaceChildren()
  add(box,'summary',edits[d.id]?'Your answer':'Draft answer')
  rich(box,edits[d.id]||d.a)
  const actions=add(box,'div','','actions')
  button(actions,'Edit answer',()=>{
   const draft=add(box,'textarea')
   draft.setAttribute('aria-label','Answer to Q'+d.ref)
   draft.value=edits[d.id]||d.a
   actions.remove()
   add(box,'small','Saved on this browser for this question only. Indent code by four spaces.')
   const controls=add(box,'div','','actions')
   button(controls,'Save changes',()=>{
    if(!draft.value.trim()){draft.focus();return}
    if(persist('prepfolio.answers',{...edits,[d.id]:draft.value})){
     edits[d.id]=draft.value
     draw()
    }
   },'primary')
   button(controls,'Cancel',draw)
   draft.focus()
  })
  if(edits[d.id])button(actions,'Restore draft',()=>{
   actions.replaceChildren()
   add(actions,'span','Replace your saved answer with the generated draft?')
   button(actions,'Cancel',draw)
   button(actions,'Confirm restore',()=>{
   const copy={...edits}
   delete copy[d.id]
   if(persist('prepfolio.answers',copy)){delete edits[d.id];draw()}
   })
  })
 }
 draw()
}
function weight(d){
 if(d.weight==='?')return 'Q3 incomplete · part marks unavailable'
 if(d.weight==='*')return '15 marks across Q'+d.ref[0]+' · split unspecified'
 return d.weight+' marks'+(['GM-22-3b','WJ-22-6b','CJ-25-3b'].includes(d.id)?' (inferred from total)':'')
}
function entry(parent,d){
 const item=add(parent,'article')
 const row=add(item,'div','','row')
 add(row,'small',d.info+' · '+weight(d))
 const b=button(row,'',()=>{
  saved.has(d.id)?saved.delete(d.id):saved.add(d.id)
  persist('prepfolio',[...saved])
  sync()
  countSaved()
  if(mode===5)render()
 })
 b.innerHTML=icon(5)
 function sync(){
  b.className=saved.has(d.id)?'saved':''
  b.setAttribute('aria-label','Bookmark '+d.info)
  b.setAttribute('aria-pressed',saved.has(d.id))
 }
 sync()
 if(mode===4){
  rich(item,d.quick)
  add(panel(item,'Related PYQ'),'strong',d.q)
 }else add(item,'strong',d.q)
 if(mode!==0)solution(item,d)
}
function normal(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function matches(s){
 const text=normal(s)
 return normal(query.value).trim().split(/\s+/).every(word=>text.includes(word))
}
function notes(rows){
 for(const s of unique(rows.map(d=>d.subject))){
  for(const n of [1,2,3,4]){
   const group=rows.filter(d=>d.subject===s&&d.unit===n)
   if(!group.length)continue
   const title=subjects[s][0]+' · Unit '+roman[n]+' · '+subjects[s][n+1]
   const [name,body]=extras[s][n-1]
   const lessons=[{title:name,answer:body},...unique(group.flatMap(d=>d.parts)).map(k=>topics[k])]
   const found=lessons.filter(t=>matches(title+' '+t.title+' '+t.answer))
   if(!found.length)continue
   add(list,'h3',title)
   for(const t of found)rich(panel(list,t.title,!!query.value||found.length===1),t.answer)
  }
 }
 if(!list.children.length)add(list,'p','No matching notes. Try another topic or unit.')
}
function repeat(rows){
 const groups=[]
 for(const key of unique(rows.flatMap(d=>d.parts))){
  const members=scope(course.value).filter(d=>d.parts.includes(key)&&(!unit.value||d.unit==unit.value))
  const years=unique(members.map(d=>d.year))
  if(years.length<2)continue
  const shown=rows.filter(d=>d.parts.includes(key))
  groups.push({key,shown,years})
 }
 add(list,'p',groups.length+' recurring topics · Grouped by shared concepts across different years. A multipart question can appear in several groups. Year counts include all sessions in the selected unit.')
 for(const {key,shown,years} of groups.sort((a,b)=>b.years.length-a.years.length)){
  const box=panel(list,topics[key].title+' · '+years.length+' years · '+years.sort().join(', '))
  shown.forEach(d=>entry(box,d))
 }
}
function render(){
 list.replaceChildren()
 if(mode===7){renderChecklist();return}
 const rows=scope(course.value).filter(d=>(!unit.value||d.unit==unit.value)&&(!topicFilter||topicFilter.papers.includes(d)))
 if(topicFilter){
  add(list,'h3',topicFilter.title)
  add(list,'a','Return to syllabus checklist').href=pageUrl('study.html',{view:'syllabus',subject:topicFilter.subject,unit:topicFilter.unit})
 }
 if(mode===3)notes(rows)
 else{
  const shown=rows.filter(d=>(!session.value||d.session===session.value)&&(!marks.value||d.weight===marks.value)&&(mode!==5||saved.has(d.id))&&matches([d.info,d.q,d.quick,mode===0?'':(edits[d.id]||d.a)].join(' ')))
  if(mode===2)repeat(shown)
  else{
   add(list,'p',shown.length?shown.length+' entries · Each complete question carries 15 marks.':mode===5&&!saved.size?'Bookmark questions to revisit them here.':'No matches. Try clearing a filter.')
   shown.forEach(d=>entry(list,d))
  }
 }
 if(mode!==0&&rows.some(d=>d.subject==='C')){
  const refs=panel(list,'Cyber Security · reference material')
  for(const [title,url] of references){
   const a=add(refs,'a',title)
   a.href=url
   a.target='_blank'
   a.rel='noopener'
  }
 }
}
function update(){
 const values={view:views[mode],subject:course.value,unit:unit.value,session:session.value,marks:marks.value,q:query.value,status:statusFilter.value,sort:topicSort.value,topic:topicFilter?.id}
 history.replaceState(null,'',pageUrl('study.html',values))
 $('#back').href=pageUrl('website.html',{subject:course.value})
 render()
}
if(list){
 mode=Math.max(0,views.indexOf(params.get('view')))
 const name=mode===7?'Syllabus only':sections[mode]?.[0]||(mode===5?'Bookmarks':'Search results')
 $('#title').textContent=name
 document.title=name+' - Prepfolio'
 function restore(field,key){
  field.value=params.get(key)||''
  if(field.selectedIndex<0)field.selectedIndex=0
 }
 restore(course,'subject')
 restore(unit,'unit')
 sessions()
 session.hidden=marks.hidden=mode===3||mode===7
 topicSort.hidden=statusFilter.hidden=mode!==7
 if(mode===7){
  restore(statusFilter,'status')
  restore(topicSort,'sort')
  topicSort.onchange=statusFilter.onchange=update
  query.placeholder='Search topics'
 }
 if(topicFilter){
  course.value=topicFilter.subject
  course.disabled=true
  sessions()
 }
 if(!session.hidden){
  restore(session,'session')
  restore(marks,'marks')
 }
 query.value=params.get('q')||''
 course.onchange=()=>{sessions();update()}
 for(const field of [unit,session,marks])field.onchange=update
 query.oninput=update
 update()
}
window.addEventListener('pageshow',event=>{
 if(event.persisted){
  saved.clear()
  for(const id of read('prepfolio',[]))saved.add(id)
  countSaved()
  if(list){
   for(const key of Object.keys(edits))delete edits[key]
   Object.assign(edits,read('prepfolio.answers',{}))
   render()
  }else library()
 }
})

