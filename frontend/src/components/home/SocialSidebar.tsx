import React from "react";
import { motion } from "framer-motion";

interface SocialLink {
  name: string;
  url: string;
  color: string;
  hoverColor: string;
  icon: React.ReactNode;
}

const socialLinks: SocialLink[] = [
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@votre_compte", // ✅ Remplacer
    color: "text-white",
    hoverColor: "hover:bg-[#ff0050]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
      </svg>
    ),
  },
  {
    name: "X (Twitter)",
    url: "https://x.com/votre_compte", // ✅ Remplacer
    color: "text-white",
    hoverColor: "hover:bg-black",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: "Telegram",
    url: "https://t.me/votre_groupe", // ✅ Remplacer
    color: "text-white",
    hoverColor: "hover:bg-[#229ED9]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
  },
];

export function SocialSidebar() {
  return (
    <motion.div
      className="fixed left-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
    >
      {/* Ligne décorative en haut */}
      <motion.div
        className="w-px h-16 bg-gradient-to-b from-transparent to-white/30 mx-auto"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      />

      {socialLinks.map((social, index) => (
        <motion.a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            relative group flex items-center justify-center
            w-10 h-10 rounded-xl
            bg-white/10 backdrop-blur-md
            border border-white/20
            ${social.color} ${social.hoverColor}
            transition-all duration-300
            shadow-lg
          `}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
          whileHover={{ scale: 1.15, x: 4 }}
          whileTap={{ scale: 0.95 }}
          title={social.name}
        >
          {social.icon}

          {/* Tooltip */}
          <span
            className="
              absolute left-14 px-3 py-1.5
              bg-white/10 backdrop-blur-md
              border border-white/20
              text-white text-xs font-medium
              rounded-lg whitespace-nowrap
              pointer-events-none
              opacity-0 group-hover:opacity-100
              transition-opacity duration-200
              shadow-xl
            "
          >
            {social.name}
            <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-white/10 border-l border-b border-white/20 rotate-45" />
          </span>
        </motion.a>
      ))}

      {/* Ligne décorative en bas */}
      <motion.div
        className="w-px h-16 bg-gradient-to-b from-white/30 to-transparent mx-auto"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      />
    </motion.div>
  );
}