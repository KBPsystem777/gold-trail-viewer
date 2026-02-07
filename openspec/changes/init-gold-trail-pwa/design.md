# Design: Gold Trail PWA

## Architecture

The application is built using Next.js 14 (App Router). It follows a mobile-first design pattern, transitioning from list-based management to a spatial 2D world for storytelling.

### Component Structure

- `TransactionDashboard`: Main entry list for batch selection.
- `LedgerActivation`: Immersive transition "anchoring" the batch to the map.
- `SpatialProvenanceMap`: A 2D scrollable/draggable canvas representing the journey path.
- `JourneySite`: Interactive hotspots on the map (Mining, Assay, etc.).
- `GoldBatchAvatar`: Animated sprite/icon representing the gold batch moving along the path.
- `MetadataDrawer`: Expandable details triggered by site interaction.

### State Management

- **React State**: Local state for map coordinates, active site, and avatar position.
- **Zustand**: Global store for caching generated transactions and batch progress.

### Interaction Model

- **Tap Site**: Reveal stage details (Story Card).
- **Auto-Nudge**: The map auto-scrolls/centers on the batch avatar as it moves.
- **Draggable Map**: Users can freely explore the 2D provenance world.
- **Long Press**: Highlight the cryptographic link between the current site and the ledger.

### Data Flow

1. Client requests data.
2. Route Handler calls OpenAI with a structured prompt.
3. OpenAI returns a JSON array of gold transactions.
4. Client stores data in Zustand and renders the dashboard.
5. Navigation triggers navigation to specific transaction routes.

## Visual Identity

- **Primary**: Gold (#D4AF37).
- **Secondary**: Ledger Navy (#1E293B).
- **Status**: Traffic Light System (Green/Blue/Red).
- **Typography**: Clean sans-serif (Inter/Geist) with monospace for hashes.
