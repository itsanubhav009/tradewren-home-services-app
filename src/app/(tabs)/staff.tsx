import { router } from 'expo-router'
import Head from 'expo-router/head'
import { Pressable } from 'react-native'
import { View } from '@tamagui/core'
import { XStack, YStack } from '@tamagui/stacks'
import { Avatar, Card, Eyebrow, Footer, H1, Muted, Screen, T, colors } from '@/components/ui'
import { Icon } from '@/components/icons'
import { statusLabel, usd, type JobStatus } from '@/lib/data'
import { useStaffJobs } from '@/lib/store'
import { Deferred } from '@/components/deferred'

const tone: Record<JobStatus, [string, string]> = {
  confirmed: [colors.cream2, colors.charcoal],
  on_the_way: [colors.orangeSoft, colors.rust],
  arrived: [colors.blueSoft, colors.blue],
  in_progress: [colors.blueSoft, colors.blue],
  complete: [colors.greenSoft, colors.green],
}

export default function Staff() {
  const jobs = useStaffJobs()
  const present = new Set<string>(jobs.map((j) => (j.day === 'Today' || j.day === 'Tomorrow' ? j.day : 'Later')))
  const days = ['Today', 'Tomorrow', 'Later'].filter((d) => present.has(d))
  const open = jobs.filter((j) => j.status !== 'complete')
  const earned = jobs.filter((j) => j.status === 'complete').reduce((s, j) => s + j.price, 0)
  return (
    <Screen>
      <Head><title>Staff mode · Tradewren</title></Head>
      <Eyebrow>Staff mode · Eastside Plumbing Co. · Van 2</Eyebrow>
      <H1 marginTop={6}>Your jobs</H1>
      <XStack marginTop={14} gap={10}>
        <Card flex={1} padding={14} backgroundColor={colors.charcoal} borderColor={colors.charcoal}><T color={colors.cream} fontWeight="700" fontSize={26}>{open.length}</T><T color={colors.cream} opacity={0.8} fontSize={13}>jobs to do</T></Card>
        <Card flex={1} padding={14}><T fontWeight="700" fontSize={26}>{usd(earned)}</T><Muted fontSize={13}>completed today</Muted></Card>
      </XStack>
      {days.slice(0, 1).map((d) => <JobGroup key={d} day={d} jobs={jobs} />)}
      <Deferred>
        {days.slice(1).map((d) => <JobGroup key={d} day={d} jobs={jobs} />)}
        <Footer />
      </Deferred>
    </Screen>
  )
}

function JobGroup({ day, jobs }: { day: string; jobs: ReturnType<typeof useStaffJobs> }) {
  return (
    <YStack marginTop={20} gap={10}>
      <T fontWeight="700" color={colors.muted} fontSize={14}>{day.toUpperCase()}</T>
      {jobs.filter((j) => (day === 'Later' ? j.day !== 'Today' && j.day !== 'Tomorrow' : j.day === day)).map((j) => (
        <Pressable key={j.id} accessibilityRole="link" onPress={() => router.push({ pathname: '/staff-job', params: { id: j.id } })} testID={`job-${j.id}`}>
          <Card flexDirection="row" gap={12} alignItems="center" backgroundColor={j.status === 'complete' ? colors.cream2 : colors.paper}>
            <Avatar initials={j.initials} tone={colors.cream2} size={46} />
            <YStack flex={1} gap={2}>
              <T fontWeight="700" numberOfLines={1}>{j.service}</T>
              <XStack gap={6} alignItems="center"><Icon name="pin" size={15} color={colors.muted} /><Muted fontSize={14} numberOfLines={1}>{j.area} · {j.window}</Muted></XStack>
            </YStack>
            <View paddingHorizontal={9} paddingVertical={4} borderRadius={999} backgroundColor={tone[j.status][0]}><T fontSize={12} lineHeight="16px" fontWeight="700" color={tone[j.status][1]}>{statusLabel[j.status]}</T></View>
          </Card>
        </Pressable>
      ))}
    </YStack>
  )
}
