"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.8,
            },
          }}
        >
          {/* Background Glow */}
          <div className="absolute w-96 h-96 rounded-full bg-blue-500/20 blur-[140px]" />

          <div className="absolute w-72 h-72 rounded-full bg-purple-500/20 blur-[120px]" />

          <div className="relative text-center">

            {/* Brand */}
            <motion.h1
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              className="text-5xl md:text-7xl font-bold"
            >
              Prime Nest Realty
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.5,
                duration: 0.8,
              }}
              className="mt-6 text-gray-400 tracking-[4px] uppercase text-sm md:text-base"
            >
              Building Tomorrow's Lifestyle Today
            </motion.p>

            {/* Loading Bar */}
            <div className="w-64 h-[3px] bg-white/10 rounded-full overflow-hidden mx-auto mt-12">

              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: "100%",
                }}
                transition={{
                  duration: 2,
                  ease: "easeInOut",
                }}
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
              />

            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}