# Proposal: Gold Trail PWA Initialization

## Summary

Initialize the "The Gold Trail" project as a mobile-first Progressive Web App (PWA) that tracks gold provenance for the Bangko Sentral ng Pilipinas (BSP). This includes the dashboard, transition screens, interactive timeline, and OpenAI-powered data generation.

## Motivation

The project aims to demonstrate gold provenance in a visually engaging and trustworthy manner. Using a PWA ensures accessibility and an app-like experience on mobile devices, while the interactive timeline provides transparency into the gold's journey.

## Capabilities

- **dashboard**: Transaction list with status-coded cards.
- **ledger-activation**: High-fidelity transition animation between dashboard and timeline.
- **spatial-provenance-map**: 2D spatial navigation map where gold "batches" move between interactive journey sites (Gather Town style).
- **openai-data-gen**: Dynamic generation of realistic BSP transaction data.
- **pwa-setup**: Offline support and app-like manifestation.

## Risks & Mitigations

- **Complexity of Animations**: Framer Motion can be heavy. _Mitigation_: Use CSS transforms and optimize variants for performance.
- **API Costs**: OpenAI API calls. _Mitigation_: Cache data locally and implement a fallback mock data layer.
- **PWA Compatibility**: Service worker issues. _Mitigation_: Use `next-pwa` with default recommended settings.
