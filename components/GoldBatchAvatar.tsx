"use client";

import { motion } from "framer-motion";

interface GoldBatchAvatarProps {
  x: number;
  y: number;
}

export const GoldBatchAvatar = ({ x, y }: GoldBatchAvatarProps) => {
  return (
    <motion.div
      animate={{ x, y }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 15,
        mass: 0.8,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
    >
      <div className="relative">
        {/* The Golden Glow */}
        <div className="absolute inset-0 bg-gold-500 blur-md opacity-40 rounded-full animate-pulse" />

        {/* The Cargo / Gold Bar */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-10 h-10 bg-gradient-to-br from-gold-500 to-gold-700 rounded-lg flex items-center justify-center shadow-xl border border-white/20 transform rotate-12"
        >
          <span className="text-xl">💰</span>
        </motion.div>

        {/* Shadow */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/30 blur-sm rounded-full" />
      </div>
    </motion.div>
  );
};
