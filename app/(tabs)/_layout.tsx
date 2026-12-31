import { Tabs } from 'expo-router'
import { SymbolView } from 'expo-symbols'

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerTitleAlign: 'center' }}>
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: 'chevron.left.forwardslash.chevron.right', android: 'code', web: 'code' }}
              tintColor={color}
              size={28}
            />
          ),
        }}
      />
      <Tabs.Screen
        name='two'
        options={{
          title: 'Tab Two',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: 'chevron.left.forwardslash.chevron.right', android: 'code', web: 'code' }}
              tintColor={color}
              size={28}
            />
          ),
        }}
      />
    </Tabs>
  )
}
