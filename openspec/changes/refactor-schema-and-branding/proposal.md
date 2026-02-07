# Proposal: Realistic Schema and Branding Refresh

## Summary

Update the gold transaction schema to reflect realistic Cebuana/BSP business logic, generate 77 randomized mock entries, implement pagination on the dashboard, and transition branding to "AuroProvenance by AuroSoft".

## Motivation

The current mock data uses generic mining/refining stages. A more realistic schema including branch purchases, IDR creation, and BSP payment cycles provides a better simulation of the actual gold procurement process. Branding updates ensure the product aligns with the "AuroSoft" ecosystem.

## Capabilities

- **core-data**: Updated transaction and stage schemas with realistic types.
- **dashboard**: Paginated transaction list with randomized record order.
- **branding**: Unified app branding across layout and components.

## Risks & Mitigations

- **Schema Mismatch**: UI components (Map, Card) might break due to new stage types.
- **Pagination Overhead**: 77 items is small, but infinite scroll or simple pagination should be used to keep the mobile experience fluid.
- **Data Consistency**: Ensure identifiers and timestamps remain logical after randomization.
