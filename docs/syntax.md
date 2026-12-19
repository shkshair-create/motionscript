# MotionScript syntax — draft 0.3

MotionScript is an experimental, readable scene language. The current browser preview is a lightweight 2D Canvas renderer.

## Scene and render settings

```motion
scene "My Scene" {
  background "#10152b"
  object "Orb" {
    shape circle
    color "#36d9ff"
    position 50, 50
    radius 9
  }
  render {
    resolution 1280, 720
    fps 60
    duration 8s
  }
}
```

Positions are percentages of the canvas. Radius is a percentage of its shorter dimension. Render resolution, FPS and duration are scene metadata; the preview uses its built-in 1280×720 canvas.

## Shapes and visual properties

Supported shapes: `circle`, `square`, `rect`, `triangle`, and `text`.

```motion
object "Caption" {
  shape text
  text "Hello Motion"
  color "#f8fafc"
  position 50, 15
  fontSize 42
  opacity 0.9
  stroke "#22d3ee"
  strokeWidth 1
  layer 2
}
```

Text objects require a quoted `text` value. `fontSize` is in canvas pixels. `opacity` ranges from 0 to 1. `stroke` and `strokeWidth` add an outline. Objects are drawn in ascending `layer` order; the default layer is 0.

## Keyframes

```motion
keyframes {
  0s { position 18, 50 rotate 0 scale 1 opacity 0.2 }
  2s { position 50, 28 rotate 180 scale 1.5 opacity 1 }
  4s { position 82, 50 rotate 360 scale 1 }
}
```

Supported animated properties: `position`, `rotate`, `scale`, `radius`, and `opacity`. Values interpolate between adjacent frames using smoothstep easing by default.

The legacy `animate` block remains supported:

```motion
animate {
  rotate 0, 360
  duration 4s
  easing smooth
  loop true
}
```

## Current limitations

The prototype has no path editor, gradient fills, audio, 3D renderer, video export, or draggable visual keyframe editor. The 2D renderer is a preview, not a production export engine.
