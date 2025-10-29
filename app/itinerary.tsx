import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';

export default function ItineraryScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Your Itinerary</Text>
      {[1,2,3].map((d) => (
        <View style={styles.card} key={d}>
          <Text style={styles.cardTitle}>Day {d}: City Exploration</Text>
          <Text style={styles.cardMeta}>7:00 - Breakfast • 09:00 - Museum • 13:00 - Hike</Text>
        </View>
      ))}
      <TouchableOpacity style={styles.cta}><Text style={styles.ctaText}>Let’s Plan</Text></TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.lg, backgroundColor: Colors.light.background },
  title: { ...Typography.titleL, color: Colors.light.text, marginBottom: Spacing.md },
  card: { backgroundColor: Colors.light.cardBackground, padding: 16, borderRadius: 20, marginBottom: 12 },
  cardTitle: { ...Typography.body, fontWeight: '700', color: Colors.light.text },
  cardMeta: { ...Typography.caption, color: Colors.light.muted, marginTop: 6 },
  cta: { backgroundColor: Colors.light.primary, borderRadius: 24, paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  ctaText: { ...Typography.button, color: Colors.light.white },
});


