"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

export default function ContactSection() {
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
            Contact Us
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Let's Find Your
            <br />
            Perfect Property
          </h2>

          <p className="max-w-2xl mx-auto text-gray-400 mt-6">
            Connect with our property advisors and discover
            investment opportunities tailored to your goals.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-xl p-8"
          >

            <h3 className="text-3xl font-bold mb-8">
              Request a Callback
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none focus:border-blue-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none focus:border-blue-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none focus:border-blue-500"
              />

              <select
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none"
              >
                <option>Property Interest</option>
                <option>Luxury Villa</option>
                <option>Apartment</option>
                <option>Commercial Space</option>
                <option>Investment Property</option>
              </select>

              <select
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none"
              >
                <option>Budget Range</option>
                <option>₹50L - ₹1Cr</option>
                <option>₹1Cr - ₹2Cr</option>
                <option>₹2Cr - ₹5Cr</option>
                <option>₹5Cr+</option>
              </select>

              <textarea
                rows={4}
                placeholder="Tell us about your requirements..."
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none resize-none focus:border-blue-500"
              />

              <button
                type="submit"
                className="w-full rounded-2xl bg-white text-black py-4 font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] transition"
              >
                Send Inquiry
                <Send size={18} />
              </button>

            </form>

          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-xl p-8"
          >

            <span className="inline-flex px-4 py-2 rounded-full border border-green-500/20 bg-green-500/10 text-green-400 text-sm mb-8">
              Available For Consultation
            </span>

            <h3 className="text-4xl font-bold mb-6">
              Speak With
              <br />
              Property Experts
            </h3>

            <p className="text-gray-400 mb-10">
              Our advisors help buyers, investors and
              businesses discover the right opportunities
              based on budget, goals and location preferences.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Phone />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Phone
                  </p>

                  <p className="font-semibold">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Mail />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Email
                  </p>

                  <p className="font-semibold">
                    info@primenestrealty.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                  <MapPin />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">
                    Office
                  </p>

                  <p className="font-semibold">
                    Pune, Maharashtra, India
                  </p>
                </div>
              </div>

            </div>

            {/* CTA Card */}
            <div className="mt-10 rounded-[28px] border border-white/10 bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-6">

              <h4 className="text-2xl font-bold mb-2">
                Schedule A Site Visit
              </h4>

              <p className="text-gray-400 mb-5">
                Experience premium projects in person with a guided tour.
              </p>

              <button className="rounded-2xl bg-white text-black px-6 py-3 font-semibold hover:scale-105 transition">
                Book Now
              </button>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}