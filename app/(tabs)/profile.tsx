import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';

export default function ProfileTab() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileCard}>
        <View style={styles.avatar} />
        <Text style={styles.title}>Morgan</Text>
        <Text style={styles.subtitle}>Adventurer • London, UK</Text>
        <Text style={styles.bio}>
          Explorer. Solo traveler. Cat mom. Always looking for the next adventure 🌍
        </Text>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>24</Text>
          <Text style={styles.statLabel}>Trips</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>156</Text>
          <Text style={styles.statLabel}>Activities</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>89</Text>
          <Text style={styles.statLabel}>Connections</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Wanderly+</Text>
        <Text style={styles.cardMeta}>Unlock premium planning tools and perks.</Text>
        <Link href="/premium" asChild>
          <TouchableOpacity style={styles.cta} activeOpacity={0.8}>
            <Text style={styles.ctaText}>See Perks</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Settings</Text>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Notifications</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>Privacy</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Text style={styles.settingText}>About</Text>
          <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
        <Link href="/expenses" asChild>
          <TouchableOpacity style={[styles.cta, { marginTop: Spacing.md }]}>
            <Text style={styles.ctaText}>Expenses</Text>
          </TouchableOpacity>
        </Link>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.light.background },
  container: { 
    flex: 1, 
    padding: Spacing.lg, 
    backgroundColor: Colors.light.background,
    paddingBottom: Spacing.xxxl,
  },
  profileCard: { 
    backgroundColor: Colors.light.cardBackground, 
    padding: Spacing.xxl, 
    borderRadius: 24, 
    marginBottom: Spacing.lg,
    alignItems: 'center',
    shadowColor: Colors.light.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.light.primary,
    marginBottom: Spacing.md,
  },
  title: { 
    ...Typography.titleM,
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  subtitle: { 
    ...Typography.bodyS,
    color: Colors.light.muted, 
    marginBottom: Spacing.md,
  },
  bio: {
    ...Typography.caption,
    color: Colors.light.muted,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: Colors.light.cardBackground,
    padding: Spacing.lg,
    borderRadius: 20,
    marginBottom: Spacing.lg,
    justifyContent: 'space-around',
    shadowColor: Colors.light.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    ...Typography.titleXL,
    color: Colors.light.primary,
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.light.muted,
    marginTop: Spacing.xs,
  },
  card: { 
    backgroundColor: Colors.light.cardBackground, 
    padding: Spacing.lg, 
    borderRadius: 20, 
    marginBottom: Spacing.lg,
    shadowColor: Colors.light.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: { 
    ...Typography.titleS,
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  cardMeta: { 
    ...Typography.bodyS,
    color: Colors.light.muted, 
    marginBottom: Spacing.md,
  },
  cta: { 
    alignSelf: 'flex-start', 
    backgroundColor: Colors.light.primary, 
    borderRadius: 20, 
    paddingVertical: Spacing.sm, 
    paddingHorizontal: Spacing.lg,
  },
  ctaText: { 
    ...Typography.chip,
    color: Colors.light.white,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    marginTop: Spacing.sm,
  },
  settingText: {
    ...Typography.body,
    color: Colors.light.text,
  },
  settingArrow: {
    ...Typography.titleM,
    color: Colors.light.muted,
  },
});


