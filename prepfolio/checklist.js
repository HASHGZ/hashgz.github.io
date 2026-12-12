// Each line maps a syllabus topic to question references, not words in model answers.
// Session letters distinguish the two Web papers from 2022.
const checklist=[]
function syllabusUnit(subject,unit,lines){
 for(const line of lines.trim().split('\n')){
  const [key,title,...refs]=line.split('|')
  const ids=refs.map(ref=>subject+ref[0]+'-'+ref.slice(1,3)+'-'+ref.slice(3))
  const papers=data.filter(d=>ids.includes(d.id))
  if(papers.length!==ids.length)console.warn('Check syllabus references',title,ids)
  checklist.push({id:subject+'-'+unit+'-'+key,subject,unit,title,papers,count:new Set(papers.map(d=>d.session)).size})
 }
}
syllabusUnit('W',1,`
history|Internet growth, ARPANET and history|D221a|M241a
ownership|Internet ownership and governance|M231
anatomy|Internet anatomy and terminology|M231|M241b
www|World Wide Web and its history|M232a
commerce|Internet applications and e-commerce|M242a
society|Social impact and Internet crime|D221b|M231
collab|Collaboration and communication
ia|Role of the information architect|M232b
org|Organising websites and intranets|J221a|J251b
cohesion|Cohesive organisation systems|J222b|J251c
mock|Page mock-ups and architecture evaluation|J251a|J252b
nav|Navigation types, design and integrated elements|J222a|D222a|M242b
search|Site search systems and gatherers|J221b|D222b
rank|Search algorithms and retrieval|J252a
ui|Search interface design|M232c
`)
syllabusUnit('W',2,`
setup|Broadband, hardware and software requirements|M233a|M243a
modem|Modem selection and configuration|D223a|M243a
nodes|Nodes, hosts and workstations|D223a|M233b|M243b|J253a
media|Bandwidth and communication media|D223a|M243b
interop|Interoperability
admin|Network administration|M243b
servers|Clients and servers|M233b
security|Network security and firewalls|D223a|M233c|M243b|J253a
mail|Email and newsgroups
html|HTML5 and XHTML syntax|D224a|M244a
tags|Tags, elements and text markup|D224a|M234a|J223c|J254a
links|Images, hyperlinks and captions|J254a
lists|Ordered and nested lists|J254a
forms|Tables, forms and input types|M234b|J224a|J254b
canvas|Canvas, audio and video|J224a|J254b
frames|Frames and layers|J224b|J253c
storage|Session storage|J223b
xml|XML entities|J253b
css|CSS basics, levels and rule syntax|J223a|M234c|M244b|J253b
selectors|CSS class and ID selectors|D224b
font|Font properties and text styling|J223a|J223c|M234c|J253b|J254a
properties|List properties, colour and alignment
box|CSS box model
background|Background images and positioning|D224b
`)
syllabusUnit('W',3,`
intro|Python applications and programming styles|J225a|M235a|M245a
types|Data types, identity and typing|D225a|M235b|M245b
branch|Branching and conditional statements|M235c|J255c
input|Arrays and user input
loops|Iteration and loop control
functions|Functions, calling and argument passing|J225b|M236a|M246a
scope|Scope, namespaces and global variables|J226b|M246a|J255a|J255b|J256b
recursion|Recursion and base cases|D225b|M236a|J256b
strings|Strings, conversion and immutability|D226b|J226a
tuple|Tuples and conversions|D226a|J226a|J255a
lists|Lists and nested lists|D225b|D226a|M236b|J255a
dict|Dictionaries|J226a|D226a|M236b
updates|Collection creation, insertion and deletion|M236b|M246c
memory|Memory management|J255b
`)
syllabusUnit('W',4,`
classes|Classes, attributes, objects and metaclasses|J226b|J227a|M237
init|Constructors and destructors|J256a
adt|Abstract data types|J228|D227a|M247a
inherit|Inheritance|D227a|M237
encapsulation|Encapsulation and information hiding|J228|M237
files|Text and binary file operations|M238a|J257a|J257b|J258a
csv|CSV files|J258a
except|Exceptions and error handling|J227b|D227b|M237|M248a|J258b
mysql|MySQLdb connections and operations|M247b
check|File and database checks
table|SQL table creation and search|D228a|M238b|M247b
insert|Inserting database records
delete|Deleting database records|D228a
regex|Regular expressions and text processing|D228b|M248b
plot|Plotting in Python|D228b
`)
syllabusUnit('C',1,`
crime|Cybercrime fundamentals, scope and types|J221|M231a|M241b|J251a
victim|Crimes against individuals, property and government|J221|J251b
spy|Cyberespionage|M231a
extort|Cyber extortion and ransomware|M231b|M241a|J251b
traffic|Drug trafficking
terror|Cyberterrorism|J258b
steg|Steganography
stream|Stream ciphers|M232a|J252a
block|Block cipher principles|J222a|M232a|M242b|J252a
shannon|Shannon’s confusion and diffusion|J222a|M232b|J252b
feistel|Feistel structure
des|DES and its strength|J222b|M232c|M242a
analysis|Differential and linear cryptanalysis|J222b|M232c|M242a
modes|Block cipher modes|M242b
triple|Triple DES and AES
`)
syllabusUnit('C',2,`
integrity|Integrity checks and authentication algorithms
md5|MD5 message digest|J223a|J253a
sha|Secure Hash Algorithms and hash functions|J223a|M233a|M243b
dss|Digital signatures, DSS and DSA proof|J223b|M233b|M244a|J253b
auth|Authentication protocols and applications|J224a|M234a|M244b|J254a
kerb|Kerberos|J224a|M234a|M244b|J254a
cert|X.509 and directory authentication|J224a|M244b
mail|Email security|J224b|M234b|M243a|J254b
pgp|Pretty Good Privacy (PGP)|J224b|M234b|M243a
smime|S/MIME|M243a|J254b
`)
syllabusUnit('C',3,`
attacks|Passive and active attacks|J225a|M235a|M245a|J255a
prevent|Cybercrime prevention|J225a|M241a|M245a|J255a
apps|Database, email and Internet application security|M236b
data|Data security, storage and disposal|J225b|M235a
backup|Backups and archival storage|J255b
fire|Firewall types, architecture and design|J226a|M235b|M236b|M246b|J256a|J256b
vpn|Virtual private networks|M235b
ids|Intrusion detection|M245b
access|Access control
hardware|Hardware protection
os|Operating system security|M235b|J255b
tls|SSL and TLS
set|Secure Electronic Transaction (SET)|J226b|M236a|M246a
virus|Intruders, viruses and related threats|M236b|J256b
trusted|Trusted systems
`)
syllabusUnit('C',4,`
intro|Digital forensics, need and types|J227|M247|J257a
past|History of computer forensics|J257b
tools|Forensic software, hardware and techniques|M237b
cycle|Lifecycle, evidence collection and chain of custody|M237a|J257a
challenges|Forensic challenges|J227|M237b|M247
law|Legal perspectives and need for cyber laws|J228a|M238a|M238b|M248b|J258a
world|International cybercrime and punishments|M238b
india|Indian IT Act and cybercrime in India|M238a|M248a|J258a|J258b
sign|Digital signatures under the IT Act|M248a
ip|IPsec architecture and components|J228b|M248a
ah|Authentication header (AH)
esp|Encapsulating Security Payload (ESP)|J228b|M238b
sa|Combining security associations and key management
`)
syllabusUnit('G',1,`
apps|Applications of computer graphics
display|Display devices and CRTs|M242|J252b
pointing|Pointing and positioning devices|M242
plot|Point and line plotting|J252a
dda|DDA line algorithm|M222a|J251a
bres|Bresenham’s line algorithm|M221b|M231b|M241
mid|Midpoint circle drawing|M221a|M231a
circle|Bresenham’s circle algorithm|M241
scan|Scan-line polygon filling|M222b|M232b|J251b
area|Area filling techniques|M222b|M232a|M232b|J251b|J252b
fill|Flood fill and boundary fill|M232a
`)
syllabusUnit('G',2,`
map|Window and viewport mapping|M223a|M233b|M243
translate|2D translation and rotation|M223b|M224|J253
scale|2D scaling|M224|M234b|J253
reflect|Reflection|J253
shear|Shear|M234b|J253
hom|Matrices and homogeneous coordinates|M233a|J254b
3d|3D rotation, shear and translation
compose|Numerical problems and transformation order|M223b
pipeline|Viewing pipeline|M234a|M244|J254a
`)
syllabusUnit('G',3,`
point|Point clipping
cs|Cohen–Sutherland line clipping and 4-bit codes|M225|M245|J255a
liang|Liang–Barsky line clipping|M245
poly|Sutherland–Hodgman polygon clipping|M235b|J256a
curve|Curve clipping|M226b|M246a
text|Text clipping|M235a|M246a
parallel|Parallel projections|M226a|M236|J256b
perspective|Perspective projection|J255b|J256b
vanish|Vanishing points|M246b|J255b
`)
syllabusUnit('G',4,`
spline|Interpolation and approximation splines|M228b|M238b|M247a
continuity|Parametric and geometric continuity
bezier|Bézier curves and properties|M228a|M238a|M247b|J257a
surface|Bézier surfaces|M247b
hidden|Hidden surface elimination|M227|M237|M248|J257b|J258
depth|Depth buffer algorithm|M227|M237|J258
scan|Scan-line coherence|J258
area|Area coherence
painter|Painter’s algorithm|M248|J257b
`)

const trackingKey='prepfolio.completed'
function progressMeter(parent,items,label){
 const wrap=add(parent,'div','','meter')
 const text=add(wrap,'span')
 const bar=add(wrap,'progress')
 bar.setAttribute('aria-label',label)
 bar.max=items.length
 return done=>{
  const count=items.filter(t=>done.has(t.id)).length
  text.textContent=count+' / '+items.length+' topics · '+Math.round(100*count/items.length)+'%'
  bar.value=count
 }
}
function renderChecklist(){
 const done=new Set(read(trackingKey,[]))
 const meters=[]
 const status=$('#status')
 add(list,'p','Tick off topics as you study. Progress is saved in this browser. Each exam session counts once, even if several questions cover a topic. Repeats exclude the first appearance. Sorting applies within each unit. Select a paper count to practise those questions.')
 for(const [s,[name,code,...units]] of Object.entries(subjects)){
  if(course.value&&course.value!==s)continue
  const all=checklist.filter(t=>t.subject===s)
  const group=add(list,'section','','tracker')
  add(group,'h2',name)
  add(group,'small',code+' · '+unique(scope(s).map(d=>d.session)).length+' papers')
  meters.push(progressMeter(group,all,name))
  let visible=0
  units.forEach((title,i)=>{
   const n=i+1
   if(unit.value&&unit.value!=n)return
   const items=all.filter(t=>t.unit===n)
   const filtered=items.filter(t=>matches([name,code,title,t.title].join(' '))&&
    (!status.value||status.value===(done.has(t.id)?'done':'todo')))
   if(!filtered.length)return
   // Only reorder visible topics. Equal repeat counts retain syllabus order.
   if(topicSort.value){
    const direction=topicSort.value==='most'?-1:1
    filtered.sort((a,b)=>direction*(Math.max(0,a.count-1)-Math.max(0,b.count-1)))
   }
   visible+=filtered.length
   const box=add(group,'section','','unitList')
   const heading='Unit '+roman[n]+' · '+title
   add(box,'h3',heading)
   meters.push(progressMeter(box,items,heading))
   for(const t of filtered){
    const row=add(box,'div','','task')
    const label=add(row,'label')
    const input=add(label,'input')
    input.type='checkbox'
    input.checked=done.has(t.id)
    input.id=t.id
    add(label,'span',t.title)
    input.onchange=()=>{
     const next=new Set(read(trackingKey,[]))
     if(input.checked)next.add(t.id)
     else next.delete(t.id)
     if(!persist(trackingKey,[...next])){input.checked=!input.checked;return}
     if(status.value)render()
     else meters.forEach(refresh=>refresh(next))
    }
    const count=add(row,t.count?'a':'small',t.count+' paper'+(t.count===1?'':'s')+' · '+Math.max(0,t.count-1)+' repeat'+(t.count===2?'':'s'),'frequency')
    if(t.count){
     count.href=pageUrl('study.html',{view:'practice',subject:s,topic:t.id})
     count.title=t.papers.map(d=>d.session+' Q'+d.ref).join(', ')
     count.setAttribute('aria-label',t.title+' · '+count.textContent+' · View questions')
    }
   }
  })
  if(!visible)group.remove()
 }
 meters.forEach(refresh=>refresh(done))
 if(!list.querySelector('.tracker'))add(list,'p','No topics match these filters. Try All topics or clear the search.')
}
