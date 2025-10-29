import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';

export default function OnboardingConnect() {
  const { width } = Dimensions.get('window');

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.card, { width: width * 0.88 }]}>
        <Text style={styles.greeting}>Hi, Morgan 👋</Text>
        
        <View style={styles.illustrationContainer}>
          <Image 
            style={styles.illustration} 
            source={require('../../assets/images/icon.png')} 
          />
        </View>
        
        <Text style={styles.title}>Connect & Share</Text>
        <Text style={styles.subtitle}>Meet like-minded travelers and share experiences.</Text>
        
        <View style={styles.spacer} />
        
        <Link href="/(onboarding)/travel" asChild>
          <TouchableOpacity accessibilityLabel="Continue" style={styles.cta} activeOpacity={0.8}>
            <Text style={styles.ctaText}>Continue</Text>
          </TouchableOpacity>
        </Link>
        
        <View style={styles.dots}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.light.background },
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
  greeting: { ...Typography.bodyS, color: Colors.light.text, alignSelf: 'flex-start' },
  illustrationContainer: {
    width: 160,
    height: 160,
    marginTop: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustration: { width: 160, height: 160, marginTop: Spacing.lg, resizeMode: 'contain', tintColor: Colors.light.primary },
  title: { ...Typography.titleXL, color: Colors.light.text, marginTop: Spacing.md, textAlign: 'center' },
  subtitle: { ...Typography.bodyS, color: Colors.light.muted, marginTop: Spacing.sm, textAlign: 'center' },
  spacer: { height: Spacing.xxl },
  cta: { backgroundColor: Colors.light.primary, paddingVertical: 14, paddingHorizontal: 28, borderRadius: 28, width: '80%', alignItems: 'center', shadowColor: Colors.light.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 4 },
  ctaText: { ...Typography.button, color: Colors.light.white },
  dots: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.lg },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.light.mint },
  dotActive: { backgroundColor: Colors.light.primary },
});


