import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function SentimentGraph() {
  // Adjusted path to better match the specific wave pattern in the image
  const linePath = "M10,25 C25,10 35,50 45,30 C55,10 65,80 85,75 C105,70 115,105 135,80 C155,55 175,100 200,60 C220,25 240,110 265,80 C285,55 305,10 325,35 C345,60 350,70 350,70";
  const areaPath = `${linePath} L350,150 L10,150 Z`;

  return (
    <View style={styles.card}>
      
      <View style={styles.graphContainer}>
        <Svg width="100%" height="100%" viewBox="0 0 360 120" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id="sentimentGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.4" />
              <Stop offset="80%" stopColor="#FFFFFF" stopOpacity="0" />
            </LinearGradient>
          </Defs>

          {/* Area Fill */}
          <Path d={areaPath} fill="url(#sentimentGrad)" />

          {/* Stroke Line */}
          <Path
            d={linePath}
            fill="none"
            stroke="#2DD4BF"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </View>

      <View style={styles.labelContainer}>
        <Text style={styles.labelText}>Start</Text>
        <Text style={styles.labelText}>End</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 24,
    width: '90%',
    alignSelf: 'center',
  },
 
  graphContainer: {
    height: 100,
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  labelText: {
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '500',
  },
});