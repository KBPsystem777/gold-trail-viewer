# Project Context

## Purpose

Build a mobile-first Progressive Web App (PWA) that visualizes the provenance journey of gold sold to Bangko Sentral ng Pilipinas (BSP). The app uses an interactive, swipeable timeline to tell the story of gold from origin to the final ledger anchoring.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React / Heroicons
- **PWA**: next-pwa
- **API**: OpenAI API (for generating realistic transaction data)
- **UI Components**: ShadCN, Radix UI
- **State Management**: Primary focus on React native hooks/state; Zustand for global persistence if needed.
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
- Service-oriented approach for external API interactions (e.g., OpenAI).
- Mobile-first design implementation.

### Testing Strategy

- Target 90%+ unit test pass rate using Jest and React Testing Library.
- Focus on coverage for all component states (empty, loading, error, success).
- Predict and highlight potential bugs with defensive coding.

### Git Workflow

- Standard branching strategy with descriptive commit messages.
- Code cleanliness and performance optimization prioritized before merging.

## Domain Context

- **Provenance**: The journey of gold mining, processing, and sale.
- **BSP (Bangko Sentral ng Pilipinas)**: The central bank of the Philippines, the final destination for the gold.
- **Ledger Anchoring**: The process of cryptographically securing transaction data in a sequential block structure.

## Important Constraints

- Mobile-first PWA requirements (offline capabilities, app-like feel).
- Performance budget for complex animations (Framer Motion).
- Adherence to government-grade software standards (clarity, security, reliability).

## External Dependencies

- OpenAI API for data generation.
- BSP-related data structures and metadata requirements.
- next-pwa for service worker and manifest management.
