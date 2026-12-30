<template>
  <section id="contact" class="block contact" data-reveal>
    <div>
      <h2>Need an intern?</h2>
      <p class="muted">{{ me.status }}. Based in {{ me.city }}.</p>
    </div>
    <ul>
      <li v-for="r in rows" :key="r.label"><a class="button" :class="{ 'button--quiet': r !== rows[0] }" :href="r.href" v-bind="r.attrs">{{ r.label }}</a></li>
    </ul>
  </section>
  <footer class="footer muted">© {{ year }} {{ me.name }}. <a class="link" href="#top" @click.prevent="toTop">Back to top</a></footer>
</template>

<script setup>
import { me } from '~/content'
const ext = { target: '_blank', rel: 'noopener' }
const rows = [
  useContact(),
  { label: 'GitHub', href: me.github, attrs: ext },
  { label: 'LinkedIn', href: me.linkedin, attrs: ext },
  { label: 'Facebook', href: me.facebook, attrs: ext },
]
const year = new Date().getFullYear()
function toTop() {
  scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}
</script>

<style scoped>
.contact { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin-top: 12px; }
h2 { margin-bottom: 4px; font-size: 2.25rem; }
ul { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; }
.footer { grid-column: 1 / -1; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; font-size: 0.875rem; }
</style>
