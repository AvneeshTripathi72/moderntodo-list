import React, { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ACCENT_PRESETS, ThemePalette } from '../constants/theme';
import { ThemeMode } from '../types/todo';
import { AppIcon } from './AppIcon';

interface ProfileModalProps {
  theme: ThemePalette;
  themeMode: ThemeMode;
  accentId: string;
  totalTasks: number;
  completedTasks: number;
  onToggleTheme: () => void;
  onSelectAccent: (accentId: string) => void;
  onClearCompleted: () => void;
}

export function ProfileModal({
  theme,
  themeMode,
  accentId,
  totalTasks,
  completedTasks,
  onToggleTheme,
  onSelectAccent,
  onClearCompleted,
}: ProfileModalProps) {
  const [name, setName] = useState('Rohan Verma');
  const [bio, setBio] = useState('Product Designer & Daily Planner');
  const [editing, setEditing] = useState(false);
  const [showAllThemes, setShowAllThemes] = useState(false);

  const activeTasks = totalTasks - completedTasks;
  const percent =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
  const initials =
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part[0]?.toUpperCase() ?? '')
      .join('') || 'RV';

  const visiblePresets = showAllThemes
    ? ACCENT_PRESETS
    : ACCENT_PRESETS.slice(0, 5);

  const showAbout = () => {
    Alert.alert(
      'Orbit',
      'Version 2.0.1\nAll tasks and preferences are saved locally on your device.',
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
          Profile
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Profile Card */}
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: theme.accent,
              shadowColor: theme.accent,
            },
          ]}
        >
          <View pointerEvents="none" style={styles.heroOrbTop} />
          <View pointerEvents="none" style={styles.heroOrbBottom} />

          <View style={styles.avatarRing}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>

          {editing ? (
            <View style={styles.editBlock}>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                placeholderTextColor="rgba(255,255,255,0.65)"
                style={styles.editInput}
              />
              <TextInput
                value={bio}
                onChangeText={setBio}
                placeholder="Your role / bio"
                placeholderTextColor="rgba(255,255,255,0.65)"
                style={[styles.editInput, styles.editInputSmall]}
              />
              <Pressable
                onPress={() => setEditing(false)}
                style={styles.editSaveBtn}
              >
                <Text style={styles.editSaveText}>Save Profile</Text>
              </Pressable>
            </View>
          ) : (
            <>
              <Text style={styles.heroName}>{name}</Text>
              <Text style={styles.heroBio}>{bio}</Text>
              <View style={styles.locationPill}>
                <Text style={styles.locationText}>
                  Bengaluru, India  ·  v2.0.1
                </Text>
              </View>
              <Pressable
                onPress={() => setEditing(true)}
                style={styles.editBtn}
              >
                <AppIcon name="pencil" size={13} color="#FFFFFF" />
                <Text style={styles.editBtnText}>Edit Profile</Text>
              </Pressable>
            </>
          )}
        </View>

        {/* Task Productivity Stats */}
        <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
          PRODUCTIVITY
        </Text>
        <View style={styles.statsGrid}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.statVal, { color: theme.textPrimary }]}>
              {totalTasks}
            </Text>
            <Text style={[styles.statLbl, { color: theme.textSecondary }]}>
              Total Tasks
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
            <Text style={[styles.statLbl, { color: theme.textSecondary }]}>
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
            <Text style={[styles.statLbl, { color: theme.textSecondary }]}>
              Completed
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.statVal, { color: theme.accent }]}>
              {percent}%
            </Text>
            <Text style={[styles.statLbl, { color: theme.textSecondary }]}>
              Done Rate
            </Text>
          </View>
        </View>

        {/* Appearance & Theme Settings */}
        <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
          APPEARANCE
        </Text>
        <View
          style={[
            styles.listCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <View style={styles.settingRow}>
            <View style={styles.rowLeft}>
              <View
                style={[styles.rowIcon, { backgroundColor: theme.accentSoft }]}
              >
                <AppIcon
                  name={themeMode === 'dark' ? 'moon' : 'sun'}
                  size={16}
                  color={theme.accent}
                />
              </View>
              <View style={styles.rowText}>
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
                          ? themeMode === 'dark'
                            ? '#FFFFFF'
                            : theme.textPrimary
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

        {/* Data & App */}
        <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
          DATA &amp; APP
        </Text>
        <View
          style={[
            styles.listCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Pressable
            onPress={onClearCompleted}
            disabled={completedTasks === 0}
            style={[
              styles.listRow,
              { opacity: completedTasks > 0 ? 1 : 0.45 },
            ]}
          >
            <View
              style={[styles.rowIcon, { backgroundColor: theme.dangerSoft }]}
            >
              <AppIcon name="trash" size={16} color={theme.danger} />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowTitle, { color: theme.danger }]}>
                Clear Completed Tasks
              </Text>
              <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                {completedTasks} task{completedTasks === 1 ? '' : 's'} ready to
                clear
              </Text>
            </View>
          </Pressable>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <Pressable onPress={showAbout} style={styles.listRow}>
            <View
              style={[styles.rowIcon, { backgroundColor: theme.surfaceMuted }]}
            >
              <AppIcon name="sparkles" size={16} color={theme.accent} />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
                About Orbit
              </Text>
              <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                Version 2.0.1 · Local storage
              </Text>
            </View>
          </Pressable>
        </View>

        {/* Workspace Highlights */}
        <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
          WORKSPACE
        </Text>
        <View
          style={[
            styles.listCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <View style={styles.listRow}>
            <View
              style={[styles.rowIcon, { backgroundColor: theme.accentSoft }]}
            >
              <AppIcon name="work" size={16} color={theme.accent} />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
                PixelCraft Labs
              </Text>
              <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                Product Designer
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.listRow}>
            <View
              style={[styles.rowIcon, { backgroundColor: theme.successSoft }]}
            >
              <AppIcon name="sparkles" size={16} color={theme.success} />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
                Daily Focus Club
              </Text>
              <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                Community Member
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 58 : 26,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  heroCard: {
    borderRadius: 26,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 22,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 6,
  },
  heroOrbTop: {
    position: 'absolute',
    top: -50,
    right: -40,
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
  },
  heroOrbBottom: {
    position: 'absolute',
    bottom: -60,
    left: -30,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
  },
  avatarRing: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.75)',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
  },
  heroName: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
  },
  heroBio: {
    color: 'rgba(255, 255, 255, 0.88)',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 10,
  },
  locationPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 14,
  },
  locationText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  editBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  editBlock: {
    width: '100%',
    gap: 8,
    marginTop: 4,
  },
  editInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  editInputSmall: {
    fontSize: 13,
    fontWeight: '500',
  },
  editSaveBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  editSaveText: {
    color: '#121316',
    fontSize: 14,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 10,
    marginLeft: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 22,
  },
  statCard: {
    width: '48%',
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 24,
    fontWeight: '800',
  },
  statLbl: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 3,
  },
  listCard: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 22,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingRow: {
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
  rowIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  rowSub: {
    fontSize: 12,
    marginTop: 2,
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
