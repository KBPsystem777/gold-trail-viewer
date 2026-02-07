# Gold Trail PWA - Complete Build Specification

## Project Overview

Build a mobile-first Progressive Web App that visualizes the provenance journey of gold sold to BSP (Bangko Sentral ng Pilipinas) through an interactive, swipeable timeline interface.

---

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React or Heroicons
- **PWA**: next-pwa
- **API**: OpenAI API (for generating realistic transaction data)

---

## Core Features & User Flow

### 1. Transaction Dashboard (Entry Screen)

**Purpose**: Show a list of 10-20 gold transaction cards

**UI Requirements**:

- Vertical scrollable list
- Each card displays:
  - Gold Batch ID (e.g., "AU-2024-0847")
  - Weight (e.g., "1.2kg")
  - Status badge (Settled/In Transit/Flagged)
  - Date (e.g., "Feb 5, 2026")
  - Route: Origin → Destination (e.g., "Benguet → BSP Manila")

**Visual Design**:

- Color-coded status:
  - Green: Settled
  - Blue: In Transit
  - Red: Flagged
- Subtle pulse animation on "interesting" transactions
- Card shadow on hover/press
- Smooth tap animation

**Interaction**:

- Tap card → Navigate to Ledger Activation screen
- Pass transaction ID as route parameter

---

### 2. Ledger Activation (Transition Screen)

**Purpose**: Visual moment showing the transaction being "anchored" to the ledger

**Animation Sequence** (2-3 seconds):

1. Selected transaction card zooms in and locks center screen
2. Ledger visualization appears:
   - Animated blocks forming from bottom
   - Hash chains connecting blocks with lines
   - Timestamp stamps appearing
   - Gentle glow effect
3. Auto-transition to Provenance Timeline

**Visual Elements**:

- Animated block formation (like Tetris blocks stacking)
- Cryptographic hash effect (shimmer/particle effect)
- "Recording to Ledger..." text with typewriter effect
- Progress indicator (subtle)

---

### 3. Provenance Timeline (Main Screen)

**Purpose**: Interactive swipeable timeline showing gold's journey

**Layout**:

- Horizontal swipe carousel OR vertical scroll
- Story cards representing each stage
- Visual "rail" connecting all stages
- Progress indicator showing current stage (e.g., "3 of 7")

**Navigation**:

- Swipe right/left (or up/down) to navigate stages
- Swipe back to return to previous stage
- Tap card to expand metadata
- Long press to highlight ledger proof

---

### 4. Story Card Component (Reusable)

**Purpose**: Display each provenance stage

**Card Structure**:

```
┌─────────────────────────┐
│   🧪 [Stage Icon]       │
│                         │
│   Stage Title           │
│   ─────────────────     │
│                         │
│   [Visual Block]        │
│   (Image/Animation)     │
│                         │
│   Short description     │
│   (1-2 lines max)       │
│                         │
│   📋 View Details       │ ← Expandable
└─────────────────────────┘
```

**Metadata Drawer** (Expandable):
When tapped, slide up/expand to show:

- Location (with map pin icon)
- Timestamp (precise date/time)
- Responsible Party ID
- Hash Reference (monospace font, truncated with copy button)
- Digital Signatures (checkmark icons)
- "Recorded on Ledger" badge (with glow)

**Animation**:

- Card slides in from right/left
- Subtle spring animation
- Ledger connection line animates in
- Hash appears with typing effect when metadata opens

---

## Provenance Stages (7-8 stages)

Define these stages in order:

1. **⛏️ Mining**
   - Title: "Gold Extraction"
   - Description: "Raw gold extracted from Benguet mine site"
   - Visual: Mining site illustration/icon
2. **🧪 Assay**
   - Title: "Purity Verification"
   - Description: "Gold purity verified at 96.3% by certified assayer"
   - Visual: Laboratory flask icon
3. **🏭 Refinement**
   - Title: "Refinement Process"
   - Description: "Gold refined to 99.9% purity standard"
   - Visual: Factory/furnace icon
4. **⚖️ Weighing**
   - Title: "Official Weighing"
   - Description: "Final weight certified: 1.2kg"
   - Visual: Scale icon
5. **🚚 Transport**
   - Title: "Secure Transport"
   - Description: "Armored transport to BSP facility"
   - Visual: Truck icon with route line
6. **📦 BSP Reception**
   - Title: "BSP Receiving"
   - Description: "Received at BSP Gold Buying Center"
   - Visual: Building/bank icon
7. **🔐 Vault Storage**
   - Title: "Vault Storage"
   - Description: "Secured in BSP central vault"
   - Visual: Vault/safe icon

---

## Ledger Visualization (Subtle & Abstract)

**Principles**:

- NO raw JSON dumps
- NO technical jargon everywhere
- Subtle visual indicators only

**Visual Elements**:

1. **Ledger Spine**: Vertical or horizontal line connecting all cards
2. **Block Nodes**: Small glowing dots at each stage
3. **Hash Display**: Only shown when user taps "View Details"
   - Appears with typing animation
   - Monospace font
   - Truncated: `0x4f3a...9b2c` with copy button
4. **Verification Badge**: Green checkmark when block is "verified"
5. **Connection Lines**: Animated lines between blocks showing chain

**Animation**:

- Blocks pulse gently
- Connection lines have flowing particle effect
- Hash appears character-by-character when revealed

---

## OpenAI Integration for Data Generation

**Purpose**: Generate realistic gold transaction data

### API Call Structure:

**Endpoint**: `POST https://api.openai.com/v1/chat/completions`

**Prompt Template**:

```
Generate realistic gold transaction data for Bangko Sentral ng Pilipinas (BSP) gold procurement system.

Create {number} transactions with the following structure:
- Unique Batch ID (format: AU-YYYY-XXXX)
- Weight in kg (range: 0.5kg - 5kg)
- Status: randomly choose from [Settled, In Transit, Flagged]
- Date: within last 30 days
- Origin: Philippine mining locations (Benguet, Davao, Zambales, etc.)
- Destination: BSP facilities (BSP Manila, BSP Cebu, etc.)

For each transaction, generate a complete provenance trail with 7 stages:
1. Mining (location, date, miner ID)
2. Assay (purity %, assayer name, lab location)
3. Refinement (final purity, refiner ID)
4. Weighing (certified weight, certifier)
5. Transport (route, security company, duration)
6. BSP Reception (receiving officer, facility)
7. Vault Storage (vault ID, storage date)

For each stage, include:
- Timestamp (progressive dates)
- Location
- Responsible party
- Hash reference (realistic looking blockchain hash)
- Brief description (1-2 sentences)

Return as JSON array.
```

**Implementation**:

```typescript
// In app/api/generate-transactions/route.ts
import OpenAI from "openai";

export async function POST(request: Request) {
  const { count = 10 } = await request.json();

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      {
        role: "system",
        content:
          "You are a data generator for a gold provenance tracking system.",
      },
      {
        role: "user",
        content: `[Insert prompt template above with count=${count}]`,
      },
    ],
    response_format: { type: "json_object" },
  });

  return Response.json(completion.choices[0].message.content);
}
```

**Client-Side Usage**:

```typescript
// In components/TransactionDashboard.tsx
const generateTransactions = async () => {
  const response = await fetch("/api/generate-transactions", {
    method: "POST",
    body: JSON.stringify({ count: 15 }),
  });
  const data = await response.json();
  setTransactions(data.transactions);
};
```

---

## Data Structure

### Transaction Type:

```typescript
interface Transaction {
  id: string; // "AU-2024-0847"
  batchId: string; // Display ID
  weight: number; // in kg
  status: "Settled" | "In Transit" | "Flagged";
  date: string; // ISO date
  origin: string; // "Benguet Mine Site A"
  destination: string; // "BSP Manila"
  provenanceStages: ProvenanceStage[];
}

interface ProvenanceStage {
  id: string;
  type:
    | "mining"
    | "assay"
    | "refinement"
    | "weighing"
    | "transport"
    | "reception"
    | "storage";
  icon: string; // Emoji or icon name
  title: string;
  description: string; // 1-2 sentences
  timestamp: string; // ISO timestamp
  location: string;
  responsibleParty: string;
  hashReference: string; // Mock blockchain hash
  metadata: {
    [key: string]: any; // Stage-specific data
  };
}
```

---

## Mobile-First Design Constraints

### Layout:

- Max width: 100vw
- Vertical orientation primary
- One-hand thumb zone (bottom 60% of screen)
- No horizontal scroll except for deliberate swipe carousels

### Touch Targets:

- Minimum 44px × 44px (iOS standard)
- Comfortable spacing between interactive elements
- Clear visual feedback on touch (scale, color change)

### Typography:

- Large, readable fonts (16px+ for body)
- High contrast
- Limited text per screen
- Progressive disclosure (expand to see more)

### Performance:

- Lazy load images
- Optimize animations (use transform/opacity)
- Preload next/previous cards in swipe carousel
- Service worker for offline capability

---

## Animation Guidelines (Framer Motion)

### Card Transitions:

```typescript
const cardVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0
  })
};

// Usage
<motion.div
  variants={cardVariants}
  initial="enter"
  animate="center"
  exit="exit"
  transition={{
    x: { type: "spring", stiffness: 300, damping: 30 },
    opacity: { duration: 0.2 }
  }}
/>
```

### Ledger Block Animation:

```typescript
const blockVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (i: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      delay: i * 0.1,
      type: "spring",
      stiffness: 200,
    },
  }),
};
```

### Swipe Detection:

```typescript
<motion.div
  drag="x"
  dragConstraints={{ left: 0, right: 0 }}
  dragElastic={1}
  onDragEnd={(e, { offset, velocity }) => {
    const swipe = swipePower(offset.x, velocity.x);
    if (swipe < -swipeConfidenceThreshold) {
      paginate(1); // Next
    } else if (swipe > swipeConfidenceThreshold) {
      paginate(-1); // Previous
    }
  }}
/>
```

---

## PWA Configuration

### Install next-pwa:

```bash
npm install next-pwa
```

### next.config.js:

```javascript
const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

module.exports = withPWA({
  // Next.js config
});
```

### public/manifest.json:

```json
{
  "name": "Gold Trail - BSP Provenance Tracker",
  "short_name": "Gold Trail",
  "description": "Track gold provenance for BSP transactions",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#D4AF37",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

---

## File Structure

```
gold-trail/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (Transaction Dashboard)
│   ├── transaction/
│   │   └── [id]/
│   │       ├── page.tsx (Ledger Activation → Timeline)
│   │       └── loading.tsx
│   └── api/
│       └── generate-transactions/
│           └── route.ts
├── components/
│   ├── TransactionCard.tsx
│   ├── LedgerActivation.tsx
│   ├── ProvenanceTimeline.tsx
│   ├── StoryCard.tsx
│   ├── MetadataDrawer.tsx
│   └── LedgerSpine.tsx
├── lib/
│   ├── types.ts (TypeScript interfaces)
│   ├── mockData.ts (Fallback data)
│   └── utils.ts
├── public/
│   ├── manifest.json
│   ├── icon-192.png
│   └── icon-512.png
└── styles/
    └── globals.css
```

---

## Step-by-Step Implementation Guide

### Phase 1: Setup

1. Create Next.js app: `npx create-next-app@latest gold-trail`
2. Install dependencies:
   ```bash
   npm install framer-motion openai next-pwa
   npm install -D @types/node
   ```
3. Set up Tailwind (included in Next.js setup)
4. Add OpenAI API key to `.env.local`:
   ```
   OPENAI_API_KEY=your_key_here
   ```

### Phase 2: Core Components

1. Build `TransactionCard` component
2. Create `TransactionDashboard` page
3. Implement OpenAI API route
4. Test data generation

### Phase 3: Navigation & Animation

1. Build `LedgerActivation` screen
2. Create `ProvenanceTimeline` with swipe
3. Design `StoryCard` component
4. Add Framer Motion animations

### Phase 4: Details & Polish

1. Build `MetadataDrawer`
2. Add `LedgerSpine` visualization
3. Implement hash display with copy
4. Add loading states

### Phase 5: PWA & Testing

1. Configure PWA manifest
2. Test on mobile device
3. Optimize performance
4. Add error handling

---

## Color Palette

```css
:root {
  /* Primary - Gold */
  --gold-50: #fffbeb;
  --gold-500: #d4af37;
  --gold-700: #b8960f;

  /* Status Colors */
  --status-settled: #10b981; /* Green */
  --status-transit: #3b82f6; /* Blue */
  --status-flagged: #ef4444; /* Red */

  /* Neutrals */
  --gray-50: #f9fafb;
  --gray-900: #111827;

  /* Ledger */
  --ledger-bg: #1e293b;
  --ledger-accent: #6366f1;
}
```

---

## Key UX Principles

1. **No Friction**: Transaction → Timeline in 2 taps
2. **Visual > Text**: Show, don't tell
3. **Thumb-Friendly**: All actions within reach
4. **Progressive Disclosure**: Details on demand
5. **Feedback**: Every action has visual response
6. **Trust Signals**: Ledger visualization builds confidence

---

## Testing Checklist

- [ ] Swipe gestures work smoothly
- [ ] Animations don't drop frames
- [ ] OpenAI generates valid JSON
- [ ] PWA installs correctly
- [ ] Works offline (cached data)
- [ ] Responsive on iPhone SE to iPhone Pro Max
- [ ] Hash copy button works
- [ ] Back navigation preserves state
- [ ] Loading states appear
- [ ] Error states are handled

---

## Success Metrics (What "Good" Looks Like)

✅ User completes a full timeline in <15 seconds
✅ Swipe feels natural (like Instagram Stories)
✅ Non-technical users understand the journey
✅ Ledger visualization feels "real" not gimmicky
✅ App feels fast (<100ms interaction response)

---

## Future Enhancements (Not MVP)

- Search/filter transactions
- Compare multiple transactions
- Fraud replay mode (red flag scenarios)
- Export provenance report as PDF
- Multi-language support (Tagalog)
- Dark mode

---

## GitHub Copilot Prompts (Copy-Paste Ready)

### For Dashboard:

```
Create a Next.js component called TransactionDashboard that displays a vertical list of gold transaction cards. Each card should show batch ID, weight, status (with color coding), date, and origin/destination. Use Tailwind for styling with smooth hover effects and subtle pulse animation on flagged items. Make it mobile-first.
```

### For Story Card:

```
Build a swipeable story card component using Framer Motion. The card should display a stage icon, title, visual placeholder, short description, and an expandable metadata section. Include swipe detection to navigate between cards with spring animations. Use Tailwind for layout.
```

### For Ledger Animation:

```
Create a ledger activation animation using Framer Motion. Show blocks forming from bottom, connecting with lines, and timestamps appearing. Should last 2-3 seconds with a gentle glow effect. Use Tailwind for styling and particles.
```

### For OpenAI Route:

```
Create a Next.js API route at /api/generate-transactions that calls OpenAI's GPT-4 to generate realistic gold transaction data for BSP. The prompt should request 10-15 transactions with complete provenance trails (7 stages each). Return as JSON. Include error handling.
```

---

## Final Notes

This is a **demo-realistic** app. The ledger is simulated, but the UX should feel production-ready. Focus on:

1. Smooth animations
2. Clear visual hierarchy
3. Trust-building UI patterns
4. Mobile performance

The app teaches through experience, not explanation.

Build quality over quantity - perfect 1 transaction flow before duplicating.

---

**Ready to build? Start with Phase 1 and use the Copilot prompts above! 🚀**
