// Magnetic buttons, title scramble and the background spotlight, mouse only. Delegated from document, so no component needs wiring.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:suspense:resolve', () => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

    let magnet: HTMLElement | null = null

    // the background dots light up around the pointer (see body::after in main.css)
    addEventListener('pointermove', (e) => {
      document.body.style.setProperty('--mx', `${e.clientX}px`)
      document.body.style.setProperty('--my', `${e.clientY}px`)
    }, { passive: true })

    addEventListener('pointermove', (e) => {
      const el = e.target as Element
      const nextMagnet = el.closest<HTMLElement>('.button')
      if (magnet && magnet !== nextMagnet) magnet.style.translate = ''
      magnet = nextMagnet
      if (magnet && !calm) {
        const r = magnet.getBoundingClientRect()
        magnet.style.translate = `${((e.clientX - r.left) / r.width - 0.5) * 6}px ${((e.clientY - r.top) / r.height - 0.5) * 6}px`
      }
    }, { passive: true })

    document.documentElement.addEventListener('pointerleave', () => {
      if (magnet) magnet.style.translate = ''
    })

    // titles "decrypt" when the pointer enters them
    const glyphs = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&'
    const busy = new WeakSet<Element>()
    document.addEventListener('pointerover', (e) => {
      const el = (e.target as Element).closest<HTMLElement>('h1, h2, h3')
      const node = el?.firstChild
      if (calm || !el || !node || node.nodeType !== Node.TEXT_NODE || el.childNodes.length > 1 || busy.has(el)) return
      const text = node.nodeValue ?? ''
      busy.add(el)
      el.setAttribute('aria-label', text.trim())
      el.style.height = `${el.offsetHeight}px`
      let step = 0
      const timer = setInterval(() => {
        const done = Math.floor(++step / 12 * text.length)
        node.nodeValue = [...text].map((c, i) => i < done || c === ' ' ? c : glyphs[Math.random() * glyphs.length | 0]).join('')
        if (step >= 12) {
          clearInterval(timer)
          el.style.height = ''
          busy.delete(el)
        }
      }, 35)
    })
  })
})
