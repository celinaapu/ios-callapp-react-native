import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons, Octicons } from '@expo/vector-icons';
import { Link } from 'expo-router';

export default function Tabs() {
  return (
    <View className="flex-row items-center justify-around border-t border-gray-100 bg-white px-4 pb-8 pt-2">
      <Link href="/" asChild>
        <TouchableOpacity className="flex-1 items-center">
          <MaterialCommunityIcons name="dialpad" size={22} color="#10b981" />
          <Text className="mt-1 text-[10px] text-emerald-500">Keypad</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/todo" asChild>
        <TouchableOpacity className="flex-1 items-center">
          <Octicons name="checklist" size={18} color="#9ca3af" />
          <Text className="mt-1 text-[10px] text-gray-400">To-Do</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/history" asChild>
        <TouchableOpacity className="flex-1 items-center">
          <MaterialCommunityIcons name="history" size={22} color="#9ca3af" />
          <Text className="mt-1 text-[10px] text-gray-400">History</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/overview" asChild>
        <TouchableOpacity className="flex-1 items-center">
          <View className="relative">
            <Image
              source={{ uri: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' }}
              className="h-8 w-8 rounded-full"
            />
            <View className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
          </View>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
