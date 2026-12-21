{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* header */
const top_=$('#top');const hdr=()=>top_.classList.toggle('on',scrollY>30);addEventListener('scroll',hdr,{passive:true});hdr();
$$('.drop a,.ham a').forEach(a=>a.addEventListener('click',()=>{a.closest('details').open=false}));
document.addEventListener('click',e=>{const d=$('.drop');if(d&&d.open&&!d.contains(e.target))d.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$$('.drop,.ham').forEach(d=>{d.open=false})});

/* hero: a working example of an account list */
const app=$('#app');
if(app){
 const E=[
 ['Food manufacturer','UK','Opened a second plant','Head of Procurement','Meeting','Tue 10:00','Congratulations on the new plant. Are you choosing packaging suppliers for it yet?'],
 ['Software company','USA','Raised a funding round','Marketing Director','Replied','Today','Congratulations on the round. Which market is the new team being hired for first?'],
 ['Logistics firm','Europe','Changed its CRM','Operations Lead','Contacted','Yesterday','You moved to a new CRM this month. Did the old account data come across clean?'],
 ['Drinks brand','Australia','Booked a trade show stand','Export Manager','Meeting','Fri 09:30','I saw you will be at the show in May. Would a list of buyers attending be useful?'],
 ['Medical supplier','UK','Hiring five sales roles','Sales Director','Replied','Today','Five new sales hires is a big step. Who is building the account list for them?'],
 ['Packaging group','Europe','Named a new CEO','Commercial Director','Checked','Ready to send','A new CEO often means new markets. Is the plan to grow outside Germany this year?'],
 ['Energy services firm','USA','Won a public contract','Business Development Head','Contacted','Monday','Congratulations on the contract win. Will you need local partners to deliver it?'],
 ['Skincare company','Australia','Entered a new market','Head of Partnerships','Checked','Ready to send','Good to see you launch in the UK. Are you looking for retail partners there?']];
 const ST=['Checked','Contacted','Replied','Meeting'],rows=$('#rows'),det=$('#det'),btn=$('#pause'),segs=$$('#reg button');let cur=0,on=!calm,t=0,reg='All';
 const tick='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>';
 rows.innerHTML=E.map((e,i)=>`<button type="button" class="rw" data-i="${i}"><span><b>${e[0]}</b>${e[1]}</span><span>${e[2]}</span><span>${e[3]}</span><span class="st s${ST.indexOf(e[4])}">${e[4]}</span></button>`).join('');
 const R=$$('.rw');
 const show=i=>{cur=i;const e=E[i],k=ST.indexOf(e[4]);R.forEach((r,j)=>{r.classList.toggle('on',j===i);r.setAttribute('aria-pressed',j===i)});
  det.innerHTML=`<div class="dt"><h2>${e[3]}</h2><p>${e[0]}, ${e[1]}</p></div><ul class="ok"><li>${tick}Email</li><li>${tick}Domain</li><li>${tick}Job title</li></ul><div class="why"><b>Why now</b><p>${e[2]}</p></div><div class="why msg"><b>First message</b><p>${e[6]}</p></div><ol class="pg">${ST.map((s,j)=>`<li class="${j<=k?'y':''}">${s}</li>`).join('')}</ol><p class="wn"><b>${e[4]==='Meeting'?'Meeting booked':e[4]}</b>${e[5]}</p>`;
  det.classList.remove('go');void det.offsetWidth;det.classList.add('go')};
 const vis=()=>E.map((e,i)=>i).filter(i=>reg==='All'||E[i][1]===reg);
 const run=()=>{clearTimeout(t);if(on)t=setTimeout(()=>{if(!document.hidden){const v=vis();show(v[(v.indexOf(cur)+1)%v.length])}run()},4200)};
 const play=v=>{on=v;btn.textContent=v?'Pause':'Play';run()};
 btn.onclick=()=>play(!on);
 rows.onclick=e=>{const r=e.target.closest('.rw');if(r){show(+r.dataset.i);play(false)}};
 segs.forEach(s=>s.onclick=()=>{reg=s.textContent;segs.forEach(u=>u.setAttribute('aria-pressed',u===s));const v=vis();R.forEach((r,i)=>{r.hidden=!v.includes(i)});$('#cnt').textContent=v.length+' accounts';if(!v.includes(cur))show(v[0]);play(false)});
 show(0);play(on);
}

/* scroll story: the same dots glide through five layouts */
const cv=$('#field');
if(cv){
 const x=cv.getContext('2d'),steps=$$('.steps li'),N=innerWidth<700?420:900,TAU=Math.PI*2;let W=0,H=0,p=0,goal=0,seen=false,last=0;
 let r=7;const rnd=()=>(r=r*16807%2147483647)/2147483647;
 const FIT=180,VER=45,CAL=25,days=[2,6,8,11,14,17,21,23];
 const D=Array.from({length:N},(_,i)=>({i,x:rnd(),y:rnd(),z:.5+rnd()*.9,t:rnd()*TAU,w:rnd(),s:[0,0,0,0,0]}));
 /* each dot takes the free place nearest to it, so paths stay short and do not cross */
 const seat=(list,cols,key,X,Y)=>{const o=[...list].sort((a,b)=>Y(a)-Y(b));for(let k=0;k<o.length;k+=cols)o.slice(k,k+cols).sort((a,b)=>X(a)-X(b)).forEach((d,c)=>{d.s[key]=k+c})};
 seat(D.slice(0,FIT),15,1,d=>d.x,d=>d.y);
 seat(D.slice(0,VER),9,2,d=>d.s[1]%15,d=>Math.floor(d.s[1]/15)+d.x*.01);
 const V=D.slice(0,VER),vx=d=>d.s[2]%9-4,vy=d=>Math.floor(d.s[2]/9)-2,near=[...V].sort((a,b)=>Math.hypot(vx(a),vy(a)*1.5)-Math.hypot(vx(b),vy(b)*1.5));
 [[near.slice(0,15),0,15],[near.slice(15),1,30]].forEach(([g,ring,n])=>g.sort((a,b)=>Math.atan2(vy(a),vx(a))-Math.atan2(vy(b),vx(b))).forEach((d,k)=>{d.ring=ring;d.a=-Math.PI+(k+.5)/n*TAU}));
 seat(V.slice(0,CAL),5,4,d=>Math.cos(d.a)*(d.ring?.43:.25),d=>Math.sin(d.a)*(d.ring?.43:.25));
 const grid=(i,c,n,w,h)=>{const rows=Math.ceil(n/c),g=Math.min(w/c,h/rows);return[W/2+(i%c-(c-1)/2)*g,H/2+(Math.floor(i/c)-(rows-1)/2)*g,g]};
 /* x, y, half width, half height, alpha, colour, corner, tick */
 const at=(d,s)=>{const X=d.x*W,Y=d.y*H,i=d.i,u=Math.min(W,H);
  if(s===0)return[X,Y,d.z*2.4,d.z*2.4,.5,i<VER?1:0,1,0];
  if(s===1){if(i>=FIT)return[X,Y,d.z*1.6,d.z*1.6,.13,0,1,0];const[a,b,g]=grid(d.s[1],15,FIT,W*.84,H*.7);return[a,b,g*.17,g*.17,.85,i<VER?1:0,1,0]}
  if(s===2){if(i>=VER)return[X,Y,1.3,1.3,.08,0,1,0];const[a,b,g]=grid(d.s[2],9,VER,W*.84,H*.66);return[a,b,g*.33,g*.33,1,1,1,1]}
  if(s===3){if(i>=VER)return[X,Y,1.2,1.2,.06,0,1,0];const R=u*(d.ring?.385:.225);return[W/2+Math.cos(d.a)*R,H/2+Math.sin(d.a)*R,u*.018,u*.018,1,1,1,0]}
  if(i>=CAL)return[X,Y,1.1,1.1,i<VER?0:.05,i<VER?1:0,1,0];
  const cw=Math.min(W*.84/5,H*.8/5*1.35),ch=cw/1.35,k=d.s[4],m=days.includes(k)?1:0;return[W/2+(k%5-2)*cw,H/2+(Math.floor(k/5)-2)*ch,cw*.45,ch*.44,m?1:.26,m,.22,m]};
 const cl=v=>v<0?0:v>1?1:v,ease=t=>t*t*t*(t*(t*6-15)+10);
 const TAG=['Hiring','Funding','New office','New leader','Trade show'],spots=[[.3,.2],[.7,.3],[.42,.5],[.72,.66],[.3,.8]],tags=[];
 spots.forEach(([a,b],k)=>{const d=V.filter(v=>!tags.some(t=>t[0]===v)).sort((m,n)=>Math.hypot(m.x-a,m.y-b)-Math.hypot(n.x-a,n.y-b))[0];tags.push([d,TAG[k]])});
 const draw=t=>{x.clearRect(0,0,W,H);const s=Math.min(3,Math.floor(p)),u=p-s,link=ease(cl(1-Math.abs(p-3)*1.35)),free=ease(cl(1-p*1.1)),calmT=calm?0:t,pos=new Map();
  const items=D.map(d=>{const f=ease(cl((u-.1-d.w*.16)/.64)),a=at(d,s),b=at(d,s+1),v=a.map((q,k)=>q+(b[k]-q)*f),bow=Math.sin(f*Math.PI)*.07*(d.w-.5)*2,dx=b[0]-a[0],dy=b[1]-a[1];
   v[0]+=-dy*bow+Math.sin(calmT/2100+d.t)*(1.2+5*free);v[1]+=dx*bow+Math.cos(calmT/2600+d.t)*(1.2+5*free);if(p>3.5){const q=ease(cl((p-3.5)*2));v[0]-=Math.sin(calmT/2100+d.t)*1.2*q;v[1]-=Math.cos(calmT/2600+d.t)*1.2*q}pos.set(d,v);return[d,v]});
  if(link>0)for(const d of V){const v=pos.get(d),q=calm?.6:(t/2400+d.w)%1,g=Math.sin(q*Math.PI);x.strokeStyle=`rgba(11,67,255,${.26*link})`;x.lineWidth=1;x.beginPath();x.moveTo(W/2,H/2);x.lineTo(v[0],v[1]);x.stroke();
   x.fillStyle=`rgba(17,19,24,${link*g*.8})`;x.beginPath();x.arc(W/2+(v[0]-W/2)*q,H/2+(v[1]-H/2)*q,2.3,0,7);x.fill()}
  for(const[d,v]of items){const[X,Y,w,hh,al,heat,co,tk]=v;if(al<.01)continue;
   if(d.i<VER&&free>0){const g=calm?.5:(t/2600+d.w)%1;x.fillStyle=`rgba(11,67,255,${.2*free*(1-g)})`;x.beginPath();x.arc(X,Y,4+g*20,0,7);x.fill()}
   x.fillStyle=`rgba(${168-157*heat|0},${174-107*heat|0},${184+71*heat|0},${al})`;x.beginPath();x.roundRect(X-w,Y-hh,w*2,hh*2,Math.min(w,hh)*Math.min(co,.28));x.fill();
   const k=ease(cl((tk-.55)/.45));if(k>0){const z=Math.min(w,hh)*.42;x.strokeStyle=`rgba(255,255,255,${k})`;x.lineWidth=Math.max(1.6,z*.32);x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(X-z,Y);x.lineTo(X-z*.25,Y+z*.7);x.lineTo(X+z,Y-z*.7);x.stroke()}}
  if(free>0){x.font='600 14px "Mona Sans",Arial';x.textBaseline='middle';for(const[d,n]of tags){const v=pos.get(d),w=x.measureText(n).width+26,lx=Math.min(v[0]+12,W*.92-w);x.globalAlpha=free;x.fillStyle='#fff';x.shadowColor='rgba(17,19,24,.14)';x.shadowBlur=18;x.shadowOffsetY=5;x.beginPath();x.roundRect(lx,v[1]-17,w,34,4);x.fill();x.shadowColor='transparent';x.fillStyle='#111318';x.fillText(n,lx+13,v[1]+1);x.globalAlpha=1}}
  if(link>0){x.fillStyle=`rgba(17,19,24,${link})`;x.beginPath();{const q=Math.min(W,H)*.042*(.6+.4*link);x.roundRect(W/2-q,H/2-q,q*2,q*2,4)}x.fill()}};
 const text=()=>{if(innerWidth>1000)steps.forEach((l,i)=>{const o=cl(1.35-Math.abs(p-i)*1.7);l.style.opacity=.16+.84*ease(o)});else steps.forEach(l=>{l.style.opacity=''})};
 const size=()=>{const b=cv.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1);W=b.width;H=b.height;cv.width=W*q;cv.height=H*q;x.setTransform(q,0,0,q,0,0)};
 const read=()=>{const mid=innerHeight*(innerWidth<=1000?.95:.5);let g=0;steps.forEach((l,i)=>{const b=l.getBoundingClientRect(),c=(mid-b.top)/b.height;if(c>=0)g=i+Math.min(1,c)-.5});goal=Math.max(0,Math.min(4,g))};
 /* follows the scroll with the same feel at any screen refresh rate */
 const loop=t=>{if(!seen)return;const dt=Math.min(60,t-last);last=t;p+=(goal-p)*(calm?1:1-Math.exp(-dt/190));if(Math.abs(goal-p)<.0004)p=goal;draw(t);text();requestAnimationFrame(loop)};
 const ro=new ResizeObserver(()=>{size();read();draw(performance.now())});ro.observe(cv);
 const io=new IntersectionObserver(e=>{const was=seen;seen=e[e.length-1].isIntersecting;if(seen&&!was){last=performance.now();requestAnimationFrame(loop)}});io.observe(cv);
 addEventListener('scroll',read,{passive:true});read();
}

/* price calculator, using the published ranges */
const opts=$('#opts'),IC=["<svg class=\"ic\" viewBox=\"0 0 256 256\" aria-hidden=\"true\"><path d=\"M208,32H64a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V40A8,8,0,0,0,208,32ZM136,144a32,32,0,1,1,32-32A32,32,0,0,1,136,144Z\" opacity=\"0.2\"/><path d=\"M83.19,174.4a8,8,0,0,0,11.21-1.6,52,52,0,0,1,83.2,0,8,8,0,1,0,12.8-9.6A67.88,67.88,0,0,0,163,141.51a40,40,0,1,0-53.94,0A67.88,67.88,0,0,0,81.6,163.2,8,8,0,0,0,83.19,174.4ZM112,112a24,24,0,1,1,24,24A24,24,0,0,1,112,112Zm96-88H64A16,16,0,0,0,48,40V64H32a8,8,0,0,0,0,16H48v40H32a8,8,0,0,0,0,16H48v40H32a8,8,0,0,0,0,16H48v24a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V40A16,16,0,0,0,208,24Zm0,192H64V40H208Z\"/></svg>", "<svg class=\"ic\" viewBox=\"0 0 256 256\" aria-hidden=\"true\"><path d=\"M213.66,201,201,213.66a8,8,0,0,1-11.31,0l-51.31-51.31a8,8,0,0,0-13,2.46l-17.82,46.41a8,8,0,0,1-14.85-.71L40.41,50.44a8,8,0,0,1,10-10L210.51,92.68a8,8,0,0,1,.71,14.85l-46.41,17.82a8,8,0,0,0-2.46,13l51.31,51.31A8,8,0,0,1,213.66,201Z\" opacity=\"0.2\"/><path d=\"M88,24V16a8,8,0,0,1,16,0v8a8,8,0,0,1-16,0ZM16,104h8a8,8,0,0,0,0-16H16a8,8,0,0,0,0,16ZM124.42,39.16a8,8,0,0,0,10.74-3.58l8-16a8,8,0,0,0-14.31-7.16l-8,16A8,8,0,0,0,124.42,39.16Zm-96,81.69-16,8a8,8,0,0,0,7.16,14.31l16-8a8,8,0,1,0-7.16-14.31ZM219.31,184a16,16,0,0,1,0,22.63l-12.68,12.68a16,16,0,0,1-22.63,0L132.7,168,115,214.09c0,.1-.08.21-.13.32a15.83,15.83,0,0,1-14.6,9.59l-.79,0a15.83,15.83,0,0,1-14.41-11L32.8,52.92A16,16,0,0,1,52.92,32.8L213,85.07a16,16,0,0,1,1.41,29.8l-.32.13L168,132.69ZM208,195.31,156.69,144h0a16,16,0,0,1,4.93-26l.32-.14,45.95-17.64L48,48l52.2,159.86,17.65-46c0-.11.08-.22.13-.33a16,16,0,0,1,11.69-9.34,16.72,16.72,0,0,1,3-.28,16,16,0,0,1,11.3,4.69L195.31,208Z\"/></svg>", "<svg class=\"ic\" viewBox=\"0 0 256 256\" aria-hidden=\"true\"><path d=\"M232,128c0,12.51-17.82,21.95-22.68,33.69-4.68,11.32,1.42,30.65-7.78,39.85s-28.53,3.1-39.85,7.78C150,214.18,140.5,232,128,232s-22-17.82-33.69-22.68c-11.32-4.68-30.65,1.42-39.85-7.78s-3.1-28.53-7.78-39.85C41.82,150,24,140.5,24,128s17.82-22,22.68-33.69C51.36,83,45.26,63.66,54.46,54.46S83,51.36,94.31,46.68C106.05,41.82,115.5,24,128,24S150,41.82,161.69,46.68c11.32,4.68,30.65-1.42,39.85,7.78s3.1,28.53,7.78,39.85C214.18,106.05,232,115.5,232,128Z\" opacity=\"0.2\"/><path d=\"M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-11.55,39.29c-4.79,5-9.75,10.17-12.38,16.52-2.52,6.1-2.63,13.07-2.73,19.82-.1,7-.21,14.33-3.32,17.43s-10.39,3.22-17.43,3.32c-6.75.1-13.72.21-19.82,2.73-6.35,2.63-11.52,7.59-16.52,12.38S132,224,128,224s-9.15-4.92-14.11-9.69-10.17-9.75-16.52-12.38c-6.1-2.52-13.07-2.63-19.82-2.73-7-.1-14.33-.21-17.43-3.32s-3.22-10.39-3.32-17.43c-.1-6.75-.21-13.72-2.73-19.82-2.63-6.35-7.59-11.52-12.38-16.52S32,132,32,128s4.92-9.15,9.69-14.11,9.75-10.17,12.38-16.52c2.52-6.1,2.63-13.07,2.73-19.82.1-7,.21-14.33,3.32-17.43S70.51,56.9,77.55,56.8c6.75-.1,13.72-.21,19.82-2.73,6.35-2.63,11.52-7.59,16.52-12.38S124,32,128,32s9.15,4.92,14.11,9.69,10.17,9.75,16.52,12.38c6.1,2.52,13.07,2.63,19.82,2.73,7,.1,14.33.21,17.43,3.32s3.22,10.39,3.32,17.43c.1,6.75.21,13.72,2.73,19.82,2.63,6.35,7.59,11.52,12.38,16.52S224,124,224,128,219.08,137.15,214.31,142.11ZM173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34Z\"/></svg>", "<svg class=\"ic\" viewBox=\"0 0 256 256\" aria-hidden=\"true\"><path d=\"M208,88H152V32Z\" opacity=\"0.2\"/><path d=\"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z\"/></svg>"];
if(opts){
 const P=[['Verified contacts','contacts',.6,1.5,100,10000,100,1000,'per checked contact'],['Opt-in leads','opt-in leads',12,40,10,1000,10,150,'per opt-in lead'],['BANT leads','BANT leads',35,90,10,300,5,50,'per BANT-qualified lead'],['White paper campaigns','campaigns',1500,3500,1,6,1,1,'per campaign']];
 opts.innerHTML=P.map((o,i)=>`<label><input type="radio" name="svc" value="${i}"${i===2?' checked':''}><span>${IC[i]}${o[0]}</span></label>`).join('');
 const q=$('#qty'),n=v=>v.toLocaleString('en-US'),m=v=>'$'+n(v);
 const out=()=>{const o=P[+$('#opts input:checked').value],v=+q.value,u=o[2]<1?`$${o[2].toFixed(2)} to $${o[3].toFixed(2)}`:`${m(o[2])} to ${m(o[3])}`,one=v===1?o[1].slice(0,-1):o[1];
  $('#ql').textContent=`How many? ${n(v)}`;$('#on').textContent=`${n(v)} ${one}`;$('#ov').textContent=`${m(Math.round(v*o[2]))} to ${m(Math.round(v*o[3]))}`;$('#or').textContent=`${u} ${o[8]}`};
 const set=()=>{const o=P[+$('#opts input:checked').value];q.min=o[4];q.max=o[5];q.step=o[6];q.value=o[7];out()};
 opts.onchange=set;q.oninput=out;set();
}

/* package tabs */
const tabs=$$('[role=tab]');
tabs.forEach((t,i)=>{const go=k=>tabs.forEach((u,j)=>{const s=j===k;u.setAttribute('aria-selected',s);u.tabIndex=s?0:-1;$('#'+u.getAttribute('aria-controls')).hidden=!s;if(s)u.focus()});
 t.onclick=()=>go(i);t.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go((i+1)%tabs.length)}}});

/* pick list, carried into the contact form */
const pick=$('#pick');
if(pick){const P=[...pick.querySelectorAll('button')],al=$('#al');P.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 const L=P.filter(x=>x.getAttribute('aria-pressed')==='true').map(x=>x.dataset.n);$('#tray').textContent=L.length?`${L.length} ticked: ${L.join(', ')}`:'Nothing ticked yet';pick.classList.toggle('has',L.length>0);if(al){al.hidden=!L.length;al.textContent='Also interested in: '+L.join(', ')}})}

/* results board: 10,000 squares gather into exactly as many marks as there were results */
const mk=$('#marks');
if(mk){
 const x=mk.getContext('2d'),N=10000,A=$$('.who2 article');let W=0,H=0,n=35,t0=-1e9,raf=0,mx=-999,my=-999,on=false;
 const X=new Float32Array(N),Y=new Float32Array(N),FX=new Float32Array(N),FY=new Float32Array(N),TX=new Float32Array(N),TY=new Float32Array(N);let z=0,fz=0,tz=0;
 const aim=()=>{const c=Math.max(1,Math.round(Math.sqrt(n*W/H))),r=Math.ceil(n/c),g=Math.min(W/c,H/r),ox=(W-c*g)/2,oy=(H-r*g)/2;tz=g*(n>1000?.62:.76);for(let i=0;i<N;i++){const k=i%n;TX[i]=ox+(k%c+.5)*g;TY[i]=oy+((k/c|0)+.5)*g}};
 const ease=v=>1-Math.pow(1-v,4);
 const draw=t=>{raf=0;const e=(t-t0)/1100;x.clearRect(0,0,W,H);x.fillStyle='#0b43ff';const s=calm?1:Math.min(1,Math.max(0,e));{const lo=Math.min(2.2,fz,tz);z=s<.12?fz+(lo-fz)*s/.12:s<.6?lo:lo+(tz-lo)*ease((s-.6)/.4)}const m=s>=1?n:N,R=n>1000?74:120;
  for(let i=0;i<m;i++){const d=(i%97)/97*.28,q=ease(Math.min(1,Math.max(0,(s-d)/.72)));X[i]=FX[i]+(TX[i]-FX[i])*q;Y[i]=FY[i]+(TY[i]-FY[i])*q;let a=X[i],b=Y[i],v=z;const ux=a-mx,uy=b-my,l=Math.hypot(ux,uy);if(l<R){const f=1-l/R;if(n>1000){a+=ux/(l||1)*f*26;b+=uy/(l||1)*f*26}else v*=1+f*.22}x.fillRect(a-v/2,b-v/2,v,v)}
  if(s>=1){for(let i=n;i<N;i++){X[i]=TX[i];Y[i]=TY[i]}if(n<=100){x.strokeStyle='#fff';x.lineCap=x.lineJoin='round';x.lineWidth=Math.max(1.6,z*.075);const w=z*.2;x.beginPath();for(let i=0;i<n;i++){x.moveTo(X[i]-w,Y[i]);x.lineTo(X[i]-w*.25,Y[i]+w*.72);x.lineTo(X[i]+w,Y[i]-w*.7)}x.stroke()}}
  else go()};
 const go=()=>{if(!raf)raf=requestAnimationFrame(draw)};
 const move=()=>{FX.set(X);FY.set(Y);fz=z;aim();t0=performance.now();go()};
 const size=()=>{const b=mk.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1);if(!b.width||(b.width===W&&b.height===H))return;W=b.width;H=b.height;mk.width=W*q;mk.height=H*q;x.setTransform(q,0,0,q,0,0);aim();if(!on){on=true;for(let i=0;i<N;i++){X[i]=W/2+Math.cos(i)*W*.7*((i%89)/89);Y[i]=H/2+Math.sin(i)*H*.7*((i%89)/89)}z=2;FX.set(X);FY.set(Y);fz=2;t0=1e12;x.clearRect(0,0,W,H)}else{X.set(TX);Y.set(TY);FX.set(TX);FY.set(TY);z=fz=tz;t0=-1e9;go()}};
 new ResizeObserver(size).observe(mk);
 const io=new IntersectionObserver(e=>{if(e.some(v=>v.isIntersecting)&&on){io.disconnect();move()}},{threshold:.35});io.observe(mk);
 mk.onpointermove=e=>{const b=mk.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;go()};mk.onpointerleave=()=>{mx=my=-999;go()};
 A.forEach(a=>a.querySelector('button').onclick=()=>{A.forEach(o=>{o.classList.toggle('on',o===a);o.querySelector('button').setAttribute('aria-expanded',o===a)});$('#rn').textContent=a.dataset.n;$('#rw').textContent=a.dataset.w;$('#rk').textContent=a.dataset.k;n=+a.dataset.c;io.disconnect();move()});
}

/* which ABM package fits */
const acc=$('#acc');
if(acc){const K=$$('#p1 article'),set=()=>{const v=+acc.value,k=v<=10?2:v<=50?1:0;$('#an').textContent=v;K.forEach((a,i)=>a.classList.toggle('pop',i===k));$('#af').textContent=`${['1:many','1:few','1:1'][k]} fits best: up to ${[200,50,10][k]} accounts.`};acc.oninput=set;set()}

/* qualify a lead */
const tkt=$('#tkt');
if(tkt){const Q=$$('.q button'),L=[...tkt.querySelectorAll('li')],set=()=>{const v=Q.map(q=>q.getAttribute('aria-checked')==='true'),c=v.filter(Boolean).length,miss=L.filter((l,i)=>!v[i]).map(l=>l.textContent.toLowerCase());L.forEach((l,i)=>l.classList.toggle('y',v[i]));tkt.classList.toggle('ok',c===4);$('#bs').textContent=c===4?'Ready for sales':'Not yet';$('#bw').textContent=c===4?'All four checked. This is a BANT lead.':`Still to check: ${miss.join(', ')}`};
 Q.forEach(q=>q.onclick=()=>{q.setAttribute('aria-checked',q.getAttribute('aria-checked')!=='true');set()});set()}

/* survey question */
const svy=$('#svy');
if(svy){const Z=[...svy.querySelectorAll('.sc button')];Z.forEach((b,i)=>b.onclick=()=>{Z.forEach((o,j)=>{o.setAttribute('aria-pressed',j===i);o.classList.toggle('f',j<=i)});$('#sa').textContent=i>=9?`${i} counts as a promoter: happy, and likely to tell others.`:i>=7?`${i} counts as passive: satisfied, but open to other offers.`:`${i} counts as a detractor: at risk of leaving. A good moment for a better supplier to call.`})}

/* office clocks */
const Zs=$$('.ck2');
if(Zs.length){const f=()=>Zs.forEach(c=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:c.dataset.z,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()),[h,m]=p.split(':').map(Number);c.querySelector('time').textContent=p;c.querySelector('.hh').setAttribute('transform',`rotate(${h%12*30+m/2} 50 50)`);c.querySelector('.mm').setAttribute('transform',`rotate(${m*6} 50 50)`)});f();setInterval(f,10000)}

/* question topics */
const tp=$$('.tp button');tp.forEach(b=>b.onclick=()=>{tp.forEach(o=>o.setAttribute('aria-pressed',o===b));$$('.dl details').forEach(d=>{d.hidden=!!b.dataset.t&&d.dataset.t!==b.dataset.t})});

/* demo forms */
$$('.send').forEach(f=>{f.onsubmit=e=>{e.preventDefault();const p=document.createElement('p');p.className='done';p.tabIndex=-1;p.textContent='Demo only: nothing was sent. On the live site this request would go to the SAV X team.';f.replaceWith(p);p.focus()}});
}
