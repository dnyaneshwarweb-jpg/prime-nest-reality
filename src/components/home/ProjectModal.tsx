"use client";

import { X, MapPin, Calendar, ShieldCheck } from "lucide-react";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    title: string;
    location: string;
    price: string;
    status?: string;
  } | null;
}

export default function ProjectModal({
  isOpen,
  onClose,
  project,
}: ProjectModalProps) {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-md p-6">

      <div className="relative w-full max-w-4xl overflow-hidden rounded-[36px] border border-white/10 bg-[#0b1020]">

        {/* Top Gradient */}
        <div className="h-40 bg-gradient-to-r from-blue-500/30 via-purple-500/20 to-cyan-500/20" />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full bg-black/30 border border-white/10"
        >
          <X size={20} />
        </button>

        <div className="p-8 md:p-10">

          {/* Status */}
          <div className="inline-flex px-4 py-2 rounded-full bg-blue-500/20 text-blue-300 text-sm mb-5">
            Premium Project
          </div>

          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {project.title}
          </h2>

          {/* Location */}
          <div className="flex items-center gap-2 text-gray-400 mb-8">
            <MapPin size={18} />
            <span>{project.location}</span>
          </div>

          {/* Overview Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-gray-400 text-sm mb-2">
                Starting Price
              </p>

              <h3 className="text-2xl font-bold">
                {project.price}
              </h3>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-2 mb-2">
                <Calendar size={16} />
                <span className="text-sm text-gray-400">
                  Possession
                </span>
              </div>

              <h3 className="font-bold">
                Dec 2027
              </h3>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck size={16} />
                <span className="text-sm text-gray-400">
                  RERA Approved
                </span>
              </div>

              <h3 className="font-bold">
                P52100012345
              </h3>
            </div>

          </div>

          {/* Description */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 mb-8">

            <h3 className="text-xl font-bold mb-4">
              Project Overview
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Experience premium living with thoughtfully designed
              residences, world-class amenities, strategic location
              advantages, and strong long-term investment potential.
            </p>

          </div>

          {/* Amenities */}
          <div className="mb-10">

            <h3 className="text-xl font-bold mb-5">
              Premium Amenities
            </h3>

            <div className="grid md:grid-cols-2 gap-4">

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                ✓ Smart Security System
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                ✓ Club House
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                ✓ Swimming Pool
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                ✓ Premium Parking
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                ✓ Fitness Center
              </div>

              <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                ✓ Landscaped Gardens
              </div>

            </div>

          </div>

          {/* CTA */}
          <button className="w-full rounded-2xl bg-white text-black py-4 font-semibold text-lg hover:scale-[1.02] transition">
            Schedule Site Visit
          </button>

        </div>

      </div>

    </div>
  );
}