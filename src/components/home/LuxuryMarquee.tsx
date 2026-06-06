"use client";

import { motion } from "framer-motion";

const items = [
  "Luxury Villas",
  "Smart Homes",
  "Premium Apartments",
  "Commercial Spaces",
  "Investment Opportunities",
  "Future Ready Living",
  "Prime Locations",
  "High ROI Projects",
];

export default function LuxuryMarquee() {
  return (
    <section className="relative py-8 overflow-hidden border-y border-white/10 bg-white/[0.02]">

      {/* Top Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/4 top-0 w-64 h-64 bg-blue-500/10 blur-[100px]" />
        <div className="absolute right-1/4 bottom-0 w-64 h-64 bg-purple-500/10 blur-[100px]" />
      </div>

      <motion.div
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex whitespace-nowrap"
      >
        {[...items, ...items, ...items].map((item, index) => (
          <div
            key={index}
            className="flex items-center"
          >
            <span className="mx-8 text-lg md:text-xl font-semibold text-white/90 tracking-wide">
              {item}
            </span>

            <span className="text-blue-400 text-xl">
              ✦
            </span>
          </div>
        ))}
      </motion.div>

    </section>
  );
}