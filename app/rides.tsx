import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';
import { RIDES } from '@/mock/rides';

export default function RideShareListScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.filtersRow}>
        {['Origin', 'Destination', 'Date', 'Filters'].map((f) => (
          <TouchableOpacity key={f} style={styles.chip}><Text style={styles.chipText}>{f}</Text></TouchableOpacity>
        ))}
      </View>
      {RIDES.map((r) => (
        <Link key={r.id} href={`/ride/${r.id}`} asChild>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.cardTitle}>{r.origin} → {r.destination}</Text>
            <Text style={styles.cardMeta}>{r.time} • £{r.price}</Text>
            <Text style={styles.join}>Join</Text>
          </TouchableOpacity>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.lg, backgroundColor: Colors.light.background },
  filtersRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.md },
  chip: { paddingVertical: 8, paddingHorizontal: 12, backgroundColor: Colors.light.mint, borderRadius: 20 },
  chipText: { color: Colors.light.primary, fontWeight: '600' },
  card: { backgroundColor: Colors.light.cardBackground, padding: 16, borderRadius: 20, marginBottom: Spacing.sm },
  cardTitle: { ...Typography.body, fontWeight: '700', color: Colors.light.text },
  cardMeta: { ...Typography.caption, color: Colors.light.muted, marginTop: 6 },
  join: { position: 'absolute', right: 16, top: 16, backgroundColor: Colors.light.primary, color: Colors.light.white, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, overflow: 'hidden' },
});


