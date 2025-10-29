import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

export default function PremiumScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Wanderly+</Text>
        <Text style={styles.subtitle}>Unlock smart itinerary tools, offline access, and priority support.</Text>
        <TouchableOpacity style={styles.cta}><Text style={styles.ctaText}>Subscribe</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16, backgroundColor: '#E6F3EA' },
  card: { backgroundColor: '#FAFAF8', padding: 20, borderRadius: 24 },
  title: { fontSize: 24, fontWeight: '700', color: '#0B0B0B' },
  subtitle: { fontSize: 14, color: '#4F5B57', marginTop: 8 },
  cta: { marginTop: 16, backgroundColor: '#053B27', borderRadius: 24, paddingVertical: 14, alignItems: 'center' },
  ctaText: { color: '#FFFFFF', fontWeight: '700' },
});


