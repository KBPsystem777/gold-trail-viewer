# Spec Delta: Map Navigation Zoom

## MODIFIED Requirements

### Requirement: Multi-Touch Zoom Support

- The `SpatialProvenanceMap` component SHALL support pinch-to-zoom gestures on multi-touch devices.
- The zoom scale SHALL be constrained within a range of `0.5x` to `2.0x`.

#### Scenario: User pinches to zoom in

- **Given** a user is viewing the transaction provenance map on a touch device
- **When** the user performs a pinch-open gesture (moving two fingers apart)
- **Then** the map canvas SHALL increase in scale smoothly.

### Requirement: Desktop Scroll Zoom Support

- The `SpatialProvenanceMap` component SHALL support zooming via the mouse wheel on desktop devices.

#### Scenario: User scrolls to zoom out

- **Given** a user is viewing the map on a desktop device
- **When** the user scrolls the mouse wheel backwards
- **Then** the map canvas SHALL decrease in scale smoothly until it hits the `0.5x` limit.
