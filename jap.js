(()=>{ // online jap counter: 108 beads, tunes, 108 names, focus mode; everything stays in this browser
const $=i=>document.getElementById(i),K='db_jap',me=document.currentScript.dataset,B=me.base,today=()=>new Date().toLocaleDateString('en-CA'),hi=document.documentElement.lang==='hi';
let s={day:today(),n:0,all:0,m:0,hist:{},own:'',d:'',v:60},names=null,last=0;
try{s={...s,...JSON.parse(localStorage.getItem(K)||'{}')}}catch(e){}
s.hist=s.hist||{};
const sel=$('mantra'),A=$('dh');
// ---- the mala: a real string of 108 beads + the guru bead; the 27 nearest the fingers (bottom) are in sight, as in the app
const cv=$('cv'),g=cv.getContext('2d'),TAU=Math.PI*2,R=176,CX=220,CY=214,ST=TAU/27,LOOK=['rudraksh','tulsi','chandan','sphatik'],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,im={};
const pos=n=>n?n+Math.floor((n-1)/108):0;   // place on the string: every 109th is the guru bead, which is never counted
let cur=pos(s.n),vel=0,pulse=0,sway=0,sv=0,arc=s.n?((s.n-1)%108+1)/108:0,sp=[],raf=0,then=0,dust=[];
const pic=k=>{if(!im[k]){const i=im[k]=new Image();i.onload=wake;i.src=B+'/mala/'+k+'.webp'}return im[k].complete&&im[k].naturalWidth?im[k]:null};
const dark=()=>document.body.classList.contains('dhyan'),disc=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
function glow(x,y,r,a,c){const q=g.createRadialGradient(x,y,r*.35,x,y,r);q.addColorStop(0,`rgba(${c||'247,190,60'},${a})`);q.addColorStop(1,`rgba(${c||'247,190,60'},0)`);disc(x,y,r,q)}
function petal(d,l,w){g.beginPath();g.moveTo(0,-d+l/2);g.bezierCurveTo(-w,-d+l/6,-w,-d-l/4,0,-d-l/2);g.bezierCurveTo(w,-d-l/4,w,-d+l/6,0,-d+l/2)}
function lotus(t){const D=dark(),c=D?'236,196,120':'214,120,30';g.lineWidth=1;for(const[n,d,l,w,a,k]of[[16,76,44,11,.5,1],[8,42,36,10,.38,-1]]){g.save();g.translate(CX,CY);g.rotate(t*k);for(let i=0;i<n;i++){g.rotate(TAU/n);petal(d,l,w);g.fillStyle=`rgba(${c},${a*.22})`;g.fill();g.strokeStyle=`rgba(${c},${a})`;g.stroke()}g.restore()}}
function ring(){const D=dark(),r=116;g.lineWidth=7;g.lineCap='round';g.strokeStyle=D?'#3A2618':'#F3E2C8';g.beginPath();g.arc(CX,CY,r,0,TAU);g.stroke();
  if(arc>.002){const e=-Math.PI/2+arc*TAU,q=g.createLinearGradient(CX-r,CY-r,CX+r,CY+r);q.addColorStop(0,'#F2A51E');q.addColorStop(1,'#C65300');g.strokeStyle=q;g.beginPath();g.arc(CX,CY,r,-Math.PI/2,e);g.stroke();const x=CX+r*Math.cos(e),y=CY+r*Math.sin(e);glow(x,y,17,.75);disc(x,y,3,'#FFF6DC')}
  for(let q=1;q<5;q++){const w=q/4*TAU-Math.PI/2,on=arc>=q/4-.001;disc(CX+r*Math.cos(w),CY+r*Math.sin(w),on?5.4:2.6,on?'#8A4300':D?'#6B4A30':'#D9BE97');if(on)disc(CX+r*Math.cos(w),CY+r*Math.sin(w),3.7,'#FFD675')}}
function string(){const look=s.look||'rudraksh',bi=pic('b-'+look),su=pic('s-'+look),ta=pic('tassel'),i0=Math.round(cur),D=dark(),start=Math.floor((pos(s.n)-(s.n?1:0))/109)*109;
  for(const[w,c,d]of[[5.4,'#5E0F16',[]],[4,'#A81E2C',[]],[1.7,'#E9B84A',[4,6]]]){g.lineWidth=w;g.lineCap='butt';g.strokeStyle=c;g.setLineDash(d);g.lineDashOffset=cur*ST*R;g.beginPath();g.arc(CX,CY,R,0,TAU);g.stroke()}g.setLineDash([]);
  const L=[];for(let i=i0-14;i<=i0+14;i++){const o=i-cur,f=Math.min(1,Math.max(0,(13.6-Math.abs(o))/1.1));if(f>0)L.push([i,o,f])}L.sort((x,y)=>Math.abs(y[1])-Math.abs(x[1]));
  for(const[i,o,f]of L){const a=Math.PI/2-o*ST,x=CX+R*Math.cos(a),y=CY+R*Math.sin(a),near=Math.max(0,1-Math.abs(o)),guru=((i%109)+109)%109===0,z=1+.16*near+.1*near*pulse;
    g.globalAlpha=f;if(!guru&&i>start&&i<=pos(s.n))glow(x,y,31,D?.5:.62);if(near)glow(x,y,46+14*pulse,(.35+.5*pulse)*near);
    if(!D){g.fillStyle='rgba(90,40,10,.13)';g.beginPath();g.ellipse(x+1,y+7,18*z,16*z,0,0,TAU);g.fill()}
    g.save();g.translate(x,y);
    if(guru){const ox=Math.cos(a),oy=Math.sin(a);if(ta&&f>.9){g.save();g.translate(ox*30,oy*30);g.rotate(sway*.5+(Math.cos(a)*-.12));g.drawImage(ta,-15,-3,30,61);g.restore()}g.rotate(a-Math.PI/2);g.scale(z,z);if(su)g.drawImage(su,-24,-24,48,51);else disc(0,0,22,'#4A1A14')}
    else{g.rotate(a);g.scale(z,z);if(bi)g.drawImage(bi,-19.5,-19.5,39,39);else disc(0,0,18,'#6B2A1E')}
    g.restore()}g.globalAlpha=1}
function paint(dt){const W=cv.clientWidth*Math.min(3,devicePixelRatio||1)|0;if(!W)return;if(cv.width!==W){cv.width=W;cv.height=W*500/440|0}g.setTransform(W/440,0,0,W/440,0,0);g.clearRect(0,0,440,500);
  if(dark())for(const d of dust){d.y-=dt*d.v;d.t+=dt;if(d.y<0){d.y=500;d.x=Math.random()*440}g.globalAlpha=.25+.25*Math.sin(d.t*2);disc(d.x+6*Math.sin(d.t),d.y,d.r,'#FFCF6B')}g.globalAlpha=1;
  lotus(cur*.07);ring();string();
  for(const p of sp){g.globalAlpha=Math.max(0,p.l);disc(p.x,p.y,1+2.4*p.l,p.c)}g.globalAlpha=1}
function step(t){raf=0;const dt=Math.min(.034,(t-then)/1000||.016);then=t;const to=pos(s.n),ar=s.n?((s.n-1)%108+1)/108:0;if(Math.abs(to-cur)>8)cur=to-Math.sign(to-cur)*8;
  if(calm){cur=to;arc=ar;pulse=sway=sv=0;sp=[]}else{const o=cur;vel+=((to-cur)*230-vel*25)*dt;cur+=vel*dt;arc+=(ar-arc)*Math.min(1,dt*9);pulse=Math.max(0,pulse-dt*2.1);sv+=((o-cur)*9-sway*46-sv*3.2)*dt;sway+=sv*dt;for(const p of sp){p.x+=p.a*dt;p.y+=p.b*dt;p.b+=70*dt;p.l-=dt*1.5}sp=sp.filter(p=>p.l>0)}
  paint(dt);if(!calm&&!document.hidden&&(dark()||pulse>0||sp.length||Math.abs(to-cur)+Math.abs(vel)*.1+Math.abs(sway)+Math.abs(sv)*.1+Math.abs(ar-arc)>.02))wake()}
function wake(){if(!raf)raf=requestAnimationFrame(step)}
for(let i=0;i<26;i++)dust.push({x:Math.random()*440,y:Math.random()*500,r:.7+Math.random()*1.5,v:7+Math.random()*13,t:Math.random()*9});
const el=(t,c,p)=>{const e=document.createElement(t);e.className=c;p.append(e);return e};
function burst(m){if(calm)return;pulse=1;sv+=1.6;for(let i=0;i<(m?46:11);i++){const a=Math.random()*TAU,v=(m?90:55)+Math.random()*(m?170:60);sp.push({x:CX,y:CY+R,a:Math.cos(a)*v,b:Math.sin(a)*v-(m?90:25),l:1,c:i%2?'#F5B62E':'#E8740C'})}
  const w=el('span','up',$('mala'));w.textContent=word();w.onanimationend=()=>w.remove();if(m)petals()}
function petals(){const l=el('div','rain',document.body);for(let i=0;i<34;i++){const p=el('i','',l);p.style.cssText=`left:${Math.random()*100}%;--x:${(Math.random()*160-80)|0}px;--r:${(Math.random()*900-450)|0}deg;animation-delay:${(Math.random()*1.3).toFixed(2)}s;animation-duration:${(3+Math.random()*2).toFixed(2)}s;background:${['#F59E0B','#F6C02C','#E8590C','#D9365E'][i%4]}`}setTimeout(()=>l.remove(),6600)}
function streak(){let n=0,d=new Date();const h={...s.hist,[s.day]:s.n},k=()=>d.toLocaleDateString('en-CA');if(!h[k()])d.setDate(d.getDate()-1);while(h[k()]>0){n++;d.setDate(d.getDate()-1)}return n}
new ResizeObserver(wake).observe(cv);
const opt=()=>sel.selectedOptions[0];
function word(){const o=opt();if(o.value==='own')return s.own||o.text;if(o.dataset.names)return names&&names[o.dataset.names]?names[o.dataset.names][s.n%108]:o.text;return o.text}
function draw(){const k=s.n%108,full=s.n>0&&k===0;$('n').textContent=full?108:k;$('tj').textContent=s.n;$('tm').textContent=Math.floor(s.n/108);$('al').textContent=s.all;$('sk').textContent=streak();$('done').hidden=!full;document.querySelectorAll('[data-look]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.look===(s.look||'rudraksh')));wake();$('say').textContent=word();$('ow').hidden=opt().value!=='own'}
document.querySelectorAll('[data-look]').forEach(b=>b.addEventListener('click',()=>{s.look=b.dataset.look;save()}));
if(!LOOK.includes(s.look||'rudraksh'))s.look='rudraksh';
$('share').addEventListener('click',async()=>{const u=location.origin+location.pathname,t=hi?`🙏 आज मैंने ${s.n} नाम जप किए। आप भी माला जपें:`:`🙏 I did ${s.n} naam jap today. Join me:`;try{if(navigator.share)await navigator.share({text:t,url:u});else{await navigator.clipboard.writeText(t+' '+u);const b=$('share'),o=b.textContent;b.textContent=hi?'लिंक कॉपी हुआ':'Link copied';setTimeout(()=>b.textContent=o,1800)}}catch(e){}});
function save(){s.hist[s.day]=s.n;try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}draw()}
function day(){if(s.day!==today()){s.hist[s.day]=s.n;s.day=today();s.n=s.hist[s.day]||0}}
const bell=new Audio(B+'/dhun/bell.m4a');bell.preload='none';
function add(){const t=Date.now();if(t-last<500)return;last=t;day();s.n++;s.all++;const m=s.n%108===0;if(navigator.vibrate)navigator.vibrate(m?[80,60,160]:12);if(m){bell.currentTime=0;bell.play().catch(()=>{})}save();burst(m)}
$('mala').addEventListener('click',add);
$('undo').addEventListener('click',()=>{day();if(s.n>0){s.n--;s.all--;save()}});
$('zero').addEventListener('click',()=>{day();s.all-=s.n%108;s.n-=s.n%108;save()});
function load(){if(opt().dataset.names&&!names)fetch(B+'/names.json').then(r=>r.json()).then(j=>{names=j;draw()}).catch(()=>{})}
sel.value=s.m;if(sel.selectedIndex<0)sel.selectedIndex=0;
{const w=new URLSearchParams(location.search).get('m');if(w){sel.value=w;if(sel.selectedIndex<0)sel.selectedIndex=0}}
sel.addEventListener('change',()=>{s.m=sel.value;save();load()});
$('own').value=s.own;$('own').addEventListener('input',e=>{s.own=e.target.value.slice(0,80);save()});
const au=new Audio();au.loop=true;au.preload='none';A.value=s.d;if(A.selectedIndex<0)A.selectedIndex=0;$('vol').value=s.v;au.volume=s.v/100;
const pb=$('play'),lab=()=>{pb.textContent=au.paused?(hi?'धुन चलाएँ':'Play tune'):(hi?'धुन रोकें':'Stop tune')};au.onplay=au.onpause=lab;
function tune(on){const v=A.value||A.options[0].value,u=B+'/dhun/'+v+'.m4a';if(!au.src.endsWith(u))au.src=u;if(on)au.play().catch(lab);else au.pause()}
pb.addEventListener('click',()=>tune(au.paused));A.addEventListener('change',()=>{s.d=A.value;save();tune(true)});$('vol').addEventListener('input',e=>{s.v=+e.target.value;au.volume=s.v/100;save()});
const F=$('focus'),fl=()=>{wake();const on=document.body.classList.contains('dhyan');F.textContent=on?(hi?'ध्यान मोड बंद करें':'Leave focus mode'):(hi?'ध्यान मोड':'Focus mode')};
F.addEventListener('click',()=>{const on=document.body.classList.toggle('dhyan');fl();if(on){if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});tune(true)}else if(document.fullscreenElement)document.exitFullscreen()});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement){document.body.classList.remove('dhyan');fl()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){day();draw()}});
day();draw();load();lab();
})();
