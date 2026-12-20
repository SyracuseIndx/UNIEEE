const PI=Math.PI,$=s=>document.querySelector(s);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const RV=[100,150,220,330,470,680,1000,1500,2200,3300,4700,6800,10000];
const PRE=[[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n'],[1e-12,'p']];
function eng(v,u='',d=3){if(!isFinite(v))return '—';if(Math.abs(v)<1e-15)return '0 '+u;const a=Math.abs(v);for(const[m,p]of PRE){if(a>=m*0.9995)return +(v/m).toPrecision(d)+' '+p+u}return +(v/1e-12).toPrecision(d)+' p'+u}
const fR=r=>eng(r,'Ω'),r3=x=>+x.toPrecision(3);

/* ---------- circuit drawing ---------- */
const GAP={R:20,C:4,L:20,V:3,A:14,D:8,I:14,M:13};
const SYM={
R:'<polyline class=c points="-20,0 -15,-7 -9,7 -3,-7 3,7 9,-7 15,7 20,0"/>',
C:'<line class=c x1=-4 y1=-11 x2=-4 y2=11 /><line class=c x1=4 y1=-11 x2=4 y2=11 />',
L:'<path class=c d="M-20,0 a5,5 0 0,1 10,0 a5,5 0 0,1 10,0 a5,5 0 0,1 10,0 a5,5 0 0,1 10,0"/>',
V:'<line class=c x1=-3 y1=-6 x2=-3 y2=6 /><line class=c x1=3 y1=-13 x2=3 y2=13 />',
A:'<circle class=c r=14 /><path class=c d="M-8,0 q4,-9 8,0 t8,0"/>',
D:'<path class=df d="M-8,-9 L-8,9 L8,0Z"/><line class=c x1=8 y1=-10 x2=8 y2=10 />',
I:'<circle class=c r=14 /><path class=c d="M-8,0 H6 M1,-5 L7,0 L1,5"/>',
M:'<circle class=c r=13 />'};
const seg=(a,b,c,d)=>`<line class=w x1=${a} y1=${b} x2=${c} y2=${d} /><line class=fl x1=${a} y1=${b} x2=${c} y2=${d} />`;
function W(...p){let s='';for(let i=0;i<p.length-2;i+=2)s+=seg(p[i],p[i+1],p[i+2],p[i+3]);return s}
function el(t,x1,y1,x2,y2,lab='',s=1){
  const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),a=Math.atan2(dy,dx)*180/PI,mx=(x1+x2)/2,my=(y1+y2)/2,g=GAP[t],h=len/2;
  let o=`<g transform="translate(${mx},${my}) rotate(${a})">${seg(-h,0,-g,0)}${seg(g,0,h,0)}${SYM[t]}</g>`;
  if(t=='M')o+=`<text x=${mx} y=${my+4} text-anchor=middle>V</text>`;
  if(lab){const nx=-dy/len*s,ny=dx/len*s,off=(t=='R'||t=='L')?16:24;const lx=mx+nx*off,ly=my+ny*(off+4)+4;
    o+=`<text x=${lx.toFixed(1)} y=${ly.toFixed(1)} text-anchor=${nx>.5?'start':nx<-.5?'end':'middle'}>${lab}</text>`}
  return o}
const dot=(x,y)=>`<circle class=j cx=${x} cy=${y} r=3.5 />`;
const term=(x,y,l,a='start')=>`<circle class=tm cx=${x} cy=${y} r=4.5 /><text x=${x+(a=='start'?10:-10)} y=${y+4} text-anchor=${a}>${l}</text>`;
const gnd=(x,y)=>`<line class=c x1=${x} y1=${y} x2=${x} y2=${y+8} /><line class=c x1=${x-11} y1=${y+8} x2=${x+11} y2=${y+8} /><line class=c x1=${x-7} y1=${y+12} x2=${x+7} y2=${y+12} /><line class=c x1=${x-3} y1=${y+16} x2=${x+3} y2=${y+16} />`;
const txt=(x,y,t,a='middle')=>`<text x=${x} y=${y} text-anchor=${a}>${t}</text>`;
const svg=(i,vb='0 0 340 180')=>`<svg class=ckt viewBox="${vb}" role=img aria-label="circuit diagram">${i}</svg>`;
function arrow(x1,y1,x2,y2,lab){const a=Math.atan2(y2-y1,x2-x1)*180/PI,mx=(x1+x2)/2,my=(y1+y2)/2;
  return seg(x1,y1,x2,y2)+`<path class=ah transform="translate(${mx},${my}) rotate(${a})" d="M-7,-6 L6,0 L-7,6Z"/>`+txt(mx+(y1==y2?0:14),my+(y1==y2?-10:4),lab,y1==y2?'middle':'start')}

const CK={
series:(V,a,b,t='R')=>svg(el('V',60,140,60,40,V,-1)+el('R',60,40,290,40,a,-1)+el(t,290,40,290,140,b,1)+W(290,140,60,140)),
sp:(V,a,b,c)=>svg(el('V',60,140,60,40,V,-1)+el('R',60,40,190,40,a,-1)+W(190,40,290,40)+el('R',190,40,190,140,b,1)+el('R',290,40,290,140,c,1)+W(290,140,60,140)+dot(190,40)+dot(190,140)),
sup:(v1,v2,a,b,c)=>svg(el('V',50,140,50,40,v1,-1)+el('R',50,40,170,40,a,-1)+el('R',170,40,170,140,c,-1)+el('V',290,140,290,40,v2,1)+el('R',290,40,170,40,b,1)+W(170,140,50,140)+W(290,140,170,140)+dot(170,40)+dot(170,140)+txt(170,64,'')),
kcl:(i1,i2,i3)=>svg(`<circle class=j cx=170 cy=90 r=6 />`+arrow(50,90,164,90,i1)+arrow(170,165,170,96,i2)+arrow(176,90,290,90,i3)+arrow(170,84,170,15,'I₄ = ?')),
thev:(V,a,b,c,load)=>svg(el('V',50,140,50,40,V,-1)+el('R',50,40,160,40,a,-1)+el('R',160,40,160,140,b,1)+(c?el('R',160,40,260,40,c,-1):W(160,40,260,40))+(load?el('R',260,40,260,140,load,-1):term(260,40,'a')+term(260,140,'b'))+W(260,140,50,140)+dot(160,40)+dot(160,140)),
rlc:(V,r,l,c)=>svg(el('A',60,140,60,40,V,-1)+el('R',60,40,170,40,r,-1)+el('L',170,40,290,40,l,-1)+el('C',290,40,290,140,c,1)+W(290,140,60,140)),
rcac:(V,r,c,t='C')=>svg(el('A',60,140,60,40,V,-1)+el('R',60,40,290,40,r,-1)+el(t,290,40,290,140,c,1)+W(290,140,60,140)),
diode:(V,r)=>svg(el('V',60,140,60,40,V,-1)+el('D',60,40,290,40,'D (0.7 V)',-1)+el('R',290,40,290,140,r,1)+W(290,140,60,140)),
rect:(V,c,r,full)=>svg(el('A',50,140,50,40,V,-1)+el('D',50,40,190,40,full?'bridge (2 diodes conduct)':'D',-1)+el('C',190,40,190,140,c,1)+W(190,40,290,40)+el('R',290,40,290,140,r,1)+W(290,140,190,140,50,140)+dot(190,40)+dot(190,140)),
meter:(V,a,b,m)=>svg(el('V',60,140,60,40,V,-1)+el('R',60,40,190,40,a,-1)+el('R',190,40,190,140,b,1)+W(190,40,290,40)+el('M',290,40,290,140,m,1)+W(290,140,60,140)+dot(190,40)+dot(190,140)),
bjt:(vbb,rb,rc,vcc)=>svg(txt(240,14,'V<tspan dy=3 font-size=9>CC</tspan><tspan dy=-3> = '+vcc+'</tspan>')+el('R',240,22,240,66,rc,-1)+W(240,66,240,74,221,88)+`<line class=c x1=220 y1=80 x2=220 y2=110 /><circle class=c cx=228 cy=95 r=24 />`+W(221,102,240,116,240,160)+`<path class=ah transform="translate(234,111.6) rotate(36)" d="M-7,-6 L6,0 L-7,6Z"/>`+el('R',100,95,220,95,rb,-1)+el('V',100,160,100,95,vbb,-1)+W(100,160,240,160)+gnd(240,160)+txt(252,76,'C','start')+txt(252,122,'E','start')+txt(206,88,'B','end'),'0 0 340 185'),
opamp:(mode,a,b,vin)=>{const tri='<path class=c d="M170,55 L170,135 L245,95Z"/>'+txt(180,79,'−')+txt(180,119,'+')+W(245,95,295,95)+term(295,95,'Vout','end').replace(/x=285/,'x=300')+dot(265,95);
  let o=tri+W(265,95,265,30);
  if(mode=='inv')o+=term(40,75,vin)+el('R',40,75,130,75,a,-1)+W(130,75,170,75)+W(130,75,130,30)+el('R',130,30,265,30,b,-1)+W(170,115,150,115,150,140)+gnd(150,140)+dot(130,75);
  else if(mode=='non')o+=term(40,115,vin)+W(40,115,170,115)+W(170,75,130,75)+el('R',130,75,130,150,a,1)+gnd(130,150)+W(130,75,130,30)+el('R',130,30,265,30,b,-1)+dot(130,75);
  else o+=term(30,55,vin[0])+el('R',30,55,115,55,a[0],-1)+W(115,55,130,55,130,75)+term(30,105,vin[1])+el('R',30,105,115,105,a[1],1)+W(115,105,130,105,130,75)+W(130,75,170,75,)+W(130,75,130,30)+el('R',130,30,265,30,b,-1)+W(170,115,150,115,150,150)+gnd(150,150)+dot(130,75);
  return svg(o,'0 0 340 175')},
hpf:(r,c)=>svg(term(40,40,'Vin')+el('C',40,40,190,40,c,-1)+W(190,40,290,40)+el('R',190,40,190,140,r,1)+term(290,40,'Vout','end')+W(40,140,290,140)+term(40,140,'')+term(290,140,'','end')+dot(190,40)+dot(190,140)),
lpf:(r,c)=>svg(term(40,40,'Vin')+el('R',40,40,190,40,r,-1)+W(190,40,290,40)+el('C',190,40,190,140,c,1)+term(290,40,'Vout','end')+W(40,140,290,140)+term(40,140,'')+term(290,140,'','end')+dot(190,40)+dot(190,140))
};

/* ---------- plots ---------- */
function plot(series,o){const Wd=320,H=o.h||180,L=40,R=10,T=20,B=26,xr=o.xr,yr=o.yr;
  const X=x=>L+(x-xr[0])/(xr[1]-xr[0])*(Wd-L-R),Y=y=>T+(1-(y-yr[0])/(yr[1]-yr[0]))*(H-T-B);
  let s='';const xt=o.xt||[0,1,2,3,4].map(i=>{const v=xr[0]+i*(xr[1]-xr[0])/4;return[v,r3(v)]});const yt=o.yt||[0,1,2,3,4].map(i=>{const v=yr[0]+i*(yr[1]-yr[0])/4;return[v,r3(v)]});
  for(const[v,l]of xt)s+=`<line class=ax x1=${X(v)} y1=${T} x2=${X(v)} y2=${H-B} /><text class=tk x=${X(v)} y=${H-B+13} text-anchor=middle>${l}</text>`;
  for(const[v,l]of yt)s+=`<line class=ax x1=${L} y1=${Y(v)} x2=${Wd-R} y2=${Y(v)} /><text class=tk x=${L-4} y=${Y(v)+3} text-anchor=end>${l}</text>`;
  for(const h of o.hl||[])s+=`<line class=s3 x1=${L} y1=${Y(h[0])} x2=${Wd-R} y2=${Y(h[0])} /><text class=tk x=${Wd-R-2} y=${Y(h[0])-4} text-anchor=end>${h[1]}</text>`;
  for(const sr of series)s+=`<polyline class=${sr.c} points="${sr.p.map(([x,y])=>X(x).toFixed(1)+','+Y(Math.max(yr[0],Math.min(yr[1],y))).toFixed(1)).join(' ')}"/>`;
  for(const d of o.dots||[])s+=`<circle class=${d[2]||'dt'} cx=${X(d[0]).toFixed(1)} cy=${Y(d[1]).toFixed(1)} r=${d[3]||3} />`;
  for(const m of o.mk||[])s+=`<circle class=mk cx=${X(m[0])} cy=${Y(m[1])} r=6 />`+(m[2]?`<text x=${X(m[0])+9} y=${Y(m[1])-8}>${m[2]}</text>`:'');
  s+=`<text class=tk x=${Wd-R} y=${H-2} text-anchor=end>${o.xl||''}</text><text class=tk x=4 y=11 text-anchor=start>${o.yl||''}</text>`;
  return `<svg class=pl viewBox="0 0 ${Wd} ${H}">${s}</svg>`}
const legend=l=>`<div style="display:flex;gap:14px;font-size:13px;color:var(--mu);margin-top:4px">${l.map(([c,t])=>`<span><i style="display:inline-block;width:14px;height:3px;background:var(${c});vertical-align:middle;margin-right:5px"></i>${t}</span>`).join('')}</div>`;
function scope(fn,vdiv,tdiv){const g=32,w=320,h=256;let s='';
  for(let i=0;i<=10;i++)s+=`<line x1=${i*g} y1=0 x2=${i*g} y2=${h} stroke="#444" stroke-width=${i==5?1.6:.8} />`;
  for(let j=0;j<=8;j++)s+=`<line x1=0 y1=${j*g} x2=${w} y2=${j*g} stroke="#444" stroke-width=${j==4?1.6:.8} />`;
  const p=[];for(let k=0;k<=400;k++){const t=k/400*10*tdiv;const y=h/2-fn(t)/vdiv*g;p.push((k/400*w).toFixed(1)+','+Math.max(-4,Math.min(h+4,y)).toFixed(1))}
  s+=`<polyline points="${p.join(' ')}" fill=none stroke="#ffffff" stroke-width=2.2 />`;
  s+=`<text x=6 y=${h-8} fill="#ffffff" font-size=12 font-family="IBM Plex Mono">${eng(vdiv,'V')}/div   ${eng(tdiv,'s')}/div</text>`;
  return `<svg class=scope viewBox="0 0 ${w} ${h}" role=img aria-label="oscilloscope screen">${s}</svg>`}
const sine=(A,T,n=2,ph=0)=>{const p=[];for(let k=0;k<=200;k++){const t=k/200*n*T;p.push([t,A*Math.sin(2*PI*t/T-ph)])}return p};

const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function mc(t,ok,bad,h,s,svg){const o=shuf([ok,...bad]);return{t,o,a:o.indexOf(ok),u:'',h,s,svg}}
const code=c=>`<pre class=code>${c.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</pre>`;
const bin=(v,n=8)=>((v>>>0)&((1<<n)-1)).toString(2).padStart(n,'0');
const bitbox=(v,n=8,lab='')=>`<div class=bits>${lab?`<span>${lab}</span>`:''}${bin(v,n).split('').map(b=>`<i class=${b=='1'?'on':''}>${b}</i>`).join('')}</div>`;
const html=h=>`<div class=hx>${h}</div>`;
const hbars=rows=>`<div class=hb>${rows.map(([l,v,mx,t,c])=>`<div><span>${l}</span><b style="width:${Math.max(1,Math.min(100,v/mx*100))}%;background:var(${c||'--cu'})"></b><em>${t}</em></div>`).join('')}</div>`;
/* logic gates */
function gate(g,a,b,y){const one=g=='NOT',bub=/^N/.test(g)&&g!='NOT'||g=='NOT';let o='';
 const ins=one?[[90,a]]:[[62,a],[118,b]];
 for(const[yy,v]of ins)o+=`<line class=w x1=40 y1=${yy} x2=150 y2=${yy} /><text x=24 y=${yy+5} text-anchor=middle>${v}</text>`;
 const body=g.replace(/^N(?!OT)/,'');let end=220;
 if(one){o+='<path class="c gb" d="M140,50 L140,130 L210,90Z"/>';end=210}
 else if(body=='AND')o+='<path class="c gb" d="M140,48 H180 A42,42 0 0 1 180,132 H140 Z"/>';
 else{o+='<path class="c gb" d="M132,48 Q200,48 224,90 Q200,132 132,132 Q160,90 132,48Z"/>';end=224;if(body=='XOR')o+='<path class=c d="M120,48 Q148,90 120,132"/>'}
 if(bub){o+=`<circle class="c gb" cx=${end+7} cy=90 r=7 />`;end+=14}
 o+=`<line class=w x1=${end} y1=90 x2=290 y2=90 /><circle cx=305 cy=90 r=13 class="led ${y===1?'on':''}"/><text x=305 y=124 text-anchor=middle>${y}</text><text x=180 y=164 text-anchor=middle>${g}</text>`;
 return svg(o)}
const GATES={AND:(a,b)=>a&b,OR:(a,b)=>a|b,NAND:(a,b)=>1-(a&b),NOR:(a,b)=>1-(a|b),XOR:(a,b)=>a^b,XNOR:(a,b)=>1-(a^b),NOT:a=>1-a};
/* seven segment */
const SEG=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
function seg7(d){const on=SEG[d]||'',P={a:'M110,20 H170',b:'M178,28 V82',c:'M178,98 V152',d:'M110,160 H170',e:'M102,98 V152',f:'M102,28 V82',g:'M110,90 H170'};
 return svg(Object.entries(P).map(([k,p])=>`<path d="${p}" stroke-width=12 stroke-linecap=round class="sg ${on.includes(k)?'on':''}"/><text x=${k=='b'||k=='c'?196:k=='e'||k=='f'?84:140} y=${{a:14,b:58,c:128,d:182,e:128,f:58,g:84}[k]} text-anchor=middle class=tk>${k}</text>`).join(''),'0 0 280 190')}
let seed=1;const srand=()=>(seed=(seed*16807)%2147483647)/2147483647;
const gauss=()=>{let u=0,v=0;while(!u)u=srand();v=srand();return Math.sqrt(-2*Math.log(u))*Math.cos(2*PI*v)};
const logT=(a,b,u='')=>{const t=[];for(let k=Math.ceil(a);k<=b;k++)t.push([k,eng(10**k,u,2).replace(/ /,'')]);return t};
const sci=x=>{if(!(x>0))return '0';const e=Math.floor(Math.log10(x)+1e-9);return +(x/10**e).toFixed(2)+'×10^'+e};
const WORLDS=[];
const ICON={T:'<line class=c x1=-6 y1=-12 x2=-6 y2=12 /><circle class=c cx=0 cy=0 r=15 /><path class=c d="M-6,-5 L10,-14 M-6,5 L10,14 M-26,0 H-6"/>',O:'<path class=c d="M-12,-15 L-12,15 L16,0Z M-26,-7 H-12 M-26,7 H-12 M16,0 H26"/>'};
function icon(k){return `<svg viewBox="-34 -34 68 68" aria-hidden=true>${ICON[k]||el(k,-30,0,30,0)}</svg>`}
