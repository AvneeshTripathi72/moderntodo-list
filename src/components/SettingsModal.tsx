import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ACCENT_PRESETS, ThemePalette } from '../constants/theme';
import { ThemeMode } from '../types/todo';
import { AppIcon } from './AppIcon';

interface SettingsModalProps {
  visible: boolean;
  theme: ThemePalette;
  themeMode: ThemeMode;
  accentId: string;
  totalTasks: number;
  completedTasks: number;
  onToggleTheme: () => void;
  onSelectAccent: (accentId: string) => void;
  onClearCompleted: () => void;
  onClose: () => void;
}

export function SettingsModal({
  visible,
  theme,
  themeMode,
  accentId,
  totalTasks,
  completedTasks,
  onToggleTheme,
  onSelectAccent,
  onClearCompleted,
  onClose,
}: SettingsModalProps) {
  const insets = useSafeAreaInsets();
  const [showAllThemes, setShowAllThemes] = useState(false);

  const activeTasks = totalTasks - completedTasks;
  const visiblePresets = showAllThemes
    ? ACCENT_PRESETS
    : ACCENT_PRESETS.slice(0, 5);

  const showAbout = () => {
    Alert.alert(
      'Orbit',
      'Version 2.0.1\nAll tasks and preferences are stored locally on your device.',
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View
        style={[
          styles.screen,
          {
            backgroundColor: theme.background,
            paddingTop: Math.max(insets.top, 42) + 8,
            paddingBottom: Math.max(insets.bottom, 16),
          },
        ]}
      >
        {/* Clean Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
            Settings
          </Text>
          <Pressable
            onPress={onClose}
            accessibilityLabel="Close settings"
            style={[
              styles.closeBtn,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <AppIcon name="close" size={16} color={theme.textPrimary} />
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Compact Profile Card */}
          <View
            style={[
              styles.profileCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
              <Text style={styles.avatarText}>R</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: theme.textPrimary }]}>
                Rohan Verma
              </Text>
              <Text style={[styles.profileSub, { color: theme.textSecondary }]}>
                Personal Workspace · v2.0.1
              </Text>
            </View>
            <View
              style={[styles.planBadge, { backgroundColor: theme.accentSoft }]}
            >
              <Text style={[styles.planText, { color: theme.accent }]}>
                Orbit
              </Text>
            </View>
          </View>

          {/* 3-Column Stats Strip */}
          <View style={styles.statsRow}>
            <View
              style={[
                styles.statCard,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.statVal, { color: theme.textPrimary }]}>
                {totalTasks}
              </Text>
              <Text style={[styles.statLbl, { color: theme.textMuted }]}>
                Total
              </Text>
            </View>
            <View
              style={[
                styles.statCard,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.statVal, { color: theme.accent }]}>
                {activeTasks}
              </Text>
              <Text style={[styles.statLbl, { color: theme.textMuted }]}>
                Active
              </Text>
            </View>
            <View
              style={[
                styles.statCard,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.statVal, { color: theme.success }]}>
                {completedTasks}
              </Text>
              <Text style={[styles.statLbl, { color: theme.textMuted }]}>
                Done
              </Text>
            </View>
          </View>

          {/* Appearance Section */}
          <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>
            APPEARANCE
          </Text>
          <View
            style={[
              styles.cardGroup,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <View
                  style={[
                    styles.iconCircle,
                    { backgroundColor: theme.accentSoft },
                  ]}
                >
                  <AppIcon
                    name={themeMode === 'dark' ? 'moon' : 'sun'}
                    size={16}
                    color={theme.accent}
                  />
                </View>
                <View>
                  <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
                    Dark Mode
                  </Text>
                  <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                    {themeMode === 'dark' ? 'Slate gray theme' : 'Light theme'}
                  </Text>
                </View>
              </View>
              <Switch
                value={themeMode === 'dark'}
                onValueChange={onToggleTheme}
                trackColor={{ false: theme.border, true: theme.accent }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.paletteBlock}>
              <View style={styles.paletteHeader}>
                <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
                  Color Themes
                </Text>
                <Pressable
                  onPress={() => setShowAllThemes(prev => !prev)}
                  hitSlop={8}
                >
                  <Text style={[styles.moreText, { color: theme.accent }]}>
                    {showAllThemes ? 'Less' : 'More'}
                  </Text>
                </Pressable>
              </View>

              <View style={styles.swatchGrid}>
                {visiblePresets.map(preset => {
                  const swatchColor =
                    themeMode === 'dark' ? preset.dark : preset.light;
                  const selected = preset.id === accentId;
                  return (
                    <Pressable
                      key={preset.id}
                      onPress={() => onSelectAccent(preset.id)}
                      accessibilityLabel={`Select ${preset.name} theme`}
                      style={[
                        styles.swatch,
                        {
                          backgroundColor: swatchColor,
                          borderColor: selected
                            ? theme.textPrimary
                            : 'transparent',
                        },
                      ]}
                    >
                      {selected ? (
                        <AppIcon name="check" size={14} color="#FFFFFF" />
                      ) : null}
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </View>

          {/* Data & App Section */}
          <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>
            DATA &amp; APP
          </Text>
          <View
            style={[
              styles.cardGroup,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Pressable
              onPress={() => {
                onClearCompleted();
                onClose();
              }}
              disabled={completedTasks === 0}
              style={[styles.row, { opacity: completedTasks > 0 ? 1 : 0.45 }]}
            >
              <View style={styles.rowLeft}>
                <View
                  style={[
                    styles.iconCircle,
                    { backgroundColor: theme.dangerSoft },
                  ]}
                >
                  <AppIcon name="trash" size={16} color={theme.danger} />
                </View>
                <View>
                  <Text style={[styles.rowTitle, { color: theme.danger }]}>
                    Clear Completed Tasks
                  </Text>
                  <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                    {completedTasks} task{completedTasks === 1 ? '' : 's'} ready
                    to clear
                  </Text>
                </View>
              </View>
            </Pressable>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <Pressable onPress={showAbout} style={styles.row}>
              <View style={styles.rowLeft}>
                <View
                  style={[
                    styles.iconCircle,
                    { backgroundColor: theme.surfaceMuted },
                  ]}
                >
                  <AppIcon name="sparkles" size={16} color={theme.accent} />
                </View>
                <View>
                  <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
                    About Orbit
                  </Text>
                  <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                    Version 2.0.1 · Local storage
                  </Text>
                </View>
              </View>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 14,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: '700',
  },
  profileSub: {
    fontSize: 12,
    marginTop: 2,
  },
  planBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  planText: {
    fontSize: 11,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },
  statCard: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 20,
    fontWeight: '800',
  },
  statLbl: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 8,
    marginLeft: 4,
  },
  cardGroup: {
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 20,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  rowSub: {
    fontSize: 12,
    marginTop: 1,
  },
  divider: {
    height: 1,
    marginHorizontal: 16,
  },
  paletteBlock: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  paletteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  moreText: {
    fontSize: 13,
    fontWeight: '700',
  },
  swatchGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 12,
  },
  swatch: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
