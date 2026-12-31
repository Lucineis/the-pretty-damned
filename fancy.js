// Things falling through each level. Only the one on screen moves.
(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const K={dragan:["ember",26],rocco:["glitter",34],solomon:["spark",30],remiel:["feather",9],octavian:["dust",26],rafe:["leaf",14],thomas:["rain",60],king:["petal",14],tobias:["moth",5]};
const R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const make=(k,W,H,first)=>{const o={x:R(0,W),y:first?R(0,H):-20,p:R(0,6.3),r:R(1,2.4),vx:R(-8,8),vy:R(20,45),a:R(0,6.3),va:R(-1.2,1.2)};
 if(k==="ember"||k==="spark"){o.y=first?R(0,H):H+8;o.vy=k==="spark"?R(-150,-60):R(-60,-22);o.c=pick(["#ffb347","#ff7a2b","#ffe09a"])}
 if(k==="glitter"){o.vy=R(14,34);o.c=pick(["#ffd76a","#ff5a78","#fff0c0"]);o.r=R(1.2,3)}
 if(k==="feather"){o.r=R(9,17);o.vy=R(16,30);o.c=Math.random()<.14?"#f4f5ff":"#07070f"}
 if(k==="dust"){o.vy=R(-12,-3);o.y=first?R(0,H):H+5;o.c=pick(["#f5b3a6","#ffe3d6"]);o.r=R(.7,1.8)}
 if(k==="leaf"){o.r=R(5,9);o.c=pick(["#ff6b3d","#d5301a","#ffa14f","#a81c14"])}
 if(k==="rain"){o.vy=R(520,760);o.vx=-70}
 if(k==="petal"){o.r=R(6,11);o.vy=R(18,36);o.c=pick(["#fffdf4","#f6efdc","#ffffff"])}
 if(k==="moth"){o.r=R(9,16);o.x=first?R(0,W):-20;o.y=R(H*.05,H*.6);o.vx=R(14,30);o.vy=0}
 return o};
const draw=(k,x,o,t)=>{x.save();x.translate(o.x+(k==="rain"||k==="spark"?0:Math.sin(t*.9+o.p)*14),o.y);x.fillStyle=x.strokeStyle=o.c||"#cfe0f0";
 if(k==="ember"||k==="spark"||k==="dust"){const f=.55+.45*Math.sin(t*4+o.p);x.globalAlpha=.25*f;x.beginPath();x.arc(0,0,o.r*3.4,0,7);x.fill();x.globalAlpha=f;x.beginPath();x.arc(0,0,o.r,0,7);x.fill()}
 else if(k==="glitter"){x.globalAlpha=.35+.65*Math.abs(Math.sin(t*3+o.p));x.rotate(o.a);x.fillRect(-o.r,-o.r*Math.abs(Math.cos(t*4+o.p)),o.r*2,o.r*2*Math.abs(Math.cos(t*4+o.p)))}
 else if(k==="rain"){x.globalAlpha=.34;x.lineWidth=1.1;x.beginPath();x.moveTo(0,0);x.lineTo(-2.4,20);x.stroke()}
 else if(k==="feather"){x.rotate(Math.sin(t+o.p)*.8+o.p);x.globalAlpha=.92;x.beginPath();x.moveTo(0,-o.r);x.bezierCurveTo(o.r*.5,-o.r*.5,o.r*.42,o.r*.5,0,o.r);x.bezierCurveTo(-o.r*.42,o.r*.5,-o.r*.3,-o.r*.5,0,-o.r);x.fill();x.strokeStyle=o.c==="#07070f"?"#5b6296":"#b9bfe6";x.lineWidth=.9;x.beginPath();x.moveTo(0,-o.r);x.lineTo(0,o.r*1.4);x.stroke()}
 else if(k==="leaf"||k==="petal"){x.rotate(o.a+t*o.va);x.scale(1,.35+.65*Math.abs(Math.cos(t*1.3+o.p)));x.beginPath();x.moveTo(0,-o.r);x.bezierCurveTo(o.r,-o.r*.6,o.r*.8,o.r*.7,0,o.r);x.bezierCurveTo(-o.r*.8,o.r*.7,-o.r,-o.r*.6,0,-o.r);x.fill();if(k==="petal"){x.globalAlpha=.5;x.strokeStyle="#cdbf97";x.lineWidth=.8;x.stroke()}}
 else if(k==="moth"){x.translate(0,Math.sin(t*1.4+o.p)*22);x.rotate(.35*Math.sin(t+o.p));const f=.25+.75*Math.abs(Math.sin(t*9+o.p));x.fillStyle="#e9efe2";x.globalAlpha=.9;for(const s of[-1,1]){x.save();x.scale(s*f,1);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(o.r*1.1,-o.r,o.r*1.25,-o.r*.2);x.quadraticCurveTo(o.r*.9,o.r*.4,0,o.r*.2);x.quadraticCurveTo(o.r*.8,o.r*.9,o.r*.3,o.r*1.3);x.quadraticCurveTo(0,o.r*.8,0,0);x.fill();x.restore()}}
 x.restore()};
const start=s=>{const k=Object.keys(K).find(n=>s.classList.contains(n));if(!k||s.querySelector(".fx"))return;const[kind,n]=K[k],c=document.createElement("canvas"),x=c.getContext("2d");c.className="fx";c.setAttribute("aria-hidden","true");s.append(c);let W=0,H=0,L=[],on=false,last=0;
 const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=s.clientWidth;H=s.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);L=Array.from({length:Math.round(n*Math.min(2,Math.max(1,W/500)))},()=>make(kind,W,H,true))};
 size();new ResizeObserver(()=>{if(Math.abs(s.clientWidth-W)>2||Math.abs(s.clientHeight-H)>40)size()}).observe(s);
 const loop=now=>{if(!on)return;requestAnimationFrame(loop);if(document.hidden||now-last<33)return;const d=Math.min(.06,(now-last)/1e3),t=now/1e3;last=now;x.clearRect(0,0,W,H);L.forEach((o,i)=>{o.x+=o.vx*d;o.y+=o.vy*d;if(o.y>H+25||o.y<-30||o.x<-40||o.x>W+40)L[i]=o=make(kind,W,H,false);draw(kind,x,o,t)})};
 new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(loop)}on=v}).observe(s)};
document.querySelectorAll(".level").forEach(start);
const nine=document.querySelector("#ninth");if(nine)new MutationObserver(()=>nine.querySelectorAll(".level").forEach(start)).observe(nine,{childList:true})})();
