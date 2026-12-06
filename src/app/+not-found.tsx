import { router } from 'expo-router'
import Head from 'expo-router/head'
import { YStack } from '@tamagui/stacks'
import { Button, H1, Muted, Screen } from '@/components/ui'

export default function NotFound() {
  return (
    <Screen>
      <Head><title>Not found · Tradewren</title></Head>
      <YStack gap={10} marginTop={40}>
        <H1>Wrong address.</H1>
        <Muted>This page doesn’t exist. Your bookings are safe.</Muted>
        <Button label="Go home" onPress={() => router.replace('/home')} />
      </YStack>
    </Screen>
  )
}
