import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
   
    
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  applyAccentTheme,
  CATEGORIES,
  CATEGORY_META,
  DARK_THEME,
  LIGHT_THEME,
} from './src/constants/theme';
import {
  loadAccentId,
  loadThemeMode,
  loadTodos,
  saveAccentId,
  saveThemeMode,
  saveTodos,
} from './src/storage/todoStorage';
import { Category, FilterStatus, ThemeMode, Todo } from './src/types/todo';
import { AppIcon } from './src/components/AppIcon';
import { ProgressCard } from './src/components/ProgressCard';
import { TodoItemCard } from './src/components/TodoItemCard';
import { TodoDraft, TodoModal } from './src/components/TodoModal';
import { SettingsModal } from './src/components/SettingsModal';
import { ProfileModal } from './src/components/ProfileModal';
import { FitnessModal } from './src/components/FitnessModal';
import { AIChatModal } from './src/components/AIChatModal';
import { EmptyState } from './src/components/EmptyState';

function formatToday(): string {
  return new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

function TodoHome() {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>(
    systemScheme === 'dark' ? 'dark' : 'light',
  );
  const [accentId, setAccentId] = useState<string>('burgundy');
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<Category | 'all'>('all');
  const [modalVisible, setModalVisible] = useState(false);
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<
    'tasks' | 'fitness' | 'ai' | 'profile'
  >('tasks');
  const [settingsSpin, setSettingsSpin] = useState(0);
  const [bottomBarVisible, setBottomBarVisible] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const theme = useMemo(
    () =>
      applyAccentTheme(
        themeMode === 'dark' ? DARK_THEME : LIGHT_THEME,
        accentId,
      ),
    [themeMode, accentId],
  );

  useEffect(() => {
    let mounted = true;
    (async () => {
      const [storedTodos, storedTheme, storedAccent] = await Promise.all([
        loadTodos(),
        loadThemeMode(),
        loadAccentId(),
      ]);
      if (!mounted) return;
      setTodos(storedTodos);
      if (storedTheme) {
        setThemeMode(storedTheme);
      }
      if (storedAccent) {
        setAccentId(storedAccent);
      }
      setIsLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isLoading) {
      saveTodos(todos);
    }
  }, [todos, isLoading]);

  const toggleTheme = () => {
    const next: ThemeMode = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(next);
    saveThemeMode(next);
  };

  const handleSelectAccent = (nextAccent: string) => {
    setAccentId(nextAccent);
    saveAccentId(nextAccent);
  };

  const handleOpenAdd = () => {
    setEditingTodo(null);
    setModalVisible(true);
  };

  const handleOpenEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setModalVisible(true);
  };

  const handleSaveTodo = (draft: TodoDraft) => {
    const timestamp = Date.now();
    if (editingTodo) {
      setTodos(prev =>
        prev.map(item =>
          item.id === editingTodo.id
            ? {
                ...item,
                ...draft,
                updatedAt: timestamp,
              }
            : item,
        ),
      );
    } else {
      const newTodo: Todo = {
        id: `${timestamp}-${Math.random().toString(36).slice(2, 8)}`,
        title: draft.title,
        notes: draft.notes,
        category: draft.category,
        priority: draft.priority,
        completed: false,
        createdAt: timestamp,
        updatedAt: timestamp,
      };
      setTodos(prev => [newTodo, ...prev]);
    }
    setModalVisible(false);
    setEditingTodo(null);
  };

  const handleToggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, completed: !item.completed, updatedAt: Date.now() }
          : item,
      ),
    );
  };

  const handleDeleteTodo = (id: string) => {
    setTodos(prev => prev.filter(item => item.id !== id));
  };

  const completedCount = useMemo(
    () => todos.filter(item => item.completed).length,
    [todos],
  );

  const activeCount = todos.length - completedCount;

  const handleClearCompleted = () => {
    if (completedCount === 0) return;
    if (Platform.OS === 'web') {
      setTodos(prev => prev.filter(item => !item.completed));
      return;
    }
    Alert.alert(
      'Clear completed tasks?',
      `This will remove ${completedCount} completed task${
        completedCount === 1 ? '' : 's'
      }.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => setTodos(prev => prev.filter(item => !item.completed)),
        },
      ],
    );
  };

  const filteredTodos = useMemo(() => {
    return todos.filter(item => {
      if (statusFilter === 'active' && item.completed) return false;
      if (statusFilter === 'completed' && !item.completed) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      return true;
    });
  }, [todos, statusFilter, categoryFilter]);

  const statusTabs: { key: FilterStatus; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: todos.length },
    { key: 'active', label: 'Active', count: activeCount },
    { key: 'completed', label: 'Done', count: completedCount },
  ];

  const renderHeader = () => (
    <View>
      <View style={styles.header}>
        <View>
          <Text style={[styles.dateText, { color: theme.textSecondary }]}>
            {formatToday()}
          </Text>
          <Text style={[styles.appTitle, { color: theme.textPrimary }]}>
            Modern Todo
          </Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            onPress={handleOpenAdd}
            accessibilityRole="button"
            accessibilityLabel="Add new task"
            style={[
              styles.addHeaderBtn,
              { backgroundColor: theme.accent },
            ]}
          >
            <AppIcon name="plus" size={16} color="#FFFFFF" />
            <Text style={styles.addHeaderLabel}>Add</Text>
          </Pressable>

          <Pressable
            onPress={() => {
              setSettingsSpin(prev => prev + 1);
              setSettingsVisible(true);
            }}
            accessibilityLabel="Open settings"
            style={[
              styles.themeBtn,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <AppIcon
              name="settings"
              size={18}
              color={theme.textPrimary}
              spinTrigger={settingsSpin}
            />
          </Pressable>

          <Pressable
            onPress={toggleTheme}
            accessibilityLabel="Toggle color theme"
            style={[
              styles.themeBtn,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <AppIcon
              name={themeMode === 'dark' ? 'sun' : 'moon'}
              size={20}
              color={theme.textPrimary}
            />
          </Pressable>
        </View>
      </View>

      <ProgressCard
        total={todos.length}
        completed={completedCount}
        theme={theme}
      />

      <View
        style={[
          styles.segmentContainer,
          { backgroundColor: theme.surfaceMuted },
        ]}
      >
        {statusTabs.map(tab => {
          const active = statusFilter === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => setStatusFilter(tab.key)}
              style={[
                styles.segmentTab,
                active && {
                  backgroundColor: theme.surface,
                  shadowColor: theme.shadow,
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.08,
                  shadowRadius: 4,
                  elevation: 2,
                },
              ]}
            >
              <Text
                style={[
                  styles.segmentLabel,
                  { color: active ? theme.textPrimary : theme.textSecondary },
                ]}
              >
                {tab.label}
              </Text>
              <View
                style={[
                  styles.segmentBadge,
                  {
                    backgroundColor: active ? theme.accentSoft : 'transparent',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.segmentCount,
                    { color: active ? theme.accent : theme.textMuted },
                  ]}
                >
                  {tab.count}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryScroll}
      >
        <Pressable
          onPress={() => setCategoryFilter('all')}
          style={[
            styles.categoryChip,
            {
              backgroundColor:
                categoryFilter === 'all' ? theme.accent : theme.surface,
              borderColor:
                categoryFilter === 'all' ? theme.accent : theme.border,
            },
          ]}
        >
          <Text
            style={[
              styles.categoryChipText,
              {
                color:
                  categoryFilter === 'all' ? '#FFFFFF' : theme.textSecondary,
              },
            ]}
          >
            All Categories
          </Text>
        </Pressable>

        {CATEGORIES.map(cat => {
          const meta = CATEGORY_META[cat];
          const selected = categoryFilter === cat;
          return (
            <Pressable
              key={cat}
              onPress={() => setCategoryFilter(cat)}
              style={[
                styles.categoryChip,
                {
                  backgroundColor: selected ? theme.accent : theme.surface,
                  borderColor: selected ? theme.accent : theme.border,
                },
              ]}
            >
              <AppIcon
                name={meta.icon}
                size={13}
                color={selected ? '#FFFFFF' : meta.color}
              />
              <Text
                style={[
                  styles.categoryChipText,
                  { color: selected ? '#FFFFFF' : theme.textSecondary },
                ]}
              >
                {meta.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.listHeaderRow}>
        <Text style={[styles.listTitle, { color: theme.textPrimary }]}>
          Tasks ({filteredTodos.length})
        </Text>
        {completedCount > 0 ? (
          <Pressable onPress={handleClearCompleted} hitSlop={8}>
            <Text style={[styles.clearText, { color: theme.danger }]}>
              Clear completed
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      <StatusBar
        barStyle={themeMode === 'dark' ? 'light-content' : 'dark-content'}
      />

      {activeTab === 'fitness' ? (
        <FitnessModal theme={theme} />
      ) : activeTab === 'ai' ? (
        <AIChatModal
          theme={theme}
          totalTasks={todos.length}
          completedTasks={completedCount}
        />
      ) : activeTab === 'profile' ? (
        <ProfileModal
          theme={theme}
          totalTasks={todos.length}
          completedTasks={completedCount}
          onOpenSettings={() => setSettingsVisible(true)}
        />
      ) : isLoading ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={theme.accent} />
        </View>
      ) : (
        <FlatList
          data={filteredTodos}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TodoItemCard
              todo={item}
              theme={theme}
              onToggle={handleToggleTodo}
              onEdit={handleOpenEdit}
              onDelete={handleDeleteTodo}
            />
          )}
          ListHeaderComponent={renderHeader()}
          ListEmptyComponent={
            <EmptyState
              hasSearch={categoryFilter !== 'all'}
              filter={statusFilter}
              theme={theme}
            />
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      )}

      {bottomBarVisible ? (
        <View
          style={[
            styles.bottomBar,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
              shadowColor: theme.shadow,
            },
          ]}
        >
          <Pressable
            onPress={() => {
              setActiveTab('tasks');
              setStatusFilter('all');
              setCategoryFilter('all');
            }}
            accessibilityRole="button"
            accessibilityLabel="All tasks"
            style={styles.barOption}
          >
            <AppIcon
              name="done"
              size={18}
              color={
                activeTab === 'tasks' && statusFilter === 'all'
                  ? theme.accent
                  : theme.textMuted
              }
            />
            <Text
              style={[
                styles.barOptionText,
                {
                  color:
                    activeTab === 'tasks' && statusFilter === 'all'
                      ? theme.accent
                      : theme.textMuted,
                },
              ]}
            >
              Home
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('fitness')}
            accessibilityRole="button"
            accessibilityLabel="Open fitness"
            style={styles.barOption}
          >
            <AppIcon
              name="health"
              size={18}
              color={activeTab === 'fitness' ? theme.accent : theme.textMuted}
            />
            <Text
              style={[
                styles.barOptionText,
                {
                  color:
                    activeTab === 'fitness' ? theme.accent : theme.textMuted,
                },
              ]}
            >
              Fitness
            </Text>
          </Pressable>

          <Pressable
            onPress={handleOpenAdd}
            accessibilityRole="button"
            accessibilityLabel="Add new task"
            style={[
              styles.barCenterCircle,
              {
                backgroundColor: theme.accent,
                borderColor: theme.background,
                shadowColor: theme.accent,
              },
            ]}
          >
            <AppIcon name="plus" size={24} color="#FFFFFF" />
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('ai')}
            accessibilityRole="button"
            accessibilityLabel="Open AI Chat"
            style={styles.barOption}
          >
            <AppIcon
              name="sparkles"
              size={18}
              color={activeTab === 'ai' ? theme.accent : theme.textMuted}
            />
            <Text
              style={[
                styles.barOptionText,
                {
                  color: activeTab === 'ai' ? theme.accent : theme.textMuted,
                },
              ]}
            >
              AI Chat
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('profile')}
            accessibilityRole="button"
            accessibilityLabel="Open profile"
            style={styles.barOption}
          >
            <AppIcon
              name="person"
              size={18}
              color={activeTab === 'profile' ? theme.accent : theme.textMuted}
            />
            <Text
              style={[
                styles.barOptionText,
                {
                  color:
                    activeTab === 'profile' ? theme.accent : theme.textMuted,
                },
              ]}
            >
              Profile
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setBottomBarVisible(false)}
            accessibilityRole="button"
            accessibilityLabel="Hide bottom bar"
            hitSlop={10}
            style={[
              styles.barCloseInline,
              { backgroundColor: theme.surfaceMuted },
            ]}
          >
            <AppIcon name="close" size={12} color={theme.textMuted} />
          </Pressable>
        </View>
      ) : (
        <Pressable
          onPress={() => setBottomBarVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="Show bottom bar"
          style={[
            styles.barShowPill,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
              shadowColor: theme.shadow,
            },
          ]}
        >
          <AppIcon name="arrowUp" size={16} color={theme.accent} />
        </Pressable>
      )}

      <TodoModal
        visible={modalVisible}
        editingTodo={editingTodo}
        theme={theme}
        onClose={() => {
          setModalVisible(false);
          setEditingTodo(null);
        }}
        onSave={handleSaveTodo}
      />

      <SettingsModal
        visible={settingsVisible}
        theme={theme}
        themeMode={themeMode}
        accentId={accentId}
        totalTasks={todos.length}
        completedTasks={completedCount}
        onToggleTheme={toggleTheme}
        onSelectAccent={handleSelectAccent}
        onClearCompleted={handleClearCompleted}
        onClose={() => setSettingsVisible(false)}
      />

    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <TodoHome />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 110,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 16,
  },
  dateText: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addHeaderBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  addHeaderLabel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  themeBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 46,
    gap: 8,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  segmentContainer: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
    marginBottom: 12,
  },
  segmentTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    borderRadius: 10,
  },
  segmentLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  segmentBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 999,
  },
  segmentCount: {
    fontSize: 11,
    fontWeight: '700',
  },
  categoryScroll: {
    gap: 8,
    paddingBottom: 16,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  categoryChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  listHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  clearText: {
    fontSize: 13,
    fontWeight: '600',
  },
  bottomBar: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 32,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 10,
  },
  barOption: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 2,
  },
  barOptionText: {
    fontSize: 11,
    fontWeight: '700',
  },
  barCenterCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 3,
    marginTop: -22,
    marginHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.32,
    shadowRadius: 10,
    elevation: 8,
  },
  barCloseInline: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  barShowPill: {
    position: 'absolute',
    left: 20,
    bottom: 22,
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 6,
  },
});
