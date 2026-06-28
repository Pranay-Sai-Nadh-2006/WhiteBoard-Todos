export type TaskCategory = 'Study' | 'Work' | 'Personal';

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  dueDate: string;
  pinned: boolean;
  createdAt: number;
}
