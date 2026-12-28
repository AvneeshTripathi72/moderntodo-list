import React from 'react';
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { ThemePalette } from '../constants/theme';
import { ThemeMode } from '../types/todo';
import { AppIcon } from './AppIcon';

interface SettingsModalProps {
  visible: boolean;
  theme: ThemePalette;
  themeMode: ThemeMode;
  totalTasks: number;
  completedTasks: number;
  onToggleTheme: () => void;
  onClearCompleted: () => void;
  onClose: () => void;
}

export function SettingsModal({
  visible,
  theme,
  themeMode,
  totalTasks,
  completedTasks,
  onToggleTheme,
  onClearCompleted,
  onClose,
}: SettingsModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={[styles.overlay, { backgroundColor: theme.overlay }]}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View
          style={[
            styles.sheet,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <View style={styles.handleRow}>
            <View style={[styles.handle, { backgroundColor: theme.border }]} />
          </View>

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

          <View
            style={[
              styles.row,
              { backgroundColor: theme.surfaceMuted, borderColor: theme.border },
            ]}
          >
            <View style={styles.rowLeft}>
              <AppIcon
                name={themeMode === 'dark' ? 'moon' : 'sun'}
                size={18}
                color={theme.accent}
              />
              <View>
                <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
                  Dark Mode
                </Text>
                <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                  {themeMode === 'dark' ? 'Dark theme active' : 'Light theme active'}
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
            style={[
              styles.row,
              { backgroundColor: theme.surfaceMuted, borderColor: theme.border },
            ]}
          >
            <View style={styles.rowLeft}>
              <AppIcon name="done" size={18} color={theme.success} />
              <View>
                <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
                  Task Summary
                </Text>
                <Text style={[styles.rowSub, { color: theme.textSecondary }]}>
                  {completedTasks} of {totalTasks} completed
                </Text>
              </View>
            </View>
          </View>

          <Pressable
            onPress={() => {
              onClearCompleted();
              onClose();
            }}
            disabled={completedTasks === 0}
            style={[
              styles.dangerBtn,
              {
                backgroundColor:
                  completedTasks > 0 ? theme.dangerSoft : theme.surfaceMuted,
                opacity: completedTasks > 0 ? 1 : 0.5,
              },
            ]}
          >
            <AppIcon
              name="trash"
              size={16}
              color={completedTasks > 0 ? theme.danger : theme.textMuted}
            />
            <Text
              style={[
                styles.dangerText,
                {
                  color: completedTasks > 0 ? theme.danger : theme.textMuted,
                },
              ]}
            >
              Clear Completed Tasks ({completedTasks})
            </Text>
          </Pressable>

          <Text style={[styles.version, { color: theme.textMuted }]}>
            Modern Todo List · React Native CLI
          </Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 36 : 24,
  },
  handleRow: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 6,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 999,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 10,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  rowSub: {
    fontSize: 12,
    marginTop: 2,
  },
  dangerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 6,
  },
  dangerText: {
    fontSize: 14,
    fontWeight: '700',
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 16,
  },
});
