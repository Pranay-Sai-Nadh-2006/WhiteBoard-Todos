import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Task } from '../types/task';

interface TaskCardProps {
  task: Task;
  darkMode: boolean;
  onErase: (taskId: string) => void;
  onUpdate: (taskId: string, title: string) => void;
  onTogglePin: (taskId: string) => void;
}

const categoryStyles: Record<Task['category'], string> = {
  Study: 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-300/20 dark:bg-blue-300/10 dark:text-blue-100',
  Work: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-300/20 dark:bg-emerald-300/10 dark:text-emerald-100',
  Personal:
    'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-300/20 dark:bg-rose-300/10 dark:text-rose-100',
};

export function TaskCard({ task, darkMode, onErase, onUpdate, onTogglePin }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const [isErasing, setIsErasing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  useEffect(() => {
    setDraft(task.title);
  }, [task.title]);

  const saveEdit = () => {
    const nextTitle = draft.trim();
    if (nextTitle) onUpdate(task.id, nextTitle);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setDraft(task.title);
    setIsEditing(false);
  };

  const eraseTask = () => {
    setIsErasing(true);
    window.setTimeout(() => onErase(task.id), 680);
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 18, rotate: -0.4 }}
      animate={{ opacity: isErasing ? 0 : 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, y: -16, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      className="group relative list-none"
    >
      <div
        className={`relative overflow-hidden rounded-2xl px-3 py-4 transition ${
          isErasing ? 'pointer-events-none' : ''
        }`}
      >
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onTogglePin(task.id)}
            className={`grid h-8 w-8 place-items-center rounded-full transition hover:bg-slate-100 dark:hover:bg-white/10 ${
              task.pinned ? 'text-amber-500' : 'text-slate-300 dark:text-slate-600'
            }`}
            aria-label={task.pinned ? `Unpin ${task.title}` : `Pin ${task.title}`}
            title={task.pinned ? 'Unpin' : 'Pin'}
          >
            ★
          </button>

          <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${categoryStyles[task.category]}`}>
            {task.category}
          </span>

          {task.dueDate && (
            <span className="rounded-full border border-slate-200 bg-white/75 px-2.5 py-1 text-xs font-bold text-slate-500 dark:border-white/10 dark:bg-white/10 dark:text-slate-300">
              {new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          )}
        </div>

        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait">
              {isEditing ? (
                <motion.input
                  key="edit"
                  ref={inputRef}
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && (event.ctrlKey || !event.shiftKey)) saveEdit();
                    if (event.key === 'Escape') cancelEdit();
                  }}
                  onBlur={saveEdit}
                  className={`w-full rounded-xl border border-slate-200 bg-white/90 px-3 py-2 font-marker text-4xl font-bold leading-tight text-slate-950 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-50 sm:text-5xl ${
                    darkMode ? 'chalk-text' : 'marker-text'
                  }`}
                  aria-label={`Editing ${task.title}`}
                />
              ) : (
                <motion.button
                  key="read"
                  type="button"
                  onDoubleClick={() => setIsEditing(true)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') setIsEditing(true);
                  }}
                  className={`block w-full break-words text-left font-marker text-4xl font-bold leading-tight text-slate-950 transition hover:text-slate-700 dark:text-slate-50 dark:hover:text-slate-200 sm:text-5xl ${
                    darkMode ? 'chalk-text' : 'marker-text'
                  }`}
                  aria-label={`${task.title}. Press Enter or double click to edit.`}
                >
                  {task.title}
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={eraseTask}
            className="mt-2 grid h-10 w-10 shrink-0 place-items-center rounded-full text-slate-400 opacity-100 transition hover:-translate-y-0.5 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-500 dark:hover:bg-white/10 dark:hover:text-slate-50 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
            aria-label={`Erase ${task.title}`}
            title="Erase"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <path
                d="m4 15 8.8-8.8a2.2 2.2 0 0 1 3.1 0l3.9 3.9a2.2 2.2 0 0 1 0 3.1L13 20H6.8L4 17.2V15Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path d="m10 20 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {isErasing && (
          <motion.div
            initial={{ x: '-120%' }}
            animate={{ x: '120%' }}
            transition={{ duration: 0.68, ease: 'easeInOut' }}
            className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-transparent via-white to-transparent dark:via-slate-900"
          />
        )}
      </div>
    </motion.li>
  );
}
