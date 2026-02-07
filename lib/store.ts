import { create } from "zustand";
import { Transaction } from "./types";
import { MOCK_TRANSACTIONS } from "./mockData";

interface GoldTrailStore {
  transactions: Transaction[];
  setTransactions: (transactions: Transaction[]) => void;
  getTransactionById: (id: string) => Transaction | undefined;
}

export const useGoldTrailStore = create<GoldTrailStore>((set, get) => ({
  transactions: MOCK_TRANSACTIONS,
  setTransactions: (transactions) => set({ transactions }),
  getTransactionById: (id) => {
    return get().transactions.find((t) => t.id === id);
  },
}));
