const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync("src/motionscript.js", "utf8"), sandbox);
const parse = sandbox.window.MotionScript.parse;

test("parses a scene with multiple objects and keyframes", () => {
  const scene = parse(`scene "Test" {
    background "#000000"
    object "Ball" {
      shape circle
      color "#00ffcc"
      position 10, 20
      radius 5
      keyframes {
        0s { position 10, 20 rotate 0 scale 1 }
        2s { position 80, 70 rotate 180 scale 2 }
      }
    }
    object "Box" { shape square color "#ffffff" position 50, 50 radius 4 }
    render { resolution 1280, 720 fps 60 duration 4s }
  }`);
  assert.equal(scene.name, "Test");
  assert.equal(scene.objects.length, 2);
  assert.equal(scene.objects[0].keyframes.length, 2);
  assert.equal(scene.objects[0].keyframes[1].rotation, 180);
  assert.equal(scene.render.duration, 4);
});

test("converts simple animate block into keyframes", () => {
  const scene = parse(`scene "Spin" {
    object "Orb" {
      animate { rotate 0, 360 duration 3s easing linear loop true }
    }
  }`);
  assert.equal(scene.objects[0].keyframes.length, 2);
  assert.equal(scene.objects[0].keyframes[1].time, 3);
  assert.equal(scene.objects[0].keyframes[1].rotation, 360);
});

test("rejects unsupported properties with a useful error", () => {
  assert.throws(() => parse(`scene "Bad" { object "X" { wobble 4 } }`), /Unknown object property/);
});
