import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function RideDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ride #{id}</Text>
      <View style={styles.mapPlaceholder} />
      <View style={styles.card}>
        <Text style={styles.cardTitle}>London → Bristol</Text>
        <Text style={styles.cardMeta}>Today, 3 PM • £15</Text>
      </View>
      <TouchableOpacity style={styles.primary}><Text style={styles.primaryText}>Request to Join</Text></TouchableOpacity>
      <TouchableOpacity style={styles.secondary}><Text style={styles.secondaryText}>Split Ride Cost</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#E6F3EA' },
  title: { fontSize: 22, fontWeight: '700', color: '#0B0B0B', marginBottom: 12 },
  mapPlaceholder: { height: 200, backgroundColor: '#DFF2E1', borderRadius: 20 },
  card: { backgroundColor: '#FAFAF8', padding: 16, borderRadius: 20, marginTop: 12 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#0B0B0B' },
  cardMeta: { fontSize: 12, color: '#4F5B57', marginTop: 6 },
  primary: { backgroundColor: '#053B27', borderRadius: 24, paddingVertical: 14, alignItems: 'center', marginTop: 16 },
  primaryText: { color: '#FFFFFF', fontWeight: '700' },
  secondary: { backgroundColor: '#CFE9D6', borderRadius: 24, paddingVertical: 12, alignItems: 'center', marginTop: 10 },
  secondaryText: { color: '#053B27', fontWeight: '700' },
});


