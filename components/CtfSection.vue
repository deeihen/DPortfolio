<template>
  <section id="ctf" class="block" data-reveal>
    <h2>CTF competitions</h2>
    <div class="modes">
      <div v-for="g in ctf" :key="g.mode">
        <p class="mode">{{ g.mode }}</p>
        <ol>
          <li v-for="[name, date] in g.events" :key="name + date"><strong>{{ name }}</strong><span class="muted">{{ date }}</span></li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ctf } from '~/content'
</script>

<style scoped>
.modes { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 24px 56px; }
.mode { color: var(--accent); font-weight: 600; margin-bottom: 12px; }
/* a timeline: one line down, a dot per event */
ol { list-style: none; border-left: 2px solid var(--line); }
li { position: relative; display: grid; padding: 0 0 18px 22px; }
li:last-child { padding-bottom: 0; }
li::before { content: ''; position: absolute; left: -6px; top: 7px; width: 10px; height: 10px; border-radius: 50%; background: var(--accent); }
strong { font-size: 1.125rem; font-weight: 600; }
</style>
