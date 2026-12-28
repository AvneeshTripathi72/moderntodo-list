import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORY_META, PRIORITY_META, ThemePalette } from '../constants/theme';
import { Todo } from '../types/todo';

interface TodoItemCardProps {
  todo: Todo;
  theme: ThemePalette;
  onToggle: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export function TodoItemCard({
  todo,
  theme,
  onToggle,
  onEdit,
  onDelete,
}: TodoItemCardProps) {
  const category = CATEGORY_META[todo.category];
  const priority = PRIORITY_META[todo.priority];
  const priorityBg = theme.mode === 'dark' ? priority.bgDark : priority.bgLight;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
          shadowColor: theme.shadow,
        },
        todo.completed && styles.cardCompleted,
      ]}
    >
      <Pressable
        onPress={() => onToggle(todo.id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: todo.completed }}
        accessibilityLabel={`Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        hitSlop={10}
        style={[
          styles.checkbox,
          {
            borderColor: todo.completed ? theme.success : theme.textMuted,
            backgroundColor: todo.completed ? theme.success : 'transparent',
          },
        ]}
      >
        {todo.completed && (
          <Ionicons name="checkmark" size={14} color="#FFFFFF" />
        )}
      </Pressable>

      <Pressable
        style={styles.content}
        onPress={() => onToggle(todo.id)}
      >
        <Text
          numberOfLines={2}
          style={[
            styles.title,
            { color: todo.completed ? theme.textMuted : theme.textPrimary },
            todo.completed && styles.titleCompleted,
          ]}
        >
          {todo.title}
        </Text>

        {todo.notes ? (
          <Text
            numberOfLines={2}
            style={[
              styles.notes,
              { color: todo.completed ? theme.textMuted : theme.textSecondary },
            ]}
          >
            {todo.notes}
          </Text>
        ) : null}

        <View style={styles.metaRow}>
          <View style={[styles.chip, { backgroundColor: theme.surfaceMuted }]}>
            <Ionicons name={category.icon} size={12} color={category.color} />
            <Text style={[styles.chipText, { color: theme.textSecondary }]}>
              {category.label}
            </Text>
          </View>

          <View style={[styles.chip, { backgroundColor: priorityBg }]}>
            <View
              style={[styles.priorityDot, { backgroundColor: priority.color }]}
            />
            <Text style={[styles.priorityText, { color: priority.color }]}>
              {priority.label}
            </Text>
          </View>
        </View>
      </Pressable>

      <View style={styles.actions}>
        <Pressable
          onPress={() => onEdit(todo)}
          accessibilityLabel={`Edit "${todo.title}"`}
          hitSlop={8}
          style={[styles.actionBtn, { backgroundColor: theme.surfaceMuted }]}
        >
          <Ionicons name="pencil-outline" size={15} color={theme.textSecondary} />
        </Pressable>

        <Pressable
          onPress={() => onDelete(todo.id)}
          accessibilityLabel={`Delete "${todo.title}"`}
          hitSlop={8}
          style={[styles.actionBtn, { backgroundColor: theme.dangerSoft }]}
        >
          <Ionicons name="trash-outline" size={15} color={theme.danger} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 10,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardCompleted: {
    opacity: 0.72,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
    marginRight: 12,
  },
  content: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 21,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
  },
  notes: {
    fontSize: 13,
    lineHeight: 18,
    marginTop: 3,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '600',
  },
  priorityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
