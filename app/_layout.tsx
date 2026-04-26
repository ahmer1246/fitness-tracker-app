import { Stack } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        // Global header styling jo details screen par dikhegi
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerTintColor: '#1A1A1A', // Back button aur title ka color
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerShadowVisible: false, // Extra line/shadow khatam karne ke liye
       // Sirf arrow dikhega (iOS par clean lagta hai)
        
        // Screens ke beech transition animation (optional)
        animation: 'slide_from_right', 
      }}
    >
      {/* Tabs Layout: Iska header hidden rahega kyunki Tabs apna header use karta hai */}
      <Stack.Screen 
        name="(tabs)" 
        options={{ 
          headerShown: false 
        }} 
      />

      {/* Details Screen: Idhar title hum dynamically bhi change kar sakte hain details file se */}
      <Stack.Screen 
        name="details/[id]" 
        options={{ 
          title: 'Exercise Info',
          headerTitleAlign: 'center',
          headerBackVisible: true,
        }} 
      />
    </Stack>
  );
}