import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const AuthLaout = () => {
 return <Stack screenOptions={{
    headerShown:false,
    animation:"slide_from_bottom"
}}>
    <Stack.Screen name="login" />
    <Stack.Screen name="register"/>
    
    </Stack>
}

export default AuthLaout