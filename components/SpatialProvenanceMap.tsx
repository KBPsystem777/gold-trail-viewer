"use client";

import { useEffect, useState, useRef } from "react";
import { Transaction, ProvenanceStage } from "@/lib/types";
import { motion, useMotionValue } from "framer-motion";
import { JourneySite } from "./JourneySite";
import { GoldBatchAvatar } from "./GoldBatchAvatar";
import { MetadataDrawer } from "./MetadataDrawer";
import { ArrowLeft, Map as MapIcon, Share2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface SpatialProvenanceMapProps {
  transaction: Transaction;
}

// Map coordinates for the 8 stages
const STAGE_COORDINATES = [
  { x: 100, y: 150 }, // Branch Purchase
  { x: 250, y: 300 }, // Approval
  { x: 400, y: 180 }, // IDR Creation
  { x: 550, y: 350 }, // Transport
  { x: 700, y: 200 }, // Melting
  { x: 850, y: 400 }, // Delivery Note
  { x: 1000, y: 250 }, // BSP Delivery
  { x: 1150, y: 450 }, // BSP Payment
];

export const SpatialProvenanceMap = ({
  transaction,
}: SpatialProvenanceMapProps) => {
  const router = useRouter();
  const [activeStageId, setActiveStageId] = useState<string | null>(null);
  const [currentProgressIndex, setCurrentProgressIndex] = useState(0);
  const [selectedStage, setSelectedStage] = useState<ProvenanceStage | null>(
    null,
  );

  const mapRef = useRef<HTMLDivElement>(null);
  const constraintsRef = useRef<HTMLDivElement>(null);
  const scale = useMotionValue(1);
  const initialPinchDistance = useRef<number | null>(null);
  const initialScale = useRef<number>(1);

  // For testing/pacing - slowly "move" the avatar if it's the first time
  useEffect(() => {
    // Realistic progress mapping based on status
    const progressMap = {
      Settled: 8,
      "In Transit": 5,
      Flagged: 3,
    };

    const target = progressMap[transaction.status] || 1;
    let current = 0;

    const interval = setInterval(() => {
      if (current < target - 1) {
        current++;
        setCurrentProgressIndex(current);
      } else {
        clearInterval(interval);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [transaction.status]);

  const handleSiteClick = (index: number) => {
    if (index <= currentProgressIndex) {
      setSelectedStage(transaction.provenanceStages[index] || null);
    }
  };

  /**
   * Zoom Handlers for Pinch-to-Zoom and Desktop Scroll
   */
  const handleWheel = (e: React.WheelEvent) => {
    // Scroll up = Zoom in, Scroll down = Zoom out
    const delta = e.deltaY * -0.001;
    const newScale = Math.min(Math.max(scale.get() + delta, 0.5), 2.0);
    scale.set(newScale);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const distance = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY,
      );
      initialPinchDistance.current = distance;
      initialScale.current = scale.get();
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && initialPinchDistance.current !== null) {
      const distance = Math.hypot(
        e.touches[0].pageX - e.touches[1].pageX,
        e.touches[0].pageY - e.touches[1].pageY,
      );
      // Delta-based scaling relative to initial touch
      const newScale = Math.min(
        Math.max(
          initialScale.current * (distance / initialPinchDistance.current),
          0.5,
        ),
        2.0,
      );
      scale.set(newScale);
    }
  };

  const handleTouchEnd = () => {
    initialPinchDistance.current = null;
  };

  return (
    <div
      className="relative w-screen h-screen bg-gray-900 overflow-hidden text-white touch-none"
      ref={constraintsRef}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* UI Overlay - Top */}
      <div className="absolute top-0 left-0 right-0 z-40 p-6 flex justify-between items-center bg-gradient-to-b from-gray-900/80 to-transparent">
        <button
          onClick={() => router.push("/")}
          className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/20 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="text-center">
          <div className="text-[10px] font-bold text-gold-500 uppercase tracking-widest">
            AuroProvenance by AuroSoft
          </div>
          <div className="text-sm font-bold truncate max-w-[150px]">
            {transaction.batchId}
          </div>
        </div>
        <button className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/20 transition-colors">
          <Share2 size={20} />
        </button>
      </div>

      {/* The Draggable Map Canvas */}
      <motion.div
        drag
        dragElastic={0.1}
        dragConstraints={constraintsRef}
        style={{ scale }}
        className="absolute w-[1800px] h-[1000px] bg-[#0c121e] cursor-grab active:cursor-grabbing origin-center"
        initial={{
          x: -STAGE_COORDINATES[0].x + 200,
          y: -STAGE_COORDINATES[0].y + 300,
        }}
      >
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none" />

        {/* SVG Ledger Spine */}
        <svg className="absolute inset-0 pointer-events-none w-full h-full">
          <motion.path
            d={`M ${STAGE_COORDINATES.map((c) => `${c.x} ${c.y}`).join(" L ")}`}
            fill="none"
            stroke="rgba(99, 102, 241, 0.2)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{
              pathLength: currentProgressIndex / (STAGE_COORDINATES.length - 1),
            }}
            transition={{ duration: 1, ease: "easeInOut" }}
            d={`M ${STAGE_COORDINATES.map((c) => `${c.x} ${c.y}`).join(" L ")}`}
            fill="none"
            stroke="#d4af37"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: "drop-shadow(0 0 8px rgba(212, 175, 55, 0.5))" }}
          />
        </svg>

        {/* Sites */}
        {STAGE_COORDINATES.map((coord, idx) => {
          const stage = transaction.provenanceStages?.[idx];
          if (!stage) return null;

          return (
            <JourneySite
              key={stage.id}
              stage={stage}
              x={coord.x}
              y={coord.y}
              isUnlocked={idx <= currentProgressIndex}
              isActive={idx === currentProgressIndex}
              onClick={() => handleSiteClick(idx)}
            />
          );
        })}

        {/* The Avatar */}
        <GoldBatchAvatar
          x={STAGE_COORDINATES[currentProgressIndex].x}
          y={STAGE_COORDINATES[currentProgressIndex].y}
        />
      </motion.div>

      {/* Metadata Drawer */}
      <MetadataDrawer
        stage={selectedStage}
        onClose={() => setSelectedStage(null)}
      />

      {/* UI Overlay - Bottom Progress */}
      <div className="absolute bottom-10 left-6 right-6 z-40">
        <div className="bg-ledger-bg/80 backdrop-blur-lg rounded-3xl p-5 border border-white/10 shadow-2xl overflow-hidden relative">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gold-500 rounded-2xl flex items-center justify-center text-gray-900 font-black text-lg">
              {currentProgressIndex + 1}
            </div>
            <div className="flex-1">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">
                Current Milestone
              </div>
              <div className="text-base font-bold text-white uppercase italic">
                {transaction.provenanceStages[currentProgressIndex]?.title ||
                  "Determining..."}
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white/5 py-1 px-3 rounded-full border border-white/5">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-mono text-emerald-400">
                SYNCED
              </span>
            </div>
          </div>

          <div className="mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${((currentProgressIndex + 1) / 8) * 100}%` }}
              className="h-full bg-gold-500 shadow-[0_0_10px_#d4af37]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
