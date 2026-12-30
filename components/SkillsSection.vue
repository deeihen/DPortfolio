<template>
  <section id="skills" class="block span-7" data-reveal>
    <h2>Skills</h2>
    <!-- native disclosure: the example opens right under the row -->
    <details v-for="s in skills" :key="s.name" name="skill">
      <summary><strong>{{ s.name }}</strong><span class="muted">{{ s.tools }}</span></summary>
      <p>{{ s.desc }}</p>
      <pre tabindex="0"><code>{{ s.code }}</code></pre>
    </details>
  </section>

  <section class="block span-5" data-reveal aria-label="Tools">
    <h2>Tools</h2>
    <div v-for="g in tools" :key="g.group" class="group">
      <p class="muted">{{ g.group }}</p>
      <ul>
        <li v-for="[name, icon] in g.items" :key="name">
          <span class="icon" :class="{ raster: icon.endsWith('.png') }" :style="{ '--icon': `url(/icons/${icon})` }" aria-hidden="true" />{{ name }}
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { skills, tools } from '~/content'
</script>

<style scoped>
summary { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 2px 16px; min-height: 48px; cursor: pointer; list-style: none; border-top: 1px solid var(--line); }
summary::-webkit-details-marker { display: none; }
summary strong { font-size: 1.0625rem; font-weight: 600; }
summary span { font-size: 0.875rem; }
summary:hover strong, details[open] strong { color: var(--accent); }
details p { margin-bottom: 10px; }
pre { background: var(--bg); border-radius: 10px; padding: 14px; margin-bottom: 14px; overflow-x: auto; font-size: 0.8125rem; line-height: 1.6; }
.group + .group { margin-top: 16px; }
.group p { font-size: 0.875rem; margin-bottom: 6px; }
ul { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; }
li { display: flex; align-items: center; gap: 8px; padding: 4px 14px 4px 0; font-size: 0.9375rem; }
.icon { width: 20px; height: 20px; background: currentColor; -webkit-mask: var(--icon) center / contain no-repeat; mask: var(--icon) center / contain no-repeat; }
/* the nmap logo is a shaded raster: zoom on the eye and mask by brightness */
.icon.raster { -webkit-mask-size: 165%; mask-size: 165%; -webkit-mask-position: 50% 22%; mask-position: 50% 22%; mask-mode: luminance; }
</style>
