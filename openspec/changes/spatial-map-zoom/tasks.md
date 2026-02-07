# Tasks: Spatial Map Pinch-to-Zoom

- [x] Implementation of Zoom State
  - [x] Initialize `scale` MotionValue in `SpatialProvenanceMap.tsx`.
  - [x] Apply `style={{ scale }}` to the draggable `motion.div`.
- [x] Desktop Scroll Support
  - [x] Add `onWheel` handler to the map container.
  - [x] Implement logic to update `scale` based on scroll direction.
- [x] Mobile Pinch Support
  - [x] Add touch event listeners (`onTouchStart`, `onTouchMove`) to handle multi-touch.
  - [x] Calculate distance between two pointers and update `scale` proportionally.
- [x] Refinement and Constraining
  - [x] Implement clamping for the `scale` value (0.5 to 2.0).
  - [x] Verify that `drag` functionality still works correctly while zoomed.
- [x] Validation
  - [x] Run `openspec validate spatial-map-zoom --strict`.
