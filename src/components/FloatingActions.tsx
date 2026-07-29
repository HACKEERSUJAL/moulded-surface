import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

const whatsappUrl =
  "https://wa.me/918155050441?text=Hello%20Moulded%20Surface%2C%20I%20would%20like%20to%20discuss%20a%20project.";

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateVisibility = () => setShowScrollTop(window.scrollY > 450);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });

    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
            className="grid h-11 w-11 place-items-center rounded-full border border-zinc-700 bg-zinc-950 text-white shadow-xl transition-colors hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
            aria-label="Scroll to top"
            title="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Moulded Surface on WhatsApp"
        title="Chat on WhatsApp"
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                boxShadow: [
                  "0 10px 30px rgba(37, 211, 102, 0.28)",
                  "0 10px 30px rgba(37, 211, 102, 0.55)",
                  "0 10px 30px rgba(37, 211, 102, 0.28)",
                ],
              }
        }
        transition={{ duration: 1.35, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.94 }}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      >
        <FaWhatsapp size={30} aria-hidden="true" />
      </motion.a>
    </div>
  );
}
