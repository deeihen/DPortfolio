// Light, dark or follow the system. The pre-paint script in nuxt.config.ts sets html[data-theme] before
// hydration; this keeps Vue in sync and applies later changes.
export type ThemeMode = 'light' | 'dark' | 'system'

export function useTheme() {
  const mode = useState<ThemeMode>('theme', () => 'system')
  const prefersLight = () => matchMedia('(prefers-color-scheme: light)')
  function apply() {
    document.documentElement.dataset.theme = mode.value === 'system' ? (prefersLight().matches ? 'light' : 'dark') : mode.value
  }
  function set(next: ThemeMode) {
    mode.value = next
    apply()
    try { localStorage.setItem('theme', next) } catch {}
  }
  onMounted(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem('theme') } catch {}
    if (saved === 'light' || saved === 'dark') mode.value = saved
    prefersLight().addEventListener('change', apply)
  })
  onUnmounted(() => prefersLight().removeEventListener('change', apply))
  return { mode, set }
}
