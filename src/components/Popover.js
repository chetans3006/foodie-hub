import { AnimatePresence, motion } from "framer-motion";

const Popover = ({ isOpen, className = "", children }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.16 }}
        className={`absolute z-50 rounded-2xl border border-ink/10 bg-white shadow-lift ${className}`}
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

export default Popover;
