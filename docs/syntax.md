# MotionScript syntax — draft 0.2

The browser prototype supports the small language subset described here. Syntax is experimental and may evolve.

## Scene and objects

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

Supported shapes: `circle`, `square`, and `rect`. Positions are percentages of canvas width and height. Radius is a percentage of the shorter canvas dimension.

## Keyframes

Use a `keyframes` block. Each frame begins with a time in seconds followed by properties in braces:

```motion
keyframes {
  0s { position 18, 50 rotate 0 scale 1 }
  2s { position 50, 28 rotate 180 scale 1.5 }
  4s { position 82, 50 rotate 360 scale 1 }
}
```

Supported keyframe properties: `position x, y`, `rotate degrees`, `scale number`, and `radius number`. Values are interpolated between adjacent frames. The prototype uses smoothstep easing by default.

## Simple animation block

The earlier `animate` block remains supported:

```motion
animate {
  rotate 0, 360
  duration 4s
  easing smooth
  loop true
}
```

Supported easing values are `smooth` and `linear`. The simple animation block is converted internally into two keyframes.

## Timeline and current limitations

The Studio timeline slider scrubs through the scene duration. The current 2D Canvas preview supports basic geometric shapes and transform keyframes. Render resolution and FPS are descriptive settings; the preview canvas remains 1280×720. There is no visual keyframe drag editor, 3D renderer, text/path system, audio, or video export yet.
