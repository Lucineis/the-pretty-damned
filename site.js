const $=(s,r=document)=>r.querySelector(s),by=id=>[...MEN,NINTH].find(m=>m.id===id);
const HOLE='<svg viewBox="0 0 40 56" aria-hidden="true"><rect x="1.500" y="1.500" width="37" height="53" fill="none" stroke="currentColor" stroke-width="3"/><g class="slot"><path fill="currentColor" d="M20 14a7 7 0 0 1 3.500 13L27 43H13l3.500-16A7 7 0 0 1 20 14z"/></g></svg>';
const shot=m=>(window.PLACES||[]).includes(m.id)?`<div class="shot"><img src="img/places/${m.id}.webp" alt="${m.place}" width="1080" height="720" loading="lazy"></div>`:"";
// His own moving banner: the big sharp one on a computer, the small one on a phone
const banner=m=>{const f=`img/banners/${m.id}${matchMedia("(min-width:1000px)").matches?"-xl":""}`,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;return `<div class="banner"><video src="${f}.mp4" poster="${f}.webp" width="960" height="320" muted loop playsinline ${calm?"controls":"autoplay"} aria-label="${m.name}'s animated banner"></video></div>`};
const short=m=>m.id==="king"?"The King":m.name;

$(".strata").innerHTML=MEN.map((m,i)=>`<a class="${m.id}" href="#level-${i+1}" aria-label="Level ${i+1}, ${m.name}"><img src="img/men/${m.id}-eyes.webp" srcset="img/men/${m.id}-eyes.webp 780w, img/men/${m.id}-eyes-xl.webp 1560w" sizes="(min-width:1000px) 1500px, 200px" alt=""><b>${short(m)}</b></a>`).join("");
$("#levels").innerHTML=MEN.map((m,i)=>`<section class="level ${m.id}" id="level-${i+1}" data-n="${i+1}"><div class="face"><img src="img/men/${m.id}.webp" alt="${m.name}, ${m.title}" width="960" height="1440" ${i>1?'loading="lazy"':""}></div><div class="words"><i class="seal" aria-hidden="true">${i+1}</i><i class="c4"></i><h2>${m.name}</h2><p class="who">${m.title}. <span>Level ${i+1}, ${m.place}.</span></p><p class="hook">${m.hook}</p>${shot(m)||'<div class="view" aria-hidden="true"></div>'}<p class="where">${m.place_text}</p><button class="go" data-man="${m.id}">Meet ${m.last?"the King":m.name}</button></div></section>`).join("");

// The crack under the King's garden. The page forgets Tobias every time you leave. He remembers how often you've been.
{const c=$("#crack"),box=$("#ninth");c.onclick=()=>{if(box.hidden){let k=0;try{k=+localStorage.getItem("tobias")||0;localStorage.setItem("tobias",k+1)}catch(e){}
  const hi=k?`“Hello. I'm Tobias. You've found me ${k===1?"once":k===2?"twice":k+" times"} before. You won't remember.”`:"“Hello. Oh, my goodness. Can you see me?”",m=NINTH;
  box.innerHTML=`<section class="level tobias" id="level-9" data-n="9"><div class="face"><img src="img/men/tobias.webp" alt="${m.name}, ${m.title}" width="960" height="1440"></div><div class="words"><i class="seal" aria-hidden="true">9</i><i class="c4"></i><h2>${m.name}</h2><p class="who">${m.title}. <span>Level 9, ${m.place}.</span></p><p class="hook">${hi.replaceAll("'","’")}</p>${shot(m)}<p class="where">${m.hook} ${m.place_text}</p><button class="go" data-man="tobias">Meet Tobias</button></div></section>`;
  box.hidden=false;c.setAttribute("aria-expanded","true");at.observe($("#level-9"))}
 $("#level-9").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}}

// On a phone the words sit under the painting, so after a tap bring them up into view
const toView=box=>{if(innerWidth>859)return;const r=box.getBoundingClientRect(),d=Math.min(r.bottom-innerHeight+96,r.top-12);if(d>0)scrollBy({top:d,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})};

// The map: each level is a strip of the painting, and these are where the strips start, out of 1536
{const Y=[4,176,332,494,696,868,1054,1256,1532],box=$(".tier"),tiers=$(".tiers"),name=m=>m.last?"the King":m.name;
 const go=i=>{const m=MEN[i];tiers.querySelectorAll("button").forEach((b,k)=>b.setAttribute("aria-pressed",k===i));box.className="tier "+m.id;
  box.innerHTML=`<p class="n">Level ${i+1}</p><h3>${m.place}</h3>${shot(m)}<p>${m.place_text}</p><button class="go" data-man="${m.id}">Meet ${name(m)}</button>`};
 MEN.forEach((m,i)=>{const b=document.createElement("button");b.style.top=Y[i]/15.36+"%";b.style.height=(Y[i+1]-Y[i]-4)/15.36+"%";b.setAttribute("aria-label",`Level ${i+1}, ${m.place}`);b.onclick=()=>{go(i);toView(box)};tiers.append(b)});go(0)}

// Small button that says how deep you are and takes you back to the top
const lift=$(".lift");
new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)lift.hidden=true}).observe($(".hero"));
const at=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){const s=e.target,n=s.dataset.n;lift.hidden=false;lift.className="lift "+(n?(MEN[n-1]||NINTH).id:"dragan");{const w=n==9?"There is no level 9. Go back up":n?`Level ${n}, go back up`:"Go back up";lift.setAttribute("aria-label",w);lift.title=w;lift.innerHTML=`<span><svg viewBox="0 0 20 12" aria-hidden="true"><path d="M2 10l8-8 8 8" fill="none" stroke="currentColor" stroke-width="3"/></svg>${n?n==9?"?":n:""}</span>`}}},{rootMargin:"-50% 0px -50% 0px"});
document.querySelectorAll(".level,.part").forEach(s=>at.observe(s));

// The girls' pictures: any of .jpg .png .webp .jpeg works. The keyhole stays until one is found.
const found={};
function pic(path,cb){if(path in found){found[path]&&cb(found[path]);return}
 const ext=["jpg","png","webp","jpeg"];let i=0;const t=new Image;t.onload=()=>{found[path]=t.src;cb(t.src)};t.onerror=()=>++i<ext.length?t.src=`img/${path}.${ext[i]}`:found[path]="";t.src=`img/${path}.${ext[0]}`}

document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)location.hash=b.dataset.man});
const ties=m=>`<ul class="ties">${Object.entries(m.ties).map(([k,v])=>`<li><button data-man="${k}">${by(k).name}</button><br>${v}</li>`).join("")}</ul>`;
const list=(a,f)=>a.length<2?a.map(f).join(""):a.slice(0,-1).map(f).join(", ")+" and "+f(a.at(-1));
const also=m=>{const l=MEN.filter(o=>o.ties[m.id]&&!m.ties[o.id]);return l.length?`<p class="also">Also mixed up with ${list(l,o=>`<button data-man="${o.id}">${o.last?"the King":o.name}</button>`)}.</p>`:""};

const dlg=$("#prof");let home=0;
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const link=(window.BOT_LINKS||{})[m.id],n=m.ninth?9:MEN.indexOf(m)+1;
 dlg.className=m.id;
 dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="prof">${banner(m)}<div class="pic"><img src="img/men/${m.id}.webp" alt="${m.name}"></div><div class="info">
 <h2 id="pname" tabindex="-1" autofocus>${m.name}</h2><p class="sub">${m.title}. Looks ${m.age}.</p><p class="hook">${m.hook}</p><p class="about">${m.about}</p>
 ${m.last?'<p class="warn">Play him last. His story gives away what he did to everybody else.</p>':""}
 ${m.ninth?'<p class="warn">Play him after the King. He gives away the King\'s biggest secret.</p>':""}
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.last?"the King":m.name}</a>`:""}
 <p class="quote">“${m.quote.replaceAll("'","’")}”</p>
 <div class="inpic"><img src="img/men/${m.id}.webp" alt="" width="960" height="1440" loading="lazy"></div>

 <h3>${m.place}</h3>${shot(m)}<p class="about">${m.ninth?`He's on level nine, which isn't there, and his key's ${m.key}.`:`His gate's on level ${n}, and his key's ${m.key}.`} You'll also meet:</p><ul class="house">${m.house.map(h=>`<li>${h}</li>`).join("")}</ul>
 <h3>${m.ninth?"The ones who forgot him":"Tangled up with"}</h3>${ties(m)}${also(m)}
 <button class="copy">Copy the link to this page</button></div></div>`;
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;document.title=m.name+" | The Pretty Damned"}
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{dlg.querySelector("video")?.pause();document.title="The Pretty Damned";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();

const mb=$(".mood");
function mood(k){mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
 $(".picks").innerHTML=`<p>${MOODS[k][1]}</p><ul>${MEN.filter(m=>m.moods.includes(k)&&!m.last).map(m=>`<li class="${m.id}"><button data-man="${m.id}"><img src="img/men/${m.id}-card.webp" alt="" width="528" height="660" loading="lazy"><span><b>${m.name}</b><em>${m.title}</em>${m.hook}</span></button></li>`).join("")}</ul>`}
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("laugh");

// The men in the order you'd meet them going down, with a line for every tie
const NS="http://www.w3.org/2000/svg",ws=$("#websvg"),Y=i=>42+i*79,seen=new Set;
MEN.forEach((m,i)=>{for(const k in m.ties){const j=MEN.indexOf(by(k)),key=[i,j].sort().join();if(seen.has(key))continue;seen.add(key);
 const l=document.createElementNS(NS,"path"),a=Math.min(i,j),b=Math.max(i,j),bulge=175+(b-a)*21;l.setAttribute("d",`M200 ${Y(a)}C${bulge+60} ${Y(a)} ${bulge+60} ${Y(b)} 200 ${Y(b)}`);l.setAttribute("class","tie");l.dataset.k=key;ws.append(l)}});
const linked=(a,b)=>seen.has([a,b].sort().join());
MEN.forEach((m,i)=>{const g=document.createElementNS(NS,"g");g.setAttribute("class","node");g.setAttribute("role","button");g.setAttribute("tabindex","0");g.setAttribute("aria-label",m.name);g.setAttribute("transform",`translate(36 ${Y(i)})`);
 g.innerHTML=`<rect x="-36" y="-39" width="205" height="78" fill="transparent"/><clipPath id="c${i}"><circle r="31"/></clipPath><image href="img/men/${m.id}-face.webp" x="-31" y="-31" width="62" height="62" clip-path="url(#c${i})"/><circle r="31"/><text x="46" y="9">${short(m)}</text>`;
 const f=()=>web(i);g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}});ws.append(g)});
function web(n){ws.querySelectorAll(".tie").forEach(l=>l.classList.toggle("on",l.dataset.k.split(",").includes(""+n)));
 ws.querySelectorAll(".node").forEach((g,i)=>{g.classList.toggle("on",i===n);g.classList.toggle("dim",i!==n&&!linked(n,i))});
 $(".webtext").innerHTML=`<h3>${MEN[n].name}</h3>${ties(MEN[n])}${also(MEN[n])}`}
web(0);

$(".secrets").innerHTML=SECRETS.map(([id,q,a])=>`<button class="door ${id}" aria-expanded="false">${HOLE}<span><b>${q}</b><span class="cover">Spoils ${by(id).last?"the King":by(id).name}. Tap to open it.</span><span class="truth">${a}</span></span></button>`).join("");
$(".secrets").addEventListener("click",e=>{const d=e.target.closest(".door");if(d)d.setAttribute("aria-expanded",d.getAttribute("aria-expanded")!=="true")});
