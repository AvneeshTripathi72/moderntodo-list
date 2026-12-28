import type { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Category, Priority, ThemeMode } from '../types/todo';

export type IoniconName = ComponentProps<typeof Ionicons>['name'];

export interface ThemePalette {
  mode: ThemeMode;
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  success: string;
  successSoft: string;
  danger: string;
  dangerSoft: string;
  warning: string;
  warningSoft: string;
  shadow: string;
  overlay: string;
}

export const LIGHT_THEME: ThemePalette = {
  mode: 'light',
  background: '#F4F6FB',
  surface: '#FFFFFF',
  surfaceMuted: '#EDF1F8',
  border: '#E2E8F2',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  accent: '#4F46E5',
  accentSoft: '#EEF2FF',
  accentText: '#FFFFFF',
  success: '#10B981',
  successSoft: '#ECFDF5',
  danger: '#EF4444',
  dangerSoft: '#FEF2F2',
  warning: '#F59E0B',
  warningSoft: '#FFFBEB',
  shadow: '#0F172A',
  overlay: 'rgba(15, 23, 42, 0.45)',
};

export const DARK_THEME: ThemePalette = {
  mode: 'dark',
  background: '#0B1120',
  surface: '#131C31',
  surfaceMuted: '#1E293B',
  border: '#24324A',
  textPrimary: '#F1F5F9',
  textSecondary: '#CBD5E1',
  textMuted: '#64748B',
  accent: '#6366F1',
  accentSoft: 'rgba(99, 102, 241, 0.2)',
  accentText: '#FFFFFF',
  success: '#34D399',
  successSoft: 'rgba(52, 211, 153, 0.16)',
  danger: '#F87171',
  dangerSoft: 'rgba(248, 113, 113, 0.16)',
  warning: '#FBBF24',
  warningSoft: 'rgba(251, 191, 36, 0.16)',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.65)',
};

export const PRIORITY_META: Record<
  Priority,
  { label: string; color: string; bgLight: string; bgDark: string }
> = {
  high: {
    label: 'High',
    color: '#EF4444',
    bgLight: '#FEF2F2',
    bgDark: 'rgba(239, 68, 68, 0.18)',
  },
  medium: {
    label: 'Medium',
    color: '#F59E0B',
    bgLight: '#FFFBEB',
    bgDark: 'rgba(245, 158, 11, 0.18)',
  },
  low: {
    label: 'Low',
    color: '#10B981',
    bgLight: '#ECFDF5',
    bgDark: 'rgba(16, 185, 129, 0.18)',
  },
};

export const CATEGORY_META: Record<
  Category,
  { label: string; icon: IoniconName; color: string }
> = {
  personal: { label: 'Personal', icon: 'person-outline', color: '#8B5CF6' },
  work: { label: 'Work', icon: 'briefcase-outline', color: '#3B82F6' },
  health: { label: 'Health', icon: 'fitness-outline', color: '#10B981' },
  errands: { label: 'Errands', icon: 'cart-outline', color: '#F59E0B' },
  study: { label: 'Study', icon: 'book-outline', color: '#EC4899' },
};

export const CATEGORIES: Category[] = [
  'personal',
  'work',
  'health',
  'errands',
  'study',
];

export const PRIORITIES: Priority[] = ['low', 'medium', 'high'];
