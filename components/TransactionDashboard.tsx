"use client";

import { useEffect, useState, useRef } from "react";
import { Transaction } from "@/lib/types";
import { TransactionCard } from "./TransactionCard";
import { MOCK_TRANSACTIONS } from "@/lib/mockData";
import { RefreshCw, Search, Filter } from "lucide-react";
import { useRouter } from "next/navigation";
import { useGoldTrailStore } from "@/lib/store";

export const TransactionDashboard = () => {
  const { transactions, setTransactions } = useGoldTrailStore();
  const [loading, setLoading] = useState(transactions.length === 0);
  const router = useRouter();
  const hasFetched = useRef(false);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/generate-transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ count: 3 }),
      });

      if (!response.ok) throw new Error("API failed");

      const data = await response.json();
      setTransactions(data.transactions || MOCK_TRANSACTIONS);
    } catch (error) {
      console.error("Using mock data due to error:", error);
      if (transactions.length === 0) {
        setTransactions(MOCK_TRANSACTIONS);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasFetched.current || transactions.length > MOCK_TRANSACTIONS.length)
      return;
    hasFetched.current = true;
    fetchTransactions();
  }, []);

  const handleCardClick = (id: string) => {
    console.log("Navigating to transaction:", id);
    if (!id) {
      console.error("Attempted to navigate to undefined transaction ID");
      return;
    }
    router.push(`/transaction/${id}`);
  };

  console.log("Transactions loaded:", transactions);

  return (
    <div className="max-w-md mx-auto pb-20">
      <div className="sticky top-0 z-10 bg-gray-50/80 backdrop-blur-md pb-4 pt-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-tighter">
              AuroProvenance Ledger
            </span>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">
              Transactions
            </h1>
          </div>
          <button
            onClick={fetchTransactions}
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
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500 transition-all shadow-sm"
          />
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {loading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-44 bg-gray-200 rounded-2xl animate-pulse"
              />
            ))
          : transactions.map((tx) => (
              <TransactionCard
                key={tx.id || tx.batchId}
                transaction={tx}
                onClick={handleCardClick}
              />
            ))}
      </div>

      {!loading && transactions.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400">No transactions found.</p>
        </div>
      )}
    </div>
  );
};
