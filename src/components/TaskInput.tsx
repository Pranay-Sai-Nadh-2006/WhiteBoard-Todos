import type { FormEvent } from 'react';
import type { TaskCategory } from '../types/task';

interface TaskInputProps {
  value: string;
  category: TaskCategory;
  dueDate: string;
  onValueChange: (value: string) => void;
  onCategoryChange: (category: TaskCategory) => void;
  onDueDateChange: (date: string) => void;
  onSubmit: () => void;
}

const categories: TaskCategory[] = ['Study', 'Work', 'Personal'];

export function TaskInput({
  value,
  category,
  dueDate,
  onValueChange,
  onCategoryChange,
  onDueDateChange,
  onSubmit,
}: TaskInputProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-[1.35rem] border border-slate-200 bg-white/85 p-3 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10 sm:grid-cols-[1fr_auto_auto_auto]"
    >
      <label className="sr-only" htmlFor="task-title">
        New goal
      </label>
      <input
        id="task-title"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        placeholder="Write a goal with your marker..."
        className="min-h-11 rounded-2xl border border-transparent bg-slate-50 px-4 text-base font-medium text-slate-950 transition placeholder:text-slate-400 focus:border-blue-200 focus:bg-white dark:bg-slate-950/50 dark:text-slate-50 dark:placeholder:text-slate-500 dark:focus:border-white/20"
      />

      <label className="sr-only" htmlFor="task-category">
        Category
      </label>
      <select
        id="task-category"
        value={category}
        onChange={(event) => onCategoryChange(event.target.value as TaskCategory)}
        className="min-h-11 rounded-2xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-100"
      >
        {categories.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <label className="sr-only" htmlFor="task-due">
        Due date
      </label>
      <input
        id="task-due"
        type="date"
        value={dueDate}
        onChange={(event) => onDueDateChange(event.target.value)}
        className="min-h-11 rounded-2xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-100"
      />

      <button
        type="submit"
        className="min-h-11 rounded-2xl bg-slate-950 px-5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
      >
        Add
      </button>
    </form>
  );
}
