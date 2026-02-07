"use client";

import { ProvenanceStage } from "@/lib/types";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, MapPin, User, Hash, Clock, ShieldCheck } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";

interface MetadataDrawerProps {
  stage: ProvenanceStage | null;
  onClose: () => void;
}

export const MetadataDrawer = ({ stage, onClose }: MetadataDrawerProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!stage) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 z-[60] bg-white rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.2)] pb-safe"
      >
        {/* Drag Handle */}
        <div className="flex justify-center py-3">
          <div className="w-12 h-1.5 bg-gray-200 rounded-full" />
        </div>

        <div className="px-6 pb-8 max-w-md mx-auto">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gold-500/10 rounded-2xl flex items-center justify-center text-2xl">
                {stage.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  {stage.title}
                </h3>
                <div className="text-sm text-gray-500 flex items-center gap-1">
                  <Clock size={12} />{" "}
                  {format(new Date(stage.timestamp), "MMM d, HH:mm")}
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-gray-100 rounded-full text-gray-400 hover:text-gray-900 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed">
            {stage.description}
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-gold-500">
                <MapPin size={18} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Location
                </div>
                <div className="text-sm font-semibold text-gray-800">
                  {stage.location}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-gold-500">
                <User size={18} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Responsible Party
                </div>
                <div className="text-sm font-semibold text-gray-800">
                  {stage.responsibleParty}
                </div>
              </div>
            </div>

            <div className="p-4 bg-ledger-bg rounded-2xl border border-white/10 overflow-hidden relative">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2 text-indigo-300">
                  <ShieldCheck size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    Anchored Hash
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(stage.hashReference)}
                  className="text-white/40 hover:text-white transition-colors"
                >
                  {copied ? (
                    <span className="text-[8px] text-emerald-400 font-bold uppercase">
                      Copied!
                    </span>
                  ) : (
                    <Copy size={12} />
                  )}
                </button>
              </div>
              <div className="font-mono text-xs text-emerald-400 break-all leading-tight opacity-90 typing-effect">
                {stage.hashReference}
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={onClose}
              className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold tracking-tight hover:bg-black transition-colors"
            >
              Back to Trajectory
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
