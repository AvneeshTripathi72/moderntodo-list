import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  CATEGORIES,
  CATEGORY_META,
  PRIORITIES,
  PRIORITY_META,
  ThemePalette,
} from '../constants/theme';
import { Category, Priority, Todo } from '../types/todo';

export interface TodoDraft {
  title: string;
  notes?: string;
  category: Category;
  priority: Priority;
}

interface TodoModalProps {
  visible: boolean;
  editingTodo: Todo | null;
  theme: ThemePalette;
  onClose: () => void;
  onSave: (draft: TodoDraft) => void;
}

export function TodoModal({
  visible,
  editingTodo,
  theme,
  onClose,
  onSave,
}: TodoModalProps) {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState<Category>('personal');
  const [priority, setPriority] = useState<Priority>('medium');
  const [error, setError] = useState('');

  useEffect(() => {
    if (visible) {
      if (editingTodo) {
        setTitle(editingTodo.title);
        setNotes(editingTodo.notes ?? '');
        setCategory(editingTodo.category);
        setPriority(editingTodo.priority);
      } else {
        setTitle('');
        setNotes('');
        setCategory('personal');
        setPriority('medium');
      }
      setError('');
    }
  }, [visible, editingTodo]);

  const handleSave = () => {
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Please enter a task title.');
      return;
    }
    onSave({
      title: trimmed,
      notes: notes.trim() || undefined,
      category,
      priority,
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={[styles.overlay, { backgroundColor: theme.overlay }]}
      >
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
            <Text style={[styles.sheetTitle, { color: theme.textPrimary }]}>
              {editingTodo ? 'Edit Task' : 'New Task'}
            </Text>
            <Pressable
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: theme.surfaceMuted }]}
              accessibilityLabel="Close modal"
            >
              <Ionicons name="close" size={18} color={theme.textSecondary} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Task Title
            </Text>
            <TextInput
              value={title}
              onChangeText={(value) => {
                setTitle(value);
                if (error) setError('');
              }}
              placeholder="What do you need to get done?"
              placeholderTextColor={theme.textMuted}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleSave}
              style={[
                styles.input,
                {
                  backgroundColor: theme.surfaceMuted,
                  color: theme.textPrimary,
                  borderColor: error ? theme.danger : theme.border,
                },
              ]}
            />
            {error ? (
              <Text style={[styles.errorText, { color: theme.danger }]}>
                {error}
              </Text>
            ) : null}

            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Notes (optional)
            </Text>
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Add details, links, or reminders..."
              placeholderTextColor={theme.textMuted}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              style={[
                styles.input,
                styles.textArea,
                {
                  backgroundColor: theme.surfaceMuted,
                  color: theme.textPrimary,
                  borderColor: theme.border,
                },
              ]}
            />

            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Priority
            </Text>
            <View style={styles.optionRow}>
              {PRIORITIES.map((item) => {
                const meta = PRIORITY_META[item];
                const selected = priority === item;
                return (
                  <Pressable
                    key={item}
                    onPress={() => setPriority(item)}
                    style={[
                      styles.priorityOption,
                      {
                        backgroundColor: selected
                          ? meta.color
                          : theme.surfaceMuted,
                        borderColor: selected ? meta.color : theme.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.priorityOptionText,
                        {
                          color: selected ? '#FFFFFF' : theme.textSecondary,
                        },
                      ]}
                    >
                      {meta.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={[styles.label, { color: theme.textSecondary }]}>
              Category
            </Text>
            <View style={styles.categoryGrid}>
              {CATEGORIES.map((item) => {
                const meta = CATEGORY_META[item];
                const selected = category === item;
                return (
                  <Pressable
                    key={item}
                    onPress={() => setCategory(item)}
                    style={[
                      styles.categoryOption,
                      {
                        backgroundColor: selected
                          ? theme.accentSoft
                          : theme.surfaceMuted,
                        borderColor: selected ? theme.accent : theme.border,
                      },
                    ]}
                  >
                    <Ionicons
                      name={meta.icon}
                      size={15}
                      color={selected ? theme.accent : meta.color}
                    />
                    <Text
                      style={[
                        styles.categoryOptionText,
                        {
                          color: selected ? theme.accent : theme.textSecondary,
                        },
                      ]}
                    >
                      {meta.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>

          <Pressable
            onPress={handleSave}
            style={[styles.saveBtn, { backgroundColor: theme.accent }]}
          >
            <Ionicons
              name={editingTodo ? 'checkmark-circle-outline' : 'add-circle-outline'}
              size={20}
              color="#FFFFFF"
            />
            <Text style={styles.saveBtnText}>
              {editingTodo ? 'Save Changes' : 'Add Task'}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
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
    paddingBottom: Platform.OS === 'ios' ? 34 : 22,
    maxHeight: '85%',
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
    marginBottom: 14,
  },
  sheetTitle: {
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
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  textArea: {
    minHeight: 78,
  },
  errorText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityOption: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  priorityOptionText: {
    fontSize: 13,
    fontWeight: '700',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
  },
  categoryOptionText: {
    fontSize: 13,
    fontWeight: '600',
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: 16,
    marginTop: 8,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
