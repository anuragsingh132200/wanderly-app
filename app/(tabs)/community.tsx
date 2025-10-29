import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';

const tabs = ['Posts', 'Groups', 'Chats'] as const;

export default function CommunityTab() {
  const [active, setActive] = useState<typeof tabs[number]>('Posts');
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.segmented}>
        {tabs.map((t) => (
          <TouchableOpacity 
            key={t} 
            onPress={() => setActive(t)} 
            style={[styles.segment, active === t && styles.segmentActive]}
            activeOpacity={0.7}
          >
            <Text style={[styles.segmentText, active === t && styles.segmentTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
        </View>

      {active === 'Posts' && (
        <View style={styles.card}>
          <Image 
            source={require('../../assets/images/splash-icon.png')}
            style={styles.cardImage}
          />
          <Text style={styles.cardTitle}>Sunset hike was incredible! 🏔️</Text>
          <Text style={styles.cardMeta}>#Norway #Adventure</Text>
          <View style={styles.cardFooter}>
            <Text style={styles.footerText}>2 days ago · 128 likes</Text>
          </View>
        </View>
      )}
      {active === 'Groups' && (
        <>
          <View style={styles.card}>
            <Image 
              source={require('../../assets/images/splash-icon.png')}
              style={styles.groupImage}
            />
            <Text style={styles.cardTitle}>Iceland Explorers</Text>
            <Text style={styles.cardMeta}>28.9k members · ★ 8/10</Text>
            <TouchableOpacity style={styles.joinButton}>
              <Text style={styles.joinText}>Join Group</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.card}>
            <Image 
              source={require('../../assets/images/splash-icon.png')}
              style={styles.groupImage}
            />
            <Text style={styles.cardTitle}>Digital Nomads</Text>
            <Text style={styles.cardMeta}>12.3k members</Text>
            <TouchableOpacity style={styles.joinButton}>
              <Text style={styles.joinText}>Join Group</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
      {active === 'Chats' && (
        <>
          <View style={styles.chatCard}>
            <View style={styles.chatAvatar} />
            <View style={styles.chatInfo}>
              <Text style={styles.chatName}>Digital Nomads</Text>
              <Text style={styles.chatPreview}>See you at the hostel!</Text>
            </View>
            <Text style={styles.chatTime}>3m</Text>
          </View>
          <View style={styles.chatCard}>
            <View style={styles.chatAvatar} />
            <View style={styles.chatInfo}>
              <Text style={styles.chatName}>Iceland Explorers</Text>
              <Text style={styles.chatPreview}>Who's joining tonight?</Text>
            </View>
            <Text style={styles.chatTime}>1h</Text>
          </View>
        </>
      )}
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
  segmented: { 
    flexDirection: 'row', 
    backgroundColor: Colors.light.cardMint, 
    borderRadius: 20, 
    padding: 4,
    marginBottom: Spacing.lg,
  },
  segment: { 
    flex: 1, 
    paddingVertical: 10, 
    borderRadius: 16, 
    alignItems: 'center',
  },
  segmentActive: { 
    backgroundColor: Colors.light.primary,
  },
  segmentText: { 
    ...Typography.chip,
    color: Colors.light.primary,
  },
  segmentTextActive: { 
    color: Colors.light.white,
  },
  card: { 
    marginTop: Spacing.lg, 
    backgroundColor: Colors.light.cardBackground, 
    padding: 16, 
    borderRadius: 20,
    shadowColor: Colors.light.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: Spacing.md,
    backgroundColor: Colors.light.border,
  },
  groupImage: {
    width: '100%',
    height: 150,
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
  cardFooter: {
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  footerText: {
    ...Typography.caption,
    color: Colors.light.muted,
  },
  joinButton: {
    marginTop: Spacing.md,
    backgroundColor: Colors.light.primary,
    paddingVertical: 10,
    borderRadius: 16,
    alignItems: 'center',
  },
  joinText: {
    ...Typography.chip,
    color: Colors.light.white,
  },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.cardBackground,
    padding: Spacing.md,
    borderRadius: 16,
    marginTop: Spacing.sm,
  },
  chatAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.light.border,
  },
  chatInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  chatName: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.light.text,
  },
  chatPreview: {
    ...Typography.caption,
    color: Colors.light.muted,
    marginTop: 2,
  },
  chatTime: {
    ...Typography.caption,
    color: Colors.light.muted,
  },
});


