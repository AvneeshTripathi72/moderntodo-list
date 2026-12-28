import React from 'react';
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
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
  const activeTasks = totalTasks - completedTasks;

  const showFitness = () => {
    Alert.alert(
      'Fitness Tracker',
      'Track daily workouts, walks, and health goals under the Health category.',
    );
  };

  const showAI = () => {
    Alert.alert(
      'AI Task Assistant',
      'Smart tip: Focus on your highest priority task first and break big goals into smaller steps.',
    );
  };

  const showAbout = () => {
    Alert.alert(
      'Modern Todo List',
      'Built with bare React Native CLI & TypeScript.\nAll tasks are saved locally on your device.',
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={[styles.overlay, { backgroundColor: theme.overlay }]}>
        <View
          style={[
            styles.drawer,
            { backgroundColor: theme.surface, borderRightColor: theme.border },
          ]}
        >
          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.textPrimary }]}>
              Settings
            </Text>
            <Pressable
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: theme.surfaceMuted }]}
              accessibilityLabel="Close settings"
            >
              <AppIcon name="close" size={16} color={theme.textSecondary} />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Profile card */}
            <View
              style={[
                styles.profileCard,
                {
                  backgroundColor: theme.accentSoft,
                  borderColor: theme.border,
                },
              ]}
            >
              <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
                <Text style={styles.avatarText}>A</Text>
              </View>
              <View style={styles.profileInfo}>
                <Text
                  style={[styles.profileName, { color: theme.textPrimary }]}
                >
                  Avneesh Tripathi
                </Text>
                <Text
                  style={[styles.profileSub, { color: theme.textSecondary }]}
                >
                  Personal Workspace
                </Text>
              </View>
            </View>

            {/* Quick stats */}
            <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>
              OVERVIEW
            </Text>
            <View style={styles.statsGrid}>
              <View
                style={[
                  styles.statBox,
                  {
                    backgroundColor: theme.surfaceMuted,
                    borderColor: theme.border,
                  },
                ]}
              >
                <Text style={[styles.statNum, { color: theme.textPrimary }]}>
                  {totalTasks}
                </Text>
                <Text style={[styles.statLabel, { color: theme.textMuted }]}>
                  Total
                </Text>
              </View>
              <View
                style={[
                  styles.statBox,
                  {
                    backgroundColor: theme.surfaceMuted,
                    borderColor: theme.border,
                  },
                ]}
              >
                <Text style={[styles.statNum, { color: theme.accent }]}>
                  {activeTasks}
                </Text>
                <Text style={[styles.statLabel, { color: theme.textMuted }]}>
                  Active
                </Text>
              </View>
              <View
                style={[
                  styles.statBox,
                  {
                    backgroundColor: theme.surfaceMuted,
                    borderColor: theme.border,
                  },
                ]}
              >
                <Text style={[styles.statNum, { color: theme.success }]}>
                  {completedTasks}
                </Text>
                <Text style={[styles.statLabel, { color: theme.textMuted }]}>
                  Done
                </Text>
              </View>
            </View>

            {/* Appearance */}
            <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>
              APPEARANCE
            </Text>
            <View
              style={[
                styles.cardGroup,
                {
                  backgroundColor: theme.surfaceMuted,
                  borderColor: theme.border,
                },
              ]}
            >
              <View style={styles.row}>
                <View style={styles.rowLeft}>
                  <View
                    style={[
                      styles.iconBadge,
                      { backgroundColor: theme.surface },
                    ]}
                  >
                    <AppIcon
                      name={themeMode === 'dark' ? 'moon' : 'sun'}
                      size={16}
                      color={theme.accent}
                    />
                  </View>
                  <View>
                    <Text
                      style={[styles.rowTitle, { color: theme.textPrimary }]}
                    >
                      Dark Mode
                    </Text>
                    <Text
                      style={[styles.rowSub, { color: theme.textSecondary }]}
                    >
                      {themeMode === 'dark'
                        ? 'Charcoal gray active'
                        : 'Warm ivory active'}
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
              <View
                style={[styles.divider, { backgroundColor: theme.border }]}
              />

              <View style={styles.paletteBlock}>
                <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
                  Color Themes (15)
                </Text>
                <View style={styles.swatchGrid}>
                  {ACCENT_PRESETS.map(preset => {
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

            {/* Quick Tools */}
            <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>
              QUICK TOOLS
            </Text>
            <View
              style={[
                styles.cardGroup,
                {
                  backgroundColor: theme.surfaceMuted,
                  borderColor: theme.border,
                },
              ]}
            >
              <Pressable onPress={showFitness} style={styles.row}>
                <View style={styles.rowLeft}>
                  <View
                    style={[
                      styles.iconBadge,
                      { backgroundColor: theme.successSoft },
                    ]}
                  >
                    <AppIcon name="health" size={16} color={theme.success} />
                  </View>
                  <View>
                    <Text
                      style={[styles.rowTitle, { color: theme.textPrimary }]}
                    >
                      Fitness
                    </Text>
                    <Text
                      style={[styles.rowSub, { color: theme.textSecondary }]}
                    >
                      Daily health &amp; workout goals
                    </Text>
                  </View>
                </View>
              </Pressable>

              <View
                style={[styles.divider, { backgroundColor: theme.border }]}
              />

              <Pressable onPress={showAI} style={styles.row}>
                <View style={styles.rowLeft}>
                  <View
                    style={[
                      styles.iconBadge,
                      { backgroundColor: theme.accentSoft },
                    ]}
                  >
                    <AppIcon name="sparkles" size={16} color={theme.accent} />
                  </View>
                  <View>
                    <Text
                      style={[styles.rowTitle, { color: theme.textPrimary }]}
                    >
                      AI Assistant
                    </Text>
                    <Text
                      style={[styles.rowSub, { color: theme.textSecondary }]}
                    >
                      Smart planning &amp; task tips
                    </Text>
                  </View>
                </View>
              </Pressable>
            </View>

            {/* Data & Actions */}
            <Text style={[styles.sectionLabel, { color: theme.textMuted }]}>
              DATA &amp; STORAGE
            </Text>
            <View
              style={[
                styles.cardGroup,
                {
                  backgroundColor: theme.surfaceMuted,
                  borderColor: theme.border,
                },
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
                      styles.iconBadge,
                      { backgroundColor: theme.dangerSoft },
                    ]}
                  >
                    <AppIcon name="trash" size={16} color={theme.danger} />
                  </View>
                  <View>
                    <Text style={[styles.rowTitle, { color: theme.danger }]}>
                      Clear Completed
                    </Text>
                    <Text
                      style={[styles.rowSub, { color: theme.textSecondary }]}
                    >
                      {completedTasks} task{completedTasks === 1 ? '' : 's'}{' '}
                      ready to remove
                    </Text>
                  </View>
                </View>
              </Pressable>

              <View
                style={[styles.divider, { backgroundColor: theme.border }]}
              />

              <Pressable onPress={showAbout} style={styles.row}>
                <View style={styles.rowLeft}>
                  <View
                    style={[
                      styles.iconBadge,
                      { backgroundColor: theme.surface },
                    ]}
                  >
                    <AppIcon name="sparkles" size={16} color={theme.accent} />
                  </View>
                  <View>
                    <Text
                      style={[styles.rowTitle, { color: theme.textPrimary }]}
                    >
                      About App
                    </Text>
                    <Text
                      style={[styles.rowSub, { color: theme.textSecondary }]}
                    >
                      Version 2.0.1 · Local storage
                    </Text>
                  </View>
                </View>
              </Pressable>
            </View>
          </ScrollView>

        </View>

        <Pressable style={styles.backdrop} onPress={onClose} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    flex: 1,
  },
  drawer: {
    width: '80%',
    maxWidth: 330,
    height: '100%',
    borderRightWidth: 1,
    paddingHorizontal: 18,
    paddingTop: Platform.OS === 'ios' ? 58 : 34,
    paddingBottom: 22,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 20,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 15,
    fontWeight: '700',
  },
  profileSub: {
    fontSize: 12,
    marginTop: 2,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginBottom: 8,
    marginLeft: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 19,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  cardGroup: {
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 20,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  iconBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  rowSub: {
    fontSize: 12,
    marginTop: 1,
  },
  divider: {
    height: 1,
    marginHorizontal: 14,
  },
  paletteBlock: {
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  swatchGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  swatch: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  version: {
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '600',
    paddingTop: 10,
  },
});
