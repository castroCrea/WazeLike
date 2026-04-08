import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0A0A0A' } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="history" options={{ headerShown: true, title: 'Ride History', headerStyle: { backgroundColor: '#1A1A2E' }, headerTintColor: '#fff' }} />
      </Stack>
    </>
  );
}
