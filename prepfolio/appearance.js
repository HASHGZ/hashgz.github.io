(() => {
  const key = 'prepfolio.theme'
  const system = window.matchMedia('(prefers-color-scheme: dark)')
  const root = document.documentElement
  let choice = 'system'
  let transitionEnd
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

  function apply() {
    const theme = choice === 'system' ? (system.matches ? 'dark' : 'light') : choice
    // Only animate a real palette change after the initial page setup.
    if (root.dataset.theme && root.dataset.theme !== theme &&
        document.readyState !== 'loading' && !reducedMotion.matches) {
      clearTimeout(transitionEnd)
      root.classList.add('theme-changing')
      transitionEnd = setTimeout(() => root.classList.remove('theme-changing'), 450)
    }
    root.dataset.theme = theme
    const control = document.getElementById('appearance')
    if (control) {
      control.value = choice
      control.parentNode.title = 'Theme: ' + choice + ' (' + theme + ')'
      control.previousElementSibling.textContent = theme === 'dark' ? '☾' : '☀'
    }
  }

  function restore() {
    try {
      const stored = localStorage.getItem(key)
      choice = ['dark', 'light'].includes(stored) ? stored : 'system'
    } catch { /* Use the current selection if storage is unavailable. */ }
    apply()
  }

  restore()
  system.addEventListener('change', apply)
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore()
  })
  window.addEventListener('pageshow', event => {
    if (event.persisted) restore()
  })
  document.addEventListener('DOMContentLoaded', () => {
    apply()
    document.getElementById('appearance').addEventListener('change', event => {
      choice = event.target.value
      apply()
      try {
        if (choice === 'system') localStorage.removeItem(key)
        else localStorage.setItem(key, choice)
      } catch { /* The toggle still works on the current page. */ }
    })
  })
})()
