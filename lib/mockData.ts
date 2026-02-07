import { Transaction, ProvenanceStage } from "./types";

const STAGE_TYPES = [
  "branch_purchase",
  "approval_payout",
  "idr_creation",
  "transport",
  "melting",
  "delivery_note",
  "bsp_delivery",
  "bsp_payment",
] as const;

const LOCATIONS = [
  "Cebuana – Baguio Branch",
  "Cebuana – Davao Branch",
  "Cebuana – Cebu Branch",
  "La Union Melting Station",
  "Batangas Melting Station",
  "Head Office",
  "BSP Manila",
  "BSP Davao",
];

const ORIGINS = [
  "Ganamoto Miners (Minahang Bayan)",
  "Benguet Small-Scale Mining",
  "Davao Gold Artisans",
  "Zambales Mining Co-op",
];

const STAFF_NAMES = [
  "Koleen BP",
  "Odessa Assed",
  "Rose Ferrer",
  "Andre Gan",
  "Dwight Ramos",
  "Alec Dy-Liacco",
  "Ria Santos",
  "Ibarra Cruz",
  "Branch Manager",
  "Area Technical Officer",
];

const generateStages = (
  batchId: string,
  startDate: Date,
): ProvenanceStage[] => {
  return STAGE_TYPES.map((type, idx) => {
    const timestamp = new Date(startDate);
    timestamp.setHours(timestamp.getHours() + idx * 4); // Spread over time

    const stageData: Record<
      string,
      { icon: string; title: string; desc: string }
    > = {
      branch_purchase: {
        icon: "🏪",
        title: "Branch Gold Buying",
        desc: "Gold purchased from KYC-verified SSM. Weight and assay recorded with image proof.",
      },
      approval_payout: {
        icon: "✅",
        title: "Approval & Seller Payout",
        desc: "Transaction approved by Branch Manager and payout initialized to seller.",
      },
      idr_creation: {
        icon: "📄",
        title: "Internal Delivery Receipt (IDR)",
        desc: "BDT created IDR to transfer gold from branch to assigned melting station.",
      },
      transport: {
        icon: "🚚",
        title: "Transport to Melting Station",
        desc: "Gold released by branch and transported to melting station.",
      },
      melting: {
        icon: "🔥",
        title: "Gold Melting & Bar Creation",
        desc: "ATO received gold, recorded melting process, and created a gold bar.",
      },
      delivery_note: {
        icon: "🧾",
        title: "Treasury Delivery Note",
        desc: "Treasury selected gold bar and generated BSP delivery note.",
      },
      bsp_delivery: {
        icon: "🏦",
        title: "Delivery to BSP",
        desc: "Gold bar shipped and received by BSP. Reception number recorded.",
      },
      bsp_payment: {
        icon: "💰",
        title: "BSP Payment Settlement",
        desc: "Two-part BSP payment logged: initial 95% and final 5% settlement.",
      },
    };

    const data = stageData[type];

    return {
      id: `stg-${batchId}-${idx}`,
      type: type as any,
      icon: data.icon,
      title: data.title,
      description: data.desc,
      timestamp: timestamp.toISOString(),
      location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
      responsibleParty:
        STAFF_NAMES[Math.floor(Math.random() * STAFF_NAMES.length)],
      hashReference: `0x${Math.random().toString(16).slice(2, 42)}`,
      metadata: {
        verificationCode: `V-${Math.floor(Math.random() * 9000) + 1000}`,
        certified: true,
      },
    };
  });
};

const generateMockTransactions = (count: number): Transaction[] => {
  const transactions: Transaction[] = [];

  for (let i = 1; i <= count; i++) {
    const id = `AU-V2-2026-${String(i).padStart(4, "0")}`;
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 30));

    const status: Transaction["status"][] = [
      "Settled",
      "In Transit",
      "Flagged",
    ];
    const currentStatus = status[Math.floor(Math.random() * status.length)];

    transactions.push({
      id,
      batchId: id,
      weight: parseFloat((Math.random() * 4.5 + 0.5).toFixed(2)),
      status: currentStatus,
      date: date.toISOString(),
      origin: ORIGINS[Math.floor(Math.random() * ORIGINS.length)],
      destination: "BSP Manila Vault",
      provenanceStages: generateStages(id, date),
    });
  }

  // Randomize the order of the generated transactions
  return transactions.sort(() => Math.random() - 0.5);
};

export const MOCK_TRANSACTIONS: Transaction[] = generateMockTransactions(77);
