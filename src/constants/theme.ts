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
  border: '#454954',
  textPrimary: '#FFFFFF',
  textSecondary: '#E5E7EB',
  textMuted: '#A1A6B3',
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

export interface AccentPreset {
  id: string;
  name: string;
  light: string;
  dark: string;
  softLight: string;
  softDark: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'burgundy', name: 'Burgundy', light: '#6D1A36', dark: '#8B2648', softLight: '#F4E3E9', softDark: 'rgba(139, 38, 72, 0.24)' },
  { id: 'indigo', name: 'Indigo', light: '#4F46E5', dark: '#6366F1', softLight: '#EEF2FF', softDark: 'rgba(99, 102, 241, 0.22)' },
  { id: 'royal', name: 'Royal Blue', light: '#2563EB', dark: '#3B82F6', softLight: '#EFF6FF', softDark: 'rgba(59, 130, 246, 0.22)' },
  { id: 'sky', name: 'Sky', light: '#0284C7', dark: '#38BDF8', softLight: '#F0F9FF', softDark: 'rgba(56, 189, 248, 0.2)' },
  { id: 'teal', name: 'Teal', light: '#0D9488', dark: '#14B8A6', softLight: '#F0FDFA', softDark: 'rgba(20, 184, 166, 0.2)' },
  { id: 'emerald', name: 'Emerald', light: '#059669', dark: '#10B981', softLight: '#ECFDF5', softDark: 'rgba(16, 185, 129, 0.2)' },
  { id: 'forest', name: 'Forest', light: '#15803D', dark: '#22C55E', softLight: '#F0FDF4', softDark: 'rgba(34, 197, 94, 0.2)' },
  { id: 'amber', name: 'Amber', light: '#D97706', dark: '#F59E0B', softLight: '#FFFBEB', softDark: 'rgba(245, 158, 11, 0.2)' },
  { id: 'orange', name: 'Sunset', light: '#EA580C', dark: '#F97316', softLight: '#FFF7ED', softDark: 'rgba(249, 115, 22, 0.2)' },
  { id: 'crimson', name: 'Crimson', light: '#DC2626', dark: '#EF4444', softLight: '#FEF2F2', softDark: 'rgba(239, 68, 68, 0.2)' },
  { id: 'rose', name: 'Rose', light: '#E11D48', dark: '#F43F5E', softLight: '#FFF1F2', softDark: 'rgba(244, 63, 94, 0.2)' },
  { id: 'pink', name: 'Blush', light: '#DB2777', dark: '#EC4899', softLight: '#FDF2F8', softDark: 'rgba(236, 72, 153, 0.2)' },
  { id: 'purple', name: 'Violet', light: '#7C3AED', dark: '#8B5CF6', softLight: '#F5F3FF', softDark: 'rgba(139, 92, 246, 0.22)' },
  { id: 'mocha', name: 'Mocha', light: '#7C5E4E', dark: '#A68878', softLight: '#F3ECE8', softDark: 'rgba(166, 136, 120, 0.22)' },
  { id: 'slate', name: 'Slate', light: '#475569', dark: '#64748B', softLight: '#F1F5F9', softDark: 'rgba(100, 116, 139, 0.24)' },
];

export function applyAccentTheme(base: ThemePalette, accentId: string): ThemePalette {
  const preset = ACCENT_PRESETS.find(item => item.id === accentId) ?? ACCENT_PRESETS[0];
  return {
    ...base,
    accent: base.mode === 'dark' ? preset.dark : preset.light,
    accentSoft: base.mode === 'dark' ? preset.softDark : preset.softLight,
  };
}
