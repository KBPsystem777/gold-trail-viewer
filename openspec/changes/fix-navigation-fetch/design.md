# Design: Fix Navigation and Double Fetch

## Navigation Fix

The primary issue is a mismatch between the `Transaction` interface and the API response.

1. **API Prompt Update**: Modify the OpenAI system prompt to explicitly require an `id` field for each transaction. This `id` should be a unique string (can match `batchId`).
2. **Dashboard Logic**: Update `handleCardClick` to explicitly use the `id` field.
3. **Card Component**: Ensure `TransactionCard` correctly passes `transaction.id`.

## Double Fetch Prevention

React 18's Strict Mode intentional double-mounting causes `useEffect` to run twice.

1. **Fetch Guard**: Implement a `useRef` flag in `TransactionDashboard` named `hasFetched` to prevent the second execution of `fetchTransactions` within the same session.

## Data Mapping

Ensure `app/api/generate-transactions/route.ts` correctly parses the JSON and provides the expected `Transaction` shape.
