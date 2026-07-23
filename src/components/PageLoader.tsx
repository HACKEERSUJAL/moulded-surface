import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function PageLoader() {
  const location = useLocation();

  return <LoaderCycle key={location.key} />;
}

function LoaderCycle() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.scrollTo({ top: 0, behavior: "auto" });

    const timer = window.setTimeout(
      () => setVisible(false),
      reduceMotion ? 150 : 700,
    );

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (!visible) document.body.style.overflow = "";
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-zinc-950 text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.1 : 0.35 }}
          role="status"
          aria-live="polite"
          aria-label="Loading Moulded Surface"
        >
          <div className="flex flex-col items-center px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="grid h-20 w-20 place-items-center overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl"
            >
              <img
                src="/images/logo-original.jpg"
                alt=""
                className="h-full w-full object-cover"
              />
            </motion.div>
            <p className="mt-5 font-display text-2xl font-semibold tracking-wide">
              Moulded Surface
            </p>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">
              Formed for excellence
            </p>
            <div className="mt-6 h-0.5 w-32 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-brand-500"
              initial={{ x: reduceMotion ? 0 : "-100%" }}
              animate={{ x: reduceMotion ? 0 : "100%" }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
            <span className="sr-only">Loading...</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
