"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-28 right-6 z-[9998] group"
        >
          {/* Glow */}
          <div className="absolute inset-0 rounded-full bg-blue-500/30 blur-xl group-hover:bg-blue-500/50 transition" />

          {/* Button */}
          <div className="relative flex items-center justify-center w-14 h-14 rounded-full border border-white/10 bg-white/10 backdrop-blur-xl hover:scale-110 transition-all duration-300">

            <ChevronUp size={24} />

          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}