import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ThemePalette } from '../constants/theme';

interface ProgressCardProps {
  total: number;
  completed: number;
  theme: ThemePalette;
}

export function ProgressCard({ total, completed, theme }: ProgressCardProps) {
  const remaining = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.accent,
          shadowColor: theme.accent,
        },
      ]}
    >
      <View style={styles.topRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.eyebrow}>YOUR PROGRESS</Text>
          <Text style={styles.headline}>
            {total === 0
              ? 'Ready to start?'
              : remaining === 0
                ? 'All tasks complete!'
                : `${remaining} task${remaining === 1 ? '' : 's'} left`}
          </Text>
        </View>
        <View style={styles.percentPill}>
          <Text style={styles.percentText}>{percent}%</Text>
        </View>
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>

      <View style={styles.statsRow}>
        <Text style={styles.statText}>{completed} completed</Text>
        <Text style={styles.statText}>{total} total</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.22,
    shadowRadius: 18,
    elevation: 6,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titleBlock: {
    flex: 1,
    paddingRight: 12,
  },
  eyebrow: {
    color: 'rgba(255, 255, 255, 0.78)',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginBottom: 4,
  },
  headline: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '700',
  },
  percentPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  percentText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  track: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
    borderRadius: 999,
    overflow: 'hidden',
    marginBottom: 10,
  },
  fill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statText: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 12,
    fontWeight: '600',
  },
});
