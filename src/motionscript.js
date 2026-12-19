/* MotionScript 0.1 — tiny starter parser. This is intentionally a limited subset. */
(function(global){
  "use strict";
  function tokenize(source){
    const pattern=/\s+|\/\/[^\n]*|"(?:\\.|[^"\\])*"|#[0-9a-fA-F]{3,8}\b|[-+]?(?:\d*\.\d+|\d+)(?:s)?|[A-Za-z_][\w-]*|[{}(),]/gy;
    const tokens=[];let pos=0;
    while(pos<source.length){pattern.lastIndex=pos;const m=pattern.exec(source);if(!m)throw new Error("Unexpected character at "+(pos+1));pos=pattern.lastIndex;const v=m[0];if(/^\s+$/.test(v)||v.startsWith("//"))continue;tokens.push(v);}
    return tokens;
  }
  function parse(source){
    const t=tokenize(source);let i=0;
    const peek=()=>t[i];const take=()=>t[i++];const need=v=>{if(take()!==v)throw new Error("Expected '"+v+"' near token "+i);};
    const word=()=>{const v=take();if(v===undefined)throw new Error("Unexpected end of scene");return v;};
    const number=()=>{const v=word();const n=parseFloat(v);if(!Number.isFinite(n))throw new Error("Expected a number, got "+v);return n;};
    const pair=()=>{const x=number();need(",");return [x,number()];};
    const string=()=>{const v=word();if(!v.startsWith('"'))throw new Error("Expected quoted text");return JSON.parse(v);};
    const scene={name:"Untitled",background:"#10152b",objects:[],render:{duration:8,fps:60}};
    need("scene");scene.name=string();need("{");
    while(peek()!=="}"){
      const key=word();
      if(key==="background")scene.background=word();
      else if(key==="object"){
        const obj={name:string(),shape:"circle",color:"#36d9ff",position:[50,50],radius:12,rotation:0,from:0,to:360,duration:4,easing:"smooth",loop:true};
        need("{");
        while(peek()!=="}"){
          const k=word();
          if(k==="shape")obj.shape=word();
          else if(k==="color")obj.color=word();
          else if(k==="position")obj.position=pair();
          else if(k==="radius")obj.radius=number();
          else if(k==="animate"){
            need("{");
            while(peek()!=="}"){
              const a=word();
              if(a==="rotate"){obj.from=number();need(",");obj.to=number();}
              else if(a==="duration")obj.duration=number();
              else if(a==="easing")obj.easing=word();
              else if(a==="loop")obj.loop=word()==="true";
              else throw new Error("Unknown animation property: "+a);
            }need("}");
          }else throw new Error("Unknown object property: "+k);
        }need("}");scene.objects.push(obj);
      }else if(key==="render"){
        need("{");
        while(peek()!=="}"){
          const k=word();
          if(k==="duration")scene.render.duration=number();
          else if(k==="fps")scene.render.fps=number();
          else if(k==="resolution"){scene.render.resolution=pair();}
          else throw new Error("Unknown render property: "+k);
        }need("}");
      }else throw new Error("Unknown scene property: "+key);
    }
    need("}");if(i!==t.length)throw new Error("Unexpected content after scene");
    return scene;
  }
  global.MotionScript={parse:parse,version:"0.1.0"};
})(window);
