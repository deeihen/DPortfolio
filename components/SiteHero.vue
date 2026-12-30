<template>
  <nav class="nav" aria-label="Main">
    <a href="#top" class="nav__mark" @click.prevent="toTop">{{ me.name }}</a>
    <ul>
      <li v-for="[id, label] in links" :key="id" class="nav__jump">
        <a :href="`#${id}`" :aria-current="active === id ? 'location' : undefined">{{ label }}</a>
      </li>
    </ul>
    <span class="nav__progress" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true" />
  </nav>

  <div v-show="side === 'pro'" style="display: contents">
  <header class="hero">
    <h1>{{ me.name }}</h1>
    <div class="hero__body">
      <img class="hero__photo blend" src="/propic-cut.webp" :alt="me.name" width="960" height="960" fetchpriority="high">
      <div>
        <p class="hero__status">{{ me.status }}</p>
        <p class="hero__role">{{ me.role }}</p>
        <p class="muted">{{ me.focus }}.</p>
        <ul class="hero__school" aria-label="Education">
          <li v-for="e in education" :key="e.program"><strong>{{ e.program }}</strong> <span class="muted">{{ e.years }}</span></li>
        </ul>
        <p class="hero__uni"><img src="/icons/tcu.png" alt="" width="330" height="330">{{ me.school }}, {{ me.city }}</p>
        <div class="hero__actions">
          <a class="button" :href="contact.href" v-bind="contact.attrs">{{ contact.cta }}</a>
          <a class="button button--quiet" :href="me.resume" download>Résumé</a>
          <a class="button button--quiet" :href="me.cv" download>CV</a>
        </div>
      </div>
    </div>
  </header>
  </div>
</template>

<script setup>
import { me, education } from '~/content'
const contact = useContact()

// how far down the page, and which section is under the navbar
const side = useState('side', () => 'pro')
const links = computed(() => side.value === 'pro'
  ? [['work', 'Projects'], ['skills', 'Skills'], ['contact', 'Contact']]
  : [['hobbies', 'Hobbies'], ['builds', 'Builds'], ['hello', 'Say hi']])
const progress = ref(0)
const active = ref('')
// the bar is sticky, so scroll the page itself rather than jump to an element
function toTop() {
  scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight
  progress.value = max > 0 ? Math.min(scrollY / max, 1) : 0
  // the last section may be too short to reach the top, so the page bottom counts as it
  active.value = max > 0 && scrollY >= max - 2
    ? links.value.at(-1)[0]
    : links.value.findLast(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= 120)?.[0] ?? ''
}
onMounted(() => {
  onScroll()
  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('resize', onScroll)
})
onUnmounted(() => {
  removeEventListener('scroll', onScroll)
  removeEventListener('resize', onScroll)
})
</script>

<style scoped>
.nav { grid-column: 1 / -1; position: sticky; top: 10px; z-index: 10; display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 10px; padding: 6px 8px 6px 20px; font-size: 0.9375rem; border-radius: 999px;
  /* frosted glass */
  background: color-mix(in srgb, var(--card) 45%, transparent);
  -webkit-backdrop-filter: blur(16px) saturate(160%); backdrop-filter: blur(16px) saturate(160%);
  border: 1px solid color-mix(in srgb, var(--ink) 14%, transparent);
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--ink) 12%, transparent), 0 8px 30px rgb(0 0 0 / 0.22); }
.nav ul { display: flex; align-items: center; gap: 4px; list-style: none; }
.nav a, .nav button { display: inline-flex; align-items: center; min-height: 44px; border-radius: 999px; transition: background-color 0.2s, color 0.2s; }
.nav ul a, .nav button { padding-inline: clamp(8px, 1.4vw, 16px); }
.nav ul a:hover, .nav button:hover { background: color-mix(in srgb, var(--ink) 10%, transparent); }

.nav a[aria-current] { background: var(--accent); color: var(--accent-ink); }
.nav__progress { position: absolute; left: 24px; right: 24px; bottom: -1px; height: 2px; border-radius: 2px; background: var(--accent); transform-origin: left; pointer-events: none; }
@media (max-width: 420px) { .nav__jump { font-size: 0.8125rem; } }
.nav__mark { font: 700 1.25rem 'Barlow Condensed', sans-serif; text-transform: uppercase; line-height: 1.05; }
@media (max-width: 420px) { .nav { padding-left: 14px; font-size: 0.875rem; } .nav ul { gap: 0; } .nav__mark { font-size: 0.9375rem; } }
.hero { grid-column: 1 / -1; padding-block: clamp(28px, 5vw, 56px); }
h1 { font-size: clamp(3.25rem, 11.5vw, 8.5rem); line-height: 0.92; text-transform: uppercase; text-wrap: balance; margin-bottom: clamp(24px, 3vw, 40px); }
.hero__body { display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; }
.hero__photo { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 20%; }
.hero__status { color: var(--accent); font-weight: 600; }
.hero__status::before { content: ''; display: inline-block; width: 8px; height: 8px; margin-right: 8px; border-radius: 50%; background: currentColor; }
.hero__role { font: 700 clamp(1.75rem, 3vw, 2.5rem)/1.1 'Barlow Condensed', sans-serif; margin-block: 8px 4px; }
.hero__school { list-style: none; margin-top: 24px; }
.hero__uni { display: flex; align-items: center; gap: 10px; margin-top: 10px; }
.hero__uni img { width: 36px; height: auto; }
.hero__actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 28px; }
@media (max-width: 700px) { .hero__body { grid-template-columns: 1fr; } .hero__photo { max-width: 340px; } }
</style>
