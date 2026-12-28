import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode, Todo } from '../types/todo';

const TODOS_STORAGE_KEY = '@moderntodo_list/todos_v1';
const THEME_STORAGE_KEY = '@moderntodo_list/theme_v1';

const now = Date.now();

export const INITIAL_TODOS: Todo[] = [
  {
    id: 'starter-1',
    title: 'Welcome to Modern Todo List',
    notes: 'Tap the circle to complete a task, or tap the pencil icon to edit.',
    category: 'personal',
    priority: 'medium',
    completed: false,
    createdAt: now - 3600 * 1000 * 3,
    updatedAt: now - 3600 * 1000 * 3,
  },
  {
    id: 'starter-2',
    title: 'Plan priorities for today',
    notes: 'Focus on the top 3 high-impact tasks first.',
    category: 'work',
    priority: 'high',
    completed: false,
    createdAt: now - 3600 * 1000 * 2,
    updatedAt: now - 3600 * 1000 * 2,
  },
  {
    id: 'starter-3',
    title: 'Go for a 20-minute walk',
    category: 'health',
    priority: 'low',
    completed: true,
    createdAt: now - 3600 * 1000,
    updatedAt: now - 1800 * 1000,
  },
];

export async function loadTodos(): Promise<Todo[]> {
  try {
    const raw = await AsyncStorage.getItem(TODOS_STORAGE_KEY);
    if (!raw) {
      return INITIAL_TODOS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_TODOS;
  } catch {
    return INITIAL_TODOS;
  }
}

export async function saveTodos(todos: Todo[]): Promise<void> {
  try {
    await AsyncStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // Ignore storage write errors so UI stays responsive.
  }
}

export async function loadThemeMode(): Promise<ThemeMode | null> {
  try {
    const value = await AsyncStorage.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export async function saveThemeMode(mode: ThemeMode): Promise<void> {
  try {
    await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Ignore storage write errors so UI stays responsive.
  }
}

const ACCENT_STORAGE_KEY = '@moderntodo_list/accent_v1';

export async function loadAccentId(): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(ACCENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

export async function saveAccentId(accentId: string): Promise<void> {
  try {
    await AsyncStorage.setItem(ACCENT_STORAGE_KEY, accentId);
  } catch {
    // Ignore storage write errors so UI stays responsive.
  }
}
