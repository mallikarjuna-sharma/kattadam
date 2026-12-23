"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { KD360_WHATSAPP_HREF } from "@/lib/kd360-contact";

/** Floating WhatsApp button, stacked above the chat and call buttons on the right. */
export default function WhatsAppFloatingButton() {
  const path = usePathname();
  const [isHovered, setIsHovered] = useState(false);

  if (path?.startsWith("/admin")) return null;

  return (
    <a
      href={KD360_WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed bottom-[10.25rem] right-4 md:right-6 z-[94] flex h-14 w-14 items-center justify-center rounded-full bg-primary hover:bg-[#5ee06a] text-foreground shadow-xl shadow-primary/30 transition-all duration-300 hover:scale-105"
      aria-label="Chat with Kattadam on WhatsApp"
    >
      <WhatsAppIcon className="h-6 w-6" />

      {/* Tooltip */}
      <div
        className={`absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl bg-[#0d1810]/95 border border-primary/30 px-3.5 py-1.5 text-xs font-extrabold text-primary shadow-2xl backdrop-blur-md transition-all duration-300 ${
          isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none"
        }`}
      >
        WhatsApp Us
        <div className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-[#0d1810] border-r border-t border-primary/30"></div>
      </div>
    </a>
  );
}
