"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const whatsappNumber = "919876543210";

  const message =
    "Hello Prime Nest Realty, I would like to know more about your properties.";

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9999] group"
      aria-label="Chat on WhatsApp"
    >
      {/* Glow Ring */}
      <div className="absolute inset-0 rounded-full bg-green-500/30 blur-xl animate-pulse" />

      {/* Button */}
      <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-green-500 shadow-2xl transition-all duration-300 group-hover:scale-110">

        <MessageCircle
          size={30}
          className="text-white"
        />

      </div>

      {/* Tooltip */}
      <div className="absolute right-20 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl border border-white/10 bg-black/80 px-4 py-2 text-sm opacity-0 backdrop-blur-xl transition-all duration-300 group-hover:opacity-100">
        Chat With Us
      </div>

    </a>
  );
}