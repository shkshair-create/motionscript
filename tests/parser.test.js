const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const sandbox={window:{}};
vm.runInNewContext(fs.readFileSync("src/motionscript.js","utf8"),sandbox);
const parse=sandbox.window.MotionScript.parse;

test("parses multiple objects and keyframes",()=>{
 const s=parse(`scene "Test" { object "Ball" { position 10, 20 radius 5 keyframes { 0s { position 10, 20 rotate 0 scale 1 } 2s { position 80, 70 rotate 180 scale 2 } } } object "Box" { shape square color "#ffffff" position 50, 50 radius 4 } render { resolution 1280, 720 fps 60 duration 4s } }`);
 assert.equal(s.objects.length,2);assert.equal(s.objects[0].keyframes[1].rotation,180);assert.equal(s.render.duration,4);
});
test("keeps legacy animate syntax",()=>{
 const s=parse(`scene "Spin" { object "Orb" { animate { rotate 0, 360 duration 3s easing linear loop true } } }`);
 assert.equal(s.objects[0].keyframes[1].time,3);assert.equal(s.objects[0].keyframes[1].rotation,360);
});
test("parses text, opacity, stroke and layer properties",()=>{
 const s=parse(`scene "Typography" { object "Label" { shape text text "Hello" color "#ffffff" position 50, 50 fontSize 40 opacity 0.8 layer 3 stroke "#00ffff" strokeWidth 2 keyframes { 0s { opacity 0 } 2s { opacity 1 } } } }`);
 const o=s.objects[0];assert.equal(o.text,"Hello");assert.equal(o.fontSize,40);assert.equal(o.opacity,0.8);assert.equal(o.layer,3);assert.equal(o.keyframes[1].opacity,1);
});
test("sorts objects by layer",()=>{
 const s=parse(`scene "Layers" { object "Top" { layer 5 } object "Back" { layer -1 } }`);
 assert.equal(s.objects[0].name,"Back");
});
test("rejects text shape without text",()=>assert.throws(()=>parse(`scene "Bad" { object "Label" { shape text } }`),/Text objects need/));
test("rejects unsupported properties",()=>assert.throws(()=>parse(`scene "Bad" { object "X" { wobble 4 } }`),/Unknown object property/));
