import { Redirect } from 'expo-router'
import { Platform } from 'react-native'
import { useStore } from '@/lib/store'

/**
 * Native entry. On the web, "/" is replaced after export by a static landing page
 * (web/landing.html, no app JavaScript) for speed and SEO; this route only redirects.
 */
export default function Index() {
  const onboarded = useStore((s) => s.onboarded)
  const hydrated = useStore((s) => s.hydrated)
  if (Platform.OS === 'web') return <Redirect href="/onboarding" />
  if (!hydrated) return null
  return <Redirect href={onboarded ? '/home' : '/onboarding'} />
}
