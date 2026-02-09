import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Feather, MaterialIcons, Entypo } from '@expo/vector-icons';
interface TodoCardProps {
  title: string;
  subtitle: string;
  owner: string;
  due: string;
  isOverdue: boolean;
}

const TodoCard: React.FC<TodoCardProps> = ({ title, subtitle, owner, due, isOverdue }) => {
  return (
    <View
      className="mx-4 mb-4 flex-row overflow-hidden rounded-xl border border-gray-100 bg-white"
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 3.84,
        elevation: 2,
      }}>
      {isOverdue && <View className="absolute left-0 top-0 h-full w-[4px] bg-red-500" />}
      <View className="flex-1 p-4 pl-6">
        <View className="flex-row items-start justify-between">
          <View className="flex-1 flex-row items-center">
            <View className="mr-3 h-5 w-5 rounded-md border border-gray-300 bg-white" />
            <Text className="flex-1 text-[17px] font-semibold text-gray-800" numberOfLines={1}>
              {title}
            </Text>
          </View>
          <TouchableOpacity hitSlop={10}>
            <Entypo name="dots-three-vertical" size={16} color="#d1d5db" />
          </TouchableOpacity>
        </View>
        <Text className="ml-8 mt-1 text-[15px] text-gray-400" numberOfLines={2}>
          {subtitle}
        </Text>
        <View className="mb-3 ml-8 mt-4 h-[1px] bg-gray-50" />
        <View className="ml-8 flex-row justify-between">
          <Text className="text-[12px] text-gray-500">Owned by {owner}</Text>
          <Text
            className={`text-[12px] ${isOverdue ? 'font-medium text-gray-700' : 'text-gray-500'}`}>
            Due {due}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default function TodoScreen() {
  const todos: TodoCardProps[] = [
    {
      title: 'Call John Smith',
      subtitle: 'Follow up on pricing discussion',
      owner: 'you',
      due: 'Yesterday',
      isOverdue: true,
    },
    {
      title: 'Email invoice to Acme Ltd',
      subtitle: 'After missed call',
      owner: 'you',
      due: 'Today',
      isOverdue: false,
    },
    {
      title: 'Schedule demo with Ana',
      subtitle: 'From inbound call',
      owner: 'you',
      due: 'Tomorrow',
      isOverdue: false,
    },
    {
      title: 'Email statement to Mary J.',
      subtitle: 'Follow up on account statement',
      owner: 'Sarah',
      due: 'Tomorrow',
      isOverdue: false,
    },
    {
      title: 'Call Becky Palmer',
      subtitle: 'Follow up on pricing discussion',
      owner: 'you',
      due: 'Next Week',
      isOverdue: true,
    },
  ];

  return (
    <View className="flex-1 bg-white pt-12">
      <View className="flex-row items-center justify-between px-5 pb-2">
        <Text className="text-3xl font-bold text-gray-900">To-Do</Text>
        <TouchableOpacity>
          <Feather name="search" size={24} color="#9ca3af" />
        </TouchableOpacity>
      </View>
      <View className="mb-4 flex-row items-center justify-between px-5">
        <TouchableOpacity className="mr-6 flex-row items-center">
          <Text className="mr-1 text-[15px] font-medium text-emerald-500">Owned by you</Text>
          <MaterialIcons name="keyboard-arrow-down" size={20} color="#10b981" />
        </TouchableOpacity>
        <TouchableOpacity className="flex-row items-center">
          <Text className="mr-1 text-[15px] font-medium text-emerald-500">Open</Text>
          <MaterialIcons name="keyboard-arrow-down" size={20} color="#10b981" />
        </TouchableOpacity>
      </View>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}>
        {todos.map((todo, index) => (
          <TodoCard key={index} {...todo} />
        ))}
      </ScrollView>
    </View>
  );
}
