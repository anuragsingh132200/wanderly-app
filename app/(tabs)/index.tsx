import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';

export default function HomeTab() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.greeting}>Hi, Morgan 👋</Text>
        
        <View style={styles.quickActions}>
          {[
            { label: 'Plan Trip', href: '/trip-planner' },
            { label: 'RideShare', href: '/rides' },
            { label: 'Stay & Dine', href: '/stay-dine' },
            { label: 'Explore Nearby', href: '/(tabs)/explore' },
            { label: 'Community', href: '/(tabs)/community' },
          ].map((a) => (
            <Link key={a.label} href={a.href as any} asChild>
              <TouchableOpacity style={styles.tile} activeOpacity={0.7}>
                <Text style={styles.tileText}>{a.label}</Text>
              </TouchableOpacity>
            </Link>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Top Adventures</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.carousel}
        >
          {[1,2,3].map((i) => (
            <View style={styles.card} key={i}>
              <Image 
                source={require('../../assets/images/splash-icon.png')} 
                style={styles.cardImage} 
              />
              <Text style={styles.cardTitle}>Weekend in the Rockies</Text>
              <Text style={styles.cardMeta}>13 days · 10 km · ★ 9/10</Text>
            </View>
          ))}
        </ScrollView>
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
  greeting: { 
    ...Typography.titleL,
    color: Colors.light.text, 
    marginBottom: Spacing.md,
  },
  quickActions: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  tile: { 
    backgroundColor: Colors.light.cardBackground, 
    paddingVertical: Spacing.lg, 
    paddingHorizontal: Spacing.md + 2, 
    borderRadius: 16,
    shadowColor: Colors.light.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  tileText: { 
    ...Typography.chip,
    color: Colors.light.primary,
  },
  sectionTitle: { 
    marginTop: Spacing.lg,
    ...Typography.titleS,
    color: Colors.light.text,
  },
  carousel: { 
    gap: Spacing.md,
    paddingRight: Spacing.lg,
  },
  card: { 
    width: 240, 
    backgroundColor: Colors.light.cardBackground, 
    borderRadius: 20, 
    padding: Spacing.md,
    shadowColor: Colors.light.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  cardImage: { 
    height: 120, 
    borderRadius: 16, 
    width: '100%', 
    resizeMode: 'cover',
    backgroundColor: Colors.light.border,
  },
  cardTitle: { 
    ...Typography.body,
    fontWeight: '700',
    color: Colors.light.text, 
    marginTop: Spacing.sm,
  },
  cardMeta: { 
    ...Typography.caption,
    color: Colors.light.muted, 
    marginTop: Spacing.xs,
  },
});
