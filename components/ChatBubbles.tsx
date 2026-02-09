import { View, Text } from 'react-native';

// 1. Define the prop types
interface ChatBubbleProps {
  name: string;
  message: string;
  isSupport: boolean;
}

// 2. Apply the interface to the component
export default function ChatBubble({ name, message, isSupport }: ChatBubbleProps) {
  return (
<View className={`p-4 rounded-2xl ${isSupport ? 'bg-[#2563eb] rounded-tr-none' : 'bg-gray-100 rounded-tl-none'}`}>      <Text className={`text-xs mb-1 text-gray-500 ${isSupport ? 'text-right' : ''}`}>
        {name}
      </Text>
      <View 
        className={`p-4 rounded-2xl ${
          isSupport 
            ? 'bg-blue-600 rounded-tr-none' 
            : 'bg-gray-100 rounded-tl-none'
        }`}
      >
        <Text className={`${isSupport ? 'text-white' : 'text-gray-800'}`}>
          {message}
        </Text>
      </View>
    </View>
  );
}