import React from 'react'
import { Tabs } from 'expo-router'
import { MaterialIcons} from '@expo/vector-icons'

const tabs = [
  { name: 'home', title: 'Home', icon: 'home' },
  { name: 'projects', title: 'Project', icon: 'assignment' }, 
  { name: 'ai', title: 'AI', icon: 'psychology' },           
  { name: 'profile', title: 'Profile', icon: 'person' },
]

const DashBoardLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2563eb',
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons
                name={tab.icon as any}
                size={size}
                color={color}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  )
}

export default DashBoardLayout