export function initGallery() {
  const dialog = document.querySelector('.gallery')
  if (!dialog.showModal) return

  // Build each gallery from its own section so captions and assets stay in sync.
  const work = document.querySelectorAll('.archive .project')
  const teaching = document.querySelectorAll('.teaching figure')
  const picture = dialog.querySelector('.gallery__picture')
  const photo = new Image()
  const caption = dialog.querySelector('h2')
  const description = dialog.querySelector('.gallery__description')
  const position = dialog.querySelector('.gallery__count')
  const link = dialog.querySelector('a')
  const zoom = dialog.querySelector('.gallery__zoom')
  const arrows = dialog.querySelectorAll('[data-direction]')
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  let items
  let index
  let start
  let opener

  function setZoom(enabled, point) {
    const bounds = point && photo.getBoundingClientRect()
    dialog.classList.toggle('zoomed', enabled)
    zoom.setAttribute('aria-label', enabled ? 'Zoom out' : 'Zoom in')
    picture.setAttribute('aria-label', enabled ? 'Zoomed image. Drag or use arrow keys to pan.' : 'Image preview')
    picture.tabIndex = enabled ? 0 : -1
    if (enabled) {
      // Center zoom on the part of the screenshot the visitor tapped.
      const x = point ? (point.clientX - bounds.left) / bounds.width : .5
      const y = point ? (point.clientY - bounds.top) / bounds.height : .5
      picture.scrollLeft = photo.offsetWidth * x - picture.clientWidth / 2
      picture.scrollTop = photo.offsetHeight * y - picture.clientHeight / 2
      picture.focus({ preventScroll: true })
    }
  }

  function show(next, direction = 0) {
    index = (next + items.length) % items.length
    const item = items[index]
    const image = item.querySelector('img')
    const title = item.querySelector('h3, figcaption').textContent.trim()

    setZoom(false)
    caption.textContent = title
    description.textContent = items === work ? item.querySelector('p').textContent : ''
    position.textContent = items.length > 1 ? `${index + 1} / ${items.length}` : ''
    photo.alt = image.alt || `${title} screenshot`
    photo.src = image.src
    if (!photo.isConnected) picture.append(photo)
    link.hidden = items !== work
    if (!link.hidden) {
      link.href = item.href
      link.querySelector('span').textContent = item.querySelector('.text-link') ? 'View design' : 'Visit site'
    }
    if (direction && !reducedMotion.matches) {
      photo.animate([{ opacity: .3, transform: `translateX(${direction * 16}px)` }, { opacity: 1, transform: 'none' }],
        { duration: 200, easing: 'ease-out' })
    }
  }

  function step(direction) {
    if (items.length > 1) show(index + direction, direction)
  }

  for (const button of document.querySelectorAll('.enlarge')) {
    button.hidden = false
    button.addEventListener('click', () => {
      opener = button
      const study = button.closest('.study')
      items = study ? study.querySelectorAll('.chapter:has(figure)') :
        button.closest('figure') ? teaching : work
      for (const arrow of arrows) arrow.hidden = items.length === 1
      show(Number(button.dataset.index))
      dialog.showModal()
    })
  }

  dialog.querySelector('.gallery__close').addEventListener('click', () => dialog.close())
  dialog.addEventListener('close', () => {
    opener?.focus({ preventScroll: true })
    opener = null
  })
  zoom.addEventListener('click', () => setZoom(!dialog.classList.contains('zoomed')))
  for (const button of arrows) {
    button.addEventListener('click', () => step(Number(button.dataset.direction)))
  }
  dialog.addEventListener('keydown', event => {
    if (event.target === picture && dialog.classList.contains('zoomed')) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      step(event.key === 'ArrowLeft' ? -1 : 1)
    }
  })

  picture.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return
    start = { id: event.pointerId, x: event.clientX, y: event.clientY, target: event.target,
      left: picture.scrollLeft, top: picture.scrollTop }
    picture.setPointerCapture(event.pointerId)
  })
  picture.addEventListener('dragstart', event => event.preventDefault())
  // Avoid a native fling swallowing the first tap after a swipe. Retain
  // normal scrolling for magnified images and all multi-touch gestures.
  picture.addEventListener('touchmove', event => {
    if (event.cancelable && event.touches.length === 1 && !dialog.classList.contains('zoomed')) {
      event.preventDefault()
    }
  }, { passive: false })
  picture.addEventListener('pointermove', event => {
    if (start?.id !== event.pointerId || event.pointerType !== 'mouse' || !dialog.classList.contains('zoomed')) return
    picture.scrollLeft = start.left + start.x - event.clientX
    picture.scrollTop = start.top + start.y - event.clientY
  })
  picture.addEventListener('pointerup', event => {
    if (start?.id !== event.pointerId) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    const zoomed = dialog.classList.contains('zoomed')
    if (Math.hypot(dx, dy) < 6) {
      if (start.target === photo) setZoom(!zoomed, event)
      else if (start.target === picture) dialog.close()
    } else if (!zoomed && Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) {
      step(dx < 0 ? 1 : -1)
    }
  })
  picture.addEventListener('lostpointercapture', () => { start = undefined })
}
