import { motion } from 'framer-motion';

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      className="grid min-h-56 place-items-center px-4 text-center"
    >
      <p className="font-marker text-4xl font-semibold leading-tight text-slate-400 dark:text-slate-500 sm:text-5xl">
        Your whiteboard is empty. Start writing your goals.
      </p>
    </motion.div>
  );
}
