<template>
  <h2 id="work" class="title">Projects</h2>
  <article v-for="p in projects" :key="p.title" class="block span-6 project" data-reveal>
    <h3>{{ p.title }}</h3>
    <p class="muted">{{ p.role }}, {{ p.year }}</p>
    <p class="summary">{{ p.summary }}</p>
    <ul class="tags"><li v-for="t in p.stack.split(', ')" :key="t">{{ t }}</li></ul>
    <p class="links">
      <a v-for="l in p.links" :key="l.href" class="link" :href="l.href" target="_blank" rel="noopener">{{ l.label }}<span class="sr-only"> for {{ p.title }}</span></a>
    </p>
  </article>
</template>

<script setup>
import { projects } from '~/content'
</script>

<style scoped>
.title { grid-column: 1 / -1; margin: 28px 0 0; }
.project { display: flex; flex-direction: column; }
h3 { font-size: 1.875rem; }
.summary { margin-block: 10px 14px; }
.links { display: flex; gap: 20px; margin-top: auto; padding-top: 8px; }
</style>
