# Gold Trail

![alt text](image.png)

**Gold Trail AuroProvenance** is a high-fidelity, mobile-first Progressive Web App (PWA) designed to visualize and verify the provenance journey of gold transactions destined for the **Bangko Sentral ng Pilipinas (BSP)**. Built with government-grade standards, it provides a transparent, interactive, and spatial story of every gold batch from branch purchase to final settlement.

## 🚀 Concept & Mission

The "Gold Trail" is no longer just a spreadsheet; it's a spatial narrative. AuroProvenance leverages modern web technology to transform complex ledger data into an intuitive "Gather Town" style interactive map, ensuring that every stakeholder can trace the ethical and physical journey of gold in real-time.

## ✨ Core Features

### 1. High-Fidelity Transaction Dashboard

- **AuroSoft Branding**: A refined gold-themed interface representing premium financial software.
- **Search & Filter**: Instant filtering across transaction IDs and metadata.
- **Pagination**: Optimized for performance with a "Load More" system handling 77+ randomized mock entries.
- **Quick Status**: Color-coded badges for _Settled_, _In Transit_, and _Flagged_ batches.

### 2. Spatial Provenance Map

- **Interactive Canvas**: An 1800x1000px 2D spatial engine built with Framer Motion.
- **Pinch-to-Zoom**: Intuitive multi-touch gestures for mobile and scroll-wheel zoom for desktop (0.5x to 2.0x).
- **8-Stage Realistic Journey**:
  1. **Branch Purchase** (AuroSoft Branch)
  2. **Inventory Transfer Approval**
  3. **IDR Creation** (Inventory Delivery Receipt)
  4. **Transport to Melting**
  5. **Melting Station**
  6. **Delivery Note Issuance**
  7. **BSP Delivery**
  8. **BSP Payment Settlement**
- **Metadata Drawer**: Deep-dive into specific documents, timestamps, and geolocation for every stage.

### 3. Progressive Web App (PWA)

- **Offline Ready**: Powered by service workers for reliable field access.
- **App-Like Feel**: Secure authentication screens, smooth transitions, and a "Big Ass" gold-themed loading overlay.

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (Hardware Accelerated)
- **Icons**: Lucide React
- **State Management**: Zustand (Persistent Mock Store)
- **PWA**: `next-pwa`
- **Verification**: OpenSpec AI-First Workflow

## 🏗️ Project Structure & Workflow

This project follows the **OpenSpec** guideline, an AI-native development workflow where every major feature or logic shift is documented in `openspec/changes/` before implementation.

- `components/`: Modular, reusable React components (ShadCN/Radix inspired).
- `lib/mockData.ts`: Realistic 77-entry randomized data generator following the `AU-V2` schema.
- `lib/store.ts`: Zustand store managing global state and transaction persistence.
- `openspec/`: The source of truth for all architectural decisions and change history.

## 📦 Getting Started

1. **Install Dependencies**:

   ```bash
   npm install
   ```

2. **Run Development Server**:

   ```bash
   npm run dev
   ```

3. **Build PWA**:
   ```bash
   npm run build
   ```

---

_“Excellence is not an act, but a habit.” — Developed with precision for AuroSoft._
