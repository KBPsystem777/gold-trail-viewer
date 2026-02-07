"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Transaction } from "@/lib/types";
import { LedgerActivation } from "@/components/LedgerActivation";
import { SpatialProvenanceMap } from "@/components/SpatialProvenanceMap";
import { useGoldTrailStore } from "@/lib/store";

export default function TransactionPage() {
  const { id } = useParams();
  const router = useRouter();
  const { getTransactionById } = useGoldTrailStore();
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [isActivating, setIsActivating] = useState(true);

  useEffect(() => {
    if (!id) return;

    const found = getTransactionById(id as string);
    if (found) {
      setTransaction(found);
    } else {
      console.warn(`Transaction ${id} not found, redirecting home`);
      router.push("/");
    }
  }, [id, router, getTransactionById]);

  if (!transaction) return null;

  if (isActivating) {
    return (
      <LedgerActivation
        transaction={transaction}
        onComplete={() => {
          setIsActivating(false);
        }}
      />
    );
  }

  return (
    <main className="min-h-screen bg-gray-900 overflow-hidden">
      <SpatialProvenanceMap transaction={transaction} />
    </main>
  );
}
