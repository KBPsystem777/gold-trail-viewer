# Project Context: AuroProvenance by AuroSoft

## Purpose

Build a mobile-first Progressive Web App (PWA) that visualizes the provenance journey of gold sold to Bangko Sentral ng Pilipinas (BSP). The app uses an interactive, spatial 2D map engine to tell the story of gold from its origin at AuroSoft branches to final ledger anchoring and BSP settlement.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (Canvas dragging & Pinch-to-Zoom logic)
- **Icons**: Lucide React
- **PWA**: next-pwa
- **Data Generation**: Localized high-fidelity mock generator (77+ entries) following the realistic `AU-V2` schema.
- **UI Components**: ShadCN, Radix UI
- **State Management**: Zustand (Global persistence for mock data and active transaction state).
- **Package Manager**: pnpm/npm

## Project Conventions

### Code Style

- Ultra-clean, testable, and reusable code following DRY principles.
- Arrow functions for components (Hoisted).
- Strict TypeScript usage for props and state.
- Tailwind CSS for all styling, ensuring responsiveness and accessibility.
- JSDoc comments for all functions and complex logic.

### Architecture Patterns

- Modular component-based architecture using ShadCN/Radix.
- Highly reusable and white-label ready components.
- Service-oriented approach for data management.
- Mobile-first spatial design implementation.

## Domain Context

- **AuroProvenance**: The premium branding for the AuroSoft gold tracking suite.
- **8-Stage Realistic Journey**:
  1. Branch Purchase (Cebuana Lhuillier Branch)
  2. Inventory Transfer Approval
  3. IDR Creation (Inventory Delivery Receipt)
  4. Transport to Melting
  5. Melting Station
  6. Delivery Note Issuance
  7. BSP Delivery
  8. BSP Payment Settlement
- **Provenance**: The physical and digital custody chain of gold mining and processing.
- **BSP (Bangko Sentral ng Pilipinas)**: The central bank of the Philippines, the final regulator and buyer.
- **Ledger Anchoring**: The process of cryptographically securing transaction data in a sequential block structure.

## Important Constraints

- Mobile-first PWA requirements (offline capabilities, app-like feel).
- Performance budget for complex animations and spatial canvas (Framer Motion).
- Pinch-to-Zoom navigation limits (0.5x to 2.0x).
- Adherence to government-grade software standards (clarity, security, reliability).
