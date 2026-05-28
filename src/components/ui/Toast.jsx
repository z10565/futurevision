import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useAppStore from '../../store/useAppStore.js';
import { useTheme } from '../../hooks/useTheme.js';

export default function ToastContainer() {
  const { toasts, removeToast } = useAppStore();
  const t = useTheme();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`pointer-events-auto px-5 py-3 ${
              t.isYouth
                ? 'bg-youth-ink text-white comic-border font-body-md'
                : 'bg-[#0A0A0A] text-white text-[14px] font-open-sans'
            } max-w-xs cursor-pointer`}
            onClick={() => removeToast(toast.id)}
          >
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
