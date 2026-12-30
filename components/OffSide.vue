<template>
  <header class="hero">
    <h1>Player {{ offSide.name }}</h1>
    <div class="hero__body">
      <figure class="blend"><img :src="'/mephoto-cut.webp'" :alt="`${me.name}, off duty`" width="960" height="960"></figure>
      <div>
        <p class="chip">Off duty</p>
        <p class="intro">{{ offSide.intro }}</p>
        <dl aria-label="Character sheet">
          <div v-for="[k, v] in offSide.sheet" :key="k"><dt>{{ k }}</dt><dd>{{ v }}</dd></div>
        </dl>
      </div>
    </div>
  </header>

  <h2 id="hobbies" class="title">Hobbies</h2>
  <article v-for="h in offSide.hobbies" :key="h.title" class="block span-4 quest">
    <p class="chip">{{ h.tag }}</p>
    <h3>{{ h.title }}</h3>
    <p>{{ h.summary }}</p>
    <a v-if="h.link" class="link" :href="h.link.href" target="_blank" rel="noopener">{{ h.link.label }}</a>
  </article>

  <h2 class="title">Add me: player tags</h2>
  <article v-for="[app, name] in offSide.tags" :key="app" class="block span-3 quest">
    <p class="muted">{{ app }}</p>
    <h3>{{ name }}</h3>
  </article>

  <h2 id="builds" class="title">Inventory: side builds</h2>
  <article v-for="b in offSide.builds" :key="b.title" class="block span-6 quest">
    <p class="chip" :class="{ idea: b.status === 'Idea' }">{{ b.status }}</p>
    <h3>{{ b.title }}</h3>
    <p>{{ b.summary }}</p>
  </article>

  <section id="hello" class="block hello">
    <h2>Say hi</h2>
    <p class="links">
      <a class="button" :href="me.facebook" target="_blank" rel="noopener">Facebook</a>
      <a class="button button--quiet" :href="me.github" target="_blank" rel="noopener">GitHub</a>
    </p>
  </section>
</template>

<script setup>
import { me, offSide } from '~/content'
</script>

<style scoped>
/* playful: tilted selfie, level chips, everything pops in */
.hero, .block { animation: pop 0.45s var(--ease) both; }
.hero { grid-column: 1 / -1; padding-block: clamp(28px, 5vw, 56px); }
h1 { font-size: clamp(3.25rem, 11.5vw, 8.5rem); line-height: 0.92; text-transform: uppercase; text-wrap: balance; margin-bottom: clamp(24px, 3vw, 40px); }
.hero__body { display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; }
figure { aspect-ratio: 1; max-width: 340px; overflow: hidden; }
figure img { width: 100%; height: 100%; object-fit: cover; object-position: 31% 0; scale: 1.3; transform-origin: 31% 10%; }
.intro { font-size: 1.25rem; max-width: 46ch; margin-block: 12px 24px; }
@media (max-width: 700px) { .hero__body { grid-template-columns: 1fr; } }
.chip { display: inline-block; font-size: 0.8125rem; font-weight: 600; padding: 2px 12px; border-radius: 6px; background: var(--accent); color: var(--accent-ink); }
.chip.idea { background: transparent; color: var(--accent); box-shadow: inset 0 0 0 1.5px var(--accent); }
dl { display: grid; gap: 10px; }
dl div { display: flex; justify-content: space-between; gap: 16px; border-bottom: 2px dashed var(--line); padding-bottom: 8px; }
dt { color: var(--muted); }
dd { font-weight: 600; text-align: right; }
.title { grid-column: 1 / -1; margin: 28px 0 0; }
.quest h3 { margin-block: 10px 6px; }
.hello { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-block: 16px; }
.hello h2 { margin: 0; font-size: 2.25rem; }
.links { display: flex; gap: 8px; flex-wrap: wrap; }
@keyframes pop { from { opacity: 0; scale: 0.94; } }
@media (prefers-reduced-motion: reduce) { .hero, .block { animation: none; } }
</style>
