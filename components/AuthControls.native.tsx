import { useAuth, useUser } from '@clerk/expo'
import { UserButton } from '@clerk/expo-native-components'
import { useRouter } from 'expo-router'
import { ActivityIndicator, Pressable, Text, View } from 'react-native'

export function AuthControls() {
  const { isSignedIn, isLoaded } = useAuth({ treatPendingAsSignedOut: false })
  const { user } = useUser()
  const router = useRouter()

  if (!isLoaded) {
    return <ActivityIndicator size='large' />
  }

  return (
    <View className='items-center gap-4'>
      {isSignedIn ? (
        <View className='items-center gap-2'>
          <UserButton />
          <Text className='text-sm text-gray-600'>
            Signed in
            {user?.primaryEmailAddress?.emailAddress ? ` as ${user.primaryEmailAddress.emailAddress}` : ''}
          </Text>
        </View>
      ) : (
        <Pressable
          className='rounded-xl bg-blue-600 px-6 py-3 active:opacity-80'
          onPress={() => router.push('/(auth)/sign-in')}>
          <Text className='font-semibold text-white'>Sign in</Text>
        </Pressable>
      )}
    </View>
  )
}
