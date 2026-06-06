"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

const projects = [
  {
    title: "Skyline Residences",
    location: "Pune",
    price: "₹1.25 Cr",
    status: "New Launch",
    roi: "12% ROI",
  },
  {
    title: "Emerald Heights",
    location: "Mumbai",
    price: "₹2.80 Cr",
    status: "Ready Possession",
    roi: "15% ROI",
  },
  {
    title: "Urban Vista",
    location: "Bangalore",
    price: "₹95 Lakh",
    status: "Pre Launch",
    roi: "18% ROI",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="py-32 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="uppercase tracking-[8px] text-blue-400 mb-4">
            Featured Projects
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Investment Opportunities
            <br />
            Built For The Future
          </h2>

          <p className="max-w-2xl mx-auto mt-6 text-gray-400">
            Explore carefully selected projects designed
            for luxury living and long-term growth.
          </p>

        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -10,
              }}
              className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl"
            >

              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />

              {/* Top Visual */}
              <div className="relative h-56 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-transparent">

                <div className="absolute top-5 left-5">

                  <span className="px-4 py-2 rounded-full bg-black/40 backdrop-blur-xl text-sm border border-white/10">
                    {project.status}
                  </span>

                </div>

                <div className="absolute top-5 right-5">

                  <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 text-sm">
                    <TrendingUp size={14} />
                    {project.roi}
                  </span>

                </div>

              </div>

              {/* Content */}
              <div className="p-8">

                <h3 className="text-3xl font-bold mb-4">
                  {project.title}
                </h3>

                <div className="flex items-center gap-2 text-gray-400 mb-6">

                  <MapPin size={16} />

                  <span>
                    {project.location}
                  </span>

                </div>

                <div className="flex items-center justify-between mb-8">

                  <div>

                    <p className="text-sm text-gray-500">
                      Starting From
                    </p>

                    <h4 className="text-3xl font-bold">
                      {project.price}
                    </h4>

                  </div>

                </div>

                <button className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 flex items-center justify-center gap-2 hover:bg-white/10 transition">

                  View Details

                  <ArrowRight size={18} />

                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}