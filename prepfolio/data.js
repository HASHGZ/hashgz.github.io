const subjects={
 W:['Web and Internet Technology','OE-CS-410A','Internet & information architecture','Internet services & web publishing','Python fundamentals','Advanced Python'],
 C:['Cyber Security','OE-CS-402A','Cybercrime & cryptography','Integrity & authentication','Defence & web security','Forensics, law & IP security'],
 G:['Computer Graphics','PE-CS-A404A','Raster graphics','Transformations & viewing','Clipping & projections','Curves & visibility']
}
const topics={},data=[]
// Each topic has a title, recall cue and answer. A question can combine several topics.
function lesson(key,title,quick,answer){topics[key]={title,quick,answer}}
function paper(subject,session,lines){
 const year=2000+Number(session.slice(-2))
 const code=subject==='W'&&session==='J-22'?'OE-CS-410':subjects[subject][1]
 for(const line of lines.trim().split('\n').filter(line=>line.trim())){
 const [ref,weight,keys,...question]=line.split('|')
 const unit=Math.ceil(Number(ref[0])/2)
 const parts=keys.split(' ')
 const id=subject+session+'-'+ref
 const labels=parts.map(k=>topics[k].title)
 const info=[subjects[subject][0],code,year,session,'Unit '+unit,'Q'+ref].join(' · ')
 const q=question.join('|').replaceAll('~','\n')
 const a=parts.map((k,i)=>labels[i]+'\n'+topics[k].answer).join('\n\n')
 const quick=parts.map((k,i)=>labels[i]+' — '+topics[k].quick).join('\n')
 data.push({id,subject,code,unit,year,session,ref,weight,parts,info,q,a,quick})
 }
}
function lessons(lines){
 for(const line of lines.trim().split('\n').filter(line=>line.trim())){
 const [key,title,cue,...body]=line.split('|')
 lesson(key,title,cue,body.join('|').replaceAll('~','\n'))
 }
}
