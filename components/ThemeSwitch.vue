<template>
  <div class="theme" role="group" aria-label="Colour theme">
    <button v-for="[id, label, icon] in options" :key="id" :aria-label="`${label} theme`" :title="label" :aria-pressed="mode === id" @click="set(id)">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="icon" /></svg>
    </button>
  </div>
</template>

<script setup>
const { mode, set } = useTheme()
const options = [
  ['light', 'Light', 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19'],
  ['dark', 'Dark', 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z'],
  ['system', 'System', 'M4 5h16v11H4zM9 20h6M12 16v4'],
]
</script>

<style scoped>
.theme { position: fixed; right: 10px; top: 50%; translate: 0 -50%; z-index: 15; display: flex; flex-direction: column; gap: 4px; padding: 4px; border-radius: 999px;
  background: color-mix(in srgb, var(--card) 55%, transparent); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); border: 1px solid color-mix(in srgb, var(--ink) 14%, transparent); }
button { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; }
button:hover { background: color-mix(in srgb, var(--ink) 10%, transparent); }
button[aria-pressed="true"] { background: var(--accent); color: var(--accent-ink); }
svg { width: 20px; height: 20px; }
/* phones: a row in the bottom corner, clear of the text */
@media (max-width: 700px) { .theme { top: auto; bottom: 12px; translate: none; flex-direction: row; } }
</style>
