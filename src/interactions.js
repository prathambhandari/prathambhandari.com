export function initStudies() {
  if (!document.querySelector('.study')?.showModal) return
  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  const target = button => document.getElementById(button.getAttribute('aria-controls'))
  let opener

  function open(button) {
    const dialog = target(button)
    dialog.showModal()
    dialog.scrollTop = 0
  }

  for (const button of document.querySelectorAll('.study-open')) {
    button.hidden = false
    button.addEventListener('click', () => {
      opener = button
      open(button)
    })

    // Only the artwork moves. The control and its hit area stay still.
    const cover = button.closest('.cover')
    const art = cover.querySelector('.art')
    let frame
    function reset() {
      cancelAnimationFrame(frame)
      art.style.removeProperty('--x')
      art.style.removeProperty('--y')
    }
    cover.addEventListener('pointermove', event => {
      if (!motion.matches || event.pointerType !== 'mouse') return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = cover.getBoundingClientRect()
        art.style.setProperty('--x', (event.clientX - rect.left) / rect.width - .5)
        art.style.setProperty('--y', (event.clientY - rect.top) / rect.height - .5)
      })
    }, { passive: true })
    cover.addEventListener('pointerleave', reset)
    motion.addEventListener('change', reset)
  }

  for (const dialog of document.querySelectorAll('.study')) {
    const next = dialog.querySelector('.study-next')
    dialog.querySelector('.study-back').addEventListener('click', () => dialog.close())
    next.addEventListener('click', () => {
      dialog.close()
      open(next)
    })
    dialog.addEventListener('close', () => {
      if (!document.querySelector('.study[open]')) opener?.focus({ preventScroll: true })
    })
    const input = dialog.querySelector('.sample-editor input')
    input?.addEventListener('input', () => {
      dialog.querySelector('.sample-title').textContent = input.value
    })
  }
}
