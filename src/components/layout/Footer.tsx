"use client";

import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10">

      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-blue-300 mb-6">
              Trusted By 1200+ Families
            </div>

            <h2 className="text-3xl font-bold mb-4">
              Prime Nest Realty
            </h2>

            <p className="text-gray-400 leading-relaxed mb-8">
              Building Tomorrow's Lifestyle Today.
              Premium real estate solutions crafted for
              modern homeowners, investors, and businesses.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">

              <a
                href="#"
                className="group w-12 h-12 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:scale-110 transition-all duration-300"
              >
                <FaFacebookF
                  size={18}
                  className="group-hover:text-blue-400 transition"
                />
              </a>

              <a
                href="#"
                className="group w-12 h-12 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:scale-110 transition-all duration-300"
              >
                <FaInstagram
                  size={18}
                  className="group-hover:text-pink-400 transition"
                />
              </a>

              <a
                href="#"
                className="group w-12 h-12 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:scale-110 transition-all duration-300"
              >
                <FaLinkedinIn
                  size={18}
                  className="group-hover:text-cyan-400 transition"
                />
              </a>

              <a
                href="#"
                className="group w-12 h-12 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center hover:scale-110 transition-all duration-300"
              >
                <FaXTwitter
                  size={18}
                  className="group-hover:text-white transition"
                />
              </a>

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400">

              {["Home", "Projects", "About", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="flex items-center gap-2 hover:text-white transition"
                  >
                    {item}
                    <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Services */}
          <div>

            <h3 className="text-lg font-semibold mb-6">
              Services
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>Residential Properties</li>
              <li>Commercial Spaces</li>
              <li>Investment Advisory</li>
              <li>Luxury Villas</li>
              <li>Property Consultation</li>

            </ul>

          </div>

          {/* Contact Info */}
          <div>

            <h3 className="text-lg font-semibold mb-6">
              Contact Info
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-1" />
                <span className="text-gray-400">
                  +91 98765 43210
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-1" />
                <span className="text-gray-400">
                  info@primenestrealty.com
                </span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1" />
                <span className="text-gray-400">
                  Pune, Maharashtra, India
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-gray-500 text-sm">
            © 2026 Prime Nest Realty. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-500">

            <a
              href="#"
              className="hover:text-white transition"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="hover:text-white transition"
            >
              Crafted by @DnyanuX
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}