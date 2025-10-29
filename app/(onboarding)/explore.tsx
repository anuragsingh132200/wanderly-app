import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';
import MountainIllustration from '@/components/MountainIllustration';
import HikerIllustration from '@/components/HikerIllustration';

export default function OnboardingExplore() {
  const { width } = Dimensions.get('window');

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.card, { width: width * 0.88 }]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Hi, Morgan 👋</Text>
          <View style={styles.weatherContainer}>
            <Text style={styles.weatherText}>Weather</Text>
            <View style={styles.sunIcon}>
              <Ionicons name="sunny" size={20} color="#FFD700" />
            </View>
            <Text style={styles.temperature}>18 °C</Text>
          </View>
        </View>
        
        {/* Mountain Illustration */}
        <View style={styles.illustrationContainer}>
          <MountainIllustration />
        </View>
        
        {/* Title */}
        <Text style={styles.title}>Explore Your World</Text>
        <Text style={styles.subtitle}>Find unique adventures and hidden gems.</Text>
        
        {/* Hiker Illustration */}
        <View style={styles.illustrationContainer}>
          <HikerIllustration />
        </View>
        
        {/* Continue Button */}
        <Link href="/(onboarding)/connect" asChild>
          <TouchableOpacity 
            accessibilityLabel="Continue to next screen" 
            style={styles.cta}
            activeOpacity={0.8}
          >
            <Text style={styles.ctaText}>Continue</Text>
          </TouchableOpacity>
        </Link>
        
        {/* Dots Indicator */}
        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: Colors.light.background,
  },
  card: {
    backgroundColor: Colors.light.cardMint,
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    shadowColor: Colors.light.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  greeting: { 
    ...Typography.bodyS,
    color: Colors.light.text,
    fontWeight: '700',
  },
  weatherContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  weatherText: {
    ...Typography.bodyS,
    color: Colors.light.text,
  },
  sunIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFD700',
    alignItems: 'center',
    justifyContent: 'center',
  },
  temperature: {
    ...Typography.bodyS,
    color: Colors.light.text,
  },
  illustrationContainer: {
    width: '100%',
    marginTop: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { 
    ...Typography.titleXL,
    color: Colors.light.text, 
    marginTop: Spacing.lg, 
    textAlign: 'center',
  },
  subtitle: { 
    ...Typography.bodyS,
    color: Colors.light.muted, 
    marginTop: Spacing.sm, 
    textAlign: 'center',
  },
  cta: { 
    backgroundColor: Colors.light.primary, 
    paddingVertical: 14, 
    paddingHorizontal: 28, 
    borderRadius: 28, 
    width: '90%', 
    alignItems: 'center',
    shadowColor: Colors.light.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    marginTop: Spacing.lg,
  },
  ctaText: { 
    ...Typography.button,
    color: Colors.light.white,
  },
  dots: { 
    flexDirection: 'row', 
    gap: Spacing.sm, 
    marginTop: Spacing.lg,
  },
  dot: { 
    width: 10, 
    height: 10, 
    borderRadius: 5, 
    backgroundColor: Colors.light.mint,
  },
  dotActive: { 
    backgroundColor: Colors.light.primary,
  },
});


