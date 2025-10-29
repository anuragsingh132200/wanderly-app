import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';
import { STAYS } from '@/mock/stays';

export default function StayDineScreen() {
  const [tab, setTab] = useState<'Stay' | 'DineTogether'>('Stay');
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.segmented}>
        {(['Stay','DineTogether'] as const).map((t) => (
          <TouchableOpacity key={t} onPress={() => setTab(t)} style={[styles.segment, tab===t && styles.segmentActive]}>
            <Text style={[styles.segmentText, tab===t && styles.segmentTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.filtersRow}>
        {['Near Me','Price','Type'].map((f)=> (
          <TouchableOpacity key={f} style={styles.chip}><Text style={styles.chipText}>{f}</Text></TouchableOpacity>
        ))}
      </View>
      {tab==='Stay' ? (
        STAYS.map((s)=> (
          <View key={s.id} style={styles.card}>
            <Text style={styles.cardTitle}>{s.title}</Text>
            <Text style={styles.cardMeta}>{s.price} • Today, {s.nights} nights</Text>
            <TouchableOpacity style={styles.primary}><Text style={styles.primaryText}>Book</Text></TouchableOpacity>
          </View>
        ))
      ) : (
        [1,2,3].map((i)=> (
          <View key={i} style={styles.card}>
            <Text style={styles.cardTitle}>Authentic Italian Dinner</Text>
            <Text style={styles.cardMeta}>$55.00 • Tonight 7 PM</Text>
            <TouchableOpacity style={styles.primary}><Text style={styles.primaryText}>Join</Text></TouchableOpacity>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.lg, backgroundColor: Colors.light.background },
  segmented: { flexDirection: 'row', backgroundColor: Colors.light.cardMint, borderRadius: 20, padding: 4 },
  segment: { flex: 1, paddingVertical: 10, borderRadius: 16, alignItems: 'center' },
  segmentActive: { backgroundColor: Colors.light.primary },
  segmentText: { color: Colors.light.primary, fontWeight: '600' },
  segmentTextActive: { color: Colors.light.white },
  filtersRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginVertical: Spacing.md },
  chip: { paddingVertical: 8, paddingHorizontal: 12, backgroundColor: Colors.light.mint, borderRadius: 20 },
  chipText: { color: Colors.light.primary, fontWeight: '600' },
  card: { backgroundColor: Colors.light.cardBackground, padding: 16, borderRadius: 20, marginBottom: 12 },
  cardTitle: { ...Typography.body, fontWeight: '700', color: Colors.light.text },
  cardMeta: { ...Typography.caption, color: Colors.light.muted, marginTop: 6 },
  primary: { backgroundColor: Colors.light.primary, borderRadius: 16, paddingVertical: 10, alignItems: 'center', marginTop: Spacing.sm },
  primaryText: { color: Colors.light.white, fontWeight: '700' },
});


