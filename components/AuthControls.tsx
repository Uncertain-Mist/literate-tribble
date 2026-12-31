import { Show, UserButton } from '@clerk/expo/web'
import { useRouter } from 'expo-router'
import { Pressable, Text, View } from 'react-native'

export function AuthControls() {
  const router = useRouter()

  return (
    <View className='items-center gap-3'>
      <Show when='signed-out'>
        <Pressable
          className='rounded-xl bg-blue-600 px-6 py-3 active:opacity-80'
          onPress={() => router.push('/(auth)/sign-in')}>
          <Text className='font-semibold text-white'>Sign in</Text>
        </Pressable>
      </Show>
      <Show when='signed-in'>
        <UserButton />
      </Show>
    </View>
  )
}
