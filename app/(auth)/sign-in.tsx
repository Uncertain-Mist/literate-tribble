import { useSession } from '@clerk/expo'
import { AuthView } from '@clerk/expo-native-components'
import { Stack, useRouter } from 'expo-router'
import * as React from 'react'

export default function SignInScreen() {
  const { session } = useSession()
  const router = useRouter()

  React.useEffect(() => {
    if (session?.status === 'active') {
      router.replace('/')
    }
  }, [session?.status, router])

  return (
    <React.Fragment>
      <Stack.Screen options={{ headerShown: false }} />
      <AuthView isDismissible={false} onHostBack={router.canGoBack() ? () => router.back() : undefined} />
    </React.Fragment>
  )
}
