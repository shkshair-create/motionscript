(() => {
  const editor=document.getElementById("code"), canvas=document.getElementById("stage"), ctx=canvas.getContext("2d");
  const lines=document.getElementById("lineNumbers"), message=document.getElementById("message"), clock=document.getElementById("clock");
  const sample=`scene "Orbit Study" {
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
}`;
  editor.value=sample;let scene=null,start=performance.now(),paused=false,elapsed=0,raf=0;
  function syncLines(){lines.textContent=Array.from({length:editor.value.split("\n").length},(_,i)=>i+1).join("\n");}
  function draw(now){
    if(!scene)return;
    const seconds=paused?elapsed:(now-start)/1000;
    ctx.fillStyle=scene.background;ctx.fillRect(0,0,canvas.width,canvas.height);
    // Subtle background grid
    ctx.strokeStyle="#ffffff0a";ctx.lineWidth=1;for(let x=0;x<canvas.width;x+=64){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke();}for(let y=0;y<canvas.height;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke();}
    scene.objects.forEach((o,index)=>{
      let p=seconds/o.duration;if(o.loop)p=((p%1)+1)%1;else p=Math.min(1,Math.max(0,p));
      if(o.easing==="smooth")p=p*p*(3-2*p);
      const angle=(o.from+(o.to-o.from)*p)*Math.PI/180;
      const x=o.position[0]/100*canvas.width,y=o.position[1]/100*canvas.height,r=o.radius/100*Math.min(canvas.width,canvas.height);
      ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.shadowColor=o.color;ctx.shadowBlur=28;ctx.fillStyle=o.color;
      if(o.shape==="square"||o.shape==="rect"){ctx.fillRect(-r,-r,r*2,r*2);}else{ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.fill();}
      ctx.shadowBlur=0;ctx.fillStyle="#eafaff";ctx.font="600 17px system-ui";ctx.textAlign="center";ctx.fillText(o.name,0,r+30);ctx.restore();
    });
    clock.textContent=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(Math.floor(seconds%60)).padStart(2,"0");
    raf=requestAnimationFrame(draw);
  }
  function run(){try{scene=MotionScript.parse(editor.value);start=performance.now()-elapsed*1000;paused=false;document.getElementById("pause").textContent="Ⅱ Pause";message.textContent="✓ Scene parsed · "+scene.objects.length+" object(s)";cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);}catch(e){message.textContent="⚠ "+e.message;message.style.color="#fca5a5";}}
  editor.addEventListener("input",()=>{syncLines();message.style.color="";});editor.addEventListener("scroll",()=>{lines.scrollTop=editor.scrollTop;});
  document.getElementById("run").addEventListener("click",()=>{elapsed=0;run();});
  document.getElementById("reset").addEventListener("click",()=>{editor.value=sample;syncLines();elapsed=0;run();});
  document.getElementById("pause").addEventListener("click",e=>{if(!scene)return;if(paused){start=performance.now()-elapsed*1000;paused=false;e.currentTarget.textContent="Ⅱ Pause";raf=requestAnimationFrame(draw);}else{elapsed=(performance.now()-start)/1000;paused=true;cancelAnimationFrame(raf);e.currentTarget.textContent="▶ Play";draw(performance.now());}});
  syncLines();run();
})();