import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import ToastContext from "../utils/ToastContext";

const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);
  const showToast = useCallback(
    (message) => setToast({ message, id: Date.now() }),
    [],
  );

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div
        role="status"
        className="pointer-events-none fixed inset-x-4 top-24 z-[60] flex justify-center"
      >
        <AnimatePresence mode="wait">
          {toast && (
            <motion.p
              key={toast.id}
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2.5 rounded-2xl bg-ink px-5 py-3 text-sm font-medium text-white shadow-lift"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-400" aria-hidden="true" />
              {toast.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export default ToastProvider;
