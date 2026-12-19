(() => {
  const editor=document.getElementById("code"),canvas=document.getElementById("stage"),ctx=canvas.getContext("2d");
  const lines=document.getElementById("lineNumbers"),message=document.getElementById("message"),clock=document.getElementById("clock"),scrub=document.getElementById("scrub");
  const sample=`scene "MotionScript 0.3 Showcase" {
  background "#10152b"
  object "Orbit" {
    shape circle
    color "#36d9ff"
    position 50, 50
    radius 8
    stroke "#eafaff"
    strokeWidth 2
    keyframes {
      0s { position 18, 50 rotate 0 scale 1 }
      2s { position 50, 28 rotate 180 scale 1.5 }
      4s { position 82, 50 rotate 360 scale 1 }
      6s { position 50, 72 rotate 540 scale 0.8 }
      8s { position 18, 50 rotate 720 scale 1 }
    }
  }
  object "Title" {
    shape text
    text "MOTION IN MOTION"
    color "#f8fafc"
    position 50, 13
    fontSize 34
    opacity 1
    layer 2
    keyframes {
      0s { opacity 0.25 }
      2s { opacity 1 }
      8s { opacity 1 }
    }
  }
  object "Accent" {
    shape triangle
    color "#a78bfa"
    position 50, 50
    radius 5
    layer 1
    keyframes {
      0s { rotate 0 scale 1 }
      8s { rotate 360 scale 1.8 }
    }
  }
  render {
    resolution 1280, 720
    fps 60
    duration 8s
  }
}`;
  editor.value=sample;let scene=null,start=performance.now(),paused=false,elapsed=0,raf=0;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function syncLines(){lines.textContent=Array.from({length:editor.value.split("\n").length},(_,i)=>i+1).join("\n");}
  function sampleObject(o,time){
    const f=o.keyframes;let a=f[0],b=f[f.length-1];
    for(let j=0;j<f.length-1;j++)if(time>=f[j].time&&time<=f[j+1].time){a=f[j];b=f[j+1];break;}
    const span=Math.max(.0001,b.time-a.time);let p=clamp((time-a.time)/span,0,1);
    if(o.easing!=="linear")p=p*p*(3-2*p);
    const mix=(x,y)=>x+(y-x)*p;
    const value=(key,fallback)=>mix(a[key]??fallback,b[key]??a[key]??fallback);
    const posA=a.position||o.position,posB=b.position||posA;
    return {position:[mix(posA[0],posB[0]),mix(posA[1],posB[1])],rotation:value("rotation",0),scale:value("scale",1),radius:value("radius",o.radius),opacity:value("opacity",o.opacity??1)};
  }
  function draw(time){
    if(!scene)return;const w=canvas.width,h=canvas.height;
    ctx.clearRect(0,0,w,h);ctx.fillStyle=scene.background;ctx.fillRect(0,0,w,h);
    ctx.strokeStyle="#ffffff0a";ctx.lineWidth=1;
    for(let x=0;x<w;x+=64){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}
    for(let y=0;y<h;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
    scene.objects.forEach(o=>{
      const d=o.keyframes[o.keyframes.length-1].time||scene.render.duration;
      const t=o.loop===false?clamp(time,0,d):((time%d)+d)%d,s=sampleObject(o,t);
      const x=s.position[0]/100*w,y=s.position[1]/100*h,r=s.radius/100*Math.min(w,h)*s.scale;
      ctx.save();ctx.globalAlpha=clamp(s.opacity,0,1);ctx.translate(x,y);ctx.rotate(s.rotation*Math.PI/180);
      ctx.shadowColor=o.color;ctx.shadowBlur=18;ctx.fillStyle=o.color;ctx.strokeStyle=o.stroke||"#ffffff";ctx.lineWidth=o.strokeWidth||1;
      if(o.shape==="text"){
        ctx.font="700 "+(o.fontSize||32)+"px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(o.text,0,0);
        if(o.stroke)ctx.strokeText(o.text,0,0);
      }else if(o.shape==="square"||o.shape==="rect"){ctx.fillRect(-r,-r,r*2,r*2);if(o.stroke)ctx.strokeRect(-r,-r,r*2,r*2);}
      else if(o.shape==="triangle"){ctx.beginPath();ctx.moveTo(0,-r);ctx.lineTo(r,r);ctx.lineTo(-r,r);ctx.closePath();ctx.fill();if(o.stroke)ctx.stroke();}
      else{ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();if(o.stroke)ctx.stroke();}
      ctx.shadowBlur=0;
      if(o.shape!=="text"){ctx.fillStyle="#eafaff";ctx.font="600 14px system-ui";ctx.textAlign="center";ctx.fillText(o.name,0,r+25);}
      ctx.restore();
    });
    scrub.value=String(Math.round(time*100));clock.textContent=time.toFixed(2)+"s / "+scene.render.duration+"s";
  }
  function tick(now){if(!scene||paused)return;const t=(now-start)/1000;draw(t);raf=requestAnimationFrame(tick);}
  function run(){try{scene=MotionScript.parse(editor.value);scrub.max=String(scene.render.duration*100);elapsed=0;paused=false;start=performance.now();document.getElementById("pause").textContent="Ⅱ Pause";message.style.color="";message.textContent="✓ Parsed · "+scene.objects.length+" objects · "+scene.objects.reduce((n,o)=>n+o.keyframes.length,0)+" keyframes";cancelAnimationFrame(raf);draw(0);raf=requestAnimationFrame(tick);}catch(e){message.style.color="#fca5a5";message.textContent="⚠ "+e.message;}}
  editor.addEventListener("input",()=>{syncLines();message.style.color="";});editor.addEventListener("scroll",()=>{lines.scrollTop=editor.scrollTop;});
  document.getElementById("run").addEventListener("click",run);
  document.getElementById("reset").addEventListener("click",()=>{editor.value=sample;syncLines();run();});
  document.getElementById("pause").addEventListener("click",e=>{if(!scene)return;if(paused){start=performance.now()-elapsed*1000;paused=false;e.currentTarget.textContent="Ⅱ Pause";raf=requestAnimationFrame(tick);}else{elapsed=(performance.now()-start)/1000;paused=true;cancelAnimationFrame(raf);e.currentTarget.textContent="▶ Play";draw(elapsed);}});
  scrub.addEventListener("input",()=>{if(!scene)return;paused=true;cancelAnimationFrame(raf);elapsed=Number(scrub.value)/100;draw(elapsed);document.getElementById("pause").textContent="▶ Play";});
  syncLines();run();
})();
