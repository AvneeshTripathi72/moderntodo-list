import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ThemePalette } from '../constants/theme';
import { AppIcon } from './AppIcon';

interface ProfileModalProps {
  theme: ThemePalette;
  totalTasks: number;
  completedTasks: number;
  onOpenSettings: () => void;
}

export function ProfileModal({
  theme,
  totalTasks,
  completedTasks,
  onOpenSettings,
}: ProfileModalProps) {
  const [name, setName] = useState('Avneesh Tripathi');
  const [bio, setBio] = useState('Full-Stack & React Native Developer');
  const [editing, setEditing] = useState(false);

  const activeTasks = totalTasks - completedTasks;
  const percent =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('') || 'AT';

  return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
            Profile
          </Text>
          <View style={styles.headerRight}>
            <Pressable
              onPress={onOpenSettings}
              accessibilityLabel="Open settings"
              style={[
                styles.iconBtn,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <AppIcon name="settings" size={18} color={theme.textPrimary} />
            </Pressable>
          </View>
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
                    Noida, India  ·  v2.0.1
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

          {/* Highlights */}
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
                  CFCS Cloud Solutions
                </Text>
                <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                  Software Developer Intern
                </Text>
              </View>
            </View>

            <View
              style={[styles.divider, { backgroundColor: theme.border }]}
            />

            <View style={styles.listRow}>
              <View
                style={[styles.rowIcon, { backgroundColor: theme.successSoft }]}
              >
                <AppIcon name="sparkles" size={16} color={theme.success} />
              </View>
              <View style={styles.rowText}>
                <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
                  Magnevents
                </Text>
                <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                  Founder &amp; CFO
                </Text>
              </View>
            </View>

            <View
              style={[styles.divider, { backgroundColor: theme.border }]}
            />

            <View style={styles.listRow}>
              <View
                style={[
                  styles.rowIcon,
                  { backgroundColor: theme.surfaceMuted },
                ]}
              >
                <AppIcon name="study" size={16} color={theme.textPrimary} />
              </View>
              <View style={styles.rowText}>
                <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
                  KIET Group of Institutions
                </Text>
                <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                  B.Tech CSE '27 · 8.32 CGPA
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
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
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
});
