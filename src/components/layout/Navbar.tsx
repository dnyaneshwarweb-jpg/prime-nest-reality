"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-5">

        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl">

          <div className="flex items-center justify-between px-6 py-4">

            {/* Logo */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold">
                Prime Nest Realty
              </h2>

              <p className="text-xs text-gray-400">
                Building Tomorrow's Lifestyle Today
              </p>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">

              <a
                href="#"
                className="text-gray-300 hover:text-white transition"
              >
                Home
              </a>

              <a
                href="#"
                className="text-gray-300 hover:text-white transition"
              >
                Projects
              </a>

              <a
                href="#"
                className="text-gray-300 hover:text-white transition"
              >
                Locations
              </a>

              <a
                href="#"
                className="text-gray-300 hover:text-white transition"
              >
                Contact
              </a>

            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">

              <button className="hidden md:block rounded-2xl bg-white text-black px-6 py-3 font-semibold hover:scale-105 transition">
                Book Site Visit
              </button>

              <button
                className="md:hidden"
                onClick={() => setOpen(!open)}
              >
                {open ? <X size={28} /> : <Menu size={28} />}
              </button>

            </div>

          </div>

          {/* Mobile Menu */}
          {open && (
  <div className="md:hidden border-t border-white/10 px-6 py-6">

    <div className="flex flex-col gap-5">

      <a href="#">Home</a>

      <a href="#">Projects</a>

      <a href="#">Locations</a>

      <a href="#">Contact</a>

      <button className="mt-2 rounded-2xl bg-white text-black py-3 font-semibold">
        Book Site Visit
      </button>

    </div>

  </div>
)}
</div>

      </nav>
    </header>
  );
}