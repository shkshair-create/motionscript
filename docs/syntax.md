# MotionScript syntax — draft 0.1

This document describes the deliberately small subset supported by the browser prototype. The language is expected to evolve; syntax is not yet frozen.

## Scene

Every file starts with a named scene:

```motion
scene "My Scene" {
  background "#10152b"
  // objects and render settings go here
}
```

## Objects

Supported properties in prototype 0.1:

- `shape circle`, `shape square`, or `shape rect`
- `color "#RRGGBB"`
- `position x, y` where coordinates are percentages of the canvas
- `radius number` as a percentage of the shorter canvas dimension

## Animation

An object may contain an `animate` block:

```motion
animate {
  rotate 0, 360
  duration 4s
  easing smooth
  loop true
}
```

The current preview animates rotation. Supported easing values: `smooth` and `linear`. The duration accepts a number of seconds (for example, `4s`).

## Render settings

`render` supports `resolution width, height`, `fps number`, and `duration seconds`. The canvas preview currently uses a fixed 1280×720 drawing surface; render settings are descriptive metadata at this stage.

## Current limitations

The parser is a prototype and does not yet support nested groups, variables, paths, text objects, 3D geometry, materials, cameras, lighting, or exporting frames/video. Invalid or unsupported properties produce an error message in the preview status line.
