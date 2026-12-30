<!-- top view, nose to the right. Used by the side switch. -->
<template>
  <svg v-if="kind === 'car'" viewBox="0 0 200 100" fill="currentColor">
    <rect x="4" y="18" width="16" height="64" rx="4" />
    <rect x="22" y="6" width="36" height="24" rx="8" /><rect x="22" y="70" width="36" height="24" rx="8" />
    <rect x="128" y="10" width="30" height="20" rx="7" /><rect x="128" y="70" width="30" height="20" rx="7" />
    <path d="M140 30h6v40h-6z M36 30h8v40h-8z" />
    <path d="M18 42 56 38 66 28h38l14 14 66 4q6 4 0 8l-66 4-14 14H66L56 62 18 58Z" />
    <rect x="176" y="14" width="14" height="72" rx="5" />
    <ellipse cx="96" cy="50" rx="17" ry="9" fill="var(--bg)" /><circle cx="92" cy="50" r="6" />
  </svg>
  <svg v-else viewBox="0 0 200 160" fill="currentColor">
    <path d="M194 80q0-11-26-11h-40L82 6H64l20 63H46L24 46H12l10 34-10 34h12l22-23h38l-20 63h18l46-63h40q26 0 26-11Z" />
  </svg>
</template>

<script setup lang="ts">
defineProps<{ kind: 'car' | 'plane' }>()
</script>
