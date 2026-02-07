# Spec: PWA Setup Capability

## ADDED Requirements

### Requirement: Mobile-First PWA Manifestation

The system MUST be discoverable and installable as a web app.

#### Scenario: Manifest Configuration

- **Given** the application root
- **When** inspected by a mobile browser
- **Then** it MUST provide a `manifest.json` with:
  - Name: "Gold Trail - BSP Provenance Tracker"
  - Theme Color: #D4AF37
  - Display: standalone
  - Portrait orientation lock

### Requirement: Offline Resilience

The system MUST be accessible without an active internet connection after the first load.

#### Scenario: Service Worker Registration

- **Given** a successful initial load
- **When** the network goes offline
- **Then** the service worker MUST serve cached static assets and previously fetched transaction data.
