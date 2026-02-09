import { ScrollView, View, Text } from 'react-native'; // Added Text import
import SegmentedControl from '../components/SegmentedControl';
import AudioPlayer from '../components/AudioPlayer'; // Import the new player
import { useState } from 'react';
import InfoCard from 'components/INfoCard';
import ChatBubble from 'components/ChatBubbles';
import SentimentGraph from 'components/SentimentGraph';

// Explicitly type the allowed tab names
type TabType = 'Overview' | 'Transcript';

export default function CallInsight() {
  const [activeTab, setActiveTab] = useState<TabType>('Overview');

  return (
    <View className="flex-1 bg-white pt-12">
      {/* Header / Tabs */}
      <SegmentedControl activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <ScrollView className="flex-1 pt-4">
        {activeTab === 'Overview' ? (
          <>
            <InfoCard title="Call Summary">
              <Text className="text-gray-600 leading-5">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </Text>
            </InfoCard>

            <InfoCard title="Caller Info">
              <View className="space-y-3">
                <Row label="Name" value="Jane Kings" />
                <Row label="Phone" value="+44 20 7946 0958" />
                <Row label="Email" value="janekings89@gmail.com" />
                <Row label="Location" value="North London, UK" />
                <Row label="Timestamp" value="11:24pm, 24-01-2026" />
                <Row label="Call Duration" value="3m 41s" />
              </View>
            </InfoCard>

            <InfoCard title="Sentiment">
               <View className="h-50 w-full bg-gray-50 rounded-lg items-center justify-center">
  <SentimentGraph />
              </View>
            </InfoCard>
          </>
        ) : (
          <View className="px-4">
            <ChatBubble name="Mike (Support)" message="Lorem ipsum dolor sit amet, consectetur adipiscing." isSupport={true} />
            <ChatBubble name="Jane Kings" message="Lorem ipsum dolor sit amet, consectetur adipiscing elit," isSupport={false} />
            <ChatBubble name="Mike (Support)" message="Lorem ipsum dolor sit amet, consectetur adipiscing elit" isSupport={true} />
            <ChatBubble name="Jane Kings" message="Lorem ipsum dolor sit amet" isSupport={false} />
          </View>
        )}
      </ScrollView>

      {/* Audio Player Fixed at Bottom */}
      <AudioPlayer />
    </View>
  );
}

// Helper component for the InfoCard rows
function Row({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row justify-between py-1">
      <Text className="text-gray-400">{label}</Text>
      <Text className="font-medium text-gray-800">{value}</Text>
    </View>
  );
}