# Spec: Dashboard Capability

## ADDED Requirements

### Requirement: Transaction List Rendering

The system MUST render a vertical list of 10-20 gold transaction cards.

#### Scenario: Displaying Card Details

- **Given** a list of transactions from the data layer
- **When** the dashboard is loaded
- **Then** each card MUST display:
  - Batch ID (e.g., AURO-2026-0001)
  - Weight in kg
  - Cebuana branch name (somewhere near the BSP approved minahang bayan sites)
  - Assay value (e.g., 99.5% purity, weight - 20g, 1.5kg)
  - Status badge (Settled, In Transit, Flagged)
  - Date of transaction
  - Name of SSM (Small Scale Miner) Mining cooperative
  - Origin and Destination locations

#### Scenario: Visual Pulse for Flagged Items

- **Given** a transaction with "Flagged" status
- **When** viewed on the dashboard
- **Then** it MUST have a subtle red pulse animation to draw attention.

### Requirement: Navigation to Specific Transaction

The system MUST allow navigating to a detailed view of a single transaction.

#### Scenario: Tapping a Transaction Card

- **Given** a user is on the dashboard
- **When** the user taps a transaction card
- **Then** the app MUST navigate to `/transaction/[id]` initiating the Ledger Activation sequence.
