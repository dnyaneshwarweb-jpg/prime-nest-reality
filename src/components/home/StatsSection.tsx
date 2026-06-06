"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

import {
  Building2,
  Users,
  Landmark,
  Award,
} from "lucide-react";

export default function StatsSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const stats = [
    {
      value: 500,
      suffix: "+",
      label: "Properties Sold",
      icon: Building2,
    },
    {
      value: 1200,
      suffix: "+",
      label: "Happy Families",
      icon: Users,
    },
    {
      value: 50,
      suffix: "+",
      label: "Premium Projects",
      icon: Landmark,
    },
    {
      value: 15,
      suffix: "+",
      label: "Years Experience",
      icon: Award,
    },
  ];

  return (
    <section
      ref={ref}
      className="py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="uppercase tracking-[8px] text-blue-400 mb-4">
            Our Achievements
          </p>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Numbers That Reflect
            <br />
            Trust & Excellence
          </h2>

          <p className="max-w-2xl mx-auto text-gray-400 mt-6">
            Over the years we have helped families,
            investors and businesses discover exceptional
            real estate opportunities.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:-translate-y-2 transition-all duration-500"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />

                {/* Icon */}
                <div className="relative mb-6 w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Icon size={30} />
                </div>

                {/* Animated Number */}
                <h3 className="relative text-5xl font-bold mb-3">

                  {inView ? (
                    <CountUp
                      end={stat.value}
                      duration={2.5}
                      separator=","
                    />
                  ) : (
                    0
                  )}

                  {stat.suffix}

                </h3>

                {/* Label */}
                <p className="relative text-gray-400">
                  {stat.label}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}