"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Property Investor",
      text: "The entire experience was seamless. From property selection to final documentation, everything was handled professionally.",
    },
    {
      name: "Priya Patil",
      role: "Home Buyer",
      text: "We found our dream home through Prime Nest Realty. Their team guided us throughout the entire process.",
    },
    {
      name: "Amit Deshmukh",
      role: "Business Owner",
      text: "Excellent investment advice and premium property options. Highly recommended for serious investors.",
    },
  ];

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="uppercase tracking-[8px] text-blue-400 mb-4">
            Client Success Stories
          </p>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Trusted By Families
            <br />
            & Investors
          </h2>

          <p className="max-w-2xl mx-auto text-gray-400 mt-6">
            Discover why homeowners, investors, and businesses
            choose Prime Nest Realty for their real estate journey.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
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

              {/* Stars */}
              <div className="relative flex gap-1 mb-6">

                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}

              </div>

              {/* Review */}
              <p className="relative text-gray-300 leading-relaxed mb-8">
                "{testimonial.text}"
              </p>

              {/* User */}
              <div className="relative flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500/40 to-purple-500/40 flex items-center justify-center font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>

                <div>

                  <h3 className="font-bold text-lg">
                    {testimonial.name}
                  </h3>

                  <p className="text-gray-400 text-sm">
                    {testimonial.role}
                  </p>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}