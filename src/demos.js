// Keep demo assets inert until the visitor requests a walkthrough.
export function initDemos() {
  const manual = matchMedia('(prefers-reduced-motion: reduce), (hover: none)')
  const duration = 6600
  let stopActive
  let pinned = false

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
      button.querySelector('span').textContent = active ? 'Stop' : 'Demo'
      button.setAttribute('aria-label', `${active ? 'Stop' : 'Play'} ${title} demo`)
    }

    function stop() {
      if (stopActive !== stop) return
      sequence++
      clearTimeout(timer)
      pinned = false
      demo?.remove()
      stopActive = null
      if (button.classList.contains('running')) state(false)
    }

    // Include the hover delay in the cancellable lifetime of a demo.
    function start(explicit) {
      stopActive?.()
      stopActive = stop
      pinned = explicit
      if (explicit) run()
      else timer = setTimeout(run, 850)
    }

    async function run() {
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
    button.addEventListener('click', () => stopActive === stop ? stop() : start(true))
    cover.addEventListener('pointerenter', event => {
      if (pinned || event.pointerType !== 'mouse' || manual.matches || navigator.connection?.saveData) return
      start(false)
    })
    cover.addEventListener('pointerleave', () => { if (!pinned) stop() })
    cover.addEventListener('click', () => stopActive?.())
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop()
    }).observe(article)
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') stopActive?.()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopActive?.()
  })
}
