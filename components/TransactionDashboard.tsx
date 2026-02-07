"use client";

import { useEffect, useState, useRef } from "react";
import { Transaction } from "@/lib/types";
import { TransactionCard } from "./TransactionCard";
import { MOCK_TRANSACTIONS } from "@/lib/mockData";
import { RefreshCw, Search, Filter } from "lucide-react";
import { useRouter } from "next/navigation";
import { useGoldTrailStore } from "@/lib/store";
import { LoadingOverlay } from "./LoadingOverlay";

export const TransactionDashboard = () => {
  const { transactions, setTransactions } = useGoldTrailStore();
  const [loading, setLoading] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleItems, setVisibleItems] = useState(10);
  const router = useRouter();
  const hasLoaded = useRef(false);

  // Simulated BSP Ledger Sync
  const syncLedger = async (isManual = false) => {
    if (isManual) setShowOverlay(true);
    setLoading(true);

    // Simulate high-security computation/network delay
    await new Promise((resolve) => setTimeout(resolve, isManual ? 2500 : 800));

    setTransactions(MOCK_TRANSACTIONS);
    setLoading(false);
    setShowOverlay(false);
    hasLoaded.current = true;
  };

  useEffect(() => {
    if (hasLoaded.current) return;
    syncLedger();
  }, []);

  const handleCardClick = (id: string) => {
    console.log("Navigating to transaction:", id);
    if (!id) return;
    router.push(`/transaction/${id}`);
  };

  const filteredTransactions = transactions.filter(
    (tx) =>
      tx.batchId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.origin.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="max-w-md mx-auto pb-20">
      {showOverlay && <LoadingOverlay message="Synchronizing Gold Ledger..." />}

      <div className="sticky top-0 z-10 bg-gray-50/80 backdrop-blur-md pb-4 pt-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">
              AuroProvenance by AuroSoft
            </span>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">
              Transactions
            </h1>
          </div>
          <button
            onClick={() => syncLedger(true)}
            className="p-2 bg-white rounded-full shadow-sm border border-gray-200 text-gold-500 hover:rotate-180 transition-transform duration-500"
          >
            <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
          </button>
        </div>

        <div className="relative group">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gold-500 transition-colors"
            size={16}
          />
          <input
            type="text"
            placeholder="Search Batch ID or Origin..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500 transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {loading && transactions.length === 0
          ? Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-44 bg-gray-200 rounded-2xl animate-pulse"
              />
            ))
          : filteredTransactions
              .slice(0, visibleItems)
              .map((tx) => (
                <TransactionCard
                  key={tx.id}
                  transaction={tx}
                  onClick={handleCardClick}
                />
              ))}
      </div>

      {filteredTransactions.length > visibleItems && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setVisibleItems((prev) => prev + 10)}
            className="px-8 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-bold text-gold-500 shadow-sm hover:shadow-md transition-all active:scale-95"
          >
            Load More Transactions
          </button>
        </div>
      )}

      {!loading && filteredTransactions.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400">No transactions match your search.</p>
        </div>
      )}
    </div>
  );
};
