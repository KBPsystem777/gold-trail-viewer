"use client";

import { motion } from "framer-motion";
import { Loader2, ShieldCheck } from "lucide-react";

interface LoadingOverlayProps {
  message?: string;
}

export const LoadingOverlay = ({
  message = "Authenticating with AuroSoft Secure Ledger...",
}: LoadingOverlayProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gray-900/90 backdrop-blur-xl"
    >
      <div className="relative flex flex-col items-center">
        {/* Decorative background elements */}
        <div className="absolute -top-24 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl animate-pulse" />

        {/* Main Hexagon Loader Container */}
        <div className="relative mb-8 pt-4 pb-4 px-4 border-2 border-gold-500/20 rounded-full">
          <div className="absolute inset-0 animate-ping border border-gold-400/30 rounded-full" />
          <Loader2
            size={120}
            className="text-gold-500 animate-spin"
            strokeWidth={0.5}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <ShieldCheck size={48} className="text-gold-400" />
          </div>
        </div>

        {/* Text Area */}
        <div className="text-center space-y-2 max-w-xs transition-all">
          <h2 className="text-2xl font-black text-white tracking-tight uppercase italic">
            {message}
          </h2>
          <div className="flex items-center justify-center gap-1.5">
            <span className="h-1 w-1 bg-gold-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
            <span className="h-1 w-1 bg-gold-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
            <span className="h-1 w-1 bg-gold-500 rounded-full animate-bounce" />
          </div>
          <p className="text-xs text-gray-400 font-mono mt-4 uppercase tracking-[0.2em]">
            Syncing Block #742-GOLD-2026
          </p>
        </div>
      </div>
    </motion.div>
  );
};
