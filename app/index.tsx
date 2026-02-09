import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, SafeAreaView, TextInput } from 'react-native';
import { Ionicons, MaterialIcons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';

export default function Index() {
  // --- States ---
  const [isCalling, setIsCalling] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isLetterMode, setIsLetterMode] = useState(false);

  const isTyping = inputValue.length > 0;

  // --- Functions ---
  const handlePress = (num: string, letters: string) => {
    if (isLetterMode && letters) {
      // Logic: If in letter mode, we take the first letter of the group
      setInputValue(prev => prev + letters.charAt(0));
    } else {
      setInputValue(prev => prev + num);
    }
  };

  const toggleInputMode = () => {
    setIsLetterMode(!isLetterMode);
  };

  // --- Sub-Components ---
  const DialPadButton = ({ number, letters }: { number: string; letters?: string }) => (
    <TouchableOpacity 
      className="w-1/3 items-center justify-center py-5" 
      activeOpacity={0.5}
      onPress={() => handlePress(number, letters || '')}
    >
      <Text className="text-3xl font-light text-gray-800">
        {isLetterMode && letters && letters.length > 0 ? letters.charAt(0) : number}
      </Text>
      {letters && (
        <Text className="mt-0.5 text-[10px] tracking-widest text-gray-400 uppercase">
          {letters}
        </Text>
      )}
    </TouchableOpacity>
  );

  const CallActionBtn = ({ icon, label, type = 'normal' }: { icon: any, label: string, type?: 'normal' | 'end' }) => (
    <View className="items-center w-1/3 mb-10">
      <TouchableOpacity 
        onPress={() => type === 'end' && setIsCalling(false)}
        className={`h-16 w-16 items-center justify-center rounded-full ${type === 'end' ? 'bg-red-500' : 'bg-gray-50'}`}
      >
        {icon}
      </TouchableOpacity>
      <Text className="mt-2 text-xs text-gray-500 font-medium">{label}</Text>
    </View>
  );

  // --- Screen Views ---
  const renderDialPad = () => (
    <View className="flex-1 bg-white">
      {/* HEADER: Disappears when typing */}
      {!isTyping && (
        <View className="mt-4 items-center">
          <TouchableOpacity className="flex-row items-center">
            <Text className="mr-1 text-base">🇬🇧</Text>
            <Text className="text-sm font-medium text-emerald-500">Support Number UK</Text>
            <MaterialIcons name="keyboard-arrow-down" size={18} color="#10b981" />
          </TouchableOpacity>
          <Text className="mt-2 text-base font-light text-gray-500">+44 20 7946 0958</Text>
        </View>
      )}

      {/* SEARCH / INPUT LINE - Clicking this toggles Mode */}
      <TouchableOpacity 
        activeOpacity={1}
        onPress={toggleInputMode}
        className={`mx-8 flex-row items-end border-b border-gray-100 pb-2 ${isTyping ? 'mt-16' : 'mt-8'}`}
      >
        <View className="flex-1">
          {inputValue === '' ? (
            <Text className="text-2xl font-light text-gray-300">
               {isLetterMode ? "Search name..." : ""}
            </Text>
          ) : (
            <Text className="text-3xl font-light text-gray-800">{inputValue}</Text>
          )}
        </View>
        
        {isTyping ? (
          <TouchableOpacity onPress={() => setInputValue(prev => prev.slice(0, -1))}>
            <Ionicons name="backspace-outline" size={24} color="#9ca3af" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={toggleInputMode}>
            <Feather name="user-plus" size={20} color="#374151" />
          </TouchableOpacity>
        )}
      </TouchableOpacity>

      {/* DIAL PAD GRID */}
      <View className="flex-1 justify-center px-6 mt-10">
        <View className="flex-row flex-wrap">
          <DialPadButton number="1" />
          <DialPadButton number="2" letters="ABC" />
          <DialPadButton number="3" letters="DEF" />
          <DialPadButton number="4" letters="GHI" />
          <DialPadButton number="5" letters="JKL" />
          <DialPadButton number="6" letters="MNO" />
          <DialPadButton number="7" letters="PQRS" />
          <DialPadButton number="8" letters="TUV" />
          <DialPadButton number="9" letters="WXYZ" />
          <DialPadButton number="*" />
          <DialPadButton number="0" letters="+" />
          <DialPadButton number="#" />
        </View>

        {/* GREEN CALL BUTTON */}
        <View className="mt-8 items-center pb-8">
          <TouchableOpacity 
            onPress={() => setIsCalling(true)}
            className="h-16 w-16 items-center justify-center rounded-full bg-emerald-500 shadow-lg"
          >
            <Ionicons name="call" size={30} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderActiveCall = () => (
    <View className="flex-1 px-8 bg-white">
      <View className="mt-10 items-center">
        <View className="flex-row items-center">
          <Text className="mr-1 text-base">🇬🇧</Text>
          <Text className="text-sm font-medium text-emerald-500">Support Number UK</Text>
        </View>

        <View className="mt-12 h-28 w-28 overflow-hidden rounded-full bg-gray-200">
          <Image 
            source={{ uri: 'https://i.pravatar.cc/300' }} 
            className="h-full w-full"
          />
        </View>

        <Text className="mt-6 text-2xl font-semibold text-gray-800">Jane Kings</Text>
        <Text className="mt-1 text-base text-gray-400">{inputValue || '+44 20 7946 0958'}</Text>
        
        <View className="mt-4 flex-row items-center">
          <View className="mr-2 h-1.5 w-1.5 rounded-full bg-red-500" />
          <Text className="text-sm font-medium text-gray-400">00:21</Text>
          <MaterialCommunityIcons name="chart-bar" size={16} color="#10b981" style={{ marginLeft: 8 }} />
        </View>
      </View>

      <View className="mt-16 flex-row flex-wrap justify-center">
        <CallActionBtn label="Mute" icon={<Feather name="mic" size={24} color="#374151" />} />
        <CallActionBtn label="Hold" icon={<Ionicons name="pause-outline" size={24} color="#374151" />} />
        <CallActionBtn label="Speaker" icon={<Ionicons name="volume-high-outline" size={24} color="#374151" />} />
        <CallActionBtn label="Caller Info" icon={<Feather name="user" size={24} color="#374151" />} />
        <CallActionBtn label="Note" icon={<Ionicons name="document-text-outline" size={24} color="#374151" />} />
        <CallActionBtn label="Transfer" icon={<MaterialCommunityIcons name="phone-forward" size={24} color="#374151" />} />
      </View>

      <View className="mt-auto items-center pb-12">
        <TouchableOpacity 
          onPress={() => setIsCalling(false)}
          className="h-16 w-16 items-center justify-center rounded-full bg-red-500 shadow-lg"
        >
          <MaterialCommunityIcons name="phone-hangup" size={30} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      {isCalling ? renderActiveCall() : renderDialPad()}
    </SafeAreaView>
  );
}