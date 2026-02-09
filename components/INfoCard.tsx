import React from 'react'; // 1. Import React
import { View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// 2. Define the interface
interface InfoCardProps {
  title: string;
  children: React.ReactNode; // This allows any valid React elements
}

// 3. Apply the interface
export default function InfoCard({ title, children }: InfoCardProps) {
  return (
    <View className="bg-white border border-gray-100 rounded-2xl p-4 mb-4 mx-4 shadow-sm">
      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-lg font-bold text-gray-800">{title}</Text>
        <MaterialCommunityIcons name="chevron-up" size={20} color="#9ca3af" />
      </View>
      {children}
    </View>
  );
}