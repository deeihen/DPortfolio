<template>
  <section id="credentials" class="block span-5" data-reveal>
    <h2>Certifications</h2>
    <ul>
      <li v-for="c in certs" :key="c.name">
        <span><strong>{{ c.name }}</strong><br><span class="muted">{{ c.by }}</span></span>
        <span class="status" :class="c.status.toLowerCase()">{{ c.status }}</span>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { certs } from '~/content'
</script>

<style scoped>
ul { list-style: none; display: grid; gap: 10px; }
li { display: flex; justify-content: space-between; align-items: center; gap: 12px; line-height: 1.35; }
.status { font-size: 0.8125rem; font-weight: 600; padding: 2px 10px; border-radius: 999px; }
.earned { background: var(--accent); color: var(--accent-ink); }
.target { box-shadow: inset 0 0 0 1px var(--line); color: var(--muted); }
</style>
