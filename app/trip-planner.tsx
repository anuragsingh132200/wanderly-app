import React from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';

export default function TripPlannerScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>New Adventure</Text>
      <TextInput placeholder="Destination" placeholderTextColor={Colors.light.muted} style={styles.input} />
      <TextInput placeholder="Budget" placeholderTextColor={Colors.light.muted} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Start Date" placeholderTextColor={Colors.light.muted} style={styles.input} />
      <TextInput placeholder="End Date" placeholderTextColor={Colors.light.muted} style={styles.input} />
      <Link href="/itinerary" asChild>
        <TouchableOpacity style={styles.cta}><Text style={styles.ctaText}>Start Trip</Text></TouchableOpacity>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.lg, backgroundColor: Colors.light.background },
  title: { ...Typography.titleL, color: Colors.light.text, marginBottom: Spacing.md },
  input: { backgroundColor: Colors.light.cardBackground, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 12, borderWidth: 1, borderColor: Colors.light.border },
  cta: { backgroundColor: Colors.light.primary, borderRadius: 24, paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  ctaText: { ...Typography.button, color: Colors.light.white },
});


