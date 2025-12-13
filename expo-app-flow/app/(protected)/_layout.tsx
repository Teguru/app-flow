import { Slot, Stack } from "expo-router";
import { Redirect, Tabs } from "expo-router";
import { Platform } from "react-native";


export default function ProtectedLayout() {
  const isLoggedIn = true

  if (!isLoggedIn) {
    return <Redirect href="/sign-in" />
  }
  
  return (
    <Stack>
      <Stack.Screen name="(drawer)" options={{ headerShown: false,  }} />
    </Stack>
  )
}
