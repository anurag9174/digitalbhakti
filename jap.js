(()=>{ // online jap counter: 108 beads, tunes, 108 names, focus mode; everything stays in this browser
const $=i=>document.getElementById(i),K='db_jap',me=document.currentScript.dataset,B=me.base,today=()=>new Date().toLocaleDateString('en-CA'),hi=document.documentElement.lang==='hi';
let s={day:today(),n:0,all:0,m:0,hist:{},own:'',d:'',v:60},names=null,last=0;
try{s={...s,...JSON.parse(localStorage.getItem(K)||'{}')}}catch(e){}
s.hist=s.hist||{};
const g=$('beads'),NS='http://www.w3.org/2000/svg',b=[],sel=$('mantra'),A=$('dh');
for(let i=0;i<108;i++){const a=(i/108*2-.5)*Math.PI,c=document.createElementNS(NS,'circle');c.setAttribute('cx',200+178*Math.cos(a));c.setAttribute('cy',200+178*Math.sin(a));c.setAttribute('r',4.7);g.append(c);b.push(c)}
const opt=()=>sel.selectedOptions[0];
function word(){const o=opt();if(o.value==='own')return s.own||o.text;if(o.dataset.names)return names&&names[o.dataset.names]?names[o.dataset.names][s.n%108]:o.text;return o.text}
function draw(){const k=s.n%108,full=s.n>0&&k===0;b.forEach((c,i)=>c.setAttribute('fill',full||i<k?'#C65300':'#E8CDA8'));$('n').textContent=full?108:k;$('tj').textContent=s.n;$('tm').textContent=Math.floor(s.n/108);$('al').textContent=s.all;$('say').textContent=word();$('ow').hidden=opt().value!=='own'}
function save(){s.hist[s.day]=s.n;try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}draw()}
function day(){if(s.day!==today()){s.hist[s.day]=s.n;s.day=today();s.n=s.hist[s.day]||0}}
const bell=new Audio(B+'/dhun/bell.m4a');bell.preload='none';
function add(){const t=Date.now();if(t-last<500)return;last=t;day();s.n++;s.all++;const m=s.n%108===0;if(navigator.vibrate)navigator.vibrate(m?[80,60,160]:12);if(m){bell.currentTime=0;bell.play().catch(()=>{})}save()}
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
const F=$('focus'),fl=()=>{const on=document.body.classList.contains('dhyan');F.textContent=on?(hi?'ध्यान मोड बंद करें':'Leave focus mode'):(hi?'ध्यान मोड':'Focus mode')};
F.addEventListener('click',()=>{const on=document.body.classList.toggle('dhyan');fl();if(on){if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});tune(true)}else if(document.fullscreenElement)document.exitFullscreen()});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement){document.body.classList.remove('dhyan');fl()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){day();draw()}});
day();draw();load();lab();
})();
