// Keep demo assets inert until the visitor requests a walkthrough.
export function initDemos() {
  const duration = 6600
  let stopActive

  for (const article of document.querySelectorAll('.featured article')) {
    const cover = article.querySelector('.cover')
    const template = cover.querySelector('template')
    const button = article.querySelector('.run-demo')
    const title = article.querySelector('h3').textContent.trim()
    let sequence = 0
    let timer
    let demo

    function state(active) {
      button.classList.toggle('running', active)
      const label = active ? 'Stop demo' : 'Play demo'
      button.querySelector('span').textContent = label
      button.setAttribute('aria-label', `${label} for ${title}`)
    }

    function stop() {
      if (stopActive !== stop) return
      sequence++
      clearTimeout(timer)
      demo?.remove()
      stopActive = null
      if (button.classList.contains('running')) state(false)
    }

    async function run() {
      stopActive?.()
      stopActive = stop
      const request = ++sequence
      state(true)
      demo ??= document.importNode(template.content.firstElementChild, true)
      try {
        await Promise.all([...demo.querySelectorAll('img')].map(image => {
          image.loading = 'eager'
          return image.decode()
        }))
      } catch {
        if (request === sequence) stop()
        return
      }
      if (request !== sequence) return
      demo.style.setProperty('--duration', duration + 'ms')
      template.after(demo)
      timer = setTimeout(stop, duration)
    }

    button.hidden = false
    state(false)
    button.addEventListener('click', () => stopActive === stop ? stop() : run())
    cover.addEventListener('click', event => {
      if (!button.contains(event.target)) stopActive?.()
    })
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop()
    }).observe(cover)
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') stopActive?.()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopActive?.()
  })
}
