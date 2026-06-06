"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CursorGlow() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener(
      "mousemove",
      updateMousePosition
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        updateMousePosition
      );
    };
  }, []);

  return (
    <>
      {/* Blue Glow */}
      <motion.div
        animate={{
          x: position.x - 150,
          y: position.y - 150,
        }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 120,
        }}
        className="fixed top-0 left-0 w-[300px] h-[300px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none z-0"
      />

      {/* Purple Glow */}
      <motion.div
        animate={{
          x: position.x - 100,
          y: position.y - 100,
        }}
        transition={{
          type: "spring",
          damping: 35,
          stiffness: 100,
        }}
        className="fixed top-0 left-0 w-[200px] h-[200px] rounded-full bg-purple-500/10 blur-[100px] pointer-events-none z-0"
      />
    </>
  );
}