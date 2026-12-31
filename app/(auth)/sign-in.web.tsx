import { useSession } from '@clerk/expo'
import { SignIn } from '@clerk/expo/web'
import { Stack, useRouter } from 'expo-router'
import { useEffect } from 'react'
import { View } from 'react-native'

export default function SignInWebScreen() {
  const { session } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (session?.status === 'active') {
      router.replace('/')
    }
  }, [session?.status, router])

  return (
    <View className='flex-1 items-center justify-center bg-white p-6'>
      <Stack.Screen options={{ headerShown: false }} />
      <SignIn />
    </View>
  )
}
