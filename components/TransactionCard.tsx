"use client";

import { Transaction } from "@/lib/types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format } from "date-fns";
import { ArrowRight, Weight, Calendar, MapPin } from "lucide-react";
import { motion } from "framer-motion";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TransactionCardProps {
  transaction: Transaction;
  onClick: (id: string) => void;
}

export const TransactionCard = ({
  transaction,
  onClick,
}: TransactionCardProps) => {
  const statusColors = {
    Settled:
      "bg-status-settled/10 text-status-settled border-status-settled/20",
    "In Transit":
      "bg-status-transit/10 text-status-transit border-status-transit/20",
    Flagged:
      "bg-status-flagged/10 text-status-flagged border-status-flagged/20",
  };

  console.log(
    "Rendering TransactionCard for:",
    transaction.batchId,
    "with status:",
    transaction.status,
  );
  const isFlagged = transaction.status === "Flagged";

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => onClick(transaction.id)}
      className={cn(
        "relative p-5 bg-white rounded-2xl border border-gray-200 shadow-sm cursor-pointer overflow-hidden",
        "transition-shadow hover:shadow-md",
        isFlagged && "ring-2 ring-status-flagged animate-pulse-subtle",
      )}
    >
      {/* Pulse effect for flagged items */}
      {isFlagged && (
        <span className="absolute top-0 right-0 p-1 bg-status-flagged text-white text-[10px] font-bold uppercase tracking-wider rounded-bl-lg">
          Attention Required
        </span>
      )}

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            {transaction.batchId}
          </h3>
          <div
            className={cn(
              "mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
              statusColors[transaction.status],
            )}
          >
            {transaction.status}
          </div>
        </div>
        <div className="flex flex-col items-end text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Weight size={14} className="text-gold-500" />
            <span className="font-semibold text-gray-700">
              {transaction.weight} kg
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar size={14} className="text-gray-400" />
          <span>{format(new Date(transaction.date), "MMM d, yyyy")}</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-0.5">
              <MapPin size={10} /> Origin
            </div>
            <div className="text-sm font-medium text-gray-800 truncate">
              {transaction.origin}
            </div>
          </div>
          <ArrowRight size={14} className="text-gray-300" />
          <div className="flex-1">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-0.5">
              <MapPin size={10} /> Destination
            </div>
            <div className="text-sm font-medium text-gray-800 truncate">
              {transaction.destination}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
        <span className="text-xs font-bold text-gold-500 flex items-center gap-1 uppercase tracking-widest">
          View Trail <ArrowRight size={12} />
        </span>
      </div>
    </motion.div>
  );
};
