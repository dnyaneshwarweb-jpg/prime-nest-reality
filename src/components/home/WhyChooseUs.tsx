"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  TrendingUp,
  Building2,
  Landmark,
  Award,
  Users,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Verified Properties",
    description:
      "Every property is thoroughly verified for legal compliance and transparency.",
  },
  {
    icon: TrendingUp,
    title: "High ROI Opportunities",
    description:
      "Carefully selected projects with strong appreciation and rental potential.",
  },
  {
    icon: Building2,
    title: "Premium Developments",
    description:
      "Luxury residences and commercial spaces built for future lifestyles.",
  },
  {
    icon: Landmark,
    title: "Prime Locations",
    description:
      "Strategic locations offering excellent connectivity and long-term value.",
  },
  {
    icon: Award,
    title: "Industry Expertise",
    description:
      "Years of market experience helping buyers and investors make smart decisions.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description:
      "Personalized guidance from property selection to final possession.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">

        <div className="absolute left-1/4 top-20 w-80 h-80 bg-blue-500/10 blur-[140px]" />

        <div className="absolute right-1/4 bottom-20 w-80 h-80 bg-purple-500/10 blur-[140px]" />

      </div>

      <div className="max-w-7xl mx-auto relative">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="uppercase tracking-[8px] text-blue-400 mb-4">
            Why Choose Us
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Trusted Expertise
            <br />
            Exceptional Results
          </h2>

          <p className="max-w-2xl mx-auto text-gray-400 mt-6">
            We combine market expertise, premium developments,
            and personalized service to help clients achieve
            their real estate goals confidently.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -10,
                }}
                className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8"
              >

                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10" />

                <div className="relative">

                  <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center mb-6">

                    <Icon size={30} />

                  </div>

                  <h3 className="text-2xl font-bold mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* Trust Metrics */}
        <div className="mt-20 rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl p-10">

          <div className="grid md:grid-cols-4 gap-8 text-center">

            <div>
              <h3 className="text-4xl font-bold text-blue-400">
                1200+
              </h3>

              <p className="text-gray-400 mt-2">
                Happy Families
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-blue-400">
                500+
              </h3>

              <p className="text-gray-400 mt-2">
                Properties Sold
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-blue-400">
                50+
              </h3>

              <p className="text-gray-400 mt-2">
                Premium Projects
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-blue-400">
                15+
              </h3>

              <p className="text-gray-400 mt-2">
                Years Experience
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}