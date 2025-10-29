import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';
import { FilterChip } from '@/components/FilterChip';

export default function ExploreTab() {
  const [activeFilter, setActiveFilter] = useState('Adventure');

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Explore Nearby</Text>
      
      <View style={styles.mapPlaceholder}>
        <Image 
          source={require('../../assets/images/splash-icon.png')}
          style={styles.mapIcon}
        />
      </View>
      
      <View style={styles.filtersRow}>
        {['Food', 'Adventure', 'Culture', 'Events'].map((filter) => (
          <FilterChip
            key={filter}
            label={filter}
            active={activeFilter === filter}
            onPress={() => setActiveFilter(filter)}
          />
        ))}
      </View>
      
      <View style={styles.card}>
        <Image 
          source={require('../../assets/images/splash-icon.png')}
          style={styles.cardImage}
        />
        <Text style={styles.cardTitle}>Hiking Trip to Eagle's Peak</Text>
        <Text style={styles.cardMeta}>7 days · 10 km · ★ 9/10</Text>
        <View style={styles.cardActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionText}>RSVP</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryText}>Add to Trip</Text>
          </TouchableOpacity>
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.light.background },
  container: { 
    padding: Spacing.lg, 
    backgroundColor: Colors.light.background,
    paddingBottom: Spacing.xxxl,
  },
  title: { 
    ...Typography.titleL,
    color: Colors.light.text, 
    marginBottom: Spacing.md,
  },
  mapPlaceholder: { 
    height: 220, 
    borderRadius: 20, 
    backgroundColor: Colors.light.cardMint,
    marginBottom: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapIcon: {
    width: 80,
    height: 80,
    tintColor: Colors.light.primary,
    opacity: 0.5,
  },
  filtersRow: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: Spacing.sm, 
    marginBottom: Spacing.lg,
  },
  card: { 
    backgroundColor: Colors.light.cardBackground, 
    padding: 16, 
    borderRadius: 20,
    shadowColor: Colors.light.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  cardImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: Spacing.md,
    backgroundColor: Colors.light.border,
  },
  cardTitle: { 
    ...Typography.body,
    fontWeight: '700',
    color: Colors.light.text,
  },
  cardMeta: { 
    ...Typography.caption,
    color: Colors.light.muted, 
    marginTop: Spacing.xs,
  },
  cardActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  actionButton: {
    flex: 1,
    backgroundColor: Colors.light.primary,
    paddingVertical: Spacing.sm + 2,
    borderRadius: 16,
    alignItems: 'center',
  },
  actionText: {
    ...Typography.chip,
    color: Colors.light.white,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: Colors.light.mint,
    paddingVertical: Spacing.sm + 2,
    borderRadius: 16,
    alignItems: 'center',
  },
  secondaryText: {
    ...Typography.chip,
    color: Colors.light.primary,
  },
});


