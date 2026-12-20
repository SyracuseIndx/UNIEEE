const FN={cub:['x³ − 3x',x=>x**3-3*x,x=>3*x*x-3],sin:['sin x',Math.sin,Math.cos],xe:['x·e^(−x)',x=>x*Math.exp(-x),x=>(1-x)*Math.exp(-x)],gau:['e^(−x²)',x=>Math.exp(-x*x),x=>-2*x*Math.exp(-x*x)]};
const TAY={exp:['eˣ',Math.exp,k=>1/fact(k)],sin:['sin x',Math.sin,k=>k%2?((k-1)/2%2?-1:1)/fact(k):0],cos:['cos x',Math.cos,k=>k%2?0:(k/2%2?-1:1)/fact(k)],ln:['ln(1+x)',x=>Math.log(1+x),k=>k?((k%2?1:-1)/k):0]};
function fact(n){let r=1;for(let i=2;i<=n;i++)r*=i;return r}
const tayl=(c,x,N)=>{let s=0,used=0;for(let k=0;used<N&&k<40;k++){const a=c(k);if(a){s+=a*x**k;used++}}return s};
const cfmt=(a,b)=>`${r3(a)} ${b<0?'−':'+'} ${r3(Math.abs(b))}j`;
WORLDS.push({id:'mat',n:'Introduction to Engineering Mathematics',code:'ELEC1701',cr:20,ic:'I',k:'Logs and dB, calculus, series, vectors, complex numbers, matrices, ODEs, Laplace',lv:[
{n:'Exponentials, logs & decibels',k:'Exponential and log functions, log scales, decibels, hyperbolic functions',ic:'A',
 ideas:['Power gain in dB = 10 log₁₀(P₂/P₁)','Voltage gain in dB = 20 log₁₀(V₂/V₁)','Cascaded gains add in dB','+3 dB ≈ ×2 power; +20 dB = ×10 voltage','e^(−t/τ) = x ⇒ t = −τ ln x','cosh x = (eˣ + e⁻ˣ)/2, sinh x = (eˣ − e⁻ˣ)/2'],
 ctr:[{id:'r',l:'Ratio (log)',mn:-3,mx:3,st:.01,v:1,f:v=>'×'+r3(10**v)}],
 sim(v){const R=10**v.r,p=[],q=[];for(let k=0;k<=60;k++){const x=-3+k/10;p.push([x,10*x]);q.push([x,20*x])}
  return{ck:svg('<path class=c d="M120,40 L120,140 L220,90Z"/>'+W(40,90,120,90)+W(220,90,300,90)+term(40,90,'in')+term(300,90,'out','end')+txt(170,30,'gain ×'+r3(R))+txt(170,170,'power '+r3(10*v.r)+' dB · voltage '+r3(20*v.r)+' dB')),
  plot:'<h3>Ratio to decibels</h3>'+plot([{c:'s1',p},{c:'s2',p:q}],{xr:[-3,3],yr:[-60,60],xt:logT(-3,3),xl:'ratio',yl:'dB',mk:[[v.r,10*v.r],[v.r,20*v.r]]})+legend([['--sig','power: 10 log'],['--cu','voltage: 20 log']]),
  rd:[['Ratio',r3(R)],['Power dB',r3(10*v.r)],['Voltage dB',r3(20*v.r)],['ln(ratio)',r3(Math.log(R))]],note:'A factor of 10 in voltage is 20 dB, but a factor of 10 in power is only 10 dB, because power goes as voltage squared.'}},
 q:[
 ()=>{const r=pick([2,4,10,50,100,1000]);return{t:`An amplifier raises power by a factor of ${r}. What is the gain in dB?`,a:10*Math.log10(r),u:'dB',h:'10 log₁₀(ratio)',s:`<b>${r3(10*Math.log10(r))} dB</b>`}},
 ()=>{const r=pick([.5,2,5,10,20,100]);return{t:`A filter changes the voltage by a factor of ${r}. What is that in dB?`,a:20*Math.log10(r),u:'dB',h:'20 log₁₀(ratio)',s:`<b>${r3(20*Math.log10(r))} dB</b>`}},
 ()=>{const d=pick([3,6,10,20,30]);return{t:`A gain of ${d} dB is what power ratio?`,a:10**(d/10),u:'×',h:'ratio = 10^(dB/10)',s:`<b>${r3(10**(d/10))}</b>`}},
 ()=>{const g=[pick([10,20]),pick([-6,-3]),pick([15,20,30])];return{t:`Three stages have gains ${g.join(' dB, ')} dB. What is the total gain?`,a:g[0]+g[1]+g[2],u:'dB',h:'Gains in dB add.',s:`<b>${g[0]+g[1]+g[2]} dB</b>`}},
 ()=>{const tau=pick([1,2,5,10]),x=pick([.5,.1,.01]),t=-tau*Math.log(x);return{t:`Solve e^(−t/${tau}) = ${x} for t.`,a:t,u:'',h:'Take ln of both sides: −t/τ = ln x.',s:`t = −${tau} ln ${x} = <b>${r3(t)}</b>`}},
 ()=>{const x=pick([.5,1,2]);return{t:`Evaluate cosh(${x}).`,a:Math.cosh(x),u:'',h:'cosh x = (eˣ + e⁻ˣ)/2',s:`<b>${r3(Math.cosh(x))}</b>`}}
 ]},
{n:'Differentiation',k:'Standard derivatives, product, quotient and chain rules, maxima and minima',ic:'A',
 ideas:['d/dx xⁿ = n xⁿ⁻¹; d/dx eᵃˣ = a eᵃˣ; d/dx sin ax = a cos ax','Product: (uv)′ = u′v + uv′. Quotient: (u/v)′ = (u′v − uv′)/v²','Chain: d/dx f(g(x)) = f′(g)·g′(x)','Stationary point where f′(x) = 0; f″ < 0 → maximum','In circuits: i = C dv/dt and v = L di/dt'],
 ctr:[{id:'f',l:'Function',sel:Object.entries(FN).map(([k,v])=>[k,v[0]]),v:'cub'},{id:'x',l:'Point x',mn:-3,mx:3,st:.05,v:1.5,f:v=>v.toFixed(2)}],
 sim(v){const [n,f,d]=FN[v.f],x=v.x,y=f(x),m=d(x),p=[];for(let k=0;k<=120;k++){const t=-3+k/20;p.push([t,f(t)])}const ys=p.map(q=>q[1]),lo=Math.min(...ys),hi=Math.max(...ys),pad=(hi-lo)*.15;
  return{ck:plot([{c:'s1',p},{c:'s2',p:[[x-1.2,y-1.2*m],[x+1.2,y+1.2*m]]}],{xr:[-3,3],yr:[lo-pad,hi+pad],xl:'x',yl:'f(x)',mk:[[x,y]]})+legend([['--sig','f(x) = '+n],['--cu','tangent']]),
  plot:`<h3>Slope readout</h3>`+hbars([['f′(x)',Math.abs(m),Math.max(1,...p.map(q=>Math.abs(d(q[0])))),r3(m),m>=0?'--ok':'--bad']]),
  rd:[['f(x)',r3(y)],['f′(x)',r3(m)],['Behaviour',Math.abs(m)<.05?'stationary':m>0?'rising':'falling']],note:'Slide x until the tangent goes flat: that is a stationary point, where f′(x) = 0.'}},
 q:[
 ()=>{const a=rint(2,6),n=rint(2,4),x=rint(1,3);return{t:`f(x) = ${a}x^${n}. What is f′(${x})?`,a:a*n*x**(n-1),u:'',h:'Bring the power down, reduce it by one.',s:`f′ = ${a*n}x^${n-1} → <b>${a*n*x**(n-1)}</b>`}},
 ()=>{const A=pick([2,5,10]),w=pick([100,314,1000]);return{t:`v(t) = ${A} sin(${w}t). What is the maximum value of dv/dt?`,a:A*w,u:'V/s',h:'d/dt sin ωt = ω cos ωt',s:`peak = Aω = <b>${A*w} V/s</b>`}},
 ()=>{const C=pick([1,10,100]),Vp=pick([5,10]),f=50,I=C*1e-6*Vp*2*PI*f;return{t:`v(t) = ${Vp} sin(2π·50·t) is applied to a ${C} µF capacitor. What is the peak current (i = C dv/dt)?`,a:I*1e3,u:'mA',h:'Peak of dv/dt = Vp·ω',s:`i_peak = ${C}×10⁻⁶ × ${Vp} × 2π×50 = <b>${eng(I,'A')}</b>`}},
 ()=>{const a=rint(1,4),b=rint(2,12)*(Math.random()<.5?1:-1),c=rint(-5,5),x=-b/(2*a);return{t:`Find the x-value of the stationary point of y = ${a}x² ${b<0?'−':'+'} ${Math.abs(b)}x ${c<0?'−':'+'} ${Math.abs(c)}.`,a:x,u:'',h:'Set dy/dx = 2ax + b = 0.',s:`x = −b/2a = <b>${r3(x)}</b>`}},
 ()=>{const k=rint(2,4),x=pick([0,.5,1]);return{t:`y = x·e^(${k}x). Use the product rule to find dy/dx at x = ${x}.`,a:Math.exp(k*x)*(1+k*x),u:'',h:'(uv)′ = u′v + uv′ with u = x, v = e^(kx).',s:`dy/dx = e^(${k}x)(1 + ${k}x) → <b>${r3(Math.exp(k*x)*(1+k*x))}</b>`}},
 ()=>{const k=rint(2,5),x=pick([.5,1]);return{t:`y = sin(${k}x²). Find dy/dx at x = ${x}.`,a:2*k*x*Math.cos(k*x*x),u:'',h:`Chain rule: cos(${k}x²) × d/dx(${k}x²).`,s:`dy/dx = ${2*k}x cos(${k}x²) → <b>${r3(2*k*x*Math.cos(k*x*x))}</b>`}}
 ]},
{n:'Series & integration',k:'Taylor and Maclaurin series, integration techniques, trapezium rule',ic:'A',
 ideas:['eˣ = 1 + x + x²/2! + x³/3! + …','sin x = x − x³/3! + x⁵/5! − …; cos x = 1 − x²/2! + …','∫xⁿ dx = xⁿ⁺¹/(n+1); ∫sin ax dx = −cos(ax)/a','By parts: ∫u dv = uv − ∫v du','Average of a half sine wave = 2Vₚ/π'],
 ctr:[{id:'f',l:'Function',sel:Object.entries(TAY).map(([k,v])=>[k,v[0]]),v:'sin'},{id:'N',l:'Terms',mn:1,mx:8,st:1,v:2,f:v=>v},{id:'x',l:'Point x',mn:-1,mx:3,st:.05,v:1,f:v=>v.toFixed(2)}],
 sim(v){const [n,f,c]=TAY[v.f],lo=v.f=='ln'?-.9:-4,p=[],q=[];for(let k=0;k<=120;k++){const x=lo+k/120*(4-lo);p.push([x,f(x)]);q.push([x,tayl(c,x,v.N)])}const yr=v.f=='exp'?[-1,20]:[-3,3],ap=tayl(c,v.x,v.N),tr=v.f=='ln'&&v.x<=-1?NaN:f(v.x);
  return{ck:plot([{c:'s3',p},{c:'s2',p:q}],{xr:[lo,4],yr,xl:'x',mk:[[v.x,Math.max(yr[0],Math.min(yr[1],ap))]]})+legend([['--mu',n],['--cu',v.N+'-term series']]),
  plot:'<h3>How close?</h3>'+hbars([['True',Math.abs(tr),Math.max(Math.abs(tr),Math.abs(ap),1e-9),r3(tr),'--sig'],['Series',Math.abs(ap),Math.max(Math.abs(tr),Math.abs(ap),1e-9),r3(ap),'--cu']]),
  rd:[['f(x)',r3(tr)],['Series',r3(ap)],['Error',r3(Math.abs(tr-ap))]],note:'Each extra term pushes the good region further from x = 0. ln(1+x) never converges beyond x = 1, however many terms you add.'}},
 q:[
 ()=>{const x=pick([.1,.2,.5]);return{t:`Use the first three terms of the Maclaurin series of eˣ to estimate e^${x}.`,a:1+x+x*x/2,u:'',h:'1 + x + x²/2',s:`1 + ${x} + ${x*x/2} = <b>${r3(1+x+x*x/2)}</b>`}},
 ()=>{const a=rint(1,4),n=rint(1,3);return{t:`Evaluate ∫₀^${a} x^${n} dx.`,a:a**(n+1)/(n+1),u:'',h:'xⁿ⁺¹/(n+1), evaluated at the limits.',s:`${a}^${n+1}/${n+1} = <b>${r3(a**(n+1)/(n+1))}</b>`}},
 ()=>{const A=pick([1,2,5,10]);return{t:`Evaluate ∫₀^π ${A} sin x dx.`,a:2*A,u:'',h:'∫sin x dx = −cos x',s:`${A}[−cos x]₀^π = <b>${2*A}</b>`}},
 ()=>{const V=pick([10,12,325]);return{t:`What is the average value of one half-cycle of ${V} sin ωt?`,a:2*V/PI,u:'V',h:'Average = (1/π)∫₀^π Vₚ sin θ dθ = 2Vₚ/π',s:`<b>${r3(2*V/PI)} V</b>`}},
 ()=>({t:'Use integration by parts to evaluate ∫₀¹ x eˣ dx.',a:1,u:'',h:'u = x, dv = eˣ dx → [x eˣ − eˣ]₀¹',s:'(e − e) − (0 − 1) = <b>1</b>'}),
 ()=>{const n=pick([2,4]),b=2,h=b/n;let s=0;for(let i=0;i<=n;i++){const x=i*h;s+=(i==0||i==n?1:2)*x*x}s*=h/2;return{t:`Use the trapezium rule with ${n} strips to estimate ∫₀² x² dx.`,a:s,u:'',h:'h/2 × (first + 2×middle + last)',s:`h = ${h} → <b>${r3(s)}</b> (exact 8/3 ≈ 2.667)`}}
 ]},
{n:'Vectors',k:'Vector notation, addition, scalar, vector and triple products',ic:'I',
 ideas:['|a| = √(a_x² + a_y² + a_z²)','a·b = a_x b_x + a_y b_y + a_z b_z = |a||b| cos θ','a × b is perpendicular to both; |a × b| = |a||b| sin θ','Scalar triple product a·(b × c) = volume of the parallelepiped','Force, field and velocity are vectors; energy and voltage are scalars'],
 ctr:[{id:'a',l:'|a|',mn:0,mx:5,st:.1,v:3,f:v=>v.toFixed(1)},{id:'ta',l:'Angle a',mn:0,mx:360,st:1,v:20,f:v=>v+'°'},{id:'b',l:'|b|',mn:0,mx:5,st:.1,v:2,f:v=>v.toFixed(1)},{id:'tb',l:'Angle b',mn:0,mx:360,st:1,v:100,f:v=>v+'°'}],
 sim(v){const r=d=>d*PI/180,ax=v.a*Math.cos(r(v.ta)),ay=v.a*Math.sin(r(v.ta)),bx=v.b*Math.cos(r(v.tb)),by=v.b*Math.sin(r(v.tb)),sx=ax+bx,sy=ay+by,dt=ax*bx+ay*by,cr=ax*by-ay*bx;
  const S=18,X=x=>170+x*S,Y=y=>90-y*S,ar=(x,y,c,l)=>`<line x1=170 y1=90 x2=${X(x)} y2=${Y(y)} stroke="var(${c})" stroke-width=3 /><circle cx=${X(x)} cy=${Y(y)} r=4 fill="var(${c})"/><text x=${X(x)+6} y=${Y(y)-6}>${l}</text>`;
  return{ck:svg(`<line x1=20 y1=90 x2=320 y2=90 class=ax stroke="var(--ln)"/><line x1=170 y1=0 x2=170 y2=180 stroke="var(--ln)"/>`+ar(sx,sy,'--mu','a+b')+ar(ax,ay,'--sig','a')+ar(bx,by,'--cu','b')),
  plot:'<h3>Products</h3>'+hbars([['a · b',Math.abs(dt),25,r3(dt),dt>=0?'--ok':'--bad'],['|a × b|',Math.abs(cr),25,r3(Math.abs(cr)),'--cu']]),
  rd:[['a',`(${r3(ax)}, ${r3(ay)})`],['b',`(${r3(bx)}, ${r3(by)})`],['|a + b|',r3(Math.hypot(sx,sy))],['Angle between',r3(Math.abs(((v.tb-v.ta)%360+540)%360-180))+'°']],note:'Make the vectors perpendicular: the dot product drops to zero and the cross product is as large as it can be.'}},
 q:[
 ()=>{const a=[rint(-5,5),rint(-5,5),rint(-5,5)];return{t:`Find |a| for a = (${a.join(', ')}).`,a:Math.hypot(...a),u:'',h:'√(x² + y² + z²)',s:`<b>${r3(Math.hypot(...a))}</b>`}},
 ()=>{const a=[rint(-4,4),rint(-4,4),rint(-4,4)],b=[rint(-4,4),rint(-4,4),rint(-4,4)];return{t:`a = (${a.join(', ')}), b = (${b.join(', ')}). Find a·b.`,a:a[0]*b[0]+a[1]*b[1]+a[2]*b[2],u:'',h:'Multiply matching components and add.',s:`<b>${a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}</b>`}},
 ()=>{let a,b;do{a=[rint(-4,4),rint(-4,4)];b=[rint(-4,4),rint(-4,4)]}while(!Math.hypot(...a)||!Math.hypot(...b));const th=Math.acos((a[0]*b[0]+a[1]*b[1])/Math.hypot(...a)/Math.hypot(...b))*180/PI;return{t:`Find the angle between a = (${a.join(', ')}) and b = (${b.join(', ')}).`,a:th,u:'°',h:'cos θ = a·b / (|a||b|)',s:`<b>${r3(th)}°</b>`}},
 ()=>{const a=[rint(-3,3),rint(-3,3),rint(-3,3)],b=[rint(-3,3),rint(-3,3),rint(-3,3)],z=a[0]*b[1]-a[1]*b[0];return{t:`a = (${a.join(', ')}), b = (${b.join(', ')}). What is the z-component of a × b?`,a:z,u:'',h:'(a × b)_z = a_x b_y − a_y b_x',s:`<b>${z}</b>`}},
 ()=>{const q=pick([1,2,5]),E=pick([[3,4],[6,8],[5,12]]);return{t:`A charge of ${q} µC sits in a field E = (${E[0]}, ${E[1]}) kV/m. What is the magnitude of the force?`,a:q*Math.hypot(...E)*1e-3,u:'N',h:'F = qE, then take the magnitude.',s:`|E| = ${Math.hypot(...E)} kV/m → F = <b>${r3(q*Math.hypot(...E)*1e-3)} N</b>`}}
 ]},
{n:'Complex numbers',k:'Cartesian and polar forms, Argand diagrams, De Moivre, complex roots',ic:'A',
 ideas:['z = a + jb = r∠θ with r = √(a² + b²), θ = atan2(b, a)','Multiply: moduli multiply, angles add','De Moivre: (r∠θ)ⁿ = rⁿ∠nθ','e^(jθ) = cos θ + j sin θ, so cos θ = (e^(jθ) + e^(−jθ))/2','Quadratic with b² < 4ac: roots −b/2a ± j√(4ac − b²)/2a'],
 ctr:[{id:'a',l:'Real part',mn:-3,mx:3,st:.05,v:1,f:v=>v.toFixed(2)},{id:'b',l:'Imag part',mn:-3,mx:3,st:.05,v:1,f:v=>v.toFixed(2)},{id:'n',l:'Power n',mn:1,mx:6,st:1,v:2,f:v=>v}],
 sim(v){const r=Math.hypot(v.a,v.b),th=Math.atan2(v.b,v.a),rn=r**v.n,tn=th*v.n,za=rn*Math.cos(tn),zb=rn*Math.sin(tn);const M=Math.max(3,Math.min(30,rn*1.1)),S=80/M,X=x=>170+x*S,Y=y=>90-y*S,pts=[];for(let k=1;k<=v.n;k++){const rk=r**k,tk=th*k;pts.push([rk*Math.cos(tk),rk*Math.sin(tk),k])}
  return{ck:svg(`<line x1=40 y1=90 x2=300 y2=90 stroke="var(--ln)"/><line x1=170 y1=5 x2=170 y2=175 stroke="var(--ln)"/><circle cx=170 cy=90 r=${(r*S).toFixed(1)} fill=none stroke="var(--mu)" stroke-dasharray="3 4"/>`+pts.map(([x,y,k])=>`<line x1=170 y1=90 x2=${X(x).toFixed(1)} y2=${Y(y).toFixed(1)} stroke="var(${k==1?'--sig':k==v.n?'--cu':'--mu'})" stroke-width=${k==1||k==v.n?3:1} /><text x=${X(x)+5} y=${Y(y)-5}>${k==1?'z':'z'+(k)}</text>`).join('')+txt(300,84,'Re','end')+txt(176,14,'Im','start')),
  plot:'<h3>Polar form</h3>'+hbars([['|z|',r,Math.max(r,1),r3(r),'--sig'],['|zⁿ|',Math.min(rn,1e3),Math.max(rn,1),r3(rn),'--cu']]),
  rd:[['z',cfmt(v.a,v.b)],['|z|, arg',r3(r)+' ∠ '+r3(th*180/PI)+'°'],['zⁿ',cfmt(za,zb)],['zⁿ polar',r3(rn)+' ∠ '+r3(((tn*180/PI)%360+540)%360-180)+'°']],note:'Powers of z spiral: each multiplication by z turns by arg z and scales by |z|. With |z| = 1 they stay on the unit circle.'}},
 q:[
 ()=>{const a=rint(-6,6)||3,b=rint(-6,6)||4;return{t:`Find |z| for z = ${cfmt(a,b)}.`,a:Math.hypot(a,b),u:'',h:'√(a² + b²)',s:`<b>${r3(Math.hypot(a,b))}</b>`}},
 ()=>{const a=rint(-5,5)||1,b=rint(-5,5)||1,th=Math.atan2(b,a)*180/PI;return{t:`Find arg z in degrees (−180° to 180°) for z = ${cfmt(a,b)}.`,a:th,u:'°',h:'Use atan2(b, a): check the quadrant.',s:`<b>${r3(th)}°</b>`}},
 ()=>{const a=rint(-4,4),b=rint(-4,4),c=rint(-4,4),d=rint(-4,4);return{t:`z₁ = ${cfmt(a,b)}, z₂ = ${cfmt(c,d)}. What is the real part of z₁z₂?`,a:a*c-b*d,u:'',h:'(a + jb)(c + jd) = (ac − bd) + j(ad + bc)',s:`<b>${a*c-b*d}</b>`}},
 ()=>{const r=pick([1,2,3]),th=pick([15,30,45,60]),n=pick([2,3,4]);return{t:`Using De Moivre, find the modulus of (${r}∠${th}°)^${n}.`,a:r**n,u:'',h:'Modulus is raised to the power n.',s:`${r}^${n} = <b>${r**n}</b> (angle ${th*n}°)`}},
 ()=>{const a=1,b=pick([2,4,6]),c=b*b/4+pick([1,4,9]),im=Math.sqrt(4*a*c-b*b)/2;return{t:`The roots of s² + ${b}s + ${c} = 0 are complex. What is the size of their imaginary part?`,a:im,u:'',h:'±j√(4ac − b²)/2a',s:`roots = −${b/2} ± j${r3(im)} → <b>${r3(im)}</b>`}},
 ()=>{const R=pick([3,6,30]),X=pick([4,8,40]);return{t:`An impedance is Z = ${R} + j${X} Ω. Write it in polar form: what is the angle?`,a:Math.atan2(X,R)*180/PI,u:'°',h:'θ = tan⁻¹(X/R)',s:`|Z| = ${r3(Math.hypot(R,X))}, θ = <b>${r3(Math.atan2(X,R)*180/PI)}°</b>`}}
 ]},
{n:'Matrices',k:'Matrix algebra, row reduction, inverses, determinants, eigenvalues, diagonalisation',ic:'I',
 ideas:['det [a b; c d] = ad − bc; zero means no inverse','Inverse of 2×2: (1/det)[d −b; −c a]','Solve Ax = b by row reduction or x = A⁻¹b','Eigenvalues solve det(A − λI) = 0: λ² − (trace)λ + det = 0','Diagonalisation A = PDP⁻¹ uses the eigenvectors in P'],
 ctr:['a','b','c','d'].map((k,i)=>({id:k,l:k,mn:-3,mx:3,st:.1,v:[2,1,1,2][i],f:v=>v.toFixed(1)})),
 sim(v){const det=v.a*v.d-v.b*v.c,tr=v.a+v.d,disc=tr*tr-4*det,S=22,X=x=>170+x*S,Y=y=>90-y*S,P=[[0,0],[1,0],[1,1],[0,1]].map(([x,y])=>[v.a*x+v.b*y,v.c*x+v.d*y]);
  const ev=disc>=0?[(tr+Math.sqrt(disc))/2,(tr-Math.sqrt(disc))/2]:null;
  return{ck:svg(`<line x1=0 y1=90 x2=340 y2=90 stroke="var(--ln)"/><line x1=170 y1=0 x2=170 y2=180 stroke="var(--ln)"/><polygon points="${[[0,0],[1,0],[1,1],[0,1]].map(([x,y])=>X(x)+','+Y(y)).join(' ')}" fill="var(--mu)" opacity=.3 /><polygon points="${P.map(([x,y])=>X(x).toFixed(1)+','+Y(y).toFixed(1)).join(' ')}" fill="var(--cu)" opacity=.45 stroke="var(--cu)" stroke-width=2 />`+txt(20,20,`[${v.a} ${v.b}; ${v.c} ${v.d}]`,'start')),
  plot:'<h3>What the matrix does</h3>'+hbars([['|det| = area scale',Math.abs(det),9,r3(det),det>=0?'--ok':'--bad']])+`<p style="font-size:14px;color:var(--mu)">Grey: unit square. Copper: after the transformation.${det<0?' The negative determinant means it is flipped.':''}</p>`,
  rd:[['Determinant',r3(det)],['Trace',r3(tr)],['Eigenvalues',ev?ev.map(r3).join(', '):`${r3(tr/2)} ± ${r3(Math.sqrt(-disc)/2)}j`],['Invertible',Math.abs(det)>1e-9?'yes':'no']],note:'Squash the square flat and the determinant hits zero: the matrix has no inverse, and Ax = b has no unique solution.'}},
 q:[
 ()=>{const m=[rint(-5,5),rint(-5,5),rint(-5,5),rint(-5,5)];return{t:`Find det [${m[0]} ${m[1]}; ${m[2]} ${m[3]}].`,a:m[0]*m[3]-m[1]*m[2],u:'',h:'ad − bc',s:`<b>${m[0]*m[3]-m[1]*m[2]}</b>`}},
 ()=>{const m=Array.from({length:9},()=>rint(-3,3)),[a,b,c,d,e,f,g,h,i]=m,D=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);return{t:`Find the determinant of [${a} ${b} ${c}; ${d} ${e} ${f}; ${g} ${h} ${i}].`,a:D,u:'',h:'Expand along the first row with alternating signs.',s:`<b>${D}</b>`}},
 ()=>{let a,b,c,d,D;do{a=rint(1,5);b=rint(-3,3);c=rint(-3,3);d=rint(1,5);D=a*d-b*c}while(!D);return{t:`A = [${a} ${b}; ${c} ${d}]. What is the top-left element of A⁻¹?`,a:d/D,u:'',h:'A⁻¹ = (1/det)[d −b; −c a]',s:`det = ${D} → <b>${r3(d/D)}</b>`}},
 ()=>{const x=rint(-4,4),y=rint(-4,4),a=rint(1,4),b=rint(1,4),c=rint(1,4),d=rint(-3,3);if(a*d-b*c==0)return{t:'Solve 2x + y = 5 and x − y = 1. What is x?',a:2,u:'',h:'Add the equations.',s:'3x = 6 → <b>x = 2</b>'};return{t:`Solve ${a}x + ${b}y = ${a*x+b*y} and ${c}x ${d<0?'−':'+'} ${Math.abs(d)}y = ${c*x+d*y}. What is x?`,a:x,u:'',h:'Eliminate y, or use Cramer’s rule.',s:`<b>x = ${x}</b>, y = ${y}`}},
 ()=>{const p=rint(1,4),q=rint(1,3),l1=p+q,l2=p-q;return{t:`Find the larger eigenvalue of [${p} ${q}; ${q} ${p}].`,a:l1,u:'',h:'λ² − (trace)λ + det = 0',s:`λ = ${p} ± ${q} → <b>${l1}</b> (and ${l2})`}}
 ]},
{n:'Differential equations & Laplace',k:'First and second order ODEs, coupled equations, Laplace transforms, poles, transfer functions',ic:'C',
 ideas:['First order: τ dy/dt + y = x → y = x(1 − e^(−t/τ))','Second order: s² + 2ζωₙs + ωₙ² — ζ < 1 underdamped, = 1 critical, > 1 overdamped','L{1} = 1/s, L{e^(−at)} = 1/(s+a), L{sin ωt} = ω/(s² + ω²)','L{dy/dt} = sY(s) − y(0); capacitor impedance 1/sC, inductor sL','Final value: lim t→∞ y(t) = lim s→0 sY(s); poles in left half-plane are stable'],
 ctr:[{id:'w',l:'ωₙ',mn:1,mx:10,st:.1,v:4,f:v=>v.toFixed(1)+' rad/s'},{id:'z',l:'Damping ζ',mn:0,mx:2,st:.01,v:.3,f:v=>v.toFixed(2)}],
 sim(v){const w=v.w,z=v.z,y=t=>{if(z<1){const wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+z/Math.sqrt(1-z*z)*Math.sin(wd*t))}if(z==1)return 1-Math.exp(-w*t)*(1+w*t);const r1=-w*(z-Math.sqrt(z*z-1)),r2=-w*(z+Math.sqrt(z*z-1));return 1+(r2*Math.exp(r1*t)-r1*Math.exp(r2*t))/(r1-r2)};
  const Tm=Math.min(20,Math.max(2,10/(Math.max(z,.1)*w))),p=Array.from({length:201},(_,k)=>[k/200*Tm,y(k/200*Tm)]),os=z<1?Math.exp(-PI*z/Math.sqrt(1-z*z))*100:0;
  const poles=z<1?`${r3(-z*w)} ± ${r3(w*Math.sqrt(1-z*z))}j`:`${r3(-w*(z-Math.sqrt(z*z-1)))}, ${r3(-w*(z+Math.sqrt(z*z-1)))}`;
  const pp=z<1?[[-z*w,w*Math.sqrt(1-z*z)],[-z*w,-w*Math.sqrt(1-z*z)]]:[[-w*(z-Math.sqrt(z*z-1)),0],[-w*(z+Math.sqrt(z*z-1)),0]];
  return{ck:plot([],{xr:[-20,2],yr:[-10,10],xl:'σ (real)',yl:'jω',dots:pp.map(q=>[Math.max(-20,q[0]),q[1],'mkd',6]),xt:[[-20,'−20'],[-10,'−10'],[0,'0']],yt:[[-10,'−10'],[0,'0'],[10,'10']]}),
  plot:'<h3>Step response</h3>'+plot([{c:'s2',p}],{xr:[0,Tm],yr:[0,2],xl:'t (s)',hl:[[1,'final value']]}),
  rd:[['Poles',poles],['Type',z==0?'undamped':z<1?'underdamped':z==1?'critical':'overdamped'],['Overshoot',r3(os)+'%'],['Settling ≈ 4/ζωₙ',z>0?eng(4/(z*w),'s'):'never']],note:'Poles closer to the imaginary axis ring for longer. Push ζ to 1 and the two poles meet on the real axis: fastest response with no overshoot.'}},
 q:[
 ()=>{const b=pick([2,4,6,10]),c=pick([4,9,16,25]),z=b/(2*Math.sqrt(c));return{t:`For s² + ${b}s + ${c}, find the damping ratio ζ.`,a:z,u:'',h:'Compare with s² + 2ζωₙs + ωₙ²: ωₙ = √c, ζ = b/(2ωₙ).',s:`ωₙ = ${Math.sqrt(c)}, ζ = ${b}/${2*Math.sqrt(c)} = <b>${r3(z)}</b>`}},
 ()=>{const b=pick([2,6,10]),c=pick([9,25]);const z=b/(2*Math.sqrt(c));const t=z<1?'underdamped':z==1?'critically damped':'overdamped';return mc(`s² + ${b}s + ${c}: what kind of step response does it give?`,t,['underdamped','critically damped','overdamped','unstable'].filter(x=>x!=t).slice(0,3),'Compute ζ = b/(2√c).',`ζ = ${r3(z)} → <b>${t}</b>`)},
 ()=>{const K=pick([2,5,10]),a=pick([1,2,4,5]);return{t:`Y(s) = ${K} / (s(s + ${a})). What is the final value of y(t)?`,a:K/a,u:'',h:'Final value theorem: lim s→0 of sY(s).',s:`s × ${K}/(s(s+${a})) → ${K}/${a} = <b>${r3(K/a)}</b>`}},
 ()=>{const R=pick([1e3,10e3]),C=pick([1,10,100]),p=-1/(R*C*1e-6);return{t:`An RC low-pass has H(s) = 1/(1 + sRC) with R = ${fR(R)}, C = ${C} µF. Where is its pole?`,a:p,u:'rad/s',h:'Pole where 1 + sRC = 0',s:`s = −1/RC = <b>${r3(p)}</b>`}},
 ()=>{const [f,ok,bad]=pick([['e^(−3t)','1/(s + 3)',['1/(s − 3)','3/s','s/(s + 3)']],['1 (unit step)','1/s',['1','s','1/s²']],['sin 2t','2/(s² + 4)',['s/(s² + 4)','1/(s² + 2)','2/(s + 4)']],['t','1/s²',['1/s','s','2/s³']]]);return mc(`What is the Laplace transform of ${f}?`,ok,bad,'Use the standard table.',`L{${f}} = <b>${ok}</b>`)},
 ()=>{const tau=pick([.5,1,2]),k=pick([1,2,3]);return{t:`${tau} dy/dt + y = 10, y(0) = 0. What is y at t = ${k*tau} s?`,a:10*(1-Math.exp(-k)),u:'',h:'y = 10(1 − e^(−t/τ))',s:`<b>${r3(10*(1-Math.exp(-k)))}</b>`}}
 ]}
]});
