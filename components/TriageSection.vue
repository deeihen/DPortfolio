<template>
  <section id="triage" class="block" data-reveal>
    <div class="head">
      <h2>Your shift. Call it.</h2>
      <p aria-live="polite">{{ done ? `${right} of ${done} called correctly` : 'Attack or normal? Five sample events.' }}</p>
    </div>
    <ol>
      <li v-for="(e, i) in triage" :key="i">
        <pre><code>{{ e.log }}</code></pre>
        <div v-if="calls[i] === undefined" class="actions">
          <button class="button button--quiet" @click="calls[i] = true">Attack<span class="sr-only">, event {{ i + 1 }}</span></button>
          <button class="button button--quiet" @click="calls[i] = false">Normal<span class="sr-only">, event {{ i + 1 }}</span></button>
        </div>
        <p v-else role="status">
          <strong>{{ calls[i] === e.attack ? 'Correct.' : 'Not quite.' }} This is {{ e.attack ? 'an attack' : 'normal' }}.</strong>
          {{ e.why }}
        </p>
      </li>
    </ol>
  </section>
</template>

<script setup>
import { triage } from '~/content'
const calls = ref([])
const done = computed(() => triage.filter((_, i) => calls.value[i] !== undefined).length)
const right = computed(() => triage.filter((e, i) => calls.value[i] === e.attack).length)
</script>

<style scoped>
.head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 4px 16px; margin-bottom: 4px; }
.head p { color: var(--accent); font-weight: 600; margin-bottom: 12px; }
ol { list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 10px; }
li { display: flex; flex-direction: column; justify-content: space-between; gap: 12px; border-left: 2px solid var(--line); padding-left: 14px; }
pre { font-size: 0.8125rem; line-height: 1.6; white-space: pre-wrap; overflow-wrap: anywhere; }
.actions { display: flex; gap: 8px; }
li p { font-size: 0.9375rem; }
</style>
