import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Platform } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#6200EE',
        tabBarInactiveTintColor: '#8E8E93',
        
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          height: Platform.OS === 'ios' ? 88 : 65,
        },

        // --- YAHAN APP BAR STYLE CHANGE KIYA HAI ---
        headerStyle: {
          backgroundColor: '#6200EE', // Header ka background color (Purple)
          shadowColor: 'transparent',  // iOS ke liye shadow remove
          elevation: 0,                // Android ke liye shadow remove
        },
        headerTintColor: '#FFFFFF',    // Title aur icons ka color (White)
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 22,
        },
        headerTitleAlign: 'center',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Workouts',
          tabBarLabel: 'Exercises',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "fitness" : "fitness-outline"} size={24} color={color} />
          ),
        }}
      />
      
      <Tabs.Screen
        name="add"
        options={{
          title: 'Create Exercise',
          tabBarLabel: 'Add New',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "add-circle" : "add-circle-outline"} size={28} color={color} />
          ),
        }}
      />
      
      <Tabs.Screen
        name="quotes"
        options={{
          title: 'Motivation',
          tabBarLabel: 'Quotes',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? "chatbox-ellipses" : "chatbox-ellipses-outline"} size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}