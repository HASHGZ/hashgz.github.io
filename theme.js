const toggle=document.getElementById('theme')
function theme(dark){
 document.documentElement.classList.toggle('dark',dark)
 toggle.textContent=dark?'☀':'☾'
 toggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode')
}
let dark=true
try{dark=localStorage.hashgzTheme!=='light'}catch{}
theme(dark)
toggle.onclick=()=>{
 dark=!dark
 theme(dark)
 try{localStorage.hashgzTheme=dark?'dark':'light'}catch{}
}
