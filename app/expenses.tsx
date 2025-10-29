import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import Colors from '@/constants/Colors';
import { Typography } from '@/constants/Typography';
import { Spacing } from '@/constants/Spacing';
import { EXPENSES } from '@/mock/expenses';

export default function ExpenseDashboardScreen() {
  const [expenses] = useState(EXPENSES);
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.summaryCard}>
        <Text style={styles.title}>Group Expenses</Text>
        <Text style={styles.summaryText}>Total: £{total.toFixed(2)}</Text>
        <Text style={styles.summarySub}>You may owe or be owed depending on shares.</Text>
        <Link href="/add-expense" asChild>
          <TouchableOpacity style={styles.primary} accessibilityLabel="Add Expense">
            <Text style={styles.primaryText}>Add Expense</Text>
          </TouchableOpacity>
        </Link>
      </View>

      <Text style={styles.sectionTitle}>Recent</Text>
      {expenses.map((e) => (
        <View key={e.id} style={styles.expenseItem}>
          <View style={styles.expenseLeft}>
            <Text style={styles.expenseTitle}>{e.title}</Text>
            <Text style={styles.expenseMeta}>Paid by {e.payer} • {e.participants.length} people</Text>
          </View>
          <Text style={styles.expenseAmount}>£{e.amount.toFixed(2)}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.lg, backgroundColor: Colors.light.background, paddingBottom: Spacing.xxxl },
  summaryCard: { backgroundColor: Colors.light.cardBackground, padding: Spacing.lg, borderRadius: 20, marginBottom: Spacing.lg },
  title: { ...Typography.titleL, color: Colors.light.text },
  summaryText: { ...Typography.titleM, color: Colors.light.primary, marginTop: Spacing.xs },
  summarySub: { ...Typography.bodyS, color: Colors.light.muted, marginTop: Spacing.xs },
  primary: { marginTop: Spacing.md, backgroundColor: Colors.light.primary, borderRadius: 20, paddingVertical: 12, alignItems: 'center' },
  primaryText: { ...Typography.chip, color: Colors.light.white },
  sectionTitle: { ...Typography.titleS, color: Colors.light.text, marginBottom: Spacing.sm },
  expenseItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.light.cardBackground, padding: Spacing.md, borderRadius: 16, marginBottom: Spacing.sm },
  expenseLeft: { flex: 1 },
  expenseTitle: { ...Typography.body, fontWeight: '700', color: Colors.light.text },
  expenseMeta: { ...Typography.caption, color: Colors.light.muted, marginTop: 2 },
  expenseAmount: { ...Typography.body, fontWeight: '700', color: Colors.light.text, marginLeft: Spacing.md },
});


