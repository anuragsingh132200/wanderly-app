import React from 'react';
import { View, StyleSheet } from 'react-native';
import Colors from '@/constants/Colors';

export default function HikerIllustration() {
  return (
    <View style={styles.container}>
      {/* Trees */}
      <View style={[styles.tree, { left: 30 }]}>
        <View style={styles.treeTriangle} />
        <View style={styles.treeTrunk} />
      </View>
      <View style={[styles.tree, { left: 80 }]}>
        <View style={styles.treeTriangle} />
        <View style={styles.treeTrunk} />
      </View>
      <View style={[styles.tree, { right: 70 }]}>
        <View style={styles.treeTriangle} />
        <View style={styles.treeTrunk} />
      </View>
      <View style={[styles.tree, { right: 30 }]}>
        <View style={styles.treeTriangle} />
        <View style={styles.treeTrunk} />
      </View>
      
      {/* Sun */}
      <View style={styles.sun}>
        <View style={styles.sunCircle} />
      </View>
      
      {/* Hiker */}
      <View style={styles.hiker}>
        {/* Head */}
        <View style={styles.head} />
        {/* Body */}
        <View style={styles.body} />
        {/* Backpack */}
        <View style={styles.backpack} />
        {/* Arms */}
        <View style={[styles.arm, { left: -8, transform: [{ rotate: '-20deg' }] }]} />
        <View style={[styles.arm, { right: -8, transform: [{ rotate: '20deg' }] }]} />
        {/* Legs */}
        <View style={[styles.leg, { left: 8 }]} />
        <View style={[styles.leg, { right: 8 }]} />
        {/* Feet */}
        <View style={[styles.foot, { left: 2 }]} />
        <View style={[styles.foot, { right: 2 }]} />
      </View>
      
      {/* Ground line */}
      <View style={styles.ground} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 140,
    position: 'relative',
  },
  tree: {
    position: 'absolute',
    bottom: 0,
    width: 35,
    height: 70,
    zIndex: 1,
  },
  treeTriangle: {
    position: 'absolute',
    bottom: 10,
    left: 3,
    width: 0,
    height: 0,
    borderLeftWidth: 14,
    borderRightWidth: 14,
    borderBottomWidth: 40,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: Colors.light.primary,
  },
  treeTrunk: {
    position: 'absolute',
    bottom: 0,
    left: 13,
    width: 4,
    height: 15,
    backgroundColor: Colors.light.text,
  },
  sun: {
    position: 'absolute',
    top: 10,
    right: 40,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFD700',
  },
  sunCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFD700',
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  hiker: {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    marginLeft: -20,
    width: 40,
    height: 70,
    zIndex: 2,
  },
  head: {
    position: 'absolute',
    top: 0,
    left: 10,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFDBB3',
    borderWidth: 1,
    borderColor: Colors.light.text,
  },
  body: {
    position: 'absolute',
    top: 12,
    left: 10,
    width: 20,
    height: 25,
    borderRadius: 10,
    backgroundColor: Colors.light.text,
  },
  backpack: {
    position: 'absolute',
    top: 15,
    right: -2,
    width: 12,
    height: 20,
    borderRadius: 6,
    backgroundColor: '#4A4A4A',
    borderWidth: 1,
    borderColor: Colors.light.text,
  },
  arm: {
    position: 'absolute',
    top: 20,
    width: 3,
    height: 18,
    backgroundColor: Colors.light.text,
  },
  leg: {
    position: 'absolute',
    top: 35,
    width: 3,
    height: 20,
    backgroundColor: Colors.light.text,
  },
  foot: {
    position: 'absolute',
    top: 53,
    width: 8,
    height: 3,
    borderRadius: 1,
    backgroundColor: '#4A4A4A',
  },
  ground: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: Colors.light.muted,
  },
});

