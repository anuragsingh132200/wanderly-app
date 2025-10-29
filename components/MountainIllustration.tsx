import React from 'react';
import { View, StyleSheet } from 'react-native';
import Colors from '@/constants/Colors';

export default function MountainIllustration() {
  return (
    <View style={styles.container}>
      {/* Left Tree */}
      <View style={[styles.tree, { left: 20 }]}>
        <View style={styles.treeTriangle} />
        <View style={styles.treeTrunk} />
      </View>
      
      {/* Left Mountain */}
      <View style={[styles.mountain, { left: 50, zIndex: 1 }]}>
        <View style={styles.mountainPeak} />
        <View style={styles.mountainBase} />
      </View>
      
      {/* Center Mountain */}
      <View style={[styles.mountain, styles.mountainCenter]}>
        <View style={styles.mountainPeak} />
        <View style={styles.mountainBase} />
        <View style={styles.snowCap} />
      </View>
      
      {/* Right Mountain */}
      <View style={[styles.mountain, { right: 50, zIndex: 2 }]}>
        <View style={styles.mountainPeak} />
        <View style={styles.mountainBase} />
      </View>
      
      {/* Right Tree */}
      <View style={[styles.tree, { right: 20 }]}>
        <View style={styles.treeTriangle} />
        <View style={styles.treeTrunk} />
      </View>
      
      {/* Ground line */}
      <View style={styles.ground} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 120,
    position: 'relative',
  },
  tree: {
    position: 'absolute',
    bottom: 0,
    width: 40,
    height: 60,
  },
  treeTriangle: {
    position: 'absolute',
    bottom: 15,
    left: 5,
    width: 0,
    height: 0,
    borderLeftWidth: 15,
    borderRightWidth: 15,
    borderBottomWidth: 35,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: Colors.light.primary,
  },
  treeTrunk: {
    position: 'absolute',
    bottom: 0,
    left: 15,
    width: 4,
    height: 15,
    backgroundColor: Colors.light.text,
  },
  mountain: {
    position: 'absolute',
    bottom: 0,
    width: 80,
    height: 80,
  },
  mountainCenter: {
    left: '50%',
    marginLeft: -40,
    zIndex: 5,
  },
  mountainPeak: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 0,
    height: 0,
    borderLeftWidth: 40,
    borderRightWidth: 40,
    borderBottomWidth: 80,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: Colors.light.primary,
  },
  mountainBase: {
    position: 'absolute',
    bottom: -10,
    left: 0,
    width: 80,
    height: 10,
    backgroundColor: Colors.light.primary,
  },
  snowCap: {
    position: 'absolute',
    top: 20,
    left: 25,
    width: 30,
    height: 20,
    backgroundColor: Colors.light.white,
    borderRadius: 2,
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

