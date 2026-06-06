"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">

      {/* Background Glow Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-[120px]" />

      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/20 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="uppercase tracking-[8px] text-blue-400 mb-6">
              Future Of Real Estate
            </p>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight">
              Luxury Living
              <br />
              Reimagined
            </h1>

            <p className="mt-8 text-lg text-gray-300 max-w-xl">
              Discover premium residences, investment opportunities,
              and future-ready living spaces designed for modern lifestyles.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <button className="bg-white text-black px-8 py-4 rounded-2xl font-semibold">
                Explore Projects
              </button>

              <button className="border border-white/20 px-8 py-4 rounded-2xl hover:bg-white/10">
                Book Site Visit
              </button>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">

              <div>
                <h3 className="text-3xl font-bold">500+</h3>
                <p className="text-gray-400 text-sm">
                  Properties
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">1200+</h3>
                <p className="text-gray-400 text-sm">
                  Clients
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">50+</h3>
                <p className="text-gray-400 text-sm">
                  Projects
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">15+</h3>
                <p className="text-gray-400 text-sm">
                  Years
                </p>
              </div>

            </div>

          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative hidden lg:block"
          >

            {/* Top Card */}
            <div className="absolute top-0 right-0 w-64 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">

              <p className="text-sm text-gray-400">
                Premium Villa
              </p>

              <h3 className="text-3xl font-bold mt-2">
                ₹2.5 Cr
              </h3>

              <p className="text-blue-400 mt-3">
                New Launch
              </p>

            </div>

            {/* Center Card */}
            <div className="mt-32 mx-auto w-80 rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8">

              <p className="text-blue-400 uppercase tracking-[4px] mb-3">
                Prime Nest Realty
              </p>

              <h3 className="text-3xl font-bold mb-4">
                Smart Living Spaces
              </h3>

              <p className="text-gray-300">
                Experience luxury residences designed for comfort,
                convenience and long-term investment growth.
              </p>

            </div>

            {/* Bottom Card */}
            <div className="absolute bottom-0 left-0 w-64 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">

              <p className="text-sm text-gray-400">
                Luxury Apartment
              </p>

              <h3 className="text-3xl font-bold mt-2">
                ₹1.2 Cr
              </h3>

              <p className="text-purple-400 mt-3">
                Ready Possession
              </p>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}