import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Add this banner element for the assignment */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          Assignment Update: Built by JOHNSON AYOMIDE
        </Text>
      </View>

      <Text style={styles.title}>Space is Cool 🚀</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Did you know?</Text>
        <Text style={styles.cardText}>
          A day on Venus is longer than a year on Venus.
          243 Earth days to rotate, 225 days to orbit the Sun.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick Facts</Text>
        <Text style={styles.cardText}>
          • More stars than grains of sand on Earth{'\n'}
          • One teaspoon of a neutron star = 5 billion tons{'\n'}
          • Moon footprints stay for millions of years
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 20,
  },
  banner: {
    backgroundColor: '#38bdf8',
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
  },
  bannerText: {
    color: '#0f172a',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#38bdf8',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 16,
    color: '#cbd5e1',
    lineHeight: 22,
  },
});