"use client";

import { motion } from "framer-motion";
import {
  Play,
  MapPin,
  Eye,
  ArrowRight,
} from "lucide-react";

const tours = [
  {
    title: "Skyline Residences",
    location: "Pune",
    status: "360° Tour Available",
    views: "2.4k Views",
  },
  {
    title: "Emerald Heights",
    location: "Mumbai",
    status: "New Experience",
    views: "1.8k Views",
  },
  {
    title: "Urban Vista",
    location: "Bangalore",
    status: "Most Viewed",
    views: "4.1k Views",
  },
];

export default function VirtualTour() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/4 top-20 w-72 h-72 bg-blue-500/10 blur-[120px]" />
        <div className="absolute right-1/4 bottom-20 w-72 h-72 bg-purple-500/10 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="uppercase tracking-[8px] text-blue-400 mb-4">
            Virtual Experience
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Explore Properties
            <br />
            Before You Visit
          </h2>

          <p className="max-w-2xl mx-auto text-gray-400 mt-6">
            Take immersive virtual tours and discover
            every detail of premium residences from anywhere.
          </p>

        </div>

        {/* Featured Tour */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl p-10 mb-12"
        >

          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-transparent to-purple-500/10" />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">

            {/* Left */}
            <div>

              <span className="inline-flex px-4 py-2 rounded-full border border-green-500/20 bg-green-500/10 text-green-400 text-sm mb-6">
                Featured Virtual Tour
              </span>

              <h3 className="text-4xl font-bold mb-4">
                Smart Living Spaces
              </h3>

              <p className="text-gray-400 mb-8">
                Experience a realistic walk-through of our
                flagship project featuring luxury interiors,
                premium amenities and future-ready design.
              </p>

              <button className="rounded-2xl bg-white text-black px-8 py-4 font-semibold flex items-center gap-2 hover:scale-105 transition">

                Start Virtual Tour

                <ArrowRight size={18} />

              </button>

            </div>

            {/* Right */}
            <div className="relative">

              <div className="h-[320px] rounded-[32px] border border-white/10 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-transparent flex items-center justify-center">

                <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/10">

                  <Play size={36} />

                </div>

              </div>

            </div>

          </div>

        </motion.div>

        {/* Tour Cards */}
        <div className="grid lg:grid-cols-3 gap-8">

          {tours.map((tour, index) => (

            <motion.div
              key={tour.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
              }}
              className="group rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden"
            >

              {/* Preview */}
              <div className="h-52 bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20 flex items-center justify-center">

                <Play
                  size={42}
                  className="group-hover:scale-110 transition"
                />

              </div>

              {/* Content */}
              <div className="p-8">

                <span className="inline-flex px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs mb-4">
                  {tour.status}
                </span>

                <h3 className="text-2xl font-bold mb-3">
                  {tour.title}
                </h3>

                <div className="flex items-center gap-2 text-gray-400 mb-3">
                  <MapPin size={16} />
                  {tour.location}
                </div>

                <div className="flex items-center gap-2 text-gray-400 mb-6">
                  <Eye size={16} />
                  {tour.views}
                </div>

                <button className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 hover:bg-white/10 transition">
                  Explore Tour
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}