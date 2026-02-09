import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AudioPlayer() {
  return (
    <View className="border-t border-gray-100 bg-white px-4 py-4 pb-8">
      <View className="flex-row items-center justify-between">
        {/* Play Button */}
        <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-full bg-emerald-500">
          <Ionicons name="play" size={20} color="white" />
        </TouchableOpacity>

        {/* Progress Bar Container */}
        <View className="mx-4 flex-1">
          <View className="h-1 w-full rounded-full bg-gray-100">
            <View className="h-1 w-1/3 rounded-full bg-emerald-500" />
            <View className="absolute -top-1 left-[33%] h-3 w-3 rounded-full bg-emerald-500 shadow-sm" />
          </View>
          <View className="mt-2 flex-row justify-between">
            <Text className="text-[10px] text-gray-400">0:25 / 3:41</Text>
          </View>
        </View>

        {/* Speed Selector */}
        <TouchableOpacity className="rounded-lg bg-gray-50 px-2 py-1">
          <Text className="text-xs font-bold text-gray-500">1.0x</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}