import { useMemo, useState } from 'react';
import { AnimatePresence, Reorder, motion } from 'framer-motion';
import { EmptyState } from './EmptyState';
import { Header } from './Header';
import { TaskCard } from './TaskCard';
import { TaskInput } from './TaskInput';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Task, TaskCategory } from '../types/task';

const STORAGE_KEY = 'whiteboard-todos.tasks';
const THEME_KEY = 'whiteboard-todos.dark-mode';

const starterTasks: Task[] = [
  {
    id: crypto.randomUUID(),
    title: 'Complete CAD',
    category: 'Study',
    dueDate: '',
    pinned: true,
    createdAt: Date.now() - 4,
  },
  {
    id: crypto.randomUUID(),
    title: 'Learn DSA',
    category: 'Study',
    dueDate: '',
    pinned: false,
    createdAt: Date.now() - 3,
  },
  {
    id: crypto.randomUUID(),
    title: 'Build Portfolio',
    category: 'Work',
    dueDate: '',
    pinned: false,
    createdAt: Date.now() - 2,
  },
  {
    id: crypto.randomUUID(),
    title: 'Practice Aptitude',
    category: 'Personal',
    dueDate: '',
    pinned: false,
    createdAt: Date.now() - 1,
  },
];

export function Whiteboard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEY, starterTasks);
  const [darkMode, setDarkMode] = useLocalStorage(THEME_KEY, false);
  const [newTask, setNewTask] = useState('');
  const [category, setCategory] = useState<TaskCategory>('Study');
  const [dueDate, setDueDate] = useState('');
  const [search, setSearch] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);

  const orderedTasks = useMemo(
    () => [...tasks].sort((a, b) => Number(b.pinned) - Number(a.pinned) || a.createdAt - b.createdAt),
    [tasks],
  );

  const visibleTasks = orderedTasks.filter((task) => task.title.toLowerCase().includes(search.trim().toLowerCase()));

  const addTask = () => {
    const title = newTask.trim();
    if (!title) return;

    setTasks((current) => [
      {
        id: crypto.randomUUID(),
        title,
        category,
        dueDate,
        pinned: false,
        createdAt: Date.now(),
      },
      ...current,
    ]);
    setNewTask('');
    setDueDate('');
  };

  const eraseTask = (taskId: string) => {
    setTasks((current) => {
      const nextTasks = current.filter((task) => task.id !== taskId);
      if (current.length > 0 && nextTasks.length === 0) {
        setShowConfetti(true);
        window.setTimeout(() => setShowConfetti(false), 1800);
      }
      return nextTasks;
    });
  };

  const updateTask = (taskId: string, title: string) => {
    setTasks((current) => current.map((task) => (task.id === taskId ? { ...task, title } : task)));
  };

  const togglePin = (taskId: string) => {
    setTasks((current) => current.map((task) => (task.id === taskId ? { ...task, pinned: !task.pinned } : task)));
  };

  const reorderTasks = (nextVisibleTasks: Task[]) => {
    const hiddenTasks = tasks.filter((task) => !nextVisibleTasks.some((visibleTask) => visibleTask.id === task.id));
    setTasks([...nextVisibleTasks, ...hiddenTasks]);
  };

  const exportTasks = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'whiteboard-todos.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 px-4 py-5 text-slate-950 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-50 sm:px-6 lg:px-8">
        <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-6xl items-center">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className={`relative w-full overflow-hidden rounded-[2rem] p-4 shadow-board transition-colors duration-500 dark:shadow-chalkboard sm:p-6 lg:p-8 ${
              darkMode ? 'chalk-surface bg-slate-900' : 'board-surface bg-white'
            }`}
            aria-label="WhiteBoard Todos"
          >
            {showConfetti && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                {Array.from({ length: 34 }).map((_, index) => (
                  <motion.span
                    key={index}
                    initial={{ y: -30, x: `${Math.random() * 100}%`, rotate: 0, opacity: 0 }}
                    animate={{ y: '110vh', rotate: 360, opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.4 + Math.random() * 0.7, delay: Math.random() * 0.25 }}
                    className="absolute h-2.5 w-2.5 rounded-sm bg-blue-500"
                    style={{
                      backgroundColor: ['#2563eb', '#16a34a', '#f43f5e', '#f59e0b'][index % 4],
                    }}
                  />
                ))}
              </div>
            )}

            <div className="relative z-10 space-y-6">
              <Header
                remainingCount={tasks.length}
                darkMode={darkMode}
                onToggleDarkMode={() => setDarkMode((current) => !current)}
                onExport={exportTasks}
              />

              <TaskInput
                value={newTask}
                category={category}
                dueDate={dueDate}
                onValueChange={setNewTask}
                onCategoryChange={setCategory}
                onDueDateChange={setDueDate}
                onSubmit={addTask}
              />

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <label className="sr-only" htmlFor="search-tasks">
                  Search tasks
                </label>
                <input
                  id="search-tasks"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search the board..."
                  className="min-h-11 w-full rounded-2xl border border-slate-200 bg-white/80 px-4 text-sm font-semibold text-slate-700 shadow-sm transition placeholder:text-slate-400 dark:border-white/10 dark:bg-white/10 dark:text-slate-100 dark:placeholder:text-slate-500 sm:max-w-xs"
                />

                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400" aria-live="polite">
                  {search ? `${visibleTasks.length} matching` : 'Drag goals to reorder'}
                </p>
              </div>

              <div className="min-h-[22rem] rounded-[1.5rem] border border-slate-100/80 bg-white/45 p-2 dark:border-white/5 dark:bg-slate-950/20 sm:p-4">
                <AnimatePresence mode="wait">
                  {visibleTasks.length === 0 ? (
                    <EmptyState key="empty" />
                  ) : (
                    <Reorder.Group
                      key="tasks"
                      axis="y"
                      values={visibleTasks}
                      onReorder={reorderTasks}
                      className="space-y-3"
                      aria-label="Goals"
                    >
                      <AnimatePresence initial={false}>
                        {visibleTasks.map((task) => (
                          <Reorder.Item key={task.id} value={task} className="cursor-grab active:cursor-grabbing">
                            <TaskCard
                              task={task}
                              darkMode={darkMode}
                              onErase={eraseTask}
                              onUpdate={updateTask}
                              onTogglePin={togglePin}
                            />
                          </Reorder.Item>
                        ))}
                      </AnimatePresence>
                    </Reorder.Group>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </main>
  );
}
