# Proposal: Add Pinch-to-Zoom to Spatial Provenance Map

## Summary

Enhance the `SpatialProvenanceMap` component by adding pinch-to-zoom (mobile) and scroll-to-zoom (desktop) functionality. This allows users to inspect the high-fidelity map canvas with greater detail beyond the standard pan-only navigation.

## Motivation

The current 1800x1000px map canvas is fixed in scale. Mobile users with smaller screens may find it difficult to see individual stage details or get a high-level overview of the entire 8-stage journey. Adding standard zoom gestures (pinch and wheel) significantly improves the UI/UX for spatial navigation.

## Capabilities

- **map-navigation**: Support for scaling the map canvas container using multi-touch gestures and mouse wheel events.

## Risks & Mitigations

- **Interaction Conflict**: Dragging and pinching simultaneously can cause jitter. _Mitigation_: Ensure the drag constraints and scale updates are synchronized using `framer-motion` MotionValues.
- **Performance**: Rapid scaling of a large SVG/Image canvas can hit frame budget. _Mitigation_: Use CSS `will-change: transform` and hardware-accelerated transforms via `framer-motion`.
- **UX Complexity**: Users might get "lost" if they zoom too deep or out. _Mitigation_: Implement reasonable min/max zoom limits (e.g., 0.5x to 2x).
