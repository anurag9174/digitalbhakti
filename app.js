(()=>{ // reading tools on every text, search, my sadhana, live darshan
const d=document,hi=d.documentElement.lang==='hi',X=(a,b)=>hi?a:b,B=d.currentScript.dataset.base,$=i=>d.getElementById(i);
const get=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch(e){return v}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const el=(t,p,...c)=>{const e=Object.assign(d.createElement(t),p||{});e.append(...c);return e};
const art=d.querySelector('article');
if(art){
 const h1=art.querySelector('h1'),lead=art.querySelector('.lead'),bar=el('div',{className:'tools read'}),btn=(t,f)=>{const b=el('button',{className:'btn alt',type:'button',textContent:t});b.onclick=()=>f(b);bar.append(b);return b};
 let z=get('db_zoom',100);const zoom=()=>{art.style.setProperty('--z',z/100);put('db_zoom',z)};if(z!==100)zoom();
 btn('A−',()=>{z=Math.max(85,z-10);zoom()}).setAttribute('aria-label',X('अक्षर छोटे करें','Smaller text'));btn('A+',()=>{z=Math.min(170,z+10);zoom()}).setAttribute('aria-label',X('अक्षर बड़े करें','Larger text'));
 const S=window.speechSynthesis;
 if(S&&window.SpeechSynthesisUtterance){let on=false,run=0;const off=b=>{on=false;run++;S.cancel();b.textContent=X('सुनें','Listen');art.querySelectorAll('.now').forEach(e=>e.classList.remove('now'))};
  btn(X('सुनें','Listen'),b=>{if(on)return off(b);on=true;const me=++run;b.textContent=X('रोकें','Stop');
   const ps=[...art.querySelectorAll('.lead,.v .t,.v .m,article>p,article>ol li,article>ul:not(.list) li,#tx p,article>h2')].filter(e=>e.offsetParent&&!e.closest('.app,.qa'));let i=0;
   const next=()=>{if(me!==run)return;art.querySelectorAll('.now').forEach(e=>e.classList.remove('now'));const e=ps[i++];if(!e)return off(b);e.classList.add('now');e.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
    const u=new SpeechSynthesisUtterance(e.innerText.replace(/[।॥|]+[०-९0-9.]*[।॥|]*/g,'। '));u.lang=(e.lang==='hi'||hi)?'hi-IN':'en-IN';const v=S.getVoices().filter(q=>q.lang.replace('_','-').startsWith(u.lang.slice(0,2)));u.voice=v.find(q=>q.lang.replace('_','-')===u.lang)||v[0]||null;u.rate=.85;u.onend=next;u.onerror=()=>{if(me===run)off(b)};S.speak(u)};S.cancel();next()});
  addEventListener('pagehide',()=>S.cancel())}
 const path=location.pathname.slice(B.length),bm=()=>get('db_bm',[]),has=()=>bm().some(x=>x[0]===path),lab=()=>has()?X('सहेजा हुआ ✓','Saved ✓'):X('सहेजें','Save');
 btn(lab(),b=>{const l=bm();put('db_bm',has()?l.filter(x=>x[0]!==path):[[path,h1.textContent],...l].slice(0,200));b.textContent=lab()});
 btn(X('शेयर करें','Share'),async b=>{const data={title:h1.textContent,url:location.origin+location.pathname};try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(data.title+' '+data.url);b.textContent=X('लिंक कॉपी हुआ','Link copied')}}catch(e){}});
 (lead||h1).after(bar)}
// search: by sound, so "chalisa", "chaleesa" and चालीसा all work
const q=$('q');
if(q){const C={क:'k',ख:'kh',ग:'g',घ:'gh',ङ:'n',च:'ch',छ:'chh',ज:'j',झ:'jh',ञ:'n',ट:'t',ठ:'th',ड:'d',ढ:'dh',ण:'n',त:'t',थ:'th',द:'d',ध:'dh',न:'n',प:'p',फ:'ph',ब:'b',भ:'bh',म:'m',य:'y',र:'r',ल:'l',व:'v',श:'sh',ष:'sh',स:'s',ह:'h',अ:'a',आ:'a',इ:'i',ई:'i',उ:'u',ऊ:'u',ऋ:'ri',ए:'e',ऐ:'ai',ओ:'o',औ:'au','ा':'a','ि':'i','ी':'i','ु':'u','ू':'u','ृ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au','ं':'n','ँ':'n','ः':'h','ॐ':'om'};
 const rom=s=>s.normalize('NFD').replace(/[\u0900-\u097f]/g,c=>C[c]||''),stop=new Set('ka ki ke ko men me mein se hai aur of the in and is what kab kya'.split(' ').map(x=>x.replace(/a/g,'')));
 const key=s=>rom(s).toLowerCase().normalize('NFC').replace(/aa/g,'a').replace(/ee|ii/g,'i').replace(/oo|uu/g,'u').replace(/w/g,'v').replace(/sh/g,'s').replace(/([kgcjtdpb])h/g,'$1').replace(/(.)\1+/g,'$1').replace(/[^a-z0-9 ]/g,' ').split(' ').map(x=>x.replace(/a/g,'')||x).join(' ');
 let ix=[];const go=()=>{const w=key(q.value).split(' ').filter(x=>x&&!stop.has(x)),r=$('res'),has=(s,a)=>/^\d+$/.test(a)?(' '+s+' ').includes(' '+a+' '):s.includes(a);r.textContent='';if(!w.length){$('cnt').textContent='';return}
  const f=ix.map(x=>{const s=x.k,n=x.t;return w.every(a=>has(s,a))?[x,w.every(a=>has(n,a))?0:1]:null}).filter(Boolean).sort((a,b)=>a[1]-b[1]||a[0].k.length-b[0].k.length);
  $('cnt').textContent=f.length?f.length+X(' पेज मिले',' pages found'):X('कुछ नहीं मिला। दूसरे शब्द से खोजें।','Nothing found. Try another word.');
  for(const[x]of f.slice(0,60)){const a=el('a',{href:B+X('','/en')+x.p,textContent:hi?x.h:x.e});if(x.b)a.append(el('small',{textContent:x.b[hi?0:1]}));r.append(el('li',{},a))}
  const u=new URL(location);u.searchParams.set('q',q.value);history.replaceState(null,'',u)};
 fetch(B+'/index.json').then(r=>r.json()).then(j=>{ix=j.map(x=>({p:x[0],h:x[1],e:x[2],b:x[3]?[x[3],x[4]]:null,t:key(x[1]+' '+x[2]),k:key(x.slice(1).join(' ')+' '+x[0].replace(/[/-]/g,' '))}));q.value=new URLSearchParams(location.search).get('q')||'';go()});q.addEventListener('input',go)}
// my sadhana
if($('bars')){const day=(k=0)=>new Date(Date.now()-k*864e5).toLocaleDateString('en-CA'),draw=()=>{const s=get('db_jap',{}),h={...(s.hist||{})};if(s.day)h[s.day]=s.n||0;const G=get('db_goal',1),t=h[day()]||0;
  $('s1').textContent=t;$('s3').textContent=s.all||0;let n=0,k=t?0:1;while(h[day(k)]>0){n++;k++}$('s2').textContent=n;
  const v=[6,5,4,3,2,1,0].map(k=>[h[day(k)]||0,new Date(Date.now()-k*864e5).toLocaleDateString(X('hi-IN','en-IN'),{weekday:'short'})]),m=Math.max(108,...v.map(x=>x[0])),b=$('bars');b.textContent='';for(const[c,l]of v){const i=el('i');i.style.height=Math.max(c?4:1,c/m*130)+'px';b.append(el('div',{},el('b',{textContent:c}),i,el('span',{textContent:l})))}
  $('goal').value=G;const left=G*108-t;$('gt').textContent=left>0?X('आज के संकल्प में '+left+' जप बाकी हैं।',left+' jap left for today.'):X('आज का संकल्प पूरा हुआ 🙏',"Today's goal is complete 🙏");
  const bm=get('db_bm',[]),u=$('bm');u.textContent='';for(const[p,n]of bm)u.append(el('li',{},el('a',{href:B+p,textContent:n})));$('nobm').hidden=bm.length>0};
 $('goal').addEventListener('change',e=>{put('db_goal',Math.min(200,Math.max(1,parseInt(e.target.value)||1)));draw()});
 $('ex').onclick=()=>{const o={app:'digitalbhakti',v:1,at:new Date().toISOString()};for(const k of['db_jap','db_goal','db_bm'])o[k]=get(k,null);const a=el('a',{download:'digital-bhakti-sadhana.json',href:URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}))});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)};
 $('im').onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text()),num=x=>Number.isFinite(x)&&x>=0?Math.floor(x):0;if(o.app!=='digitalbhakti')throw 0;
   const j=o.db_jap||{},c=get('db_jap',{}),h={...(c.hist||{})};if(c.day)h[c.day]=num(c.n);const add=(d,n)=>{if(/^\d{4}-\d\d-\d\d$/.test(d))h[d]=Math.max(num(h[d]),num(n))};for(const d in j.hist||{})add(d,j.hist[d]);if(j.day)add(j.day,j.n);
   put('db_jap',{...c,day:day(),n:num(h[day()]),hist:h,all:Math.max(num(c.all),num(j.all),Object.values(h).reduce((a,b)=>a+b,0))});
   const b=(Array.isArray(o.db_bm)?o.db_bm:[]).filter(x=>Array.isArray(x)&&/^\/[\w/-]*$/.test(x[0])&&typeof x[1]==='string'),m=get('db_bm',[]);put('db_bm',[...m,...b.filter(x=>!m.some(y=>y[0]===x[0]))].slice(0,200));if(num(o.db_goal))put('db_goal',Math.min(200,num(o.db_goal)));
   $('imt').textContent=X('वापस आ गया।','Restored.');draw()}catch(x){$('imt').textContent=X('यह फ़ाइल डिजिटल भक्ति की नहीं है।','This is not a Digital Bhakti file.')}e.target.value=''};draw()}
// live darshan: YouTube's own player, only after a tap
const T=$('tem');
if(T)T.addEventListener('click',e=>{const b=e.target.closest('[data-ch]');if(!b)return;T.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('yt').hidden=false;
 const f=el('iframe',{src:'https://www.youtube-nocookie.com/embed/live_stream?channel='+b.dataset.ch+'&autoplay=1',title:b.textContent,allow:'autoplay; encrypted-media; fullscreen; picture-in-picture',allowFullscreen:true,referrerPolicy:'strict-origin-when-cross-origin'});$('yt').firstElementChild.replaceChildren(f);$('ych').href='https://www.youtube.com/channel/'+b.dataset.ch+'/live';$('yt').scrollIntoView({block:'center'})});
})();
// the promo film: YouTube loads only after a tap
document.querySelectorAll('[data-yt]').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0&playsinline=1';f.title=b.getAttribute('aria-label');f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';b.replaceWith(f);f.focus()}));
