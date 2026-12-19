# MotionScript

MotionScript is a free, open-source experiment for describing and previewing motion graphics with a readable scene language.

## Current version: 0.5

The browser studio currently includes:
- A small `.motion` scene parser and editable code area
- 2D Canvas preview with circles, rectangles, squares, triangles and text
- Position, rotation, scale, radius and opacity keyframes
- Stroke styling, text sizing and layer ordering
- Timeline scrubbing and play/pause controls
- PNG export of the currently displayed frame
- Basic validation for render duration, FPS and resolution
- Parser tests using Node.js built-in test runner

## Run locally

Open `index.html` in a modern browser. No package install or build step is required.

To run parser tests with Node.js:

```bash
node --test
```

## Example

See [examples/orbit.motion](examples/orbit.motion) and [syntax documentation](docs/syntax.md).

## Roadmap

Next milestones: SVG import/export, stronger timeline controls, video export pipeline, then a renderer-independent 3D scene model.

## License

MIT. MotionScript has no required paid services or runtime dependencies.
