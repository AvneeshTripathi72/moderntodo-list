import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ThemePalette } from '../constants/theme';
import { FilterStatus } from '../types/todo';
import { AppIcon, AppIconName } from './AppIcon';

interface EmptyStateProps {
  hasSearch: boolean;
  filter: FilterStatus;
  theme: ThemePalette;
}

export function EmptyState({ hasSearch, filter, theme }: EmptyStateProps) {
  let title = 'No tasks yet';
  let subtitle = 'Tap the + button below to add your first task.';
  let icon: AppIconName = 'sparkles';

  if (hasSearch) {
    title = 'No matching tasks';
    subtitle = 'Try a different keyword or clear your filters.';
    icon = 'search';
  } else if (filter === 'completed') {
    title = 'Nothing completed yet';
    subtitle = 'Check off a task and it will show up here.';
    icon = 'done';
  } else if (filter === 'active') {
    title = 'All caught up!';
    subtitle = 'You have no active tasks remaining.';
    icon = 'done';
  }

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconWrap,
          { backgroundColor: theme.surfaceMuted, borderColor: theme.border },
        ]}
      >
        <AppIcon name={icon} size={28} color={theme.accent} />
      </View>
      <Text style={[styles.title, { color: theme.textPrimary }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
        {subtitle}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 56,
    paddingHorizontal: 32,
  },
  iconWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});
