# Design: Pinch-to-Zoom Navigation

## Zoom Implementation

The zoom state will be managed using a `framer-motion` `MotionValue` (e.g., `scale`). This ensures smooth animations and compatibility with the existing `drag` motion.

### Web/Desktop Support

- **Event**: `onWheel` on the parent container.
- **Logic**: Update the `scale` value based on `deltaY`. Use a sensitivity multiplier to ensure smooth zooming.

### Mobile/Pinch Support

- **Event**: `onTouchStart`, `onTouchMove`, and `onTouchEnd` on the parent container.
- **Logic**:
  - On `touchstart`: If `touches.length === 2`, record the initial distance between pointers.
  - On `touchmove`: If `touches.length === 2`, calculate the current distance. The new scale is `initialScale * (currentDistance / initialDistance)`.
  - Bounds checking: Clamp the scale between `0.5` and `2.0`.

## Integration with Drag

The `drag` behavior on the `motion.div` will remain. However, the `dragConstraints` may need to be dynamic or the container padding adjusted to ensure the map doesn't disappear when zoomed out.

## UI Feedback (Optional/Future)

- A small zoom level indicator or reset button could be added later, but is out of scope for the initial "minimal" implementation.

## Tech Decisions

- No external libraries like `use-gesture`. We will implement a lightweight pinch-to-zoom logic directly in the `SpatialProvenanceMap` component using React refs and `framer-motion`.
