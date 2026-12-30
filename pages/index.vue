<template>
  <div class="bento">
    <SiteHero />
    <ThemeSwitch />
    <SideSwitch />
    <!-- v-show, not v-if: the reveal observer only watches elements that exist at load -->
    <div v-show="side === 'pro'" style="display: contents">
      <AboutSection />
      <CredentialsSection />
      <CtfSection />
      <WorkSection />
      <SkillsSection />
      <TriageSection />
      <ContactSection />
    </div>
    <OffSide v-if="side === 'off'" />
  </div>
</template>

<script setup>
import { me } from '~/content'

const side = useState('side', () => 'pro')
useHead({ htmlAttrs: { 'data-side': side } })

// link previews need a full address; Vercel provides it at build time
const site = useRuntimeConfig().public.siteUrl
const title = `${me.name}, SOC analyst in training`
const description = `CS student at ${me.school}, training to be a SOC analyst. ${me.status}.`
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: `${site}/propic.jpg`,
  twitterCard: 'summary_large_image',
})
</script>
