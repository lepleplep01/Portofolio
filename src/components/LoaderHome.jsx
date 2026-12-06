import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import '../styles/LoaderHome.css';

const greetings = ['Halo', 'Hello', 'Bonjour', 'こんにちは'];

let hasShownIntroInSession = false;

function LoaderHome() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !hasShownIntroInSession && !shouldReduceMotion);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const wordTimer = setInterval(() => {
      setWordIndex((prev) => (prev < greetings.length - 1 ? prev + 1 : prev));
    }, 260);

    const exitTimer = setTimeout(() => {
      hasShownIntroInSession = true;
      setVisible(false);
    }, 1250);

    return () => {
      clearInterval(wordTimer);
      clearTimeout(exitTimer);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader-overlay"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          aria-hidden="true"
        >
          <div className="loader-inner">
            <div className="loader-greeting-wrap">
              <span className="loader-dot" />
              <motion.span
                key={wordIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.18 }}
                className="loader-word"
              >
                {greetings[wordIndex]}
              </motion.span>
            </div>
            <div className="loader-meta">
              <span>AHMAD FAHLEPI</span>
              <span>PORTFOLIO EDITION</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LoaderHome;
