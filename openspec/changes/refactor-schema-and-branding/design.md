# Design: Realistic Schema and Branding Refresh

## Schema Updates

The `ProvenanceStage` type in `lib/types.ts` will be expanded to include:

- `branch_purchase`: KYC verified purchase.
- `approval_payout`: Manager approval.
- `idr_creation`: Internal delivery receipt.
- `transport`: Logistics movement.
- `melting`: Gold bar creation.
- `delivery_note`: Treasury prep.
- `bsp_delivery`: Final reception.
- `bsp_payment`: Settlement logic (95%/5%).

## Data Generation

`lib/mockData.ts` will be updated to:

- Generate 77 transactions.
- Use the `AU-V2-2026-XXXX` ID format.
- Randomize the order of transactions in the exported `MOCK_TRANSACTIONS`.
- Ensure each transaction has a unique, logical timeline across the 8 stages (from purchase to payment).

## Pagination

The `TransactionDashboard` will implement a "Load More" pattern or simple page-based pagination to handle the 77 items. Given the mobile-first nature, a "Load More" button at the bottom of the filtered list is preferred for simplicity and UX.

## Branding

- **Dashboard Header**: Change "AuroProvenance Ledger" to "AuroProvenance by AuroSoft".
- **Home View Header**: Update subtitle to reflect the new branding.
- **Metadata**: Update `title` and `description` in `layout.tsx`.
- **Loading Overlay**: Ensure the message "Authenticating with AuroSoft Secure Ledger..." is used.

## Component Mapping

- **TransactionCard**: Ensure it handles the new stage icons/types if displayed.
- **SpatialProvenanceMap**: The 2D map tracks 8 stages now instead of 7. `STAGE_COORDINATES` and `JourneySite` logic must be updated to accommodate the 8th stage.
