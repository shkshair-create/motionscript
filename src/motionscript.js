/* MotionScript 0.3 — scene parser with text, layers and visual properties. */
(function(global){
  "use strict";
  function tokenize(source){
    const re=/\s+|\/\/[^\n]*|"(?:\\.|[^"\\])*"|#[0-9a-fA-F]{3,8}\b|[-+]?(?:\d*\.\d+|\d+)(?:s)?|[A-Za-z_][\w-]*|[{}(),]/gy;
    const out=[];let p=0;
    while(p<source.length){re.lastIndex=p;const m=re.exec(source);if(!m)throw new Error("Unexpected character at column "+(p+1));p=re.lastIndex;const v=m[0];if(/^\s+$/.test(v)||v.startsWith("//"))continue;out.push(v);}
    return out;
  }
  function parse(source){
    const t=tokenize(source);let i=0;
    const peek=()=>t[i],take=()=>t[i++];
    const need=v=>{const got=take();if(got!==v)throw new Error("Expected '"+v+"', got "+(got||"end of file"));};
    const word=()=>{const v=take();if(v===undefined)throw new Error("Unexpected end of scene");return v;};
    const num=()=>{const v=word(),n=parseFloat(v);if(!Number.isFinite(n))throw new Error("Expected number, got "+v);return n;};
    const pair=()=>{const x=num();need(",");return [x,num()];};
    const str=()=>{const v=word();if(!v.startsWith('"'))throw new Error("Expected quoted string");return JSON.parse(v);};
    const scene={name:"Untitled",background:"#10152b",objects:[],render:{duration:8,fps:60,resolution:[1280,720]}};
    need("scene");scene.name=str();need("{");
    while(peek()!=="}"){
      const k=word();
      if(k==="background")scene.background=word();
      else if(k==="object"){
        const o={name:str(),shape:"circle",color:"#36d9ff",position:[50,50],radius:10,rotation:0,scale:1,opacity:1,layer:0,keyframes:[]};
        need("{");
        while(peek()!=="}"){
          const prop=word();
          if(prop==="shape")o.shape=word();
          else if(prop==="color")o.color=word();
          else if(prop==="text")o.text=str();
          else if(prop==="position")o.position=pair();
          else if(prop==="radius")o.radius=num();
          else if(prop==="scale")o.scale=num();
          else if(prop==="fontSize")o.fontSize=num();
          else if(prop==="opacity")o.opacity=num();
          else if(prop==="stroke")o.stroke=word();
          else if(prop==="strokeWidth")o.strokeWidth=num();
          else if(prop==="layer")o.layer=num();
          else if(prop==="animate"){
            need("{");while(peek()!=="}"){const a=word();if(a==="rotate"){o.rotationFrom=num();need(",");o.rotationTo=num();}else if(a==="duration")o.duration=num();else if(a==="easing")o.easing=word();else if(a==="loop")o.loop=word()==="true";else throw new Error("Unknown animation property: "+a);}need("}");
          }else if(prop==="keyframes"){
            need("{");while(peek()!=="}"){const time=num();need("{");const frame={time};while(peek()!=="}"){const f=word();if(f==="position")frame.position=pair();else if(f==="rotate")frame.rotation=num();else if(f==="scale")frame.scale=num();else if(f==="radius")frame.radius=num();else if(f==="opacity")frame.opacity=num();else throw new Error("Unknown keyframe property: "+f);}need("}");o.keyframes.push(frame);}need("}");
          }else throw new Error("Unknown object property: "+prop);
        }
        need("}");
        if(o.shape==="text"&&!o.text)throw new Error('Text objects need a text "..." value');
        if(o.keyframes.length){o.keyframes.sort((a,b)=>a.time-b.time);if(o.keyframes[0].time!==0)o.keyframes.unshift({time:0,position:o.position,rotation:o.rotation,scale:o.scale,radius:o.radius,opacity:o.opacity});}
        else{o.duration=o.duration||4;o.loop=o.loop!==false;o.easing=o.easing||"smooth";o.keyframes=[{time:0,rotation:o.rotationFrom??0,position:o.position,scale:o.scale,radius:o.radius,opacity:o.opacity},{time:o.duration,rotation:o.rotationTo??360,position:o.position,scale:o.scale,radius:o.radius,opacity:o.opacity}];}
        scene.objects.push(o);
      }else if(k==="render"){
        need("{");while(peek()!=="}"){const r=word();if(r==="duration")scene.render.duration=num();else if(r==="fps")scene.render.fps=num();else if(r==="resolution")scene.render.resolution=pair();else throw new Error("Unknown render property: "+r);}need("}");
      }else throw new Error("Unknown scene property: "+k);
    }
    need("}");if(i!==t.length)throw new Error("Unexpected content after scene");
    scene.objects.sort((a,b)=>a.layer-b.layer);
    return scene;
  }
  global.MotionScript={parse,version:"0.3.0"};
})(window);
