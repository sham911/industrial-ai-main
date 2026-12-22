/* taken from the main page by site-src/extract.py: product screens, footer wordmark, orange-ground geometry */
(()=>{
'use strict';
const TAU=Math.PI*2,reduce=false; /* same choice as the main page: motion always plays */
const srand=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const sstep=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const QA_Q='야드 크레인 일일 점검 항목은?';
const QA_A='야드 크레인 운영 매뉴얼 3.2절에 따르면 일일 점검 항목은 와이어로프 상태, 브레이크 작동, 주행 레일 이물질, 비상정지 버튼 네 가지입니다. 점검 결과는 작업 시작 전에 점검표에 기록합니다.';
const PL={W:34,H:12};
const PIDI=[["v","V-101",0.0697,0.1138,0.0793,0.1358],["t","TK-101",0.0971,0.1913,0.1461,0.4476],["i","LT-101",0.1602,0.2539,0.1731,0.2906],["i","TI-102",0.1602,0.315,0.1731,0.3517],["v","V-102",0.0756,0.336,0.0852,0.3581],["v","V-103",0.1246,0.4933,0.1342,0.5192],["p","P-101",0.1711,0.5597,0.1877,0.6139],["v","V-104",0.1952,0.5749,0.2048,0.5969],["i","PI-103",0.2073,0.5094,0.2202,0.5461],["e","E-101",0.2314,0.5556,0.251,0.6111],["v","TCV-104",0.2364,0.51,0.246,0.5358],["i","TIC-104",0.2778,0.4817,0.2908,0.5183],["e","CS-101",0.3029,0.5472,0.3569,0.6194],["v","V-105",0.3638,0.5749,0.3734,0.5969],["t","TK-102",0.4049,0.1913,0.4539,0.4476],["i","LT-105",0.468,0.2539,0.481,0.2906],["i","LS-106",0.468,0.315,0.481,0.3517],["v","V-106",0.4619,0.4749,0.4715,0.4969],["t","MX-101",0.5147,0.175,0.5676,0.4778],["v","V-112",0.907,0.0638,0.9166,0.0858],["i","LT-107",0.5818,0.2817,0.5947,0.3183],["i","TI-108",0.5818,0.3428,0.5947,0.3794],["v","V-107",0.5442,0.51,0.5538,0.5358],["p","P-102",0.5985,0.5597,0.6152,0.6139],["v","V-108",0.6226,0.5749,0.6323,0.5969],["i","PI-109",0.6347,0.5094,0.6476,0.5461],["e","E-102",0.6569,0.5556,0.6765,0.6111],["v","VCV-110",0.6619,0.51,0.6715,0.5358],["i","VIC-110",0.6955,0.4817,0.7084,0.5183],["e","F-101",0.7196,0.5583,0.7431,0.6083],["i","PDI-111",0.7249,0.4983,0.7378,0.535],["i","FI-112",0.7524,0.6206,0.7653,0.6572],["t","V-101",0.7971,0.1611,0.8265,0.5056],["v","V-110",0.854,0.1138,0.8636,0.1358],["i","PI-113",0.8445,0.1928,0.8575,0.2294],["i","TI-114",0.8445,0.2539,0.8575,0.2906],["i","LIC-115",0.8445,0.3372,0.8575,0.3739],["v","LCV-115",0.8932,0.4711,0.9028,0.4969],["v","V-109",0.7913,0.1416,0.8009,0.1636]];
const PIDS={img:new Image(),ok:false,cb:[]};PIDS.img.onload=()=>{PIDS.ok=true;PIDS.cb.forEach(f=>f());};PIDS.img.src=(window.SMR||'')+'img/pid.png';
const PIDBAD={'V-105':1,'LS-106':1};
function drawPid(g,x,y,w,h,p,c){if(!PIDS.ok)return null;c=c||[0,0,1,1];
 const a=Math.min(1,p/.12),q=Math.min(1,Math.max(0,(p-.15)/.6)),e=Math.min(1,Math.max(0,(p-.84)/.1)),IW=PIDS.img.naturalWidth,IH=PIDS.img.naturalHeight,cw=c[2]-c[0],chh=c[3]-c[1];
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.globalAlpha=a;g.drawImage(PIDS.img,c[0]*IW,c[1]*IH,cw*IW,chh*IH,x,y,w,h);g.globalAlpha=1;
 const X=u=>x+(u-c[0])/cw*w,Y=v=>y+(v-c[1])/chh*h,lw=Math.min(3,Math.max(1,w/cw/900));let n=0,cnt=0;
 for(const it of PIDI){if((it[2]+it[4])/2>q)continue;cnt++;const bad=PIDBAD[it[1]]&&e>0,ins=it[0]==='i';
  g.lineWidth=bad?lw*2.2:lw*1.3;g.strokeStyle=bad?'#e5281a':ins?'rgba(20,130,235,.95)':'rgba(254,80,0,.95)';
  g.fillStyle=bad?`rgba(229,40,26,${.2*e})`:ins?'rgba(20,130,235,.1)':'rgba(254,80,0,.1)';
  const bx=X(it[2]),by=Y(it[3]),bw=X(it[4])-bx,bh=Y(it[5])-by;g.fillRect(bx,by,bw,bh);g.strokeRect(bx,by,bw,bh);
  {const d=q-(it[2]+it[4])/2;if(d<.16&&q<1){const k=Math.min(1,d/.05),m=(1-k)*Math.max(bw,bh)*.55+lw*3,cl=Math.min(bw,bh)*.34+lw*2,col=ins?'#1482eb':'#fe5000';g.save();g.strokeStyle=col;g.lineWidth=lw*2.4;g.globalAlpha=1-Math.max(0,(d-.1)/.06);
   for(const[cx,cy,sx,sy]of[[bx-m,by-m,1,1],[bx+bw+m,by-m,-1,1],[bx-m,by+bh+m,1,-1],[bx+bw+m,by+bh+m,-1,-1]]){g.beginPath();g.moveTo(cx+sx*cl,cy);g.lineTo(cx,cy);g.lineTo(cx,cy+sy*cl);g.stroke();}
   const fs=Math.max(9,lw*11);g.font=`700 ${fs}px "Inter Tight",sans-serif`;const tw=g.measureText(it[1]).width+fs*.9;g.fillStyle=col;g.fillRect(bx,by-m-fs*1.5,tw,fs*1.35);g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';g.fillText(it[1],bx+fs*.45,by-m-fs*.8);g.restore();}}
  if(bad){n++;const r=Math.min(lw*9,h*.1);g.fillStyle='#ff4a3a';g.beginPath();g.arc(bx+bw+r*.4,by-r*.4,r,0,7);g.fill();g.fillStyle='#fff';g.font=`700 ${r*1.3}px "Inter Tight",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(n,bx+bw+r*.4,by-r*.3);}}
 let pen=null;if(q>0&&q<1){const sx=X(q);g.strokeStyle='rgba(255,138,76,.9)';g.lineWidth=lw*2;g.beginPath();g.moveTo(sx,y);g.lineTo(sx,y+h);g.stroke();
  const gr=g.createLinearGradient(sx-w*.06,0,sx,0);gr.addColorStop(0,'rgba(255,138,76,0)');gr.addColorStop(1,'rgba(255,138,76,.22)');g.fillStyle=gr;g.fillRect(sx-w*.06,y,w*.06,h);pen=[sx,y+h/2];}
 if(q>0){const fs=Math.max(9,lw*11),tx=`심볼 인식 ${cnt} / ${PIDI.length}`;g.font=`700 ${fs}px "Noto Sans KR",sans-serif`;const tw=g.measureText(tx).width+fs*1.4;g.fillStyle='rgba(16,32,46,.92)';g.fillRect(x+fs*.8,y+fs*.8,tw,fs*2);g.fillStyle='#fe5000';g.fillRect(x+fs*.8,y+fs*2.64,tw*cnt/PIDI.length,fs*.16);g.fillStyle='#fff';g.textAlign='left';g.textBaseline='middle';g.fillText(tx,x+fs*1.5,y+fs*1.85);}
 g.restore();return pen;}

function rrect(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r);}
function wrap(g,t,maxW){const out=[];let line='';for(const ch of t){const test=line+ch;if(g.measureText(test).width>maxW&&line){const sp=line.lastIndexOf(' ');if(sp>0&&ch!==' '){out.push(line.slice(0,sp));line=line.slice(sp+1)+ch;}else{out.push(line);line=ch===' '?'':ch;}}else line=test;}if(line)out.push(line);return out;}
function drawQA(g,w,h,n,k){const KR='"Noto Sans KR","Inter Tight",sans-serif';
 g.fillStyle='#f3f5f6';g.fillRect(0,0,w,h);g.fillStyle='#16222a';g.fillRect(0,0,w,64);
 g.fillStyle='#ec6a2c';rrect(g,22,16,62,32,16);g.fill();g.fillStyle='#fff';g.font='700 19px "Inter Tight",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Q&A',53,33);
 g.textAlign='left';g.font=`500 18px ${KR}`;g.fillStyle='#dce6eb';g.fillText('터미널 어시스턴트',98,33);g.fillStyle='#8aa0aa';g.textAlign='right';g.fillText('운영동 관제실 · 3번 단말',w-24,33);g.textAlign='left';
 g.fillStyle='#e6ebee';g.fillRect(0,64,214,h-64);
 ['운영 매뉴얼','안전 지침','정비 절차서','점검표 양식'].forEach((t,i)=>{if(!i){g.fillStyle='#fff';rrect(g,12,80,190,40,10);g.fill();}g.fillStyle=i?'#5a6b74':'#16222a';g.font=`${i?500:600} 16px ${KR}`;g.fillText(t,28,100+i*48);});
 const mx=240;g.font=`500 19px ${KR}`;const ql=wrap(g,QA_Q,440);const qw=Math.max(...ql.map(l=>g.measureText(l).width))+36,qh=ql.length*28+24;
 g.fillStyle='#1d2a32';rrect(g,w-24-qw,84,qw,qh,16);g.fill();g.fillStyle='#fff';ql.forEach((l,i)=>g.fillText(l,w-24-qw+18,84+26+i*28));
 const ay=84+qh+22;g.fillStyle='#ec6a2c';g.beginPath();g.arc(mx+18,ay+18,18,0,TAU);g.fill();g.fillStyle='#fff';g.font='700 16px "Inter Tight",sans-serif';g.textAlign='center';g.fillText('A',mx+18,ay+19);g.textAlign='left';
 g.font=`500 19px ${KR}`;const al=wrap(g,QA_A.slice(0,n),600);const full=wrap(g,QA_A,600);const ah=Math.max(1,full.length)*30+28;
 if(n>0){g.fillStyle='#fff';rrect(g,mx+48,ay,640,ah,16);g.fill();g.strokeStyle='#dde3e6';g.lineWidth=1.5;g.stroke();
  g.fillStyle='#1d2a32';al.forEach((l,i)=>g.fillText(l,mx+68,ay+28+i*30));
  if(n<QA_A.length){const last=al[al.length-1]||'';g.fillStyle='#ec6a2c';g.fillRect(mx+68+g.measureText(last).width+3,ay+16+(al.length-1)*30,3,24);}}
 else{g.fillStyle='#9aa8af';g.font=`500 17px ${KR}`;g.fillText('답변을 준비하는 중…',mx+60,ay+19);}
 if(k>0){g.globalAlpha=k;const cy=ay+ah+16;g.fillStyle='#fff';rrect(g,mx+48,cy,640,104,14);g.fill();g.strokeStyle='#dde3e6';g.stroke();
  g.fillStyle='#ec6a2c';g.font=`700 13px ${KR}`;g.fillText('출처',mx+68,cy+22);g.fillStyle='#1d2a32';g.font=`600 15px ${KR}`;g.fillText('야드 크레인 운영 매뉴얼.pdf',mx+108,cy+22);
  g.fillStyle='#8a979d';g.font=`500 14px ${KR}`;g.textAlign='right';g.fillText('12쪽 · 3.2 일일 점검',mx+668,cy+22);g.textAlign='left';
  g.fillStyle='#fff3ea';rrect(g,mx+68,cy+40,600,50,8);g.fill();g.fillStyle='#ec6a2c';g.fillRect(mx+68,cy+40,4,50);
  g.fillStyle='#4a565d';g.font=`500 14px ${KR}`;g.fillText('“작업 시작 전 와이어로프, 브레이크, 주행 레일, 비상정지 버튼을',mx+84,cy+56);g.fillText('점검하고 그 결과를 점검표에 기록한다.”',mx+84,cy+76);
  g.globalAlpha=1;}
 g.fillStyle='#fff';rrect(g,mx,h-70,w-mx-24,48,24);g.fill();g.strokeStyle='#d5dde1';g.lineWidth=1.5;g.stroke();g.fillStyle='#9aa8af';g.font=`500 17px ${KR}`;g.fillText('질문을 입력하세요',mx+24,h-45);
 g.fillStyle='#16222a';g.beginPath();g.arc(w-50,h-46,17,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=2.4;g.beginPath();g.moveTo(w-50,h-38);g.lineTo(w-50,h-54);g.moveTo(w-57,h-47);g.lineTo(w-50,h-54);g.lineTo(w-43,h-47);g.stroke();
}

/* ---------------- popup videos (drawn live, loop) ---------------- */
function waferMap(g,cx,cy,R,seed,scan,failRate){const N=15,d=2*R/N,Rn=srand(seed),fails=[];
 g.fillStyle='#1b2a33';g.beginPath();g.arc(cx,cy,R,0,TAU);g.fill();
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=cx-R+(i+.5)*d,y=cy-R+(j+.5)*d;if(Math.hypot(x-cx,y-cy)>R-d*.55)continue;const bad=Rn()<failRate;
  const done=(y-(cy-R))/(2*R)<scan;g.fillStyle=done?(bad?'#e8402c':'#2bbf6a'):'#3a5260';g.fillRect(x-d/2+1,y-d/2+1,d-2,d-2);if(done&&bad)fails.push([x,y]);}
 g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1.5;g.beginPath();g.arc(cx,cy,R,0,TAU);g.stroke();return fails;}
function drawVisScreen(g,w,h,st){const KR='"Noto Sans KR","Inter Tight",sans-serif',c=st.cls||0,col=['#2bbf6a','#f2a81d','#e8402c'][c];
 g.fillStyle='#0f1a21';g.fillRect(0,0,w,h);g.fillStyle='#16252e';g.fillRect(0,0,w,36);
 g.fillStyle='#cfe0e8';g.font='600 16px "Inter Tight",sans-serif';g.textBaseline='middle';g.textAlign='left';g.fillText('SURRO INSPECTION · LINE 02',14,19);
 waferMap(g,130,166,106,st.n+3,1,c===2?.06:c===1?.02:0);
 g.fillStyle=col;rrect(g,262,56,232,86,10);g.fill();g.fillStyle='#fff';g.textAlign='center';g.font=`700 ${c===1?34:44}px "Inter Tight",sans-serif`;g.fillText(['PASS','REWORK','FAIL'][c],378,94);
 g.font=`600 16px ${KR}`;g.fillText(['양품','재가공','불량 · 결함 감지'][c],378,126);g.textAlign='left';
 [['WAFER',`W-2412-${String(1000+((st.n%9000)+9000)%9000)}`],['양품',st.pass],['재가공',st.rew||0],['불량',st.failN]].forEach(([a,b],i)=>{
  g.fillStyle='#8aa0aa';g.font=`500 15px ${KR}`;g.fillText(a,266,168+i*29);g.fillStyle='#e3edf2';g.font='600 17px "Inter Tight",sans-serif';g.textAlign='right';g.fillText(String(b),494,168+i*29);g.textAlign='left';});}
function vHead(g,w,t1,t2){g.fillStyle='#0f1d26';g.fillRect(0,0,w,34);g.fillStyle='#ec6a2c';g.beginPath();g.arc(16,17,5,0,TAU);g.fill();
 g.fillStyle='#e3edf2';g.font='600 14px "Inter Tight","Noto Sans KR",sans-serif';g.textBaseline='middle';g.textAlign='left';g.fillText(t1,30,17);
 g.fillStyle='#8aa0aa';g.textAlign='right';g.font='500 13px "Noto Sans KR","Inter Tight",sans-serif';g.fillText(t2,w-14,17);g.textAlign='left';}
function vidVision(g,w,h,t){const KR='"Noto Sans KR","Inter Tight",sans-serif';g.fillStyle='#0b141a';g.fillRect(0,0,w,h);vHead(g,w,'SURRO Inspection','양품 · 재가공 · 불량 판정');
 const c=Math.floor(t/3),u=(t%3)/3,k3=c%3,fail=k3===2,rew=k3===1,scan=Math.min(1,u/.68),cx=170,cy=200,R=140,col=['#2bbf6a','#f2a81d','#e8402c'][k3];
 const fails=waferMap(g,cx,cy,R,c*7+11,scan,fail?.06:rew?.02:0);
 if(scan<1){const y=cy-R+2*R*scan;g.fillStyle='rgba(127,227,255,.18)';g.fillRect(cx-R-6,y-14,2*R+12,14);g.strokeStyle='#7fe3ff';g.lineWidth=2;g.beginPath();g.moveTo(cx-R-8,y);g.lineTo(cx+R+8,y);g.stroke();}
 g.strokeStyle='#ff8a4c';g.lineWidth=2;for(const[x,y]of fails)g.strokeRect(x-11,y-11,22,22);
 const zx=340,zy=52,zw=280,zh=150;g.fillStyle='#132530';g.fillRect(zx,zy,zw,zh);
 g.save();g.beginPath();g.rect(zx,zy,zw,zh);g.clip();g.strokeStyle='rgba(160,210,235,.3)';g.lineWidth=1;const o=(t*30)%22;
 for(let i=0;i<15;i++){g.beginPath();g.moveTo(zx+i*22-o,zy);g.lineTo(zx+i*22-o,zy+zh);g.stroke();}
 for(let j=0;j<8;j++){g.beginPath();g.moveTo(zx,zy+j*22);g.lineTo(zx+zw,zy+j*22);g.stroke();}
 g.fillStyle='rgba(120,170,200,.22)';for(let i=0;i<5;i++)g.fillRect(zx+20+i*52,zy+30,36,90);
 if((fail||rew)&&u>.4){g.strokeStyle=col;g.lineWidth=3;g.beginPath();g.moveTo(zx+120,zy+40);g.quadraticCurveTo(zx+150,zy+80,zx+(fail?190:165),zy+(fail?110:86));g.stroke();g.strokeStyle='#ff8a4c';g.lineWidth=2;g.beginPath();g.arc(zx+155,zy+76,42,0,TAU);g.stroke();
  g.fillStyle=col;g.font='700 13px "Inter Tight",sans-serif';g.fillText(fail?'DEFECT · SCRATCH':'MINOR · REWORKABLE',zx+12,zy+zh-14);}
 g.restore();g.fillStyle='#8aa0aa';g.font=`500 12px ${KR}`;g.fillText('검사 장비 이미지 · 판정 보정은 재학습에 반영',zx,zy+zh+16);
 if(u>.72){g.globalAlpha=Math.min(1,(u-.72)/.08);g.fillStyle=col;rrect(g,zx,236,zw,58,10);g.fill();g.fillStyle='#fff';g.textAlign='center';g.font=`700 ${rew?24:30}px "Inter Tight",sans-serif`;g.fillText(['PASS','REWORK','FAIL'][k3],zx+zw/2-46,266);g.font=`600 15px ${KR}`;g.fillText(['양품','재가공','불량'][k3],zx+zw/2+70,266);g.textAlign='left';g.globalAlpha=1;}
 else{g.strokeStyle='rgba(127,227,255,.5)';g.lineWidth=1.5;rrect(g,zx,236,zw,58,10);g.stroke();g.fillStyle='#7fe3ff';g.font=`600 15px ${KR}`;g.fillText('판정 중…',zx+18,266);}
 const done=1280+c,bad=22+Math.floor(c/3),rw=40+Math.floor((c+1)/3);
 [['검사',done],['양품',done-bad-rw],['재가공',rw],['불량',bad]].forEach(([a,b],i)=>{g.fillStyle='#8aa0aa';g.font=`500 12px ${KR}`;g.fillText(a,zx+i*72,316);g.fillStyle='#e3edf2';g.font='600 15px "Inter Tight",sans-serif';g.fillText(String(b),zx+i*72,337);});}
function vidDrawax(g,w,h,t,dur){g.fillStyle='#0a1d31';g.fillRect(0,0,w,h);vHead(g,w,'SURRO DrawAX','FO_SYSTEM_PID_P-0002_R03');
 const p=Math.min(1,t/(dur-1.5)),q=Math.min(1,Math.max(0,(p-.15)/.6)),e=Math.min(1,Math.max(0,(p-.84)/.1)),RW=104;
 g.fillStyle='#0f2740';g.fillRect(0,34,30,h-34);for(let i=0;i<7;i++){g.strokeStyle=i===2?'#ff8a4c':'rgba(170,215,255,.6)';g.lineWidth=1.3;g.strokeRect(9,48+i*30,12,12);}
 g.fillStyle='#0f2740';g.fillRect(w-RW,34,RW,h-34);g.textBaseline='middle';g.textAlign='left';
 const nS=PIDI.filter(it=>it[0]!=='i'&&(it[2]+it[4])/2<=q).length,nI=PIDI.filter(it=>it[0]==='i'&&(it[2]+it[4])/2<=q).length;
 g.font='600 10px "Inter Tight",sans-serif';g.fillStyle='#8aa0aa';g.fillText('인식 결과',w-RW+10,52);
 [['심볼',nS,'#fe5000'],['계기',nI,'#1482eb'],['배관선',Math.round(q*21),'#cfe0e8'],['이슈',e>0?2:0,'#e5281a']].forEach(([k,v,c],i)=>{const y=74+i*24;g.fillStyle=c;g.fillRect(w-RW+10,y-5,9,9);g.fillStyle='rgba(225,236,242,.92)';g.font='500 11px "Noto Sans KR","Inter Tight",sans-serif';g.fillText(k,w-RW+25,y);g.font='700 12px "Inter Tight",sans-serif';g.textAlign='right';g.fillText(v,w-10,y);g.textAlign='left';});
 g.fillStyle='#8aa0aa';g.font='600 10px "Inter Tight",sans-serif';g.fillText('규칙 검사',w-RW+10,182);
 [['계기 연결','LS-106'],['밸브 방향','V-105']].forEach(([k,tg],i)=>{const y=204+i*40,on=e>0;g.fillStyle=on?'rgba(229,40,26,.2)':'rgba(255,255,255,.06)';g.fillRect(w-RW+8,y-13,RW-16,32);g.fillStyle=on?'#ff7a66':'#8aa0aa';g.font='700 10px "Noto Sans KR","Inter Tight",sans-serif';g.fillText(on?'위반 · '+tg:'검사 대기',w-RW+14,y-3);g.fillStyle='rgba(225,236,242,.85)';g.font='500 10px "Noto Sans KR",sans-serif';g.fillText(k,w-RW+14,y+10);});
 /* the sheet: whole view while it is recognised, then it moves in on the first violation */
 const ax=38,aw=w-RW-46,ah=aw*PL.H/PL.W,ay=34+(h-60-ah)/2,z=sstep(.88,1,p),c0=[0,0,1,1],c1=[.27,.26,.59,.74],cr=c0.map((v,i)=>v+(c1[i]-v)*z);
 g.save();g.beginPath();g.rect(30,34,w-RW-30,h-60);g.clip();g.strokeStyle='rgba(150,205,255,.07)';g.lineWidth=1;
 for(let x=30;x<w-RW;x+=12){g.beginPath();g.moveTo(x,34);g.lineTo(x,h-26);g.stroke();}for(let y=34;y<h-26;y+=12){g.beginPath();g.moveTo(30,y);g.lineTo(w-RW,y);g.stroke();}
 g.fillStyle='rgba(0,0,0,.35)';g.fillRect(ax+3,ay+4,aw,ah);g.fillStyle='#fff';g.fillRect(ax,ay,aw,ah);const pen=drawPid(g,ax,ay,aw,ah,p,cr);
 if(pen){g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1;g.beginPath();g.moveTo(pen[0],34);g.lineTo(pen[0],h-26);g.stroke();}
 g.restore();g.fillStyle='#0f2740';g.fillRect(30,h-26,w-RW-30,26);g.fillStyle='#8aa0aa';g.font='500 11px "Inter Tight","Noto Sans KR",sans-serif';g.textAlign='left';
 g.fillText(`X ${(q*1020).toFixed(0).padStart(4,'0')}   ·   ${p<.75?'심볼 · 배관선 인식 중…':p<.86?'규칙 검사 중…':'규칙 검사 완료 · 위반 2건'}`,40,h-13);}
function vidOptima(g,w,h,t,dur){const KR='"Noto Sans KR","Inter Tight",sans-serif';g.fillStyle='#0b141a';g.fillRect(0,0,w,h);vHead(g,w,'SURRO Optima','공정 조건 최적화');
 const k=t/dur,hom=sstep(0,.85,k),tx=74,ty=84,tw=196,th=250,cx=tx+tw/2;
 const body=()=>{g.beginPath();g.moveTo(tx,ty);g.lineTo(tx+tw,ty);g.lineTo(tx+tw,ty+th-40);g.quadraticCurveTo(tx+tw,ty+th,cx,ty+th);g.quadraticCurveTo(tx,ty+th,tx,ty+th-40);g.closePath();};
 g.fillStyle='#5f8d90';g.fillRect(cx-22,ty-36,44,24);g.fillStyle='#3a4a50';g.fillRect(cx-8,ty-12,16,12);
 [[ty+34,'#d9a23e','원료 A'],[ty+70,'#6b4426','원료 B']].forEach(([y,c,n])=>{g.fillStyle='#46535a';g.fillRect(14,y-7,tx-14,14);g.strokeStyle=c;g.lineWidth=6;g.setLineDash([10,8]);g.lineDashOffset=-t*40;g.beginPath();g.moveTo(14,y);g.lineTo(tx+4,y);g.stroke();g.setLineDash([]);g.fillStyle='#cfe0e8';g.font=`500 11px ${KR}`;g.textBaseline='middle';g.fillText(n,14,y-15);});
 g.save();body();g.fillStyle='#1a2a31';g.fill();g.clip();
 const ly=ty+40,mix=(a,b,f)=>a.map((v,i)=>Math.round(v+(b[i]-v)*f)),A=[217,162,62],Bc=[59,36,20],Mx=[140,92,40],ca=mix(A,Mx,hom*.85),cb=mix(Bc,Mx,hom*.85);
 g.fillStyle=`rgb(${mix(ca,cb,.5)})`;g.fillRect(tx,ly,tw,th);
 for(let i=0;i<26;i++){const ph=i*.48+t*1.9,c=Math.cos(ph);if(c<=0)continue;const x=cx+Math.sin(ph)*tw/2,wd=Math.max(2,c*tw/26*1.6),sk=24*c*Math.sin(t+i);
  g.fillStyle=`rgb(${i%2?ca:cb})`;g.beginPath();g.moveTo(x-wd,ly);g.lineTo(x+wd,ly);g.lineTo(x+wd+sk,ty+th);g.lineTo(x-wd+sk,ty+th);g.closePath();g.fill();}
 const gr=g.createLinearGradient(0,ly,0,ty+th);gr.addColorStop(0,'rgba(255,230,180,.18)');gr.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=gr;g.fillRect(tx,ly,tw,th);
 for(let i=0;i<30;i++){const a=i*2.4+t*(1.2+i%3*.3),x=cx+Math.sin(a)*(tw/2-14)*((i%5+1)/5),y=ly+20+((i*37+t*18)%(th-70));g.fillStyle=`rgba(255,240,210,${.2+.25*Math.max(0,Math.cos(a))})`;g.beginPath();g.arc(x,y,2+i%3,0,TAU);g.fill();}
 g.restore();g.strokeStyle='#cfd6d9';g.lineWidth=3;body();g.stroke();
 g.strokeStyle='#9aa3a7';g.lineWidth=4;g.beginPath();g.moveTo(cx,ty-12);g.lineTo(cx,ty+th-44);g.stroke();
 for(const y of[ty+112,ty+190]){const a=t*7+y,s=Math.cos(a);g.strokeStyle='#e4e8ea';g.lineWidth=6;g.beginPath();g.moveTo(cx-56*s,y-6*Math.sin(a));g.lineTo(cx+56*s,y+6*Math.sin(a));g.stroke();}
 const px=320,pw=w-24-px;g.textBaseline='middle';g.fillStyle='#8aa0aa';g.font=`500 13px ${KR}`;g.fillText('추천 공정 조건',px,62);
 const ra=62+(1-hom)*9*Math.sin(t*2.2),rb=100-ra;
 [['원료 A',ra,'#d9a23e',62],['원료 B',rb,'#8a6a4a',38]].forEach(([n,v,c,tg],i)=>{const y=88+i*44;g.fillStyle='#e3edf2';g.font=`600 14px ${KR}`;g.fillText(n,px,y);g.textAlign='right';g.fillText(v.toFixed(1)+'%',w-24,y);g.textAlign='left';
  g.fillStyle='#1c2c34';rrect(g,px,y+12,pw,8,4);g.fill();g.fillStyle=c;rrect(g,px,y+12,pw*v/100,8,4);g.fill();g.fillStyle='#fff';g.fillRect(px+pw*tg/100-1,y+8,2,16);});
 g.fillStyle='#8aa0aa';g.font=`500 13px ${KR}`;g.fillText('목표 품질 달성도 (예측)',px,190);g.fillStyle='#fff';g.font='700 38px "Inter Tight",sans-serif';g.fillText((62+37.4*hom).toFixed(1)+'%',px,224);
 const cx0=px,cy0=252,ch=78;g.strokeStyle='rgba(160,210,235,.25)';g.lineWidth=1;g.strokeRect(cx0,cy0,pw,ch);
 const y98=cy0+ch-ch*.96;g.setLineDash([5,4]);g.strokeStyle='rgba(43,191,106,.8)';g.beginPath();g.moveTo(cx0,y98);g.lineTo(cx0+pw,y98);g.stroke();g.setLineDash([]);
 g.strokeStyle='#ec6a2c';g.lineWidth=2.4;g.beginPath();for(let i=0;i<=80;i++){const f=i/80;if(f>k)break;const hv=sstep(0,.85,f),y=cy0+ch-ch*(.55+.41*hv+.03*Math.sin(f*30)*(1-hv));i?g.lineTo(cx0+f*pw,y):g.moveTo(cx0,y);}g.stroke();
 g.fillStyle='#2bbf6a';g.font=`500 11px ${KR}`;g.textAlign='right';g.fillText('목표 규격',cx0+pw-4,y98-8);g.textAlign='left';}
function vidQA(g,w,h,t){const s=Math.min(w/1024,h/600);g.fillStyle='#0b141a';g.fillRect(0,0,w,h);g.save();g.translate((w-1024*s)/2,(h-600*s)/2);g.scale(s,s);
 const q=Math.max(0,t-.8),n=Math.min(QA_A.length,Math.floor(q*22)),k=Math.min(1,Math.max(0,(q-QA_A.length/22-.2)*1.5));drawQA(g,1024,600,n,k);g.restore();}
/* spectrum bars over the learned normal pattern (green band); the out-of-pattern band is framed */
function mcmSpec(g,x,y,w,h,seed,fail,n=36){const R=srand(seed),bw=w/n,bi=Math.round(n*.64);
 for(let i=0;i<n;i++){const base=.15+.3*Math.exp(-i/(n*.6))+((i===Math.round(n*.22)||i===Math.round(n*.44))?.22:0),up=base+.14;
  g.fillStyle='rgba(43,191,106,.2)';g.fillRect(x+i*bw,y+h-up*h,bw+.5,up*h);
  let v=base-.08+R()*.14;const bad=fail&&i===bi;if(bad)v=.86;g.fillStyle=bad?'#e8402c':'#3f9bb0';g.fillRect(x+i*bw+bw*.15,y+h-v*h,bw*.7,v*h);}
 if(fail){g.strokeStyle='#e8402c';g.lineWidth=Math.max(1.5,w/260);g.strokeRect(x+(bi-1)*bw,y+h*.08,bw*3,h*.92);}
 return x+(bi+.5)*bw;}
function drawMcmScreen(g,w,h,st){const KR='"Noto Sans KR","Inter Tight",sans-serif';
 g.fillStyle='#0f1a21';g.fillRect(0,0,w,h);g.fillStyle='#16252e';g.fillRect(0,0,w,36);
 g.fillStyle='#cfe0e8';g.font='600 16px "Inter Tight",sans-serif';g.textBaseline='middle';g.textAlign='left';g.fillText('SURRO MCM · ENGINE TEST CELL 03',14,19);
 const bx=14,by=56,bw=270,bh=190;g.strokeStyle='rgba(160,210,235,.25)';g.lineWidth=1;g.strokeRect(bx,by,bw,bh);
 const fx=mcmSpec(g,bx,by,bw,bh,st.n*13+5,st.fail);
 g.fillStyle='#8aa0aa';g.font=`500 12px ${KR}`;g.fillText('스펙트럼 · 초록 띠: 학습한 정상 패턴',bx,by+bh+16);
 if(st.fail){g.fillStyle='#ff8a70';g.textAlign='center';g.fillText('판정 기여 주파수',Math.min(fx,bx+bw-50),by+10);g.textAlign='left';}
 g.fillStyle=st.fail?'#e8402c':'#2bbf6a';rrect(g,300,56,196,80,10);g.fill();g.fillStyle='#fff';g.textAlign='center';g.font='700 38px "Inter Tight",sans-serif';g.fillText(st.fail?'FAIL':'PASS',398,90);
 g.font=`600 14px ${KR}`;g.fillText(st.fail?'정상 패턴 이탈':'정상 패턴 일치',398,120);g.textAlign='left';
 [['이상 점수',st.fail?'0.91':'0.12'],['진동',st.fail?'7.8 mm/s':'3.1 mm/s'],['소음',st.fail?'91 dB':'82 dB'],['원인 후보',st.fail?'베어링':'없음']].forEach(([a,b],i)=>{g.fillStyle='#8aa0aa';g.font=`500 14px ${KR}`;g.fillText(a,304,160+i*26);g.fillStyle='#e3edf2';g.font=`600 15px ${KR}`;g.textAlign='right';g.fillText(String(b),494,160+i*26);g.textAlign='left';});}
function drawMcmHolo(g,w,h,t,u,fail){g.clearRect(0,0,w,h);g.fillStyle='rgba(10,22,30,.62)';rrect(g,2,2,w-4,h-4,14);g.fill();
 const run=u>.6&&u<5.2,judged=u>=5.2,c=judged?(fail?'#e8402c':'#2bbf6a'):'#7fe3ff';g.strokeStyle=c;g.lineWidth=2;g.stroke();
 g.fillStyle='#cfe0e8';g.font='600 18px "Inter Tight",sans-serif';g.textBaseline='middle';g.textAlign='left';g.fillText('VIBRATION',18,26);g.fillText('NOISE',18,106);
 for(const[y0,k]of[[62,1],[134,.6]]){g.strokeStyle=c;g.lineWidth=2;g.beginPath();for(let x=120;x<w-16;x+=3){const p=x*.09+t*30*k;let v=run?Math.sin(p)*.5+Math.sin(p*2.7)*.25+Math.sin(p*.4)*.2:0;if(run&&fail&&u>3&&((x+t*200)%120)<10)v+=1.2*Math.sin(p*5);const y=y0+v*18*k;x===120?g.moveTo(x,y):g.lineTo(x,y);}g.stroke();}
 if(judged){g.fillStyle=c;rrect(g,w-120,8,104,30,8);g.fill();g.fillStyle='#fff';g.textAlign='center';g.font='700 18px "Inter Tight",sans-serif';g.fillText(fail?'FAIL':'PASS',w-68,24);g.textAlign='left';}}
function vidMcm(g,w,h,t){const KR='"Noto Sans KR","Inter Tight",sans-serif';g.fillStyle='#0b141a';g.fillRect(0,0,w,h);vHead(g,w,'SURRO MCM','소음·진동 이상 진단');
 const C=4.5,c=Math.floor(t/C),u=(t%C)/C,fail=c%2===1,shown=fail&&u>.4,c1=u>.72?(fail?'#e8402c':'#2bbf6a'):'#7fe3ff';
 const panel=(x,y,pw,ph,label)=>{g.strokeStyle='rgba(160,210,235,.25)';g.lineWidth=1;g.strokeRect(x,y,pw,ph);g.fillStyle='#8aa0aa';g.font=`500 12px ${KR}`;g.textBaseline='middle';g.textAlign='left';g.fillText(label,x,y-10);};
 panel(20,62,330,110,'진동 파형');g.strokeStyle=c1;g.lineWidth=2;g.beginPath();for(let x=0;x<=330;x+=2){const p=x*.12+t*14;let v=Math.sin(p)*.45+Math.sin(p*2.3)*.25+Math.sin(p*.5)*.2;if(shown&&(x+Math.floor(t*90))%70<6)v+=1.3*Math.sin(p*6);const y=117+v*34;x?g.lineTo(20+x,y):g.moveTo(20,y);}g.stroke();
 panel(20,206,330,120,'소음 스펙트럼 · 초록 띠: 학습한 정상 패턴');const fx=mcmSpec(g,20,206,330,120,c*3+1,shown,40);
 if(shown){g.fillStyle='#ff8a70';g.font=`600 12px ${KR}`;g.textAlign='center';g.fillText('판정 기여 주파수',fx,216);g.textAlign='left';}
 const ex=380,ey=70;g.strokeStyle='#cfd6d9';g.lineWidth=2;g.strokeRect(ex+30,ey+40,150,80);g.strokeRect(ex+40,ey+20,130,20);g.strokeRect(ex+50,ey+8,110,12);g.strokeRect(ex+10,ey+62,20,34);g.beginPath();g.arc(ex+195,ey+80,28,0,TAU);g.stroke();
 for(const[sx,sy]of[[ex+60,ey+70],[ex+140,ey+70],[ex+105,ey+14]]){const a=.5+.5*Math.sin(t*8+sx);g.fillStyle='#fe5000';g.fillRect(sx-5,sy-5,10,10);g.strokeStyle=`rgba(254,80,0,${a})`;g.beginPath();g.arc(sx,sy,10+a*8,0,TAU);g.stroke();}
 for(let i=0;i<3;i++){const p=((t*.8)+i/3)%1;g.strokeStyle=`rgba(127,227,255,${(1-p)*.6})`;g.beginPath();g.arc(ex+105,ey+80,60+p*70,-.6,.6);g.stroke();}
 if(u>.72){g.fillStyle=c1;rrect(g,ex,236,240,58,10);g.fill();g.fillStyle='#fff';g.textAlign='center';g.font='700 30px "Inter Tight",sans-serif';g.fillText(fail?'FAIL':'PASS',ex+70,266);g.font=`600 14px ${KR}`;g.fillText(fail?'정상 패턴 이탈':'정상 패턴 일치',ex+172,266);g.textAlign='left';}
 else{g.strokeStyle='rgba(127,227,255,.5)';rrect(g,ex,236,240,58,10);g.stroke();g.fillStyle='#7fe3ff';g.font=`600 15px ${KR}`;g.fillText('정상 패턴과 비교 중…',ex+18,266);}
 [['RPM','1,800'],['이상 점수',shown?'0.91':'0.12'],['원인 후보',fail&&u>.72?'베어링':'-']].forEach(([a,b],i)=>{g.fillStyle='#8aa0aa';g.font=`500 12px ${KR}`;g.fillText(a,ex+i*82,316);g.fillStyle='#e3edf2';g.font=`600 15px ${KR}`;g.fillText(b,ex+i*82,337);});}
const VIDS={vision:{dur:9,draw:vidVision},drawax:{dur:11,draw:vidDrawax},optima:{dur:10,draw:vidOptima},qa:{dur:11,draw:vidQA},mcm:{dur:9,draw:vidMcm}};


window.SM={VIDS,srand,sstep,rrect,wrap,vHead,mcmSpec,waferMap,drawPid,PIDS,PIDI,drawQA,QA_A,TAU,reduce};
/* products: faint points, lines and planes on the orange ground */
{const R=srand(23),P=[],nx=11,ny=8,o=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)P.push([Math.round(i*144+(R()-.5)*96),Math.round(j*129+(R()-.5)*86)]);
 for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=P[j*nx+i],b=P[j*nx+i+1],c=P[(j+1)*nx+i],d=P[(j+1)*nx+i+1],r=R();
  if(r<.2)o.push(`<path d="M${a} L${b} L${d}Z" fill="#fff"/>`);else if(r<.34)o.push(`<path d="M${a} L${c} L${d}Z" fill="#fff" opacity=".5"/>`);
  if(R()<.7)o.push(`<path d="M${a} L${b} L${d} L${c}Z M${a} L${d}" fill="none" stroke="#fff" stroke-width="1.5"/>`);}
 P.forEach(q=>{if(R()<.45)o.push(`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="#fff"/>`);});
 const X=[];
 /* rings with ticks that turn as the list advances */
 {const r=[];for(const[rad,da,w]of[[120,'',1.5],[190,'2 14',2.5],[270,'60 18',1.5],[360,'1 22',3],[470,'',1]])r.push(`<circle cx="1150" cy="300" r="${rad}" fill="none" stroke="#fff" stroke-width="${w}"${da?` stroke-dasharray="${da}"`:''}/>`);
  for(let k=0;k<36;k++){const a=k/36*Math.PI*2,r1=300,r2=k%3?312:330;r.push(`<path d="M${(1150+Math.cos(a)*r1).toFixed(1)} ${(300+Math.sin(a)*r1).toFixed(1)} L${(1150+Math.cos(a)*r2).toFixed(1)} ${(300+Math.sin(a)*r2).toFixed(1)}" stroke="#fff" stroke-width="1.5"/>`);}
  r.push('<path d="M1150 -170 V770 M680 300 H1620" stroke="#fff" stroke-width="1" stroke-dasharray="4 10"/>','<circle cx="1420" cy="300" r="9" fill="#fff"/><circle cx="1150" cy="110" r="6" fill="#fff"/>');
  X.push(`<g class="gr"><g class="gs1" style="transform-box:view-box;transform-origin:1150px 300px">${r.join('')}</g></g>`);}
 /* a wire solid: nested hexagons joined corner to corner */
 {const h=[],pt=(rad,k,off)=>[(240+Math.cos((k/6+off)*Math.PI*2)*rad).toFixed(1),(690+Math.sin((k/6+off)*Math.PI*2)*rad).toFixed(1)];
  for(const[rad,off]of[[230,0],[150,1/12],[70,0]]){h.push(`<path d="M${[0,1,2,3,4,5].map(k=>pt(rad,k,off)).join(' L')}Z" fill="none" stroke="#fff" stroke-width="1.5"/>`);}
  for(let k=0;k<6;k++){h.push(`<path d="M${pt(230,k,0)} L${pt(150,k,1/12)} L${pt(230,k+1,0)} M${pt(150,k,1/12)} L${pt(70,k,0)} M${pt(150,k,1/12)} L${pt(70,k+1,0)}" fill="none" stroke="#fff" stroke-width="1"/>`);if(k%2)h.push(`<path d="M${pt(150,k,1/12)} L${pt(70,k,0)} L${pt(70,k+1,0)}Z" fill="#fff" opacity=".45"/>`);}
  X.push(`<g class="gh"><g class="gs2" style="transform-box:view-box;transform-origin:240px 690px">${h.join('')}</g></g>`);}
 /* waves, a dotted field and small marks */
 {const w=[];for(let k=0;k<5;k++){let d='';for(let x=-200;x<=1800;x+=40)d+=`${x===-200?'M':'L'}${x} ${(470+k*26+Math.sin(x/170+k*.7)*(34+k*8)).toFixed(1)} `;w.push(`<path d="${d}" fill="none" stroke="#fff" stroke-width="${k===2?2:1}" ${k%2?'stroke-dasharray="3 9"':''}/>`);}
  X.push(`<g class="gw">${w.join('')}</g>`);
  const d=[];for(let j=0;j<7;j++)for(let i=0;i<12;i++)d.push(`<circle cx="${560+i*26}" cy="${40+j*26}" r="${(i+j)%5?2:4}" fill="#fff"/>`);X.push(`<g class="gp">${d.join('')}</g>`);
  const m=[];for(let k=0;k<16;k++){const x=Math.round(R()*1440),y=Math.round(R()*900);m.push(R()<.5?`<path d="M${x-9} ${y} H${x+9} M${x} ${y-9} V${y+9}" stroke="#fff" stroke-width="2"/>`:`<path d="M${x} ${y-10} L${x+10} ${y} L${x} ${y+10} L${x-10} ${y}Z" fill="none" stroke="#fff" stroke-width="1.5"/>`);}
  X.push(`<g class="gp" style="animation-delay:-3s">${m.join('')}</g>`);}
 window.pgeoMarkup=`<g class="gm">${o.join('')}</g>`+X.join('');}

window.footerScene=()=>{
/* footer: one fine grid for everything. Each cell holds either a tiny plane (a square or half-square) or a
   tiny line. The wordmark is whole on the left and thins out into them; the same marks gather into the arc behind */
(()=>{
const reduce=false,F='"Inter Tight",sans-serif',c01=v=>v<0?0:v>1?1:v,rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function scene(id,build,draw){
 const f=document.getElementById(id),c=f.querySelector('canvas'),wmEl=f.querySelector('.fyw'),g=c.getContext('2d'),S={mx:-1e4,my:-1e4,tx:-1e4,ty:-1e4,inside:false,hov:0,t:0};let vis=false,raf=0,t0=performance.now();
 S.mask=(cw,ch)=>{const y0=S.wy-ch*3,nx=Math.ceil(S.w/cw)+1,ny=Math.ceil((S.wh+ch*6)/ch)+1,m=document.createElement('canvas');m.width=nx;m.height=ny;const q=m.getContext('2d',{willReadFrequently:true});
  q.scale(1/cw,1/ch);q.translate(0,-y0);q.font=`600 ${S.fs}px ${F}`;q.textBaseline='alphabetic';q.fillStyle='#fff';S.lines.forEach((t,i)=>q.fillText(t,S.wx,S.by+i*S.lh));const A=q.getImageData(0,0,nx,ny).data;
  return {nx,ny,y0,cw,ch,at:(i,j)=>i<0||j<0||i>=nx||j>=ny?0:A[(j*nx+i)*4+3]/255};};
 function size(){const dpr=Math.min(devicePixelRatio||1,2),w=f.clientWidth,h=f.clientHeight;if(!w||!h)return;c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);Object.assign(S,{w,h,dpr});
  const r=wmEl.getBoundingClientRect(),fr=f.getBoundingClientRect();S.wx=r.left-fr.left;S.wy=r.top-fr.top;S.ww=r.width;S.wh=r.height;
  /* one line on wide screens, two on narrow ones; boxes are per word */
  const q=document.createElement('canvas').getContext('2d'),lines=S.lines=['SURROMIND'],n=lines.length,mw=()=>Math.max(...lines.map(t=>q.measureText(t).width));
  let fs=S.wh/(.96+(n-1)*1.1);q.font=`600 ${fs}px ${F}`;fs*=Math.min(1,S.ww*.99/mw());q.font=`600 ${fs}px ${F}`;
  S.wx+=(S.ww-mw())/2;S.fs=fs;S.lh=fs*1.1;S.by=S.wy+(S.wh-(.96*fs+(n-1)*S.lh))/2+fs*.73;S.tw=mw();S.boxes=[];
  lines.forEach((t,i)=>{let at=0;for(const wd of t.split(' ')){const k=t.indexOf(wd,at);at=k+wd.length;S.boxes.push([S.wx+q.measureText(t.slice(0,k)).width,S.wx+q.measureText(t.slice(0,at)).width,S.by+i*S.lh-fs*.76,S.by+i*S.lh+fs*.25]);}});
  build(S);frame(performance.now());}
 f.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=f.getBoundingClientRect();S.tx=e.clientX-r.left;S.ty=e.clientY-r.top;S.inside=S.ty>S.wy-S.wh*.15&&S.ty<S.wy+S.wh*1.15;});
 f.addEventListener('pointerleave',()=>{S.inside=false;});
 function frame(now){if(!S.w)return;S.t=reduce?2.6:(now-t0)/1000;S.hov+=((S.inside?1:0)-S.hov)*.08;if(S.mx<-9e3){S.mx=S.tx;S.my=S.ty;}else{S.mx+=(S.tx-S.mx)*.16;S.my+=(S.ty-S.my)*.16;}
  g.setTransform(S.dpr,0,0,S.dpr,0,0);g.clearRect(0,0,S.w,S.h);draw(g,S);}
 const loop=now=>{frame(now);raf=vis&&!reduce?requestAnimationFrame(loop):0;};
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!raf&&!reduce)raf=requestAnimationFrame(loop);}).observe(f);
 new ResizeObserver(size).observe(f);(document.fonts&&document.fonts.ready||Promise.resolve()).then(size);
}

/* the shapes of the main page: mesh of planes, ticked rings, wire solids, waves, small marks */
function makeGeo(S,seed,L){const w=S.w,h=S.h,dpr=S.dpr,c=document.createElement('canvas');c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
 const R=rnd(seed),u=Math.min(h,w*.75),W='255,255,255',O='254,96,20',st=(a,col=W)=>`rgba(${col},${a})`;g.lineJoin='round';g.lineCap='round';
 {const cell=Math.max(90,u*.2),nx=Math.ceil(w/cell)+2,ny=Math.ceil(h/cell)+2,P=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)P.push([(i-.5)*cell+(R()-.5)*cell*.7,(j-.5)*cell+(R()-.5)*cell*.7]);
  g.lineWidth=1;for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=P[j*nx+i],b=P[j*nx+i+1],d=P[(j+1)*nx+i],e=P[(j+1)*nx+i+1],r=R();
   if(r<.09){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(e[0],e[1]);g.closePath();g.fillStyle=st(r<.02?.1:.045,r<.02?O:W);g.fill();}
   if(R()<.32){g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(e[0],e[1]);g.lineTo(d[0],d[1]);g.closePath();g.moveTo(a[0],a[1]);g.lineTo(e[0],e[1]);g.strokeStyle=st(.06);g.stroke();}}}
 const ring=(cx,cy,rad,a,hot)=>{const rs=[[.3,[],1.2],[.48,[2,10],2],[.68,[rad*.16,rad*.05],1.2],[.9,[1,14],2.4],[1.18,[],.8]];
  for(const[k,da,lw]of rs){g.beginPath();g.arc(cx,cy,rad*k,0,Math.PI*2);g.setLineDash(da);g.lineWidth=lw;g.strokeStyle=st(a);g.stroke();}g.setLineDash([]);
  g.lineWidth=1.2;for(let k=0;k<36;k++){const t=k/36*Math.PI*2,r1=rad*.76,r2=rad*(k%3?.79:.84);g.beginPath();g.moveTo(cx+Math.cos(t)*r1,cy+Math.sin(t)*r1);g.lineTo(cx+Math.cos(t)*r2,cy+Math.sin(t)*r2);g.strokeStyle=st(a);g.stroke();}
  g.setLineDash([4,10]);g.lineWidth=.8;g.beginPath();g.moveTo(cx-rad*1.3,cy);g.lineTo(cx+rad*1.3,cy);g.moveTo(cx,cy-rad*1.3);g.lineTo(cx,cy+rad*1.3);g.strokeStyle=st(a*.8);g.stroke();g.setLineDash([]);
  g.beginPath();g.arc(cx+rad*.68,cy,Math.max(2.5,rad*.022),0,7);g.fillStyle=st(hot?.75:a*2.2,hot?O:W);g.fill();};
 const hex=(cx,cy,rad,rot,a)=>{const pt=(r,k,o)=>[cx+Math.cos((k/6+o)*Math.PI*2+rot)*r,cy+Math.sin((k/6+o)*Math.PI*2+rot)*r],Ln=(p,q)=>{g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);};
  g.lineWidth=1.2;for(const[r,o]of[[rad,0],[rad*.65,1/12],[rad*.3,0]]){g.beginPath();for(let k=0;k<6;k++){const p=pt(r,k,o);k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);}g.closePath();g.strokeStyle=st(a);g.stroke();}
  for(let k=0;k<6;k++){g.beginPath();Ln(pt(rad,k,0),pt(rad*.65,k,1/12));Ln(pt(rad*.65,k,1/12),pt(rad,k+1,0));Ln(pt(rad*.65,k,1/12),pt(rad*.3,k,0));Ln(pt(rad*.65,k,1/12),pt(rad*.3,k+1,0));g.lineWidth=.9;g.strokeStyle=st(a*.85);g.stroke();
   if(k%2){const p=pt(rad*.65,k,1/12),q=pt(rad*.3,k,0),r2=pt(rad*.3,k+1,0);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.lineTo(r2[0],r2[1]);g.closePath();g.fillStyle=st(a*.55,k===3?O:W);g.fill();}
   else{const p=pt(rad,k,0),q=pt(rad*.65,k,1/12),r2=pt(rad,k+1,0);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.lineTo(r2[0],r2[1]);g.closePath();g.fillStyle=st(a*.22);g.fill();}}};
 L.rings.forEach((r,i)=>ring(w*r[0],h*r[1],u*r[2],r[3],!i));L.hexes.forEach(r=>hex(w*r[0],h*r[1],u*r[2],r[3],r[4]));
 if(L.waves)for(let k=1;k<4;k++){g.beginPath();for(let x=-20;x<=w+20;x+=24){const y=h*L.waves+k*u*.03+Math.sin(x/(u*.2)+k*.7)*(u*.04+k*u*.009);x<0?g.moveTo(x,y):g.lineTo(x,y);}g.setLineDash(k%2?[3,9]:[]);g.lineWidth=k===2?1.6:.9;g.strokeStyle=st(k===2?.12:.08);g.stroke();}g.setLineDash([]);
 for(let k=0;k<Math.round(w*h/56000);k++){const x=R()*w,y=R()*h,r=R(),e=(4+R()*9)*(u/700+.4),a=.1+.14*R();g.lineWidth=1.3;g.strokeStyle=g.fillStyle=st(a.toFixed(3),R()<.1?O:W);g.beginPath();
  if(r<.35){g.moveTo(x-e,y);g.lineTo(x+e,y);g.moveTo(x,y-e);g.lineTo(x,y+e);g.stroke();}
  else if(r<.65){g.moveTo(x,y-e);g.lineTo(x+e,y);g.lineTo(x,y+e);g.lineTo(x-e,y);g.closePath();g.stroke();}
  else if(r<.85){g.moveTo(x,y-e);g.lineTo(x+e,y+e*.8);g.lineTo(x-e,y+e*.8);g.closePath();g.fill();}
  else{g.moveTo(x-e*2.4,y);g.lineTo(x+e*2.4,y);g.stroke();}}
 const m=g.createLinearGradient(0,0,0,h);m.addColorStop(0,'rgba(0,0,0,.06)');m.addColorStop(.35,'rgba(0,0,0,.3)');m.addColorStop(.7,'rgba(0,0,0,.75)');m.addColorStop(1,'#000');g.globalCompositeOperation='destination-in';g.fillStyle=m;g.fillRect(0,0,w,h);return c;}

/* 1. scan: letters of vertical lines, a beam fills them into planes */
scene('contact',S=>{const p=S.p=Math.max(2,Math.min(6,S.fs/34)),m=S.mask(p,2);S.cols=[];
 for(let i=0;i<m.nx;i++){const runs=[];let a=-1;for(let j=0;j<=m.ny;j++){const on=m.at(i,j)>.5;if(on&&a<0)a=j;if(!on&&a>=0){runs.push([m.y0+a*2,m.y0+j*2]);a=-1;}}if(runs.length)S.cols.push([i*p,runs]);}
 S.geo=makeGeo(S,77,{rings:[[.84,.36,.4,.085],[.08,.92,.18,.1]],hexes:[[.3,.6,.28,.2,.1],[.95,.86,.11,.6,.13]],waves:.66});
},(g,S)=>{const {w,h,p}=S,auto=S.wx-S.tw*.08+((S.t/9)%1)*S.tw*1.3,xs=auto+(S.mx-auto)*S.hov,L=S.tw*.3,y0=S.wy-S.wh*.12,y1=S.wy+S.wh*1.12;
 /* the shapes of the main page; the stretch the beam has just passed is lit */
 g.drawImage(S.geo,0,0,w,h);g.save();g.beginPath();g.rect(xs-L,y0,L,y1-y0);g.clip();g.globalCompositeOperation='lighter';for(let k=0;k<2;k++){g.globalAlpha=k?.5:1;g.drawImage(S.geo,0,0,w,h);}g.restore();
 /* the letters */
 const base=Math.max(1.3,p*.5);for(const [x,runs] of S.cols){const d=xs-x,f=d>=0?Math.exp(-d/L):Math.exp(d/(p*2.5)),wd=base+(p+.4-base)*f;g.fillStyle=`rgba(255,255,255,${(.74+.26*f).toFixed(3)})`;
  for(const [a,b] of runs)g.fillRect(x+(p-wd)/2,a,wd,b-a);}
 /* each letter is boxed as the beam clears it */
 g.lineWidth=1.4;g.font=`600 10px ${F}`;g.textBaseline='bottom';for(const B of S.boxes){const age=(xs-B[1])/(S.tw*.3);if(age<0||age>1)continue;const a=(1-age)*Math.min(1,age*14),x0=B[0]-6,x1=B[1]+6,y0=B[2]-4,y1=B[3]+4,e=Math.min(16,S.fs*.14);
  g.strokeStyle=g.fillStyle=`rgba(255,106,31,${a.toFixed(3)})`;g.beginPath();g.moveTo(x0,y0+e);g.lineTo(x0,y0);g.lineTo(x0+e,y0);g.moveTo(x1-e,y0);g.lineTo(x1,y0);g.lineTo(x1,y0+e);g.moveTo(x1,y1-e);g.lineTo(x1,y1);g.lineTo(x1-e,y1);g.moveTo(x0+e,y1);g.lineTo(x0,y1);g.lineTo(x0,y1-e);g.stroke();
  if(S.fs>60){g.fillRect(x0,y0-12,6,6);g.fillText('OK',x0+10,y0-4);}}
 /* the beam */
 {const gr=g.createLinearGradient(xs-L*.6,0,xs,0);gr.addColorStop(0,'rgba(254,96,20,0)');gr.addColorStop(1,'rgba(254,96,20,.13)');g.fillStyle=gr;g.fillRect(xs-L*.6,y0,L*.6,y1-y0);
  const gv=g.createLinearGradient(0,y0,0,y1);gv.addColorStop(0,'rgba(255,122,61,0)');gv.addColorStop(.18,'rgba(255,122,61,1)');gv.addColorStop(.82,'rgba(255,122,61,1)');gv.addColorStop(1,'rgba(255,122,61,0)');g.fillStyle=gv;g.fillRect(xs-.8,y0,1.6,y1-y0);}
});

})();

};
})();
