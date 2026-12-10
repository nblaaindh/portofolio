const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
// Fitur 1: mode gelap/terang (tersimpan)
const root=document.documentElement,tbtn=$('#theme');
try{root.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){root.dataset.theme='dark'}
const icon=()=>tbtn&&(tbtn.textContent=root.dataset.theme==='dark'?'☀':'☾');icon();
tbtn?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}icon()});
// Menu hamburger
$('#burger')?.addEventListener('click',()=>$('#menu').classList.toggle('open'));
// Link aktif
$$('#menu a').forEach(a=>{if(a.getAttribute('href')===(location.pathname.split('/').pop()||'index.html'))a.classList.add('active')});
// Fitur 2: efek mengetik
const t=$('#typing');
if(t){const w=['Frontend Developer','Web Designer','Fresh Graduate'];let i=0,c=0,d=false;
(function tick(){const s=w[i];c+=d?-1:1;t.textContent=s.slice(0,c);
let n=d?50:90;if(!d&&c===s.length){d=true;n=1400}else if(d&&c===0){d=false;i=(i+1)%w.length;n=300}setTimeout(tick,n)})()}
// Bar keahlian animasi saat terlihat
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.width=e.target.dataset.w+'%';io.unobserve(e.target)}}));
$$('.bar span').forEach(b=>io.observe(b));
// Fitur 3: filter galeri + lightbox
$$('.filters .btn').forEach(b=>b.addEventListener('click',()=>{
 $$('.filters .btn').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 $$('.tile').forEach(t=>t.classList.toggle('hide',b.dataset.f!=='all'&&t.dataset.cat!==b.dataset.f))}));
const lb=$('#lightbox');
$$('.tile').forEach(t=>t.addEventListener('click',()=>{
 const pic=$('.pic',lb),im=t.dataset.img;if(im){const i=new Image();i.src=im;i.alt=t.dataset.title;pic.replaceChildren(i);pic.className='pic full'}else{pic.replaceChildren();pic.className='pic '+t.className.split(' ').find(c=>/^g\d/.test(c))}$('.lb',lb).classList.toggle('wide',!!im);
 $('h3',lb).textContent=t.dataset.title;$('.lb p',lb).textContent=t.dataset.desc;lb.classList.add('show')}));
lb?.addEventListener('click',e=>{if(e.target===lb||e.target.id==='close')lb.classList.remove('show')});
addEventListener('keydown',e=>{if(e.key==='Escape')lb?.classList.remove('show')});
// Fitur 4: validasi formulir kontak
const f=$('#form');
f?.addEventListener('submit',e=>{e.preventDefault();let ok=true;
 const rules={name:v=>v.trim().length>=3||'Nama minimal 3 karakter.',
  email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||'Masukkan email yang valid, contoh: nama@email.com.',
  msg:v=>v.trim().length>=10||'Pesan minimal 10 karakter.'};
 for(const k in rules){const el=f.elements[k],r=rules[k](el.value);
  el.classList.toggle('bad',r!==true);$('#e-'+k).textContent=r===true?'':r;if(r!==true)ok=false}
 if(ok){const n=f.elements['name'].value.trim(),em=f.elements['email'].value.trim(),m=f.elements['msg'].value.trim(),o=$('#ok');
  o.textContent='Membuka aplikasi emailmu... Kalau tidak terbuka, salin email saya lalu kirim manual.';o.style.display='block';
  location.href='mailto:nblaaindah@gmail.com?subject='+encodeURIComponent('Pesan dari portofolio: '+n)+'&body='+encodeURIComponent(m+'\n\n'+n+' ('+em+')');f.reset()}});

/* ===== Upgrade ===== */
// Progress bar scroll + tombol kembali ke atas
const pg=$('#progress'),top_=$('#top');
const onScroll=()=>{const h=document.documentElement,m=h.scrollHeight-h.clientHeight;
 pg.style.width=(m>0?h.scrollTop/m*100:0)+'%';top_.classList.toggle('show',h.scrollTop>400)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
top_.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
// Efek tilt 3D (hanya perangkat dengan mouse)
if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 $$('.tile,.card').forEach(el=>{
  el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   el.classList.add('tilting');el.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`});
  el.addEventListener('mouseleave',()=>{el.classList.remove('tilting');el.style.transform=''})})}
// Salin email
$('#copy')?.addEventListener('click',async e=>{const b=e.target;
 try{await navigator.clipboard.writeText('nblaaindah@gmail.com');b.textContent='Email tersalin ✓'}catch(_){b.textContent='Gagal menyalin'}
 setTimeout(()=>b.textContent='Salin email',2000)});

// Muncul bertahap saat di-scroll
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.15});
$$('.card,.tile,.skill,.sec-title,.sec-sub,form,.tl li').forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--d',(i%4)*.09+'s');rv.observe(el)});

/* ===== Animasi: intro, transisi wipe, parallax scroll, efek 3D kursor ===== */
(()=>{
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const H=document.documentElement,hov=matchMedia('(hover:hover)').matches;
 const get=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};
 // Transisi wipe antar halaman
 const wipe=document.createElement('div');wipe.id='wipe';document.body.appendChild(wipe);
 const fromWipe=get('wipe')==='1';try{sessionStorage.removeItem('wipe')}catch(e){}
 if(fromWipe){H.classList.add('intro');wipe.className='hold';wipe.offsetHeight;wipe.className='out';
  setTimeout(()=>H.classList.remove('intro'),350);setTimeout(()=>wipe.className='',800)}
 $$('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{
  if(a.target||e.metaKey||e.ctrlKey||e.shiftKey)return;
  if(new URL(a.href).pathname===location.pathname)return;
  e.preventDefault();set('wipe','1');wipe.className='cover';setTimeout(()=>location.href=a.href,560)}));
 addEventListener('pageshow',e=>{if(e.persisted){wipe.className='';H.classList.remove('intro')}});
 // Opening: Welcome + petir biru besar + loading (sekali per sesi)
 if(!fromWipe&&!get('intro')){set('intro','1');H.classList.add('intro');
  const el=document.createElement('div');el.id='open';
  el.innerHTML='<div class="flash"></div><div class="ttl"><small>Welcome To My</small><h1>Portfolio Website</h1><div class="ld"><span>Loading</span><b>0%</b></div><div class="lbar"><i></i></div></div><canvas></canvas><em>Ketuk untuk melewati</em>';
  document.body.appendChild(el);
  const cv=$('canvas',el),x=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,1.5),W=cv.width=innerWidth*dpr,Hh=cv.height=innerHeight*dpr;
  const jag=(x1,y1,x2,y2,d,o)=>{if(!d)return[[x2,y2]];const mx=(x1+x2)/2+(Math.random()-.5)*o,my=(y1+y2)/2+(Math.random()-.5)*o*.25;return[...jag(x1,y1,mx,my,d-1,o*.55),...jag(mx,my,x2,y2,d-1,o*.55)]};
  let done=false,gone=false;
  const dust=Array.from({length:90},()=>({x:Math.random()*W,y:Math.random()*Hh,r:(Math.random()*1.4+.3)*dpr,p:Math.random()*6.28,vx:(Math.random()-.5)*.3*dpr,vy:(Math.random()-.5)*.3*dpr}));
  // Petir: menyambar turun dengan halus, lalu memudar pelan
  const GROW=260,LIFE=1150,GAP=900;let bolts=[],next=0,tm=0;
  const mkBolt=()=>{const x1=W*(.2+Math.random()*.6),x2=x1+(Math.random()-.5)*W*.3,o=Math.min(W,Hh)*.2,
    pts=[[x1,-10],...jag(x1,-10,x2,Hh+10,7,o)];
   const br=[.2,.42,.64].map(f=>{const i=Math.floor((f+Math.random()*.08)*(pts.length-1)),p=pts[i],dir=Math.random()<.5?-1:1;
    return{at:i/(pts.length-1),pts:[p,...jag(p[0],p[1],p[0]+dir*o*(.5+Math.random()*.6),p[1]+Hh*(.08+Math.random()*.1),5,o*.3)]}});
   return{pts,br,age:0}};
  const line=(pts,part,w,col,bl)=>{const n=(pts.length-1)*Math.min(part,1);if(n<=0)return;const k=Math.floor(n),f=n-k;
   x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<=k;i++)x.lineTo(pts[i][0],pts[i][1]);
   if(f&&pts[k+1])x.lineTo(pts[k][0]+(pts[k+1][0]-pts[k][0])*f,pts[k][1]+(pts[k+1][1]-pts[k][1])*f);
   x.lineWidth=w*dpr;x.strokeStyle=col;x.shadowBlur=bl*dpr;x.shadowColor='#60a5fa';x.stroke()};
  const draw=dt=>{tm+=dt;
   if(tm>=next){next=tm+GAP;bolts.push(mkBolt());el.classList.remove('zap');void el.offsetWidth;el.classList.add('zap')}
   x.clearRect(0,0,W,Hh);x.globalCompositeOperation='lighter';x.lineJoin='round';x.lineCap='round';x.shadowBlur=0;
   dust.forEach(d=>{d.p+=.02;d.x+=d.vx;d.y+=d.vy;x.fillStyle=`rgba(147,197,253,${.2+.4*Math.abs(Math.sin(d.p))})`;x.beginPath();x.arc(d.x,d.y,d.r,0,6.283);x.fill()});
   bolts=bolts.filter(q=>(q.age+=dt)<LIFE);
   bolts.forEach(q=>{const g=Math.min(q.age/GROW,1),grow=g*g*(3-2*g),u=Math.max(0,(q.age-GROW)/(LIFE-GROW)),al=(1-u)*(1-u);
    line(q.pts,grow,12,`rgba(37,99,235,${.22*al})`,34);line(q.pts,grow,4,`rgba(96,165,250,${.6*al})`,18);line(q.pts,grow,1.6,`rgba(240,249,255,${al})`,6);
    q.br.forEach(c=>{const p=(grow-c.at)/.35;line(c.pts,p,2.5,`rgba(96,165,250,${.4*al})`,12);line(c.pts,p,.8,`rgba(224,242,254,${.8*al})`,4)})});
   x.shadowBlur=0};
  const finish=()=>{if(done)return;done=true;H.classList.remove('intro');el.classList.add('out');setTimeout(()=>{gone=true;el.remove()},1300)};
  const ld=$('b',el),bar=$('.lbar i',el),t0=performance.now();let fin=false,lt=t0;
  (function loop(now){if(gone)return;requestAnimationFrame(loop);now=now||t0;const dt=Math.min(now-lt,50);lt=now;draw(dt);
   const p=Math.min((now-t0)/3200,1),e=1-Math.pow(1-p,2),pc=Math.round(e*100);
   ld.textContent=pc+'%';bar.style.width=pc+'%';if(p>=1&&!fin){fin=true;setTimeout(finish,400)}})(t0);
  setTimeout(finish,5000);el.addEventListener('click',finish)}
 // Parallax saat scroll
 const orbs=document.createElement('div');orbs.className='orbs';orbs.innerHTML='<i></i><i></i>';document.body.prepend(orbs);
 const px=[];[['.hero-art',-.06],['.two>.pr',-.05],['.hero .wrap>div:first-child',.05]].forEach(([s,v])=>$$(s).forEach(el=>{el.dataset.speed=v;px.push([el,v])}));
 let tk=false;const run=()=>{tk=false;const y=Math.min(scrollY,1200);H.style.setProperty('--sy',scrollY);px.forEach(([el,v])=>el.style.setProperty('--py',y*v+'px'))};
 addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(run)}},{passive:true});run();
 if(!hov)return;
 // Foto 3D mengikuti kursor + kotak kode berlapis
 const hero=$('.hero'),code=$('.code');
 $$('.photo').forEach(p=>{const area=p.closest('.hero')||p;
  area.addEventListener('mousemove',e=>{const r=area.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   p.style.transition='transform .12s linear';p.style.transform=`perspective(900px) rotateY(${x*16}deg) rotateX(${-y*16}deg) scale(1.02)`;
   if(code&&area===hero){code.style.setProperty('--cx',x*-34+'px');code.style.setProperty('--cy',y*-26+'px')}});
  area.addEventListener('mouseleave',()=>{p.style.transition='transform .7s cubic-bezier(.2,.7,.2,1)';p.style.transform='';
   if(code){code.style.setProperty('--cx','0px');code.style.setProperty('--cy','0px')}})});
 // Tombol magnetik
 $$('.hero .btn,#copy,.socials a').forEach(b=>{
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.35}px`});
  b.addEventListener('mouseleave',()=>b.style.translate='')});
 // Cahaya emas mengikuti kursor di kartu
 $$('.card').forEach(c=>c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--gx',e.clientX-r.left+'px');c.style.setProperty('--gy',e.clientY-r.top+'px')}));
 // Kursor bulat (titik + cincin), kursor bawaan disembunyikan
 const cur=document.createElement('div');cur.id='cur';document.body.appendChild(cur);
 const dot=document.createElement('div');dot.id='curd';document.body.appendChild(dot);let mx=0,my=0,cx=0,cy=0;
 addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;H.classList.add('nocur');cur.classList.add('on');dot.classList.add('on');
  dot.style.transform=`translate3d(${mx}px,${my}px,0)`;cur.classList.toggle('big',!!e.target.closest('a,button,.card,.tile,input,textarea,.morph'))});
 document.addEventListener('mouseleave',()=>{cur.classList.remove('on');dot.classList.remove('on')});
 (function f(){cx+=(mx-cx)*.22;cy+=(my-cy)*.22;cur.style.transform=`translate3d(${cx}px,${cy}px,0)`;requestAnimationFrame(f)})();
})();

/* ===== Latar galaksi: bintang berkelap-kelip + bintang jatuh ===== */
(()=>{
 const c=document.createElement('canvas');c.id='space';document.body.prepend(c);
 const x=c.getContext('2d'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches,dpr=Math.min(devicePixelRatio||1,1.5);
 let W,Hh,S=[],sh=null;
 const init=()=>{W=c.width=innerWidth*dpr;Hh=c.height=innerHeight*dpr;
  S=Array.from({length:Math.min(Math.round(innerWidth*innerHeight/9000),190)},()=>({x:Math.random()*W,y:Math.random()*Hh,r:(Math.random()*1.3+.3)*dpr,p:Math.random()*6.28,s:Math.random()*.03+.008,v:(Math.random()*.1+.03)*dpr,c:Math.random()<.25?'150,195,255':'255,255,255'}))};
 init();addEventListener('resize',init);
 (function f(){requestAnimationFrame(f);if(document.hidden)return;x.clearRect(0,0,W,Hh);
  for(const s of S){if(!rm){s.p+=s.s;s.y-=s.v;if(s.y<-2){s.y=Hh+2;s.x=Math.random()*W}}
   x.fillStyle=`rgba(${s.c},${.3+.7*Math.abs(Math.sin(s.p))})`;x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);x.fill()}
  if(!rm){if(!sh&&Math.random()<.003)sh={x:Math.random()*W,y:0,vx:-7*dpr,vy:5*dpr};
   if(sh){sh.x+=sh.vx;sh.y+=sh.vy;const g=x.createLinearGradient(sh.x,sh.y,sh.x-sh.vx*7,sh.y-sh.vy*7);g.addColorStop(0,'rgba(190,225,255,.9)');g.addColorStop(1,'rgba(190,225,255,0)');
    x.strokeStyle=g;x.lineWidth=1.6*dpr;x.beginPath();x.moveTo(sh.x,sh.y);x.lineTo(sh.x-sh.vx*7,sh.y-sh.vy*7);x.stroke();if(sh.y>Hh||sh.x<0)sh=null}}})();
})();
/* ===== Angka keahlian menghitung naik saat terlihat ===== */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=parseInt(el.textContent),t0=performance.now();
  (function f(now){const p=Math.min((now-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+'%';if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
 $$('.skill>div:first-child>span:last-child').forEach(s=>co.observe(s))})();

/* ===== Navigasi satu halaman: scrollspy + tutup menu ===== */
(()=>{const links=$$('#menu a'),set=id=>links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+id));
 const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)set(e.target.id)}),{rootMargin:'-45% 0px -50% 0px'});
 links.forEach(a=>{const s=$(a.getAttribute('href'));if(s)so.observe(s);a.addEventListener('click',()=>$('#menu').classList.remove('open'))});set('home')})();

/* ===== Tahap 1: Maskot princess yang mengikuti menu aktif ===== */
(()=>{
 const hd=$('header'),menu=$('#menu');if(!hd||!menu)return;
 const m=document.createElement('div');m.id='mascot';m.setAttribute('aria-hidden','true');
 m.innerHTML=`<div class="bob"><svg viewBox="0 0 64 70">
  <defs>
   <linearGradient id="mh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbcfe8"/><stop offset="1" stop-color="#ec7fb8"/></linearGradient>
   <linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".55" stop-color="#f5c542"/><stop offset="1" stop-color="#b8860b"/></linearGradient>
  </defs>
  <path d="M32 12C14 12 6 28 8 44c1 9 5 16 10 20h28c5-4 9-11 10-20 2-16-6-32-24-32z" fill="url(#mh)"/>
  <path d="M14 58c6 5 30 5 36 0l4 8c-12 6-32 6-44 0z" fill="#f0a6cc"/>
  <ellipse cx="32" cy="40" rx="17" ry="16" fill="#ffe6d5"/>
  <path d="M15 36c3-14 11-18 17-18s14 4 17 18c-6-8-12-11-17-11s-11 3-17 11z" fill="#f7a8cf"/>
  <ellipse class="eye" cx="25.5" cy="41" rx="3.3" ry="4.2" fill="#3b1f4a"/>
  <ellipse class="eye" cx="38.5" cy="41" rx="3.3" ry="4.2" fill="#3b1f4a"/>
  <circle cx="26.7" cy="39.4" r="1.3" fill="#fff"/><circle cx="39.7" cy="39.4" r="1.3" fill="#fff"/>
  <circle cx="24.6" cy="42.6" r=".7" fill="#fff"/><circle cx="37.6" cy="42.6" r=".7" fill="#fff"/>
  <ellipse cx="20.5" cy="47" rx="3.4" ry="2.2" fill="#ff9ec4" opacity=".75"/><ellipse cx="43.5" cy="47" rx="3.4" ry="2.2" fill="#ff9ec4" opacity=".75"/>
  <path d="M28.5 48.5q3.5 3.2 7 0" fill="none" stroke="#c2456f" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M14 21 L18 9 L24 17 L32 4 L40 17 L46 9 L50 21 Q32 27 14 21z" fill="url(#mg)" stroke="#fde68a" stroke-width=".8" stroke-linejoin="round"/>
  <circle class="gem" cx="32" cy="10" r="2.6" fill="#f472b6"/><circle class="gem" cx="18" cy="14" r="1.7" fill="#7dd3fc"/><circle class="gem" cx="46" cy="14" r="1.7" fill="#7dd3fc"/>
  <path class="tw" d="M57 14l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#fde68a"/>
  <path class="tw" d="M5 30l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" fill="#f9a8d4"/>
 </svg></div>`;
 hd.appendChild(m);
 const place=()=>{const a=$('a.active',menu)||$('a',menu);if(!a||getComputedStyle(menu).position==='absolute')return;
  const h=hd.getBoundingClientRect(),r=a.getBoundingClientRect();
  m.style.transform=`translateX(${r.left-h.left+r.width/2}px)`};
 const hop=()=>{m.classList.remove('hop');void m.offsetWidth;m.classList.add('hop')};
 new MutationObserver(()=>{place();hop()}).observe(menu,{subtree:true,attributes:true,attributeFilter:['class']});
 addEventListener('resize',place);addEventListener('load',place);
 if(document.fonts)document.fonts.ready.then(place);
 m.style.transition='none';place();requestAnimationFrame(()=>requestAnimationFrame(()=>m.style.transition=''));
})();

/* ===== Tahap 2: Rotasi proyek di hero ===== */
(()=>{const cov=$('#rcov');if(!cov)return;
 const base=[{t:'HEALTHCARE+',k:'Web · Registrasi pasien',g:'g1',d:'',img:''}];
 const P=(typeof proyek!=='undefined'&&proyek.length)?proyek.map((p,k)=>({t:p.judul,k:p.tipe+' · '+(p.ringkas||''),g:'g'+(k%5+1),d:p.deskripsi,img:p.gambar||''})):base;
 const pl=$('#rlist'),bar=$('#rbar'),pb=$('#rplay'),D=4500;let i=0,el=0,play=!matchMedia('(prefers-reduced-motion:reduce)').matches,last=performance.now();
 pl.innerHTML=P.map((p,j)=>`<li data-i="${j}"><b>${j+1}</b><span>${p.t}</span><span>${p.k.split(' · ')[0]}</span></li>`).join('');
 const draw=()=>{const p=P[i];cov.className='cover '+p.g;cov.textContent=p.t[0];cov.style.backgroundImage='';
  if(p.img){const im=new Image(),n=i;im.onload=()=>{if(n!==i)return;cov.style.backgroundImage='url("'+p.img+'")';cov.classList.add('foto');cov.textContent=''};im.src=p.img}
  $('#rt').textContent=p.t;$('#rk').textContent=p.k;
  $$('li',pl).forEach((li,j)=>li.classList.toggle('on',j===i))};
 const go=n=>{i=(n+P.length)%P.length;el=0;draw()};
 const sync=()=>{pb.textContent=play?'❚❚':'▶';pb.setAttribute('aria-label',play?'Jeda':'Putar')};
 pl.addEventListener('click',e=>{const li=e.target.closest('li');if(li)go(+li.dataset.i)});
 $('#rprev').addEventListener('click',()=>go(i-1));$('#rnext').addEventListener('click',()=>go(i+1));
 pb.addEventListener('click',()=>{play=!play;sync()});
 $('#rdet').addEventListener('click',()=>window.openLB&&openLB(P[i].t,P[i].d,P[i].img,P[i].g));
 draw();sync();
 (function f(now){const dt=now-last;last=now;if(play&&!document.hidden){el+=dt;if(el>=D)go(i+1)}bar.style.width=Math.min(el/D,1)*100+'%';requestAnimationFrame(f)})(last);
})();

/* ===== Tahap 3: Foto princess: berganti sendiri (atas ke bawah) + bisa diusap ===== */
(()=>{const m=$('#morph');if(!m)return;
 const ph=$('.photo',m),tag=$('#mtag'),src=$('.royal img',m);if(!ph||!src)return;
 const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const cv=document.createElement('canvas');cv.className='scrub';ph.appendChild(cv);
 const g=cv.getContext('2d'),mk=document.createElement('canvas'),mg=mk.getContext('2d'),brush=document.createElement('canvas');
 // Atur kecepatan di sini (milidetik)
 const SWIPE=650,STAY=1800,REST=1400; // usapan otomatis
 const HOLD=600,FADE=500;             // bekas usapan jari/kursor
 const CYCLE=SWIPE*2+STAY+REST;
 let W=1,Hh=1,R=1,st=[],last=null,on=false,clock=-400,prev=0,raf=0,seen=false,still=false;
 const fit=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.width=mk.width=Math.max(1,Math.round(ph.offsetWidth*d));Hh=cv.height=mk.height=Math.max(1,Math.round(ph.offsetHeight*d));
  R=W*.28;brush.width=brush.height=Math.round(R*2);const b=brush.getContext('2d'),gr=b.createRadialGradient(R,R,0,R,R,R);
  gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.6,'rgba(0,0,0,.95)');gr.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=gr;b.fillRect(0,0,R*2,R*2)};
 const ease=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
 const frame=now=>{raf=0;const dt=Math.min(now-prev,50);prev=now;
  st=st.filter(s=>now-s.t<HOLD+FADE);
  // area princess otomatis: dari top sampai bot (0..1)
  let top=0,bot=0,edge=-1;
  if(still)bot=1;
  else if(!rm&&!st.length&&!document.documentElement.classList.contains('intro')){
   clock+=dt;const t=clock<0?-1:clock%CYCLE;
   if(t>=0&&t<SWIPE){bot=edge=ease(t/SWIPE)}
   else if(t>=SWIPE&&t<SWIPE+STAY)bot=1;
   else if(t>=SWIPE+STAY&&t<SWIPE*2+STAY){top=edge=ease((t-SWIPE-STAY)/SWIPE);bot=1}}
  mg.clearRect(0,0,W,Hh);
  if(bot>top){const f=Hh*.05,y0=top?top*(Hh+f*2)-f:-f*2,y1=bot<1?bot*(Hh+f*2)-f:Hh+f*2,
    gr=mg.createLinearGradient(0,y0-f,0,y1+f),h=y1-y0+f*2;
   gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(2*f/h,'#000');gr.addColorStop(1-2*f/h,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');
   mg.fillStyle=gr;mg.fillRect(0,y0-f,W,h)}
  for(const s of st){const age=now-s.t,a=age<HOLD?1:1-(age-HOLD)/FADE;mg.globalAlpha=a*a*(3-2*a);mg.drawImage(brush,s.x-R,s.y-R)}
  mg.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,Hh);
  if((st.length||bot>top)&&src.complete&&src.naturalWidth){g.drawImage(mk,0,0);g.globalCompositeOperation='source-in';
   const iw=src.naturalWidth,ih=src.naturalHeight,k=Math.max(W/iw,Hh/ih),dw=iw*k,dh=ih*k;
   g.drawImage(src,(W-dw)*.5,(Hh-dh)*.12,dw,dh);g.globalCompositeOperation='source-over'}
  if(edge>0&&edge<1){const y=edge*Hh,h=Hh*.05,gl=g.createLinearGradient(0,y-h,0,y+h);
   gl.addColorStop(0,'rgba(249,168,212,0)');gl.addColorStop(.5,'rgba(255,240,250,.9)');gl.addColorStop(1,'rgba(249,168,212,0)');
   g.fillStyle=gl;g.fillRect(0,y-h,W,h*2)}
  const want=st.length>10||bot-top>.5;if(want!==on){on=want;m.classList.toggle('on',on);tag.textContent=on?'Princess Mode ✦':'Fresh Graduate'}
  if(seen||st.length)kick()};
 const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
 fit();if(window.ResizeObserver)new ResizeObserver(()=>{fit();kick()}).observe(ph);else addEventListener('resize',fit);
 const add=(x,y)=>{const t=performance.now();
  if(last){const dx=x-last[0],dy=y-last[1],n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/(R*.25)));
   for(let i=1;i<=n;i++)st.push({x:last[0]+dx*i/n,y:last[1]+dy*i/n,t})}else st.push({x,y,t});
  last=[x,y];if(st.length>600)st.splice(0,st.length-600);clock=-500;still=false;kick()};
 m.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*Hh;
  if(x<-R*.3||y<-R*.3||x>W+R*.3||y>Hh+R*.3){last=null;return}add(x,y)});
 ['pointerleave','pointerup','pointercancel'].forEach(n=>m.addEventListener(n,()=>last=null));
 m.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(rm)still=!still;else{st=[];clock=0}kick()}});
 new IntersectionObserver(es=>{seen=es[es.length-1].isIntersecting;if(seen){prev=performance.now();kick()}},{threshold:.4}).observe(m);
})();

/* ===== Tahap 4-5: lightbox umum, tab Portfolio, angka statistik ===== */
window.openLB=(title,desc,img,g)=>{const l=$('#lightbox');if(!l)return;const pic=$('.pic',l);
 if(img){const i=new Image();i.src=img;i.alt=title;pic.replaceChildren(i);pic.className='pic full'}else{pic.replaceChildren();pic.className='pic '+(g||'g1')}
 $('.lb',l).classList.toggle('wide',!!img);$('h3',l).textContent=title;$('.lb p',l).textContent=desc||'';l.classList.add('show')};
(()=>{const tabs=$$('.ptabs button');if(!tabs.length)return;
 const show=t=>{tabs.forEach(b=>{const on=b.dataset.t===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});$$('.ppanel').forEach(p=>p.hidden=p.id!=='p-'+t)};
 tabs.forEach(b=>b.addEventListener('click',()=>show(b.dataset.t)));
 $$('[data-tab]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();show(a.dataset.tab);$('#gallery').scrollIntoView({behavior:'smooth'})}));
 show('proyek')})();
(()=>{const n=k=>{try{return k==='proyek'?proyek.length:k==='sertifikat'?sertifikat.length:kegiatan.length}catch(e){return 0}},rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 $$('[data-c]').forEach(el=>{const v=n(el.dataset.c);if(rm||!v){el.textContent=v;return}
  new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();const t0=performance.now();
   (function f(now){const p=Math.min((now-t0)/1000,1);el.textContent=Math.round(v*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6}).observe(el)})})();

/* ===== Tahap 6: komentar (localStorage) ===== */
(()=>{const cf=$('#cform');if(!cf)return;const KEY='komentar-portofolio',list=$('#clist');let photo='';
 const load=()=>{try{const l=JSON.parse(localStorage.getItem(KEY));return Array.isArray(l)?l:[]}catch(e){return[]}};
 const save=l=>{try{localStorage.setItem(KEY,JSON.stringify(l));return true}catch(e){return false}};
 const eh=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const ago=t=>{const s=(Date.now()-t)/1000;if(s<60)return'baru saja';if(s<3600)return Math.floor(s/60)+' mnt lalu';if(s<86400)return Math.floor(s/3600)+' jam lalu';if(s<2592000)return Math.floor(s/86400)+' hr lalu';return new Date(t).toLocaleDateString('id-ID')};
 const render=()=>{const l=load();list.innerHTML=l.length?l.map((c,i)=>`<div class="cm"><div class="av">${c.p?`<img src="${eh(c.p)}" alt="">`:eh(c.n.charAt(0).toUpperCase())}</div><div class="cb"><div class="ch"><b>${eh(c.n)}</b><span>${ago(c.t)}</span><button type="button" data-d="${i}" aria-label="Hapus komentar">×</button></div><p>${eh(c.m)}</p></div></div>`).join(''):'<p class="cempty">Belum ada komentar. Jadilah yang pertama ✦</p>'};
 render();setInterval(render,60000);
 list.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const l=load();l.splice(+b.dataset.d,1);save(l);render()});
 $('#cp').addEventListener('change',e=>{const f=e.target.files[0],er=$('#e-cp'),nm=$('#cpn');er.textContent='';photo='';nm.textContent='Maks 5MB';if(!f)return;
  if(!f.type.startsWith('image/')){er.textContent='File harus berupa gambar.';e.target.value='';return}
  if(f.size>5*1024*1024){er.textContent='Ukuran foto maksimal 5MB.';e.target.value='';return}
  const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=96;
   c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,96,96);photo=c.toDataURL('image/jpeg',.8);nm.textContent=f.name};
   im.onerror=()=>{er.textContent='Foto tidak bisa dibaca.'};im.src=r.result};r.readAsDataURL(f)});
 cf.addEventListener('submit',e=>{e.preventDefault();const n=$('#cn'),m=$('#cm');let ok=true;
  const chk=(el,id,v,msg)=>{el.classList.toggle('bad',!v);$(id).textContent=v?'':msg;if(!v)ok=false};
  chk(n,'#e-cn',n.value.trim().length>=2,'Nama minimal 2 karakter.');chk(m,'#e-cm',m.value.trim().length>=3,'Komentar minimal 3 karakter.');
  if(!ok)return;const l=load();l.unshift({n:n.value.trim(),m:m.value.trim(),p:photo,t:Date.now()});
  if(!save(l.slice(0,50))){$('#e-cm').textContent='Penyimpanan browser penuh atau dimatikan.';return}
  cf.reset();photo='';$('#cpn').textContent='Maks 5MB';render()});
})();
