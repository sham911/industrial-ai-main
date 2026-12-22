/* Sub pages: scroll flight, before/after, pinned feature list and the small interactions.
   Drawing helpers, product screens and the footer come from the main page (main-parts.js). */
(()=>{
'use strict';
const {sstep,srand,reduce,TAU}=SM,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const c01=v=>v<0?0:v>1?1:v,R=window.SMR||'',fmt=x=>`0:${String(Math.floor(x)).padStart(2,'0')}`;
const seen=(el,f,o)=>new IntersectionObserver((es,ob)=>es.forEach(e=>{if(e.isIntersecting){f(e.target);ob.unobserve(e.target);}}),o||{rootMargin:'0px 0px -14% 0px'}).observe(el);
const onScr=[];let tick=false;const run=()=>{tick=false;onScr.forEach(f=>f());},ask=()=>{if(!tick){tick=true;requestAnimationFrame(run);}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
const fit=(cv,max=2)=>{const d=Math.min(max,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight,W=Math.round(w*d),H=Math.round(h*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);return[g,w,h];};
/* run f(seconds) while the element is on screen */
const live=(el,f)=>{let on=false,raf=0,t0=0;const go=n=>{if(!t0)t0=n;f((n-t0)/1000);raf=on&&!reduce?requestAnimationFrame(go):0;};new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&!raf)raf=requestAnimationFrame(go);},{rootMargin:'80px'}).observe(el);return()=>requestAnimationFrame(go);};

/* ---------- nav ---------- */
{const site=$('#site'),m=$('.zm'),trg=$('[data-mega]'),bg=$('.zbg'),darks=$$('[data-dark]'),wide=matchMedia('(min-width:980px)');let tm=0;
 const set=on=>{clearTimeout(tm);m.classList.toggle('on',on);site.classList.toggle('zopen',on);trg.setAttribute('aria-expanded',on);bg.setAttribute('aria-expanded',on);bg.setAttribute('aria-label',on?'메뉴 닫기':'메뉴 열기');document.documentElement.style.overflow=on&&!wide.matches?'hidden':'';};
 for(const e of[trg,m]){e.addEventListener('pointerenter',v=>{if(v.pointerType==='mouse'&&wide.matches)tm=setTimeout(()=>set(true),e===trg?90:0);});e.addEventListener('pointerleave',v=>{if(v.pointerType==='mouse'&&wide.matches){clearTimeout(tm);tm=setTimeout(()=>set(false),220);}});}
 trg.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();set(true);$('a',m).focus();}});
 m.addEventListener('focusout',e=>{if(wide.matches&&!m.contains(e.relatedTarget))set(false);});
 bg.addEventListener('click',()=>set(!m.classList.contains('on')));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('on')){set(false);(wide.matches?trg:bg).focus();}});
 wide.addEventListener('change',()=>set(false));
 onScr.push(()=>{site.classList.toggle('sc',scrollY>8);site.classList.toggle('dk',darks.some(s=>{const r=s.getBoundingClientRect();return r.top<=34&&r.bottom>34;}));});}
{const lv=$('.zlv');if(lv){const as=$$('a',lv),ss=as.map(a=>$(a.getAttribute('href')));
 onScr.push(()=>{const f=$('.zf'),past=f.getBoundingClientRect().bottom<140,ft=$('.fy').getBoundingClientRect().top<200;lv.classList.toggle('on',past&&!ft);lv.classList.toggle('dk',$('#site').classList.contains('dk'));let k=-1;ss.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=i;});as.forEach((a,i)=>{const on=i===k;if(on&&!a.classList.contains('on')&&lv.scrollWidth){const n=a.parentNode;n.scrollTo({left:a.offsetLeft-n.offsetLeft-30,behavior:'smooth'});}a.classList.toggle('on',on);});});}}

/* ---------- flight ---------- */
$$('.zf').forEach(sec=>{
 const key=sec.dataset.fly,N=+sec.dataset.n,stops=sec.dataset.stops.split(',').map(Number),st=$('.zf-st',sec),cv=$('canvas',sec),port=matchMedia('(max-width:760px)'),orbit=key==='isl';
 const small=port.matches,step=small?2:1,count=Math.ceil(N/step),im=new Array(count),beats=stops.length-1;
 const url=i=>`${R}media/fly/${key}/${small?'m':'d'}/${String(i).padStart(3,'0')}.webp`;
 const load=i=>im[i]?im[i].p:(im[i]=new Image(),im[i].decoding='async',im[i].p=new Promise(r=>{im[i].onload=()=>{im[i].ok=1;dirty=true;r();};im[i].onerror=()=>r();}),im[i].src=url(i),im[i].p);
 let dirty=true,cur=stops[0],goal=stops[0],intro=0,seg=0;
 const near=f=>{const i=Math.round(f/step);for(let d=0;d<count;d++){if(im[i-d]&&im[i-d].ok)return im[i-d];if(im[i+d]&&im[i+d].ok)return im[i+d];}return null;};
 function draw(){const a=near(cur);if(!a)return;const[g,w,h]=fit(cv,small?2:1.5),iw=a.naturalWidth,ih=a.naturalHeight;g.fillStyle='#fff';g.fillRect(0,0,w,h);
  if(small){const H=h*(orbit?.41:.7),s=Math.max(w/iw,H/ih),k=orbit?0:sstep(0,.5,seg),y=(h-H)*(1-k)+56*k,dw=iw*s,dh=ih*s;g.drawImage(a,(w-dw)*(orbit?.42:.5),y,dw,dh);
   let q=g.createLinearGradient(0,y,0,y+70);q.addColorStop(0,'#fff');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,y-1,w,72);if(k>0){q=g.createLinearGradient(0,y+dh-120,0,y+dh);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(1,'#fff');g.fillStyle=q;g.fillRect(0,y+dh-120,w,h);}}
  else{const s=Math.max(w/iw,h/ih);g.drawImage(a,(w-iw*s)/2,(h-ih*s)/2,iw*s,ih*s);sec._map=(x,y)=>[(w-iw*s)/2+x*iw*s,(h-ih*s)/2+y*ih*s];}}
 const hd=$('.zf-h',sec),pn=$('.zf-p',sec),bs=$$('.zf-b>div',sec),li=$$('.zf-p>ol:not(.zov-l)>li',sec),hint=$('.zf-g',sec),veil=$('.zf-v',sec),pin=$('.zf-st>.lb',sec);
 function place(){const r=sec.getBoundingClientRect(),span=r.height-st.offsetHeight,p=c01(-r.top/Math.max(1,span)),q=p*(beats+.12);seg=q;
  if(orbit){goal=stops[0]+(stops[1]-stops[0])*p;sec._p=p;}
  else{const i=Math.min(beats-1,Math.floor(q)),u=c01(q-i);goal=stops[i]+(stops[i+1]-stops[i])*(i===beats-1?u:sstep(0,.74,u));if(reduce)goal=stops[Math.min(beats,Math.round(q))];
   const out=sstep(.05,.3,q);hd.style.setProperty('--o',1-out);hd.style.setProperty('--y',-46*out+'px');hd.classList.toggle('off',out>=1);veil.style.setProperty('--v',1-sstep(.1,.42,q)*(small?1:.86));
   const b=Math.min(bs.length-1,Math.floor(q-.42));pn.classList.toggle('on',q>.42);bs.forEach((e,k)=>e.classList.toggle('on',k===Math.max(0,b)));li.forEach((e,k)=>e.classList.toggle('on',k===Math.max(0,b)));
   if(pin)pin.classList.toggle('off',q>.04||intro>0);}
  if(hint)hint.classList.toggle('off',q>.05);}
 onScr.push(place);
 let vis=true;new IntersectionObserver(e=>{vis=e[0].isIntersecting;}).observe(sec);
 const loop=()=>{if(vis){let t=goal;if(intro>0){intro=Math.max(0,intro-1/70);const e=1-Math.pow(intro,2.4);t=stops[0]*e;cur=t;dirty=true;if(!intro)place();}else if(Math.abs(t-cur)>.04){cur+=(t-cur)*(reduce?1:.16);dirty=true;}
   if(dirty){dirty=false;draw();if(sec._after)sec._after(cur);}}requestAnimationFrame(loop);};
 /* first the frames around the opening view, then the rest from coarse to fine */
 const f0=Math.round(stops[0]/step),first=[...Array(f0+1).keys()];
 const begin=()=>{if(sec.classList.contains('rdy'))return;if(!reduce&&!orbit&&scrollY<8&&first.every(i=>im[i]&&im[i].ok))intro=1;sec.classList.add('rdy');place();loop();};
 (orbit||reduce||scrollY>8?load(f0):Promise.all(first.map(load))).then(begin);load(f0).then(()=>setTimeout(begin,1600));
 const rest=async()=>{for(const g of[8,4,2,1]){const q=[];for(let i=0;i<count;i+=g)if(!im[i])q.push(i);for(let k=0;k<q.length;k+=6)await Promise.all(q.slice(k,k+6).map(load));}};
 load(f0).then(()=>setTimeout(rest,250));new ResizeObserver(()=>{dirty=true;}).observe(cv);
});
/* products overview: pins ride on the turning site, the list follows the scroll */
{const sec=$('.zov');if(sec){const L=$$('.zov-l>li',sec),P=$$('.lb',sec),keys=P.map(p=>p.dataset.k),lab=JSON.parse($('#islL').textContent);
 let on=-1;const pick=i=>{if(i===on)return;on=i;L.forEach((l,k)=>l.classList.toggle('on',k===i));P.forEach((p,k)=>p.classList.toggle('hot',k===i));};
 sec._after=f=>{if(!lab||!sec._map)return;const i=Math.min(lab.length-1,Math.floor(f)),n=lab[Math.min(lab.length-1,i+1)],u=f-i;P.forEach((p,k)=>{const a=lab[i][keys[k]],b=n[keys[k]],[x,y]=sec._map(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u);p.style.transform=`translate(${x}px,${y-14}px) translate(-50%,-100%)`;});};
 onScr.push(()=>pick(Math.min(L.length-1,Math.floor((sec._p||0)*L.length*.999))));$('.zf-p',sec).classList.add('on');}}

/* ---------- before / after ---------- */
$$('.zt').forEach(s=>onScr.push(()=>{const r=s.getBoundingClientRect(),p=c01(-r.top/(r.height-innerHeight)),x=sstep(.2,.76,p);s.style.setProperty('--x',(x*100).toFixed(2)+'%');s.style.setProperty('--xo',x>0&&x<1?1:0);$('.zt-b',s).setAttribute('aria-hidden',x<.02);}));

/* ---------- pinned orange list ---------- */
$$('.prod[data-views]').forEach(sec=>{
 const geo=$('.pgeo svg',sec),V=VIEWS[sec.dataset.views],lis=$$('.al>li',sec),N=lis.length,cv=$('canvas',sec),g=cv.getContext('2d'),pin=$('.pin',sec),pin_=matchMedia('(min-width:980px) and (min-height:700px)');
 geo.innerHTML=pgeoMarkup;let cur=-1,t=0,play=true,vis=false,last=0;const bar=$('.vmg i',sec),tm=$('.pvb>span',sec),btn=$('.pvb button',sec),cap=$('.af p',sec);
 const span=()=>sec.offsetHeight-pin.offsetHeight,top0=()=>sec.getBoundingClientRect().top+scrollY-68;
 const sel=i=>{if(i===cur)return;cur=i;t=0;lis.forEach((l,k)=>{l.classList.toggle('on',k===i);$('button',l).setAttribute('aria-expanded',k===i);$('.pb',l).style.transform='scaleX(0)';});cap.textContent=V[i].cap;const ps=$('.pstage',sec);ps.classList.remove('sw');void ps.offsetWidth;ps.classList.add('sw');paint();};
 const paint=()=>{const v=V[cur],k=t/v.dur;g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,640,360);v.draw(g,640,360,reduce?v.dur*.92:t,v.dur);bar.style.width=k*100+'%';tm.textContent=`${fmt(t)} / ${fmt(v.dur)}`;$('.pb',lis[cur]).style.transform=`scaleX(${k})`;};
 lis.forEach((l,i)=>$('button',l).addEventListener('click',()=>{if(pin_.matches)scrollTo({top:top0()+(i+.5)/N*span(),behavior:'instant'});sel(i);}));
 btn.addEventListener('click',()=>{play=!play;btn.classList.toggle('pa',!play);btn.setAttribute('aria-label',play?'일시정지':'재생');});
 onScr.push(()=>{const y=c01((scrollY-top0())/Math.max(1,span()));geo.style.setProperty('--pq',y.toFixed(4));if(pin_.matches)sel(Math.min(N-1,Math.floor(y*N)));});
 new IntersectionObserver(e=>{const w=vis;vis=e[0].isIntersecting;if(vis&&!w){last=performance.now();requestAnimationFrame(fr);}}).observe(sec);
 const fr=n=>{const dt=Math.min(.1,(n-last)/1000);last=n;if(play&&!reduce){t+=dt;if(t>=V[cur].dur+(pin_.matches?.9:1.1)){if(pin_.matches)t=0;else sel((cur+1)%N);}}const keep=t;t=Math.min(t,V[cur].dur);paint();t=keep;if(vis)requestAnimationFrame(fr);};
 sel(0);document.fonts&&document.fonts.ready.then(paint);
});
$$('.zax .pgeo svg').forEach(s=>{s.innerHTML=pgeoMarkup;});

/* ---------- reveals, tilt, footer, newsletter ---------- */
$$('.zp,.zmk,.rv').forEach(e=>seen(e,x=>x.classList.add('in')));
{const ok=matchMedia('(hover: hover) and (pointer: fine)');$$('.cza').forEach(c=>{c.addEventListener('pointermove',e=>{if(!ok.matches||reduce)return;const r=c.parentNode.getBoundingClientRect(),x=c01((e.clientX-r.left)/r.width),y=c01((e.clientY-r.top)/r.height);c.style.setProperty('--tilt-x',`${(.5-y)*5}deg`);c.style.setProperty('--tilt-y',`${(x-.5)*6}deg`);c.style.setProperty('--glare-x',x*100+'%');c.style.setProperty('--glare-y',y*100+'%');});c.addEventListener('pointerleave',()=>{c.style.removeProperty('--tilt-x');c.style.removeProperty('--tilt-y');});});}
footerScene();
const mailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
$('#nlF').addEventListener('submit',e=>{e.preventDefault();const m=$('#nlM');if(!mailOk($('#nlE').value)){m.textContent='이메일 주소를 확인해 주세요.';$('#nlE').focus();return;}if(!$('#nlC').checked){m.textContent='개인정보처리방침 동의가 필요합니다.';$('#nlC').focus();return;}m.textContent='뉴스레터 구독 신청은 준비 중입니다.';});

/* ---------- filters ---------- */
$$('[data-filter]').forEach(f=>{const it=$$('[data-cat]',$(f.dataset.filter));const bal=()=>{const v=it.filter(e=>!e.hidden),b=v.filter(e=>e.classList.contains('big')).length,r=v.length-b;it.forEach(e=>e.classList.remove('w3'));if(r===1&&b===1)v.forEach(e=>e.classList.add('w3'));else if(b%2)v.slice(0,b+1).forEach(e=>e.classList.add('w3'));const rest=v.filter(e=>!e.classList.contains('w3')&&!e.classList.contains('big'));if(rest.length%3===2)rest.slice(-2).forEach(e=>e.classList.add('w3'));if(rest.length%3===1&&rest.length>3)rest.slice(-4).forEach(e=>e.classList.add('w3'));};if(f.dataset.filter==='#cg')bal();$$('button',f).forEach(b=>b.addEventListener('click',()=>{$$('button',f).forEach(x=>x.setAttribute('aria-pressed',x===b));const k=b.dataset.k;let n=0;it.forEach(e=>{e.hidden=k!=='all'&&e.dataset.cat!==k;if(!e.hidden)n++;});const s=$('[data-count]');if(s)s.textContent=`${n}건`;if(f.dataset.filter==='#cg')bal();ask();}));});

/* ---------- Inspection: from a 16K image down to three pixels ---------- */
{const box=$('[data-zoom]');if(box){const cv=$('canvas',box),r=$('input',box),out=$('output',box),im=new Image();let k=0,tk=0;
 const BX=.4986,BY=.3937;/* where the three-pixel mark sits in the picture */
 const draw=()=>{if(!im.complete||!im.naturalWidth)return;const[g,w,h]=fit(cv),z=Math.pow(340,k),s0=Math.max(w/im.naturalWidth,h/im.naturalHeight),s=s0*z,e=sstep(0,.35,k),cx=im.naturalWidth*(.5+(BX-.5)*e),cy=im.naturalHeight*(.5+(BY-.5)*e);
  g.imageSmoothingEnabled=z<26;g.fillStyle='#07090b';g.fillRect(0,0,w,h);const X=x=>w/2+(x-cx)*s,Y=y=>h/2+(y-cy)*s;g.drawImage(im,X(0),Y(0),im.naturalWidth*s,im.naturalHeight*s);
  /* the picture stands for a 16K frame: 15,360 px wide */
  const px=im.naturalWidth/15360*s,dx=X(im.naturalWidth*BX),dy=Y(im.naturalHeight*BY);
  if(px>5){const a=sstep(5,14,px);g.strokeStyle=`rgba(255,255,255,${.13*a})`;g.lineWidth=1;g.beginPath();for(let x=dx%px;x<w;x+=px){g.moveTo(x,0);g.lineTo(x,h);}for(let y=dy%px;y<h;y+=px){g.moveTo(0,y);g.lineTo(w,y);}g.stroke();}
  const sz=Math.max(px,.5);g.fillStyle='#f4e9dc';for(const[a,b]of[[-1,0],[0,0],[1,-1]])g.fillRect(dx+(a-.5)*sz,dy+(b-.5)*sz,sz+.4,sz+.4);
  const m=Math.max(20,px*2.6);g.strokeStyle='#fe5000';g.lineWidth=2;const c=Math.min(16,m*.5);g.beginPath();for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const x=dx+sx*m,y=dy+sy*m;g.moveTo(x-sx*c,y);g.lineTo(x,y);g.lineTo(x,y-sy*c);}g.stroke();
  const tx=k>.9?'3픽셀 결함':'결함 위치',x0=dx+m+10;g.font='600 16px "Noto Sans KR",sans-serif';const tw=g.measureText(tx).width+22;g.fillStyle='#fe5000';g.fillRect(x0,dy-16,tw,32);g.fillStyle='#fff';g.textBaseline='middle';g.fillText(tx,x0+11,dy+1);
  out.textContent=(z<10?z.toFixed(1):Math.round(z))+'배';};
 const set=()=>{k=r.value/1000;r.style.setProperty('--p',k*100+'%');draw();};r.addEventListener('input',()=>{cancelAnimationFrame(tk);set();});im.onload=set;im.src=R+'img/inspection-wafer.jpg';new ResizeObserver(draw).observe(cv);
 if(!reduce)seen(box,()=>{const t0=performance.now();const go=n=>{const u=c01((n-t0)/5200);r.value=1000*(u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2);set();if(u<1)tk=requestAnimationFrame(go);};tk=requestAnimationFrame(go);},{threshold:.5});else{r.value=1000;im.complete&&set();}}}

/* ---------- MCM: a signal against the learned normal band ---------- */
{const box=$('[data-signal]');if(box){const cv=$('canvas',box),bt=$$('button',box);let bad=0,goal=0,mode=0;const S=[[.09,.031,1],[.05,.017,1.25],[.16,.043,.7],[.012,.005,.5]];
 const wave=(x,i)=>{const[a,b,c]=S[i];return(Math.sin(x*a)*.45+Math.sin(x*a*2.3+1)*.22+Math.sin(x*b)*.33)*c;};
 const draw=t=>{const[g,w,h]=fit(cv);bad+=(goal-bad)*.05;g.fillStyle='#07090b';g.fillRect(0,0,w,h);const y0=h*.36,A=h*.17,o=t*210,hit=x=>Math.exp(-Math.pow((x-w*.66)/(w*.075),2))*bad;
  g.beginPath();for(let x=0;x<=w;x+=6)g.lineTo(x,y0-A*(1.02+.1*Math.sin((x+o)*.004)));for(let x=w;x>=0;x-=6)g.lineTo(x,y0+A*(1.02+.1*Math.sin((x+o)*.004+1)));g.fillStyle='rgba(43,191,106,.16)';g.fill();
  g.lineWidth=2;for(const p of[0,1]){g.beginPath();for(let x=0;x<=w;x+=2){const k=hit(x),v=wave(x+o,mode)*(1+k*1.5)+k*Math.sin(x*.62+t*9)*.95,y=y0-v*A*.82;x?g.lineTo(x,y):g.moveTo(x,y);}g.strokeStyle=p?'rgba(254,90,20,1)':'#cfe9ef';if(p){g.save();g.beginPath();g.rect(w*.55,0,w*.22,h);g.clip();g.globalAlpha=c01(bad*1.4);g.beginPath();for(let x=w*.55;x<=w*.77;x+=2){const k=hit(x),v=wave(x+o,mode)*(1+k*1.5)+k*Math.sin(x*.62+t*9)*.95;g.lineTo(x,y0-v*A*.82);}g.stroke();g.restore();}else g.stroke();}
  const b=h*.93,T=h*.76,H=h*.24;g.setLineDash([6,6]);g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=1;g.beginPath();g.moveTo(0,T);g.lineTo(w,T);g.stroke();g.setLineDash([]);
  g.beginPath();g.moveTo(0,b);for(let x=0;x<=w;x+=4){const v=.16+.05*Math.sin((x+o)*.011)+.03*Math.sin((x+o)*.043)+.8*hit(x);g.lineTo(x,b-v*H);}g.lineTo(w,b);g.closePath();const q=g.createLinearGradient(0,b-H,0,b);q.addColorStop(0,'#fe5000');q.addColorStop(.34,'rgba(254,80,0,.75)');q.addColorStop(.36,'rgba(127,200,220,.5)');q.addColorStop(1,'rgba(127,200,220,.1)');g.fillStyle=q;g.fill();
  g.font=`500 ${w<600?14:16}px "Noto Sans KR",sans-serif`;g.textBaseline='middle';g.fillStyle='#7fdba6';g.fillText('초록 띠: 학습한 정상 패턴',22,30);g.fillStyle='rgba(255,255,255,.7)';g.fillText('이상 기준',22,T-15);g.fillText('이상 점수',22,b+h*.035);
  if(bad>.5){g.globalAlpha=c01((bad-.5)*3);const tx='이상 후보 구간';g.font='600 16px "Noto Sans KR",sans-serif';const tw=g.measureText(tx).width+24;g.fillStyle='#fe5000';g.fillRect(w*.66-tw/2,T-h*.115,tw,34);g.fillStyle='#fff';g.fillText(tx,w*.66-tw/2+12,T-h*.115+18);g.globalAlpha=1;}};
 bt.forEach(b=>b.addEventListener('click',()=>{if(b.dataset.m){mode=+b.dataset.m;bt.filter(x=>x.dataset.m).forEach(x=>x.setAttribute('aria-pressed',x===b));}else{goal=goal?0:1;b.setAttribute('aria-pressed',!!goal);b.textContent=goal?'정상 신호로 되돌리기':'이상 신호 넣어 보기';}if(reduce){bad=goal;draw(1);}}));
 if(!reduce)seen(box,()=>setTimeout(()=>{if(!goal)$('[data-bad]',box).click();},2200),{threshold:.6});live(cv,draw);}}

/* ---------- DrawAX tracks, Q&A scenarios ---------- */
$$('[data-tabs]').forEach(b=>{const bt=$$('[role=tab]',b),pn=bt.map(x=>$('#'+x.getAttribute('aria-controls')));const set=i=>bt.forEach((x,k)=>{x.setAttribute('aria-selected',k===i);x.tabIndex=k===i?0:-1;pn[k].hidden=k!==i;});bt.forEach((x,i)=>{x.addEventListener('click',()=>set(i));x.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const n=(i+d+bt.length)%bt.length;set(n);bt[n].focus();}});});});
{const z=$('.zqa');if(z){const bt=$$('.zaq button',z),me=$('.zme',z),sr=$('.zsc',z);let auto=0;const set=b=>{bt.forEach(x=>x.setAttribute('aria-pressed',x===b));me.textContent=b.lastChild.textContent;sr.innerHTML='<p>권한 범위 안에서 찾는 문서</p>'+b.dataset.d.split('|').map((d,i)=>`<div style="--i:${i}">${d}</div>`).join('');};bt.forEach(b=>b.addEventListener('click',()=>{clearInterval(auto);set(b);}));set(bt[0]);
 if(!reduce)seen(z,()=>{let i=0;auto=setInterval(()=>set(bt[i=(i+1)%bt.length]),3800);});}}

/* ---------- company ---------- */
{const cv=$('.zco canvas');if(cv){const img=$('.zco img');const WN=[[13,80],[26.5,58],[30,42],[33.5,41],[39,22],[42,45],[54,60],[52,80],[60,70],[47,52],[68,52],[86,31],[65,28],[77,28],[89,28],[95,33],[62,38],[74,37],[81,38],[92,76],[87,63],[78,92],[70,80],[36,72]],WE=[],WT=[],adj=WN.map(()=>new Set()),d=(a,b)=>Math.hypot(a[0]-b[0],(a[1]-b[1])*.6);
 WN.forEach((a,i)=>WN.map((b,j)=>[j,d(a,b)]).filter(([j])=>j!==i).sort((x,y)=>x[1]-y[1]).slice(0,3).forEach(([j])=>{if(!adj[i].has(j)){adj[i].add(j);adj[j].add(i);WE.push([Math.min(i,j),Math.max(i,j)]);}}));for(const[i,j]of WE)for(const k of adj[i])if(k>j&&adj[j].has(k))WT.push([i,j,k]);
 const draw=t=>{const[g,W,H]=fit(cv),p=reduce?1:c01(t/5),iw=img.naturalWidth||2000,ih=img.naturalHeight||1125,s=Math.max(W/iw,H/ih),M=i=>[(W-iw*s)/2+WN[i][0]/100*iw*s,(H-ih*s)/2+WN[i][1]/100*ih*s];g.clearRect(0,0,W,H);
  WT.forEach(([i,j,k],n)=>{const a=sstep(.4+.3*WN[i][0]/100,.6+.3*WN[i][0]/100,p);if(!a)return;g.fillStyle=n%6===0?`rgba(254,80,0,${.18*a})`:`rgba(190,225,235,${.09*a})`;g.beginPath();g.moveTo(...M(i));g.lineTo(...M(j));g.lineTo(...M(k));g.fill();});
  g.lineWidth=1.2;WE.forEach(([i,j],n)=>{const m=(WN[i][0]+WN[j][0])/200,k=sstep(.1+.5*m,.3+.5*m,p);if(!k)return;const A=M(i),B=M(j);g.strokeStyle=n%5===0?'rgba(254,80,0,.95)':'rgba(255,255,255,.5)';g.beginPath();g.moveTo(...A);g.lineTo(A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k);g.stroke();if(k>=1&&!reduce){const f=(t*.3+n*.137)%1;g.fillStyle=n%3?'#fff':'#fe5000';g.beginPath();g.arc(A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,2.2,0,TAU);g.fill();}});
  WN.forEach((q,i)=>{const a=sstep(.5*q[0]/100,.1+.5*q[0]/100,p);if(!a)return;const[x,y]=M(i);g.fillStyle=i%7===0?`rgba(254,80,0,${a})`:`rgba(255,255,255,${.9*a})`;g.beginPath();g.arc(x,y,i%7===0?4.5:2.8,0,TAU);g.fill();});};live(cv,draw);}}
{const y=$('.zhi-y');if(y){const li=$$('.zhi ol>li');onScr.push(()=>{let k=0;li.forEach((l,i)=>{if(l.getBoundingClientRect().top<innerHeight*.52)k=i;});li.forEach((l,i)=>l.classList.toggle('on',i===k));const v=li[k].dataset.y;if(y.dataset.v!==v){y.dataset.v=v;y.innerHTML=v.slice(0,2)+'<em>'+v.slice(2)+'</em>';}});}}
$$('.znu b').forEach(b=>{const n=b.firstChild,to=parseFloat(n.nodeValue);if(reduce)return;seen(b,()=>{const t0=performance.now();const go=t=>{const u=c01((t-t0)/1400);n.nodeValue=String(Math.round(to*(1-Math.pow(1-u,4))));if(u<1)requestAnimationFrame(go);};requestAnimationFrame(go);});});
/* quiet signal lines behind the photo-less case cards */
$$('.zck canvas').forEach((cv,n)=>live(cv,t=>{const[g,w,h]=fit(cv,1.5),k=cv.dataset.k;g.clearRect(0,0,w,h);const L=[];
 if(k==='mcm'){for(let j=0;j<5;j++){g.beginPath();for(let x=0;x<=w;x+=3){const s=1+3*Math.exp(-Math.pow((x/w-.68)*7,2));g.lineTo(x,h*(.14+j*.085)+(Math.sin(x*.07+t*2+j+n)*5+Math.sin(x*.19-t*3)*3)*s);}g.strokeStyle=j===2?'rgba(254,90,20,.95)':'rgba(255,255,255,.2)';g.lineWidth=j===2?2:1.2;g.stroke();}}
 else if(k==='vision'){const s=22,m=((t*.16+n*.3)%1.3)*w;for(let y=0;y<h*.46;y+=s)for(let x=w*.34;x<w+s;x+=s){const q=(Math.round(x/s)*7+Math.round(y/s)*13+n*5)%41===0,lit=x<m,a=(1-y/(h*.5))*(x/w);g.fillStyle=q&&lit?`rgba(254,80,0,${a})`:`rgba(255,255,255,${(lit?.2:.09)*a})`;g.fillRect(x,y,s-3,s-3);}}
 else{for(let j=0;j<6;j++){g.beginPath();for(let x=0;x<=w;x+=6)g.lineTo(x,h*(.12+j*.07)+Math.sin(x*.012+t*.8+j*.5)*(12+j*3));g.strokeStyle=j===3?'rgba(254,90,20,.95)':'rgba(255,255,255,.18)';g.lineWidth=j===3?2:1.2;g.stroke();}}}));

/* ---------- contact form ---------- */
{const f=$('#ctF');if(f){const q=new URLSearchParams(location.search);$$('[name=product]',f).forEach(i=>{if(i.value===q.get('product'))i.checked=true;});$$('[name=type]',f).forEach(i=>{if(i.value===q.get('type'))i.checked=true;});
 f.addEventListener('submit',e=>{e.preventDefault();const m=$('.zms',f);let bad=null;$$('[required]',f).forEach(i=>{const ok=i.type==='checkbox'?i.checked:i.type==='email'?mailOk(i.value):i.value.trim();i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=i;});
  if(bad){m.textContent=bad.type==='checkbox'?'개인정보 수집·이용 동의가 필요합니다.':bad.type==='email'?'회신받을 이메일 주소를 확인해 주세요.':'회사명과 이름을 입력해 주세요.';bad.focus();return;}
  m.textContent='입력하신 내용을 확인했습니다. 이 시안에는 아직 전송처가 연결되어 있지 않아 실제로 보내지지는 않습니다.';});}}
run();
})();
