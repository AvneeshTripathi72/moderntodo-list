import { AppIconName } from '../components/AppIcon';
import { Category, Priority, ThemeMode } from '../types/todo';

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
  background: '#F7F7F9',
  surface: '#FFFFFF',
  surfaceMuted: '#EFEFF4',
  border: '#E2E2E8',
  textPrimary: '#4A1A28',
  textSecondary: '#7D6254',
  textMuted: '#A89186',
  accent: '#6D1A36',
  accentSoft: '#EEF2FF',
  accentText: '#FFFFFF',
  success: '#4F46E5',
  successSoft: '#E0E7FF',
  danger: '#B33A4B',
  dangerSoft: '#FBECEE',
  warning: '#B97A3D',
  warningSoft: '#F9F0E6',
  shadow: '#4A1A28',
  overlay: 'rgba(58, 14, 27, 0.42)',
};

export const DARK_THEME: ThemePalette = {
  mode: 'dark',
  background: '#121316',
  surface: '#1C1D22',
  surfaceMuted: '#262830',
  border: '#343742',
  textPrimary: '#F8F9FA',
  textSecondary: '#B8BBC4',
  textMuted: '#7E828E',
  accent: '#8B2648',
  accentSoft: 'rgba(99, 102, 241, 0.2)',
  accentText: '#FFFFFF',
  success: '#818CF8',
  successSoft: 'rgba(129, 140, 248, 0.18)',
  danger: '#FB7185',
  dangerSoft: 'rgba(251, 113, 133, 0.16)',
  warning: '#FBBF24',
  warningSoft: 'rgba(251, 191, 36, 0.16)',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.7)',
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
  { label: string; icon: AppIconName; color: string }
> = {
  personal: { label: 'Personal', icon: 'person', color: '#8B5CF6' },
  work: { label: 'Work', icon: 'work', color: '#3B82F6' },
  health: { label: 'Health', icon: 'health', color: '#10B981' },
  errands: { label: 'Errands', icon: 'errands', color: '#F59E0B' },
  study: { label: 'Study', icon: 'study', color: '#EC4899' },
};

export const CATEGORIES: Category[] = [
  'personal',
  'work',
  'health',
  'errands',
  'study',
];

export const PRIORITIES: Priority[] = ['low', 'medium', 'high'];
