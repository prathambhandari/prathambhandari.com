import { initGallery } from './gallery'
import { initDemos } from './demos'
import { initStudies } from './interactions'

initGallery()
initDemos()
initStudies()

const header = document.querySelector('.masthead')
const menu = header.querySelector('.menu')
const links = [...header.querySelectorAll('a')]
const sections = links.map(link => document.querySelector(link.hash))
const mobileMenu = matchMedia('(max-width: 760px)')

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'))
mobileMenu.addEventListener('change', () => {
  setMenu(false)
  if (mobileMenu.matches && document.activeElement.closest('#primary')) menu.focus()
})
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false)
})
document.addEventListener('focusin', event => {
  if (event.target !== menu && !event.target.closest('#primary')) setMenu(false)
})

let current = 0
function updateNavigation() {
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  const cutoff = header.offsetHeight + 36
  const next = atEnd ? links.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= cutoff)
  if (next === current) return
  links[current]?.removeAttribute('aria-current')
  links[next]?.setAttribute('aria-current', 'location')
  current = next
}

// Home is marked in the HTML. Anchor jumps and restored scroll positions
// fire scroll, so there is no need to force layout during startup.
window.addEventListener('scroll', updateNavigation, { passive: true })
window.addEventListener('resize', updateNavigation)

const clock = document.querySelector('.local-time time')
const indiaTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit',
})
function updateTime() {
  const now = new Date()
  clock.textContent = indiaTime.format(now)
  const localHour = (now.getUTCHours() + (now.getUTCMinutes() + 330) / 60) % 24
  clock.parentElement.classList.toggle('night', localHour < 6 || localHour >= 18)
  setTimeout(updateTime, 60000 - Date.now() % 60000)
}
updateTime()

const viewer = document.querySelector('.viewer')
const screen = viewer.querySelector('.screen')
const slides = [...viewer.querySelectorAll('.slide')]
const play = viewer.querySelector('.play')
const front = viewer.querySelector('.front')
const back = viewer.querySelector('.reverse')
const flip = viewer.querySelector('.barcode')
const returnButton = viewer.querySelector('.flip-back')
const slideDuration = 4200
viewer.style.setProperty('--slide-duration', `${slideDuration}ms`)
const counter = viewer.querySelector('.counter')
const announcement = viewer.querySelector('.announcement')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const allowMotion = () => !reducedMotion.matches && !navigator.connection?.saveData
const loadMotion = () => import('./motion.js')

// Leave the initial layout to the browser. Measure through the reveal
// observer only once the visitor has started scrolling.
if (allowMotion()) {
  window.addEventListener('scroll', () => {
    if (!allowMotion()) return
    loadMotion().then(module => module.revealOnScroll(reducedMotion))
      .catch(() => { /* All content is visible without animation. */ })
  }, { once: true, passive: true })
}
let index = 0
let timer
let motion
let loading
let drag
let dragged = false

// Playback and swipes work even while the optional animation module loads.
function enableMotion(event) {
  if (loading || motion || !allowMotion()) return
  loading = true
  loadMotion().then(({ createMotion }) => {
    motion = createMotion(viewer, reducedMotion)
    if (drag) motion.pull(drag)
    else if (!front.inert && viewer.matches(':hover')) motion.tilt(event)
  }).catch(() => { /* The badge controls still work without animation. */ })
}

function setPlaying(playing) {
  clearInterval(timer)
  timer = playing ? setInterval(() => advance(1), slideDuration) : undefined
  play.classList.toggle('playing', playing)
  play.title = playing ? 'Pause slideshow' : 'Play slideshow'
  play.setAttribute('aria-label', play.title)
  announcement.setAttribute('aria-live', playing ? 'off' : 'polite')
}

function advance(direction) {
  const previous = slides[index]
  index = (index + direction + slides.length) % slides.length
  const next = slides[index]
  if (previous.contains(document.activeElement)) play.focus({ preventScroll: true })
  previous.hidden = true
  next.hidden = false
  const number = n => String(n).padStart(2, '0')
  counter.textContent = number(index + 1) + ' / ' + number(slides.length)
  announcement.textContent = `${index + 1} of ${slides.length}. ${next.dataset.label}`
  if (!reducedMotion.matches) {
    next.animate([
      { opacity: .2, transform: `translateX(${direction * 9}%)` },
      { opacity: 1, transform: 'translateX(0)' },
    ], { duration: 300, easing: 'cubic-bezier(.15,.8,.3,1)' })
  }
}

function step(direction) {
  setPlaying(false)
  advance(direction)
}

function turnBadge(showContact) {
  setPlaying(false)
  drag = undefined
  viewer.classList.remove('dragging')
  viewer.classList.toggle('flipped', showContact)
  front.inert = showContact
  back.inert = !showContact
  motion?.release()
  const target = showContact ? returnButton : flip
  target.focus({ preventScroll: true })
  if (showContact) {
    const bounds = viewer.getBoundingClientRect()
    if (bounds.top < header.offsetHeight || bounds.bottom > innerHeight) {
      viewer.scrollIntoView({ block: 'center', behavior: reducedMotion.matches ? 'instant' : 'smooth' })
    }
  }
}
flip.addEventListener('click', () => turnBadge(true))
returnButton.addEventListener('click', () => turnBadge(false))

play.addEventListener('click', () => {
  setPlaying(!timer)
  if (timer) advance(1)
})
for (const button of viewer.querySelectorAll('.step')) {
  button.addEventListener('click', () => step(Number(button.dataset.step)))
}
viewer.addEventListener('keydown', event => {
  if (front.inert) {
    if (event.key === 'Escape') turnBadge(false)
    return
  }
  if (event.key === 'Escape') setPlaying(false)
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }
})

screen.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return
  dragged = false
  drag = {
    id: event.pointerId, x: event.clientX, y: event.clientY,
    width: viewer.clientWidth, dx: 0, dy: 0, start: event.timeStamp,
  }
  setPlaying(false)
  enableMotion(event)
  event.target.setPointerCapture(event.pointerId)
})
viewer.addEventListener('pointermove', event => {
  if (front.inert) return
  if (!drag) {
    if (event.pointerType !== 'mouse' || event.buttons) return
    enableMotion(event)
    motion?.tilt(event)
    return
  }
  if (event.pointerId !== drag.id) return
  drag.dx = event.clientX - drag.x
  drag.dy = event.clientY - drag.y
  if (!dragged && Math.hypot(drag.dx, drag.dy) < 6) return
  dragged = true
  viewer.classList.add('dragging')
  motion?.pull(drag)
})
function release(event) {
  if (event.pointerId !== drag?.id) return
  const { dx, dy, start } = drag
  drag = undefined
  viewer.classList.remove('dragging')
  motion?.release()
  // A quick horizontal flick changes the slide. A long pull just swings it.
  if (event.type === 'pointerup' && event.timeStamp - start < 450 &&
      Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1)
}
screen.addEventListener('pointerup', release)
screen.addEventListener('lostpointercapture', release)
screen.addEventListener('pointercancel', release)
screen.addEventListener('click', event => {
  if (dragged && event.detail) event.preventDefault()
})
screen.addEventListener('dragstart', event => event.preventDefault())
viewer.addEventListener('focusin', event => {
  if (timer && event.target !== play) setPlaying(false)
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) setPlaying(false)
})
new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) setPlaying(false)
}).observe(viewer)

viewer.addEventListener('pointerleave', () => {
  if (!drag) motion?.release()
})
viewer.addEventListener('focusin', enableMotion)
viewer.addEventListener('click', event => {
  if (event.target.closest('.key')) motion?.press()
})

