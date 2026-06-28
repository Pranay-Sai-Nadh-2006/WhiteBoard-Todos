import { AnimatePresence, motion } from 'framer-motion';

interface HeaderProps {
  remainingCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onExport: () => void;
}

export function Header({ remainingCount, darkMode, onToggleDarkMode, onExport }: HeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
          WhiteBoard Todos
        </p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-normal text-slate-950 dark:text-slate-50 sm:text-4xl">
          Goals on the board
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <AnimatePresence mode="popLayout">
          <motion.p
            key={remainingCount}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
            aria-live="polite"
          >
            {remainingCount} {remainingCount === 1 ? 'Goal' : 'Goals'} Remaining
          </motion.p>
        </AnimatePresence>

        <button
          type="button"
          onClick={onToggleDarkMode}
          className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
          aria-label={darkMode ? 'Switch to whiteboard theme' : 'Switch to blackboard theme'}
          title={darkMode ? 'Whiteboard' : 'Blackboard'}
        >
          {darkMode ? '☀' : '◐'}
        </button>

        <button
          type="button"
          onClick={onExport}
          className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 dark:border-white/10 dark:bg-white/10 dark:text-slate-100"
          aria-label="Export tasks as JSON"
          title="Export"
        >
          ⇩
        </button>
      </div>
    </header>
  );
}
