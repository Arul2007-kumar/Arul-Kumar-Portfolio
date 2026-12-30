import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 850);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080B0A]"
          aria-hidden="true"
        >
          <div className="relative flex h-24 w-24 items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-[#C6A66B]/30 border-t-[#C6A66B]"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2.5 rounded-full border border-[#527C69]/30 border-b-[#527C69]"
            />
            <span className="font-serif text-xl tracking-[0.2em] text-[#F5F2EA]">AK</span>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="mt-5 font-mono text-[11px] uppercase tracking-[0.32em] text-[#C6A66B]"
          >
            ARUL KUMAR • AI
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
