import { me } from '~/content'

// The address comes from NUXT_PUBLIC_CONTACT_EMAIL at build time; without it, contact goes to LinkedIn.
export function useContact() {
  const email = useRuntimeConfig().public.contactEmail
  return email
    ? { href: `mailto:${email}?subject=${encodeURIComponent(`Internship for ${me.name}`)}`, label: 'Email', cta: 'Email me about an internship', attrs: {} }
    : { href: me.linkedin, label: 'Message me', cta: 'Message me about an internship', attrs: { target: '_blank', rel: 'noopener' } }
}
