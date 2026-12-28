export type Priority = 'low' | 'medium' | 'high';

export type Category = 'personal' | 'work' | 'health' | 'errands' | 'study';

export type FilterStatus = 'all' | 'active' | 'completed';

export type ThemeMode = 'light' | 'dark';

export interface Todo {
  id: string;
  title: string;
  notes?: string;
  category: Category;
  priority: Priority;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}
