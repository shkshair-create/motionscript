# MotionScript syntax — draft 0.5

MotionScript is an experimental, readable scene language. Version 0.5 adds PNG frame export, consistent vector path scaling, and basic render-setting validation.

## Gradient fills

Add a gradient block to an object. Stops use offsets from 0 to 1 and a color:

```motion
object "Glow" {
  shape circle
  position 50, 50
  radius 20
  gradient {
    angle 35
    stop 0 "#22d3ee"
    stop 1 "#7c3aed"
  }
}
```

## Vector paths

Path coordinates are percentage-like canvas coordinates relative to the object's translated origin; the preview scales both axes consistently against the shorter canvas dimension. Commands are `moveTo`, `lineTo`, `curveTo` (three coordinate pairs), and `close`.

```motion
object "Wave" {
  shape path
  position 50, 50
  stroke "#fbbf24"
  strokeWidth 5
  path {
    moveTo -20, 12
    curveTo -10, -22, 10, 22, 20, -12
  }
}
```

Paths currently render as strokes. Use the **Export PNG** control to save the currently displayed frame. Gradient fills are supported on the standard filled shapes. Paths and gradients can be combined with position, rotation, scale, opacity, layers and keyframes.

## Existing features

Shapes: `circle`, `square`, `rect`, `triangle`, `text`, and `path`. Objects draw in ascending `layer` order. Keyframes animate `position`, `rotate`, `scale`, `radius`, and `opacity`.

## Limitations

The browser preview is a lightweight 2D Canvas renderer. It does not yet provide node editing, SVG import, 3D rendering, audio, or video export. PNG export saves the current preview frame at the canvas pixel dimensions (1280 × 720). Render resolution and FPS remain scene metadata rather than configurable export controls; video export is not included yet.
