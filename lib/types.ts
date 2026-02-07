export interface Transaction {
  id: string; // "AU-2024-0847"
  batchId: string; // Display ID
  weight: number; // in kg
  status: "Settled" | "In Transit" | "Flagged";
  date: string; // ISO date
  origin: string; // "Benguet Mine Site A"
  destination: string; // "BSP Manila"
  provenanceStages: ProvenanceStage[];
}

export interface ProvenanceStage {
  id: string;
  type:
    | "branch_purchase"
    | "approval_payout"
    | "idr_creation"
    | "transport"
    | "melting"
    | "delivery_note"
    | "bsp_delivery"
    | "bsp_payment";
  icon: string; // Emoji or icon name
  title: string;
  description: string; // 1-2 sentences
  timestamp: string; // ISO timestamp
  location: string;
  responsibleParty: string;
  hashReference: string; // Mock blockchain hash
  metadata: {
    [key: string]: any; // Stage-specific data
  };
}

export interface TransactionResponse {
  transactions: Transaction[];
}
