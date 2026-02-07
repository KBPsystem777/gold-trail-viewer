# Spec: Ledger Activation Capability

## ADDED Requirements

### Requirement: High-Fidelity Transition Animation

The system MUST display an interactive transition animation when a transaction is selected.

#### Scenario: Ledger Anchoring Visualization

- **Given** a transaction ID has been selected
- **When** the transition screen loads
- **Then** it MUST show:
  - The selected card zooming to center
  - Blocks forming from the bottom of the screen
  - Animated lines connecting blocks (hash chains)
  - A "Recording to Ledger..." typing effect
- **And** it MUST auto-transition to the Provenance Timeline after 2-3 seconds.
