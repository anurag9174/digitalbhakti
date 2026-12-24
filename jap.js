(()=>{ // online jap counter: 108 beads, everything stays in this browser
const $=i=>document.getElementById(i),K='db_jap',today=()=>new Date().toLocaleDateString('en-CA');
let s={day:today(),n:0,all:0,m:0};
try{s={...s,...JSON.parse(localStorage.getItem(K)||'{}')}}catch(e){}
const g=$('beads'),NS='http://www.w3.org/2000/svg',b=[];
for(let i=0;i<108;i++){const a=(i/108*2-.5)*Math.PI,c=document.createElementNS(NS,'circle');c.setAttribute('cx',200+178*Math.cos(a));c.setAttribute('cy',200+178*Math.sin(a));c.setAttribute('r',4.7);g.append(c);b.push(c)}
function draw(){const k=s.n%108,full=s.n>0&&k===0;b.forEach((c,i)=>c.setAttribute('fill',full||i<k?'#C65300':'#E8CDA8'));$('n').textContent=full?108:k;$('tj').textContent=s.n;$('tm').textContent=Math.floor(s.n/108);$('al').textContent=s.all;$('mt').textContent=$('mantra').selectedOptions[0].text}
function save(){try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}draw()}
function day(){if(s.day!==today()){s.day=today();s.n=0}}
function add(){day();s.n++;s.all++;if(navigator.vibrate)navigator.vibrate(s.n%108?12:[80,60,160]);save()}
$('mala').addEventListener('click',add);
$('undo').addEventListener('click',()=>{day();if(s.n>0){s.n--;s.all--;save()}});
$('zero').addEventListener('click',()=>{day();s.all-=s.n%108;s.n-=s.n%108;save()});
$('mantra').value=s.m;if($('mantra').selectedIndex<0)$('mantra').selectedIndex=0;
$('mantra').addEventListener('change',e=>{s.m=e.target.value;save()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){day();draw()}});
day();draw();
})();
