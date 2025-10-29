import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';

interface FilterChipProps {
  label: string;
  onPress: () => void;
  active?: boolean;
  style?: ViewStyle;
}

export function FilterChip({ label, onPress, active = false, style }: FilterChipProps) {
  return (
    <TouchableOpacity
      style={[styles.chip, active && styles.active, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, active && styles.activeText]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#CFE9D6',
  },
  active: {
    backgroundColor: '#053B27',
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
    color: '#053B27',
  },
  activeText: {
    color: '#FFFFFF',
  },
});
