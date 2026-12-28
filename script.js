// HAFIDH HUSSEIN — PORTFOLIO-CV-APP interactive effects
const $=s=>document.querySelector(s);
const menuButton=$(".menu-toggle"),nav=$(".nav");
menuButton.addEventListener("click",()=>{const o=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(o))});
document.querySelectorAll(".nav a").forEach(l=>l.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false")}));
const progress=$(".progress-bar");
addEventListener("scroll",()=>{const m=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${m>0?scrollY/m*100:0}%`},{passive:true});
const glow=$(".cursor-glow");
addEventListener("pointermove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"},{passive:true});

const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,LD=RM?0:2.3;
// Typing effect
const words=["Student Developer","System Builder","Cybersecurity Learner","Founder, TEHAMA CLUB","Digital Innovator"];
let wi=0,ci=0,del=false;const ty=$("#typed");
(function type(){const w=words[wi];ci+=del?-1:1;ty.textContent=w.slice(0,ci);let s=del?35:75;
 if(!del&&ci===w.length){del=true;s=1500}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;s=300}setTimeout(type,s)})();

// Animated counters
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const n=e.target;cio.unobserve(n);
 const T=+n.dataset.n,D=+n.dataset.d||0,t0=performance.now();
 (function f(t){const p=Math.min(1,(t-t0)/1600);n.textContent=(T*(1-Math.pow(1-p,3))).toFixed(D);if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
document.querySelectorAll("[data-n]").forEach(n=>cio.observe(n));

// Particle network (hero)
const cv=$("#particles"),cx=cv.getContext("2d");let W,H,P=[],mouse={x:-999,y:-999};
function resize(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;
 P=Array.from({length:Math.min(110,Math.floor(W/11))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45,r:Math.random()*1.6+.6,h:Math.random()>.5?"#4d8dff":"#a06bff"}))}
resize();let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(resize,150)});if(matchMedia("(prefers-reduced-motion:reduce)").matches){P.length=0}
addEventListener("keydown",e=>{if(e.key==="Escape"){nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false")}});
addEventListener("resize",()=>{if(innerWidth>900)nav.classList.remove("open")});
cv.parentElement.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
(function draw(){cx.clearRect(0,0,W,H);
 P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
  const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy);if(d<130){p.x+=dx/d*1.4;p.y+=dy/d*1.4}
  cx.globalAlpha=.8;cx.fillStyle=p.h;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill();
  for(let j=i+1;j<P.length;j++){const q=P[j],D=Math.hypot(p.x-q.x,p.y-q.y);if(D<115){cx.globalAlpha=(1-D/115)*.28;cx.strokeStyle=p.h;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}});
 requestAnimationFrame(draw)})();

// GSAP motion (site stays readable if CDN is unavailable)
if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);
 gsap.from(".site-header",{y:-35,opacity:0,delay:LD,duration:.8,ease:"power3.out"});
 gsap.from(".hero-title .line-wrap>span",{yPercent:115,opacity:0,duration:1.05,stagger:.14,ease:"power4.out",delay:LD+.15});
 gsap.from(".hero .reveal",{y:28,opacity:0,duration:.9,stagger:.12,delay:LD+.5,ease:"power3.out"});
 gsap.utils.toArray(".reveal").forEach(el=>{if(el.closest(".hero"))return;
  gsap.from(el,{y:42,opacity:0,duration:.85,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 90%",once:true}})});
 gsap.utils.toArray(".timeline-item").forEach(el=>gsap.from(el,{x:-24,opacity:0,duration:.7,scrollTrigger:{trigger:el,start:"top 92%",once:true}}));
 gsap.to(".hero-watermark",{xPercent:-8,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
 gsap.to(".contact-watermark",{xPercent:8,ease:"none",scrollTrigger:{trigger:".contact",start:"top bottom",end:"bottom top",scrub:1}});
}
// Tilt on project cards (mouse devices)
if(matchMedia("(hover:hover) and (pointer:fine)").matches){document.querySelectorAll(".project-card").forEach(c=>{const a=c.querySelector(".art");
 c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;a.style.transform=`perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg) scale(1.03)`});
 c.addEventListener("pointerleave",()=>a.style.transform="")})}

// ===== CYBER + SPIDER MODULE =====
const rnd=n=>Math.random()*n|0,toastEl=$("#toast");let tt;
function toast(m){toastEl.textContent=m;toastEl.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove("show"),2600)}
// Boot loader
(function(){const L=$("#loader"),log=$("#ld-log");if(!L)return;if(RM){L.remove();return}
 const lines=["> booting hafidh.os v2026 ...","> loading modules: html css js python","> scanning ports ........ [OK]","> bypassing firewall ... (just kidding)","> 5 core guards ........ ACTIVE","> ACCESS GRANTED 🕷️"];let i=0;
 const t=setInterval(()=>{log.textContent+=(lines[i]||"")+"\n";if(++i>=lines.length){clearInterval(t);setTimeout(close,550)}},340);
 function close(){L.classList.add("hide");setTimeout(()=>L.remove(),700);clearInterval(t)}L.onclick=close})();
// Matrix rain (hero only, paused offscreen)
(function(){const c=$("#rain");if(!c||RM)return;const x=c.getContext("2d"),G="01ABCDEF<>/{}$#TEHAMA",S=16;let w,h,cols,y,vis=true,last=0;
 function rs(){w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;cols=Math.ceil(w/S);y=Array.from({length:cols},()=>-rnd(60))}rs();addEventListener("resize",rs);
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(c);
 (function f(t){requestAnimationFrame(f);if(!vis||document.hidden||t-last<55)return;last=t;x.clearRect(0,0,w,h);x.font="14px JetBrains Mono,monospace";
  for(let i=0;i<cols;i++){const hy=y[i];for(let k=0;k<12;k++){const yy=(hy-k)*S;if(yy<0||yy>h)continue;x.globalAlpha=k?Math.max(.05,.7-k*.06):1;x.fillStyle=k?"#2ee6b0":"#d8fff4";x.fillText(G[rnd(G.length)],i*S,yy)}
   if(++y[i]*S>h+200&&Math.random()>.97)y[i]=-rnd(30)}})(0)})();
// Glitch on name
const gl=$(".glitch");if(gl&&!RM){const run=()=>{gl.classList.add("on");setTimeout(()=>gl.classList.remove("on"),430)};setInterval(run,4600);gl.addEventListener("pointerenter",run)}
// Decrypt-text scramble
const GC="01#$%&@<>/\\{}[]";function scr(el){const t=el.dataset.t||(el.dataset.t=el.textContent);let f=0;const id=setInterval(()=>{f++;el.textContent=[...t].map((ch,i)=>ch===" "||i<f*t.length/18?ch:GC[rnd(GC.length)]).join("");if(f>=18){clearInterval(id);el.textContent=t}},40)}
if(!RM){const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){so.unobserve(e.target);scr(e.target)}}),{threshold:.8});document.querySelectorAll(".eyebrow,.timeline-date").forEach(e=>so.observe(e))}
// Hanging spider follows scroll
const th=$(".thread i"),dg=$(".dangler");
function thr(){const m=document.documentElement.scrollHeight-innerHeight,p=m>0?scrollY/m:0,l=90+p*innerHeight*.5;th.style.height=l+"px";dg.style.top=l+"px"}
addEventListener("scroll",thr,{passive:true});thr();
// Crawling spiders + squish counter
let squ=0;
function crawl(){if(RM||document.hidden)return;const s=document.createElement("span");s.className="crawler";s.textContent="🕷️";s.style.top=(60+rnd(innerHeight-140))+"px";document.body.appendChild(s);
 const L=Math.random()<.5,x0=L?-60:innerWidth+60,x1=L?innerWidth+60:-60,rot=L?90:-90,wob=(Math.random()-.5)*220;
 const a=s.animate([{transform:`translate(${x0}px,0) rotate(${rot}deg)`},{transform:`translate(${(x0+x1)/2}px,${wob}px) rotate(${rot}deg)`},{transform:`translate(${x1}px,0) rotate(${rot}deg)`}],{duration:7000+rnd(5000),easing:"linear"});
 a.onfinish=()=>s.remove();
 s.onclick=()=>{const r=s.getBoundingClientRect(),b=document.createElement("span");b.className="splat";b.textContent="💥";b.style.left=r.left+"px";b.style.top=r.top+"px";document.body.appendChild(b);setTimeout(()=>b.remove(),800);a.cancel();s.remove();squ++;toast(`🕷️ Spiders squished: ${squ}`+(squ===5?" — Spidey sense!":""))}}
const burst=n=>{for(let i=0;i<n;i++)setTimeout(crawl,i*220)};
if(!RM){setTimeout(crawl,6000);setInterval(crawl,14000)}
dg.onclick=()=>{burst(5);toast("🕷️ Spidey sense tingling!")};
// Prank (harmless fake "breach")
const pk=$("#prank"),pl=$("#pk-log"),pf=$("#pk-final");let pt=[];
function prank(){pk.hidden=false;pf.classList.remove("show");pl.textContent="";pt.forEach(clearTimeout);pt=[];
 const L=["⚠ SYSTEM BREACH DETECTED","> intruder ip: 127.0.0.1 (it's you 😏)","> injecting spiders ... 🕷️🕷️🕷️","> reading secrets of Hafidh ... 23%","> reading secrets of Hafidh ... 67%","> reading secrets of Hafidh ... 99%","> ERROR: nothing found, just homework and code"];
 L.forEach((t,i)=>pt.push(setTimeout(()=>{pl.textContent+=t+"\n";if(i===3)burst(8)},i*520)));
 pt.push(setTimeout(()=>pf.classList.add("show"),L.length*520+400))}
function endPrank(){pk.hidden=true;pt.forEach(clearTimeout)}
$("#pk-x").onclick=endPrank;addEventListener("keydown",e=>{if(e.key==="Escape"&&!pk.hidden)endPrank()});
// Triggers: logo x5 + Konami
let lc=0,lt;document.querySelectorAll(".brand").forEach(b=>b.addEventListener("click",()=>{lc++;clearTimeout(lt);lt=setTimeout(()=>lc=0,1500);if(lc===3)toast("🕷️ Keep tapping the logo...");if(lc>=5){lc=0;prank()}}));
const K=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];let ki=0;
addEventListener("keydown",e=>{ki=(e.key===K[ki]||e.key.toLowerCase()===K[ki])?ki+1:0;if(ki===K.length){ki=0;prank()}});
// Interactive terminal
(function(){const out=$("#t-out"),inp=$("#t-in");if(!out)return;
 const box=document.createElement("div");box.id="t-name";box.hidden=true;box.setAttribute("role","dialog");box.setAttribute("aria-label","Hafidh Hussein Athuman");$(".term").appendChild(box);
 function showName(){const L=["Hafidh","Hussein","Athuman"];let n=0;
  box.innerHTML='<div class="nm">'+L.map((w,k)=>`<div class="l${k+1}">`+[...w].map(ch=>`<i style="--d:${(n++*.09).toFixed(2)}s">${ch}</i>`).join("")+"</div>").join("")+'<span class="nm-tag">Founder · BLACK AI FOUNDATION · TEHAMA CLUB · Made in Tanzania 🇹🇿</span></div><div class="flag"><svg role="img" aria-label="Flag of Tanzania"><use href="#tzflag"/></svg><em>TANZANIA 🇹🇿</em></div><span class="nm-x">ESC / TAP TO EXIT</span>';
  box.hidden=false;if(!RM)burst(3)}
 const hideName=()=>{if(!box.hidden){box.hidden=true;inp.focus({preventScroll:true})}};
 box.addEventListener("click",hideName);addEventListener("keydown",e=>{if(!box.hidden)hideName()},true);const hist=[];let hi=0;
 const P=(t,c)=>{const d=document.createElement("div");d.textContent=t;if(c)d.className=c;out.appendChild(d);out.scrollTop=out.scrollHeight};
 const C={help:()=>["Commands: help, name, whoami, about, projects, skills, events, contact, scan, guards, spider, hack, sudo, clear","Easter eggs: tap the logo 5 times or try the Konami code 🕷️"],
 whoami:()=>["Hafidh Hussein Athuman · 16 · Form Three Science","Azania Secondary School, Dar es Salaam, Tanzania","Founder & CEO, BLACK AI FOUNDATION · Founder, TEHAMA CLUB"],
 about:()=>["Student developer building secure school systems.","Goal: A-Level PMC → Mechatronics / Cybersecurity / Software Engineering."],
 projects:()=>["1. EduWeb360° — 12-dashboard multi-tenant school system","2. Middle Eastern Market Centre — Firebase e-commerce","3. Voice Automation Assistant — Python + Termux + Claude API","4. Termux Startup Dashboard — ASCII eagle (FIGlet + Lolcat)"],
 skills:()=>["Web: HTML CSS JS Python Firebase SQL | Learning: React Node MySQL","Security: Linux CLI, IP/DNS/HTTP(S), Nmap, Fing","AI: Claude Gemini ChatGPT v0 Ollama | Design: Canva Filmora"],
 events:()=>["COSTECH@40 Summit (Delegate, Nov 2026)","Reddit Games with a Hook Hackathon (Jul 2026)","Young Scientists Tanzania 2027 (planned)"],
 contact:()=>["email: blackaifoundation1234@gmail.com","linkedin: in/hafidh-hussein","youtube: @MobilecodebyBLACKAI","instagram: @cybersecurityof","tiktok: @cybersecurity.of.a","web: azania-project.vercel.app"],
 guards:()=>["role_guard ......... ✓","school_id_lock ..... ✓","audit_log .......... ✓","safe_delete ........ ✓","db_backup .......... ✓"],
 scan:async()=>{for(const l of ["Scanning hafidh-portfolio (simulated) ...","port 80  open   http","port 443 open   https","vulnerabilities found: 0","security rating: A+ 🕷️"]){P(l,"ok");await new Promise(r=>setTimeout(r,380))}return[]},
 spider:()=>{burst(6);return["🕷️🕷️🕷️ Spiders released! Click them to squish."]},
 hack:()=>{setTimeout(prank,500);return["Initialising hack ... (this is only a prank)"]},
 sudo:()=>["hafidh is not in the sudoers file. This incident will be reported 🕷️"],
 clear:()=>{out.textContent="";return[]},
 name:()=>{setTimeout(showName,450);return["Launching identity mode ... 🇹🇿"]}};
 async function run(raw){const c=raw.trim().toLowerCase();if(!c)return;hist.push(raw);hi=hist.length;P("hafidh@portfolio:~$ "+raw,"cmd");
  const f=C[c.split(" ")[0]];if(!f)return P(`command not found: ${c}. Type "help".`,"err");const r=await f();(r||[]).forEach(l=>P(l))}
 inp.addEventListener("keydown",e=>{if(e.key==="Enter"){run(inp.value);inp.value=""}else if(e.key==="ArrowUp"&&hi>0){inp.value=hist[--hi];e.preventDefault()}else if(e.key==="ArrowDown"){inp.value=hist[++hi]||"";hi=Math.min(hi,hist.length)}});
 document.querySelectorAll("[data-cmd]").forEach(b=>b.onclick=()=>run(b.dataset.cmd));
 P("🕷️ Welcome to Hafidh's cyber lab. Type \"help\" or tap a button below.","ok")})();

// ===== ROBOT MASCOT =====
(function(){const bot=$("#bot"),say=$("#bot-say"),btn=$("#bot-btn");if(!bot)return;
 const M=["Hello! 👋","Karibu kwa Hafidh!","Andika «name» kwenye terminal 🇹🇿","Angalia EduWeb360° 🚀","Niko hapa kukusaidia 🤖","Bonyeza buibui 🕷️ ucheze!"];let i=0,lock=false;
 function talk(t){say.classList.add("sw");setTimeout(()=>{say.textContent=t;say.classList.remove("sw")},280)}
 setInterval(()=>{if(!lock&&!bot.classList.contains("mini")){i=(i+1)%M.length;talk(M[i])}},5200);
 btn.onclick=()=>{bot.classList.add("hype");lock=true;talk("Asante! Tucheze! 🎉");
  if(!RM)for(let k=0;k<10;k++){const c=document.createElement("span");c.className="confetti";c.textContent=["🎉","✨","💚","🇹🇿","🕷️"][rnd(5)];const r=btn.getBoundingClientRect();c.style.left=r.left+r.width/2+"px";c.style.top=r.top+20+"px";document.body.appendChild(c);
   c.animate([{transform:"translate(0,0) scale(.6)",opacity:1},{transform:`translate(${(Math.random()-.3)*180}px,${-80-rnd(160)}px) rotate(${rnd(360)}deg) scale(1.2)`,opacity:0}],{duration:1400+rnd(600),easing:"ease-out"}).onfinish=()=>c.remove()}
  setTimeout(()=>{bot.classList.remove("hype");lock=false},3200)};
 $("#bot-min").onclick=()=>bot.classList.toggle("mini");
 if(matchMedia("(max-width:600px)").matches)setTimeout(()=>bot.classList.add("mini"),14000)})();
// ===== VIDEO SLOT =====
(function(){const v=$("#pv"),o=$("#pv-ov");if(!v)return;const s=v.querySelector("source");
 s.addEventListener("error",()=>o.classList.remove("ready"));v.addEventListener("loadedmetadata",()=>o.classList.add("ready"));
 o.addEventListener("click",()=>{if(o.classList.contains("ready"))v.play()});
 v.addEventListener("play",()=>o.classList.add("playing"));v.addEventListener("ended",()=>o.classList.remove("playing"))})();
