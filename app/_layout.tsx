import "../global.css";
import { Tabs } from 'expo-router';
import { Image, View, StyleSheet } from 'react-native';
import { MaterialCommunityIcons, Octicons } from '@expo/vector-icons';

export default function RootLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#10b981', // emerald-500
      tabBarStyle: { height: 90, paddingBottom: 30, paddingTop: 10 }
    }}>
      <Tabs.Screen name="index" options={{
        title: 'Keypad',
        tabBarIcon: ({ color }) => <MaterialCommunityIcons name="dialpad" size={24} color={color} />
      }} />
      
      <Tabs.Screen name="todo" options={{
        title: 'To-Do',
        tabBarIcon: ({ color }) => <Octicons name="checklist" size={20} color={color} />
      }} />
      
      <Tabs.Screen name="history" options={{
        title: 'History',
        tabBarIcon: ({ color }) => <MaterialCommunityIcons name="history" size={24} color={color} />
      }} />

      {/* Placeholder Avatar Tab */}
      <Tabs.Screen 
        name="overview" 
        options={{
          title: '',
          href: null, // This hides the requirement for the file to exist/be clickable
          tabBarIcon: () => (
            <View style={styles.avatarContainer}>
              <Image 
                source={{ uri: 'https://i.pravatar.cc/150?u=jane' }} 
                style={styles.avatarImage}
                resizeMode="cover"
              />
            </View>
          )
        }} 
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  avatarContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#f3f4f6', // Shows if image is loading
    marginTop: 10, // Adjusts alignment since title is empty
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  }
});