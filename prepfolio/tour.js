(() => {
 const guide = document.querySelector('#tour')
 const launch = document.querySelector('#tour-launch')
 const title = guide.querySelector('h2')
 const copy = guide.querySelector('p')
 const progress = guide.querySelector('small')
 const back = guide.querySelector('.previous')
 const next = guide.querySelector('.next')
 const skip = guide.querySelector('.skip')
 const key = 'prepfolio.tour.seen'
 const librarySteps = [
  ['#subject','Choose a subject','Pick a subject here to narrow the library. Leave All subjects selected to browse everything.'],
  ['.hero form','Find a topic','Try “Bézier” or “2025” in the search box. On the results page, filter by unit, exam session or marks.'],
  ['.grid .card:nth-child(6)','Plan with Syllabus only','Tick topics as you finish them. The two progress bars track your subject and unit. Select a paper count to practise that topic.'],
  ['.grid .card:nth-child(1)','Practise before checking','Start with PYQs only to attempt past year questions. Then use PYQs with solutions to compare your work with an editable draft answer.'],
  ['.grid .card:nth-child(3)','Spot recurring topics','Open Repeated PYQs to compare questions across years. Expand a topic to see how the wording changed.'],
  ['.grid .card:nth-child(4)','Study or revise','Open Full notes for unit explanations. PYQ quick revision gives you a short cue before you reveal the question and answer.']
 ]
 const studyTips = {
  practice:'Read the question number and marks, then try it yourself. For answers, return to the library and select PYQs with solutions.',
  solutions:'Select Draft answer to collapse or reopen a solution. Use Edit answer to save your own correction in this browser.',
  repeated:'Expand a topic to compare its questions by year. Open Draft answer when you want to check a solution.',
  notes:'Select a topic heading to expand the notes. Use the search field to find a concept within a unit.',
  revision:'Read the short cue and try to recall the answer. Open Related PYQ first, then Draft answer.',
  bookmarks:'Saved questions appear here. Select a filled bookmark to remove it. If the list is empty, save a question from PYQs only.',
  search:'Look through the matches and expand Draft answer for a solution. Clear a filter to broaden your search.',
  syllabus:'Tick a topic to update subject and unit progress. Select a paper count to practise matching questions. Four appearances mean three repeats after the first.'
 }
 const view = new URLSearchParams(location.search).get('view') || 'practice'
 const studySteps = [
  ['#filters','Narrow your list',view==='syllabus'?'Choose a subject and unit. Switch All topics to To do or Completed to see what remains.':'Use the filters above the results to focus on one unit. Change or clear your search at any time.'],
  ['#results','Use this page',studyTips[view] || studyTips.practice],
  ['#back','Switch study sections','Select Study library to return to all six sections. Your selected subject follows you back.']
 ]
 const steps = document.querySelector('.grid') ? librarySteps : studySteps
 steps.push(['#saved','Come back to tricky questions','Select the bookmark beside a question, then open Bookmarks here. Your saved questions, checklist and edits stay in this browser. Select Tour to replay this guide.'])
 let index = -1
 let highlighted
 let startY = 0
 function clearTarget(){
  highlighted?.classList.remove('tour-target')
  highlighted = null
 }
 function close(restoreFocus=true){
  clearTarget()
  guide.hidden = true
  document.body.classList.remove('tour-active')
  launch.setAttribute('aria-expanded','false')
  if(restoreFocus){
   launch.focus({preventScroll:true})
   window.scrollTo(0,startY)
  }
  index = -1
 }
 function show(i){
  clearTarget()
  index = i
  const welcome = i < 0
  guide.hidden = false
  launch.setAttribute('aria-expanded','true')
  document.body.classList.toggle('tour-active',!welcome)
  progress.textContent = welcome ? 'FIRST VISIT' : 'STEP '+(i+1)+' OF '+steps.length
  title.textContent = welcome ? 'Welcome to Prepfolio' : steps[i][1]
  copy.textContent = welcome ? 'Take a quick tour to learn how to study, track progress and save questions. You can replay it anytime with Tour.' : steps[i][2]
  back.hidden = i <= 0
  next.textContent = welcome ? 'Start tour' : i===steps.length-1 ? 'Finish' : 'Next →'
  skip.hidden = i===steps.length-1
  if(welcome)return
  highlighted = document.querySelector(steps[i][0])
  highlighted.classList.add('tour-target')
  next.focus({preventScroll:true})
  const y = highlighted.getBoundingClientRect().top + window.scrollY
  window.scrollTo(0,Math.max(0,y-guide.offsetHeight-28))
 }
 launch.onclick = () => {
  if(!guide.hidden && index>=0){close();return}
  startY = window.scrollY
  show(0)
 }
 next.onclick = () => index===steps.length-1 ? close() : show(index+1)
 back.onclick = () => show(index-1)
 skip.onclick = () => close()
 document.addEventListener('keydown',e=>{
  if(!guide.hidden && e.key==='Escape')close()
 })
 window.addEventListener('pageshow',e=>{if(e.persisted)close(false)})
 try{
  if(!localStorage.getItem(key)){
   localStorage.setItem(key,'1')
   show(-1)
  }
 }catch{
  // Manual replay remains available when storage is disabled.
 }
})()
