import { router, useLocalSearchParams } from 'expo-router'
import Head from 'expo-router/head'
import { View } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Avatar, Button, Card, H1, Muted, Screen, T, TopBar, colors } from '@/components/ui'
import { Icon } from '@/components/icons'
import { nextAction, statusFlow, statusLabel, usd } from '@/lib/data'
import { actions, useStaffJobs, useStore } from '@/lib/store'

export default function StaffJob() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const jobs = useStaffJobs()
  const hydrated = useStore((s) => s.hydrated)
  const job = jobs.find((j) => j.id === id)
  if (!job) return <Screen><TopBar /><H1>{hydrated ? 'Job not found' : 'Loading…'}</H1></Screen>
  const idx = statusFlow.indexOf(job.status)
  const action = nextAction[job.status]
  const advance = () => {
    const next = statusFlow[idx + 1]
    if (!next) return
    if (job.id.startsWith('bk-')) actions.setBookingStatus(job.id, next)
    else actions.setStaffStatus(job.id, next)
  }
  return (
    <Screen>
      <Head><title>{`${job.service} · Staff · Tradewren`}</title></Head>
      <TopBar onBack={() => router.replace('/staff')} />
      <XStack gap={12} alignItems="center">
        <Avatar initials={job.initials} tone={colors.cream2} size={56} />
        <YStack flex={1}><H1 fontSize={26} lineHeight="30px">{job.service}</H1><Muted>{job.customer}</Muted></YStack>
      </XStack>
      <Card marginTop={16} gap={10}>
        <XStack gap={8} alignItems="center"><Icon name="calendar" size={18} color={colors.rust} /><T fontWeight="600">{job.day} · {job.window}</T></XStack>
        <XStack gap={8} alignItems="center"><Icon name="pin" size={18} color={colors.rust} /><T>{job.area}</T></XStack>
        <XStack gap={8} alignItems="center"><Icon name="card" size={18} color={colors.rust} /><T>{usd(job.price)} · paid in app</T></XStack>
        {job.notes ? <View backgroundColor={colors.cream} borderRadius={12} padding={12}><T fontSize={15}>“{job.notes}”</T></View> : null}
      </Card>
      <YStack marginTop={18} testID="staff-steps">
        {statusFlow.map((st, i) => (
          <XStack key={st} gap={12} alignItems="center" minHeight={44}>
            <View width={26} height={26} borderRadius={13} alignItems="center" justifyContent="center" backgroundColor={i <= idx ? colors.charcoal : colors.cream2} borderWidth={i === idx ? 3 : 0} borderColor={colors.orange}>
              {i <= idx && <Icon name="check" size={14} color={colors.cream} />}
            </View>
            <T fontWeight={i === idx ? '700' : '500'} color={i <= idx ? colors.charcoal : colors.muted}>{statusLabel[st]}</T>
          </XStack>
        ))}
      </YStack>
      <YStack marginTop={18} gap={10}>
        {action ? <Button label={action} onPress={advance} testID="staff-advance" /> : <Card backgroundColor={colors.greenSoft} borderColor={colors.greenSoft}><T color={colors.green} fontWeight="700">Job complete. The customer has been asked to rate it.</T></Card>}
        <Button label="Call customer" variant="ghost" icon={<Icon name="phone" />} onPress={() => {}} disabled />
        <Muted fontSize={13}>Calling and messaging connect to your phone system in production; they’re off in the demo.</Muted>
      </YStack>
    </Screen>
  )
}
