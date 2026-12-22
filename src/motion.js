import gsap from 'gsap/gsap-core'

// Each element gets one short entrance. No continuous scroll loop, and
// content stays visible if this module loads late or scripting is disabled.
export function revealOnScroll(reducedMotion) {
  if (reducedMotion.matches) return
  const targets = document.querySelectorAll(
    '.section .heading h2, .pair > *, .course, blockquote, .position, .skill, .job, .end .signature'
  )
  const active = new Set()
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      const top = boundingClientRect.top
      if (top < 0 || top + window.scrollY < window.innerHeight || target.matches(':focus-within')) continue
      const ink = [...target.querySelectorAll('.signature path')]
      const progress = { value: 0 }
      for (const path of ink) {
        path.setAttribute('pathLength', '1')
        path.style.strokeDasharray = '1'
      }
      const tween = gsap.to(progress, {
        value: 1,
        duration: ink.length ? 1.3 : .58,
        ease: ink.length ? 'power1.inOut' : 'power3.out',
        onUpdate() {
          const t = progress.value
          if (ink.length) {
            ink.forEach((path, i) => {
              path.style.strokeDashoffset = Math.min(1, Math.max(0, 1 + i - t * ink.length))
            })
          } else {
            target.style.translate = `0 ${(1 - t) * 15}px`
            target.style.opacity = .54 + t * .46
          }
        },
        onComplete() {
          target.style.translate = target.style.opacity = ''
          for (const path of ink) {
            path.style.strokeDashoffset = path.style.strokeDasharray = ''
            path.removeAttribute('pathLength')
          }
          active.delete(tween)
        },
      })
      active.add(tween)
    }
  })
  for (const node of targets) observer.observe(node)
  reducedMotion.addEventListener('change', () => {
    observer.disconnect()
    for (const tween of active) tween.progress(1)
  }, { once: true })
}

// Angles in degrees, distances in CSS pixels. The resting orientation also
// lives in viewer.css so the pass is visible before the first interaction.
const rest = { x: 0, y: 0, lift: 0, roll: 8, pitch: -3, yaw: -9 }
const clamp = gsap.utils.clamp(-1, 1)

export function createMotion(viewer, reducedMotion) {
  const card = viewer.querySelector('.device')
  const glare = viewer.querySelector('.glare')
  const glint = viewer.querySelector('.glint')
  const pose = { ...rest }

  function render() {
    const { x, y, lift, roll, pitch, yaw } = pose
    card.style.transform = `translate3d(${x}px,${y}px,${lift}px) rotateZ(${roll}deg) rotateX(${pitch}deg) rotateY(${yaw}deg)`
    // Slide fixed reflections across the laminate and curved metal without
    // repainting gradients or starting a second animation.
    const turn = yaw - rest.yaw
    const tilt = rest.pitch - pitch
    glare.style.transform = `translate3d(${turn * 1.3 + tilt * .6}%,0,0)`
    glint.style.transform = `translate3d(${turn * 2.3}%,0,0)`
  }

  function move(target, duration, ease = 'power3.out') {
    gsap.to(pose, { ...target, duration, ease, overwrite: true, onUpdate: render })
  }

  function tilt(event) {
    if (reducedMotion.matches || event.pointerType !== 'mouse') return
    const rect = viewer.getBoundingClientRect()
    const x = clamp(2 * (event.clientX - rect.left) / rect.width - 1)
    const y = clamp(2 * (event.clientY - rect.top) / rect.height - 1)
    move({
      ...rest, lift: 12, roll: 6.5 + x * 1.6,
      pitch: -2 - y * 4, yaw: -5 + x * 9,
    }, .46)
  }

  function pull({ dx, dy, width }) {
    if (reducedMotion.matches) return
    const x = clamp(dx / (width * .34))
    const y = clamp(dy / (width * .3))
    move({
      x: x * width * .14, y: y * width * .13, lift: 38,
      roll: rest.roll - x * 14, pitch: rest.pitch + y * 10, yaw: rest.yaw + x * 14,
    }, .13, 'power2.out')
  }

  function release() {
    if (reducedMotion.matches) return
    const displacement = Math.hypot(pose.x, pose.y)
    move(rest, displacement > 3 ? 1.55 : .84, 'elastic.out(1,.43)')
  }

  function press() {
    if (reducedMotion.matches) return
    pose.pitch -= 2
    pose.lift -= 8
    release()
  }

  reducedMotion.addEventListener('change', () => {
    gsap.killTweensOf(pose)
    Object.assign(pose, rest)
    card.style.transform = glare.style.transform = glint.style.transform = ''
  })
  return { tilt, pull, release, press }
}
