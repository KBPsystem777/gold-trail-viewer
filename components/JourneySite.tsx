"use client";

import { ProvenanceStage } from "@/lib/types";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface JourneySiteProps {
  stage: ProvenanceStage;
  x: number;
  y: number;
  isUnlocked: boolean;
  isActive: boolean;
  onClick: () => void;
}

export const JourneySite = ({
  stage,
  x,
  y,
  isUnlocked,
  isActive,
  onClick,
}: JourneySiteProps) => {
  return (
    <motion.div
      style={{ left: x, top: y }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: 1,
        transition: { delay: 0.5 },
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
    >
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className={`
          w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg relative
          ${isActive ? "bg-gold-500 ring-4 ring-gold-500/30" : "bg-ledger-bg/80 backdrop-blur-sm border-2 border-white/10"}
          ${isUnlocked ? "grayscale-0" : "grayscale opacity-50"}
          transition-all duration-300
        `}
      >
        {stage.icon}

        {isUnlocked && !isActive && (
          <div className="absolute -top-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5">
            <CheckCircle2 size={12} />
          </div>
        )}

        {isActive && (
          <motion.div
            layoutId="active-glow"
            className="absolute inset-0 rounded-2xl bg-gold-500 blur-xl opacity-20 -z-10"
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        )}
      </motion.button>

      <div
        className={`mt-2 text-[10px] font-bold uppercase tracking-widest text-white whitespace-nowrap drop-shadow-md transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-40"}`}
      >
        {stage.title}
      </div>
    </motion.div>
  );
};
