# Spec: Spatial Provenance Map Capability

## ADDED Requirements

### Requirement: 2D Spatial Navigation

The system MUST provide an interactive 2D map environment for exploring gold provenance (Gather Town style).

#### Scenario: Visualizing the Provenance Trail

- **Given** a transaction with 7 journey sites
- **When** the map is loaded
- **Then** it MUST display:
  - A scrollable/draggable 2D canvas.
  - Path indicators (Ledger Spine) connecting sites.
  - Interactive `JourneySite` nodes for: Mining, Assay, Refinement, Weighing, Transport, BSP Reception, Vault Storage.
- **And** a `GoldBatchAvatar` MUST move along the path to indicate the current state of the batch.

### Requirement: Site Interaction & Context

The system MUST allow users to interact with locations on the map to see verified data.

#### Scenario: Tapping a Journey Site

- **Given** the user is on the Spatial Map
- **When** the user taps a `JourneySite` node
- **Then** a `MetadataDrawer` MUST expand providing:
  - Site Title and Description.
  - Responsible Party and Timestamp.
  - Verified Hash (with typing effect and copy button).
  - Digital Signature status.
