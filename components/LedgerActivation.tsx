"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Transaction } from "@/lib/types";
import { Lock, Cpu, Database, CheckCircle2 } from "lucide-react";

interface LedgerActivationProps {
  transaction: Transaction;
  onComplete: () => void;
}

export const LedgerActivation = ({
  transaction,
  onComplete,
}: LedgerActivationProps) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 800);
    const timer2 = setTimeout(() => setStep(2), 1600);
    const timer3 = setTimeout(() => setStep(3), 2400);
    const timer4 = setTimeout(onComplete, 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-ledger-bg flex flex-col items-center justify-center p-6 text-white overflow-hidden">
      {/* Background Grid Particles (Simulated) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 20 }}
        className="w-full max-w-xs bg-white rounded-2xl p-6 text-gray-900 shadow-2xl z-10"
      >
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold text-gray-400">
            BATCH ANCHORING
          </span>
          <Lock size={16} className="text-gold-500" />
        </div>
        <h2 className="text-xl font-black">{transaction.batchId}</h2>
        <div className="mt-2 text-sm text-gray-500">
          {transaction.origin} → {transaction.destination}
        </div>
      </motion.div>

      <div className="mt-12 w-full max-w-xs space-y-6 relative h-48">
        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="flex items-center gap-4 bg-white/10 p-3 rounded-xl border border-white/10"
            >
              <div className="p-2 bg-ledger-accent/20 rounded-lg text-ledger-accent">
                <Cpu size={20} />
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold opacity-50">
                  INITIALIZING HASH
                </div>
                <div className="text-sm font-mono truncate">
                  0x{Math.random().toString(16).substring(2, 10)}...
                </div>
              </div>
              <CheckCircle2 size={16} className="text-emerald-400" />
            </motion.div>
          )}

          {step >= 2 && (
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="flex items-center gap-4 bg-white/10 p-3 rounded-xl border border-white/10"
            >
              <div className="p-2 bg-ledger-accent/20 rounded-lg text-ledger-accent">
                <Database size={20} />
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold opacity-50">
                  FORMING BLOCK
                </div>
                <div className="h-1.5 w-full bg-white/20 rounded-full mt-1 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-ledger-accent"
                  />
                </div>
              </div>
              <CheckCircle2 size={16} className="text-emerald-400" />
            </motion.div>
          )}

          {step >= 3 && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center pt-4"
            >
              <div className="inline-flex items-center gap-2 text-emerald-400 font-bold tracking-widest text-xs uppercase">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <CheckCircle2 size={24} />
                </motion.div>
                Anchored to Ledger
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="fixed bottom-12 text-center w-full">
        <p className="text-white/40 text-[10px] font-mono tracking-widest uppercase mb-1">
          BSP Provenance System v1.0
        </p>
        <div className="flex justify-center gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
              className="w-1.5 h-1.5 bg-ledger-accent rounded-full"
            />
          ))}
        </div>
      </div>
    </div>
  );
};
