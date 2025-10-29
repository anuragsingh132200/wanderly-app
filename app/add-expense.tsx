import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';

export default function AddExpenseModal() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Add Expense</Text>
        <TextInput placeholder="Title" placeholderTextColor={Colors.light.muted} value={title} onChangeText={setTitle} style={styles.input} />
        <TextInput placeholder="Amount" placeholderTextColor={Colors.light.muted} keyboardType="numeric" value={amount} onChangeText={setAmount} style={styles.input} />
        <Text style={styles.hint}>Payer and participants selection omitted for brevity.</Text>
        <TouchableOpacity style={styles.primary} onPress={() => router.back()}>
          <Text style={styles.primaryText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondary} onPress={() => router.back()}>
          <Text style={styles.secondaryText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.lg, backgroundColor: Colors.light.background },
  card: { backgroundColor: Colors.light.cardBackground, borderRadius: 20, padding: Spacing.lg },
  title: { ...Typography.titleL, color: Colors.light.text, marginBottom: Spacing.md },
  input: { backgroundColor: Colors.light.cardBackground, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 12, borderWidth: 1, borderColor: Colors.light.border },
  hint: { ...Typography.caption, color: Colors.light.muted, marginBottom: Spacing.md },
  primary: { backgroundColor: Colors.light.primary, borderRadius: 20, paddingVertical: 12, alignItems: 'center' },
  primaryText: { ...Typography.chip, color: Colors.light.white },
  secondary: { marginTop: Spacing.sm, backgroundColor: Colors.light.mint, borderRadius: 20, paddingVertical: 10, alignItems: 'center' },
  secondaryText: { ...Typography.chip, color: Colors.light.primary },
});


