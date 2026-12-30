<template>
  <section id="about" class="block span-7" data-reveal>
    <h2>About me</h2>
    <p>
      I am a computer science student at {{ me.school }}, training for the security operations centre:
      the room where analysts watch the alert queue, read logs and decide in minutes whether something is
      an attack.
    </p>
    <p>
      I study how attackers move so I can recognise their footprints, and I build software with my team,
      like RescueLink Taguig for the city's Command Center. My goal is a tier 1 SOC seat on the blue team.
    </p>
  </section>
</template>

<script setup>
import { me } from '~/content'
</script>

<style scoped>
p { max-width: 62ch; font-size: 1.125rem; }
p + p { margin-top: 12px; }
</style>
