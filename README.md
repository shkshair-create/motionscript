# MotionScript

**A free, open-source language and creative studio for 2D and 3D motion graphics.**

MotionScript aims to make motion design programmable with a readable `.motion` file format. The project begins with a working 2D browser prototype and is designed to grow toward 3D scenes, a timeline, and desktop tooling.

## Try the prototype

Open `index.html` in a modern browser. No package installation, paid API, or build step is required. Edit the sample code and press **Run scene**.

## Example

```motion
scene "Orbit Study" {
  background "#10152b"
  object "Orb" {
    shape circle
    color "#36d9ff"
    position 50, 50
    radius 12
    animate {
      rotate 0, 360
      duration 4s
      easing smooth
      loop true
    }
  }
  render {
    resolution 1280, 720
    fps 60
    duration 8s
  }
}
```

## Current status

**Prototype 0.2:** a 2D scene parser, multi-object canvas preview, keyframe interpolation, and a scrub-able timeline. This is still an early foundation, not a complete production renderer. 3D rendering, a visual keyframe editor, video export, and desktop packaging remain future milestones.

## Roadmap

- [x] Initial browser prototype and example scene\n- [x] Multi-object keyframe animation and timeline scrubbing
- [ ] Lexer, parser, and diagnostics as a reusable language core
- [ ] 2D paths, text, gradients, layers, and effects
- [ ] Timeline, keyframes, easing, and reusable animation clips
- [ ] 3D geometry, materials, cameras, and lighting
- [ ] Browser Studio with project management
- [ ] Desktop app
- [ ] Image sequence and video export
- [ ] Language reference and test suite

## Principles

- Free and open source; no required paid services.
- Local-first project files with a readable syntax.
- Keep the scene model separate from rendering backends.
- Build incrementally, with examples and tests.

## License

MIT. See [LICENSE](LICENSE).
