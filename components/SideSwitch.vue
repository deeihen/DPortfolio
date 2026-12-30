<template>
  <!-- a sticker of the other me: tap it to flip the page to that side -->
  <button class="sticker" :class="next" :aria-label="`Switch to the ${label} side`" @click="flip">
    <span class="face"><img :src="next === 'off' ? '/mephoto-cut.webp' : '/propic-cut.webp'" alt="" width="960" height="960"></span>
    <span class="note"><small>{{ next === 'off' ? 'psst, meet' : 'back to' }}</small>{{ label }} me</span>
  </button>
  <!-- what tows the next page across: a race car out to off duty, an airplane back to pro. Top view, nose to the right. -->
  <div v-if="ride" class="ride" :class="ride" aria-hidden="true">
    <!-- speed streaks trailing the tail; each gets its own height, length and flicker from its number -->
    <i v-for="n in 7" :key="n" class="streak" :style="{ top: `${n * 12 + 2}%`, width: `${60 + ((n * 37) % 90)}%`, animationDelay: `${-n * 70}ms` }" />
    <VehicleShape :kind="ride" />
  </div>
</template>

<script setup lang="ts">
const side = useState('side', () => 'pro')
const next = computed(() => (side.value === 'pro' ? 'off' : 'pro'))
const label = computed(() => (next.value === 'off' ? 'off-duty' : 'pro'))
const ride = ref<'' | 'car' | 'plane'>('')
async function swap() {
  side.value = next.value
  await nextTick()
  scrollTo({ top: 0, behavior: 'instant' })
  dispatchEvent(new Event('scroll')) // the navbar recounts its progress
}
// the vehicle crosses the screen and the new page follows its tail; both share one timing so they stay joined.
// wide screens: car goes right, plane goes left. phones (same breakpoint as the styles): both go down.
function tow() {
  const el = document.querySelector<HTMLElement>('.ride')!
  const { width, height, top } = el.getBoundingClientRect()
  const down = matchMedia('(max-width: 700px)').matches
  const forward = down || ride.value === 'car'
  const screen = down ? innerHeight : innerWidth
  // positions are of the vehicle's centre, along the way it travels
  const from = forward ? -width / 2 : screen + width / 2
  const to = forward ? screen + width / 2 : -width / 2
  const clip = (c: number) => {
    if (down) return `inset(0 0 ${screen - c}px 0)`
    return forward ? `inset(0 ${screen - c}px 0 0)` : `inset(0 0 0 ${c}px)`
  }
  const move = (c: number) => down
    ? `translate(${(innerWidth - width) / 2}px, ${c - height / 2}px) rotate(90deg)`
    : `translate(${c - width / 2}px, ${top}px) scaleX(${forward ? 1 : -1})`
  // fill both holds the last frame, so the vehicle cannot jump back to the left before the transition ends
  const timing = { duration: 1400, easing: 'cubic-bezier(0.6, 0.05, 0.3, 0.95)', fill: 'both' as const }
  const page = document.documentElement
  // the page left behind sinks back and blurs
  page.animate({ transform: ['scale(1)', 'scale(0.94)'], filter: ['blur(0) brightness(1)', 'blur(8px) brightness(0.55)'] }, { ...timing, pseudoElement: '::view-transition-old(root)' })
  page.animate({ clipPath: [clip(from), clip(to)] }, { ...timing, pseudoElement: '::view-transition-new(root)' })
  page.animate({ transform: [move(from), move(to)] }, { ...timing, pseudoElement: '::view-transition-group(ride)' })
}
// browsers without view transitions just swap
function flip() {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return swap()
  const t = document.startViewTransition(async () => {
    ride.value = next.value === 'off' ? 'car' : 'plane'
    await swap()
  })
  t.ready.then(tow)
  t.finished.finally(() => {
    ride.value = ''
    // held frames outlive the transition; drop them so the next switch starts clean
    for (const a of document.getAnimations()) if ((a.effect as KeyframeEffect).pseudoElement?.startsWith('::view-transition')) a.cancel()
  })
}
</script>

<style scoped>
.ride { position: fixed; left: 0; top: 35%; z-index: 80; width: min(360px, 62vw); color: var(--accent); pointer-events: none; view-transition-name: ride; }
.ride svg { position: relative; display: block; width: 100%; height: auto; filter: drop-shadow(0 0 14px currentColor) drop-shadow(0 18px 14px rgb(0 0 0 / 0.45)); animation: rumble 0.12s linear infinite alternate; }
.ride.plane svg { animation: bank 0.7s ease-in-out infinite alternate; }
.streak { position: absolute; right: 85%; height: 4px; border-radius: 4px; background: linear-gradient(to left, currentColor, transparent); transform-origin: right; animation: flicker 0.25s ease-in-out infinite alternate; }
@keyframes rumble { from { transform: translateY(-1.5px); } to { transform: translateY(1.5px); } }
@keyframes bank { from { transform: translateY(-6px) rotate(-3deg); } to { transform: translateY(6px) rotate(3deg); } }
@keyframes flicker { from { opacity: 0.35; transform: scaleX(0.6); } to { opacity: 1; transform: scaleX(1.25); } }
.sticker { --c: #52e0a4; position: fixed; left: 16px; bottom: 16px; z-index: 15; display: flex; align-items: center; rotate: -4deg; text-align: left; transition: rotate 0.25s var(--ease), scale 0.25s var(--ease); }
.sticker.pro { --c: #f0b23e; }
.sticker:hover, .sticker:focus-visible { rotate: 0deg; scale: 1.05; }
.face { width: 76px; height: 76px; flex: none; overflow: hidden; border-radius: 50%; background: var(--c); border: 3px solid #fff; box-shadow: 0 8px 24px rgb(0 0 0 / 0.35); }
.face img { width: 100%; height: 100%; object-fit: cover; }
.off img { object-position: 31% 0; scale: 1.5; transform-origin: 31% 12%; }
/* speech tag tucked behind the face */
.note { margin-left: -12px; padding: 6px 14px 6px 20px; border-radius: 0 14px 14px 0; background: var(--c); color: #0b1710; font: 700 1.25rem/1.05 'Barlow Condensed', sans-serif; text-transform: uppercase; }
small { display: block; font: 600 0.75rem Barlow, sans-serif; text-transform: none; }
.face { position: relative; z-index: 1; }
@media (max-width: 700px) { .note { display: none; } .face { width: 60px; height: 60px; } }
</style>
