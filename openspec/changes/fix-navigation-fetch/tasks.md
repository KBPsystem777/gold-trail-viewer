# Tasks: Fix Navigation and Double Fetch

- [x] API Identifier Alignment
  - [x] Update `app/api/generate-transactions/route.ts` prompt to include `id` in the transaction object.
- [x] Dashboard Fetch Optimization
  - [x] Add `useRef` guard to `TransactionDashboard.tsx` to prevent double fetching on mount.
- [x] Navigation Bug Resolution
  - [x] Update `TransactionDashboard.tsx` `handleCardClick` to use a consistent `id` parameter.
  - [x] Verify `TransactionCard.tsx` passes the correct `id` to the click handler.
  - [x] Ensure `app/transaction/[id]/page.tsx` correctly searches for transactions by `id`.
