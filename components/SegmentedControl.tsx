import { View, Text, TouchableOpacity } from 'react-native';

// 1. Update the interface to use specific literals instead of just 'string'
interface SegmentedControlProps {
  activeTab: 'Overview' | 'Transcript';
  setActiveTab: (tab: 'Overview' | 'Transcript') => void;
}

export default function SegmentedControl({ activeTab, setActiveTab }: SegmentedControlProps) {
  return (
    <View className="flex-row bg-gray-100 p-1 rounded-xl mx-4 my-2">
      <TouchableOpacity 
        onPress={() => setActiveTab('Overview')}
        className={`flex-1 py-2 rounded-lg ${activeTab === 'Overview' ? 'bg-white shadow-sm' : ''}`}
      >
        <Text className={`text-center font-medium ${activeTab === 'Overview' ? 'text-black' : 'text-gray-500'}`}>
          Overview
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        onPress={() => setActiveTab('Transcript')}
        className={`flex-1 py-2 rounded-lg ${activeTab === 'Transcript' ? 'bg-white shadow-sm' : ''}`}
      >
        <Text className={`text-center font-medium ${activeTab === 'Transcript' ? 'text-black' : 'text-gray-500'}`}>
          Transcript
        </Text>
      </TouchableOpacity>
    </View>
  );
}