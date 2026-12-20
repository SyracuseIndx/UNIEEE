const RF={sq:['x² − 2',x=>x*x-2,x=>2*x,[0,2]],cub:['x³ − 2x − 5',x=>x**3-2*x-5,x=>3*x*x-2,[2,3]],cos:['cos x − x',x=>Math.cos(x)-x,x=>-Math.sin(x)-1,[0,1]]};
const IF={sq:['x²',x=>x*x,2,8/3],sin:['sin x',Math.sin,PI,2],exp:['eˣ',Math.exp,1,Math.E-1]};
const DATA=[[0,1.1],[1,1.9],[2,3.2],[3,3.8],[4,5.3],[5,5.9],[6,7.4],[7,7.7]];
function solve(A,b){const n=b.length;A=A.map((r,i)=>[...r,b[i]]);for(let i=0;i<n;i++){let m=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[m][i]))m=k;[A[i],A[m]]=[A[m],A[i]];for(let k=i+1;k<n;k++){const f=A[k][i]/A[i][i];for(let j=i;j<=n;j++)A[k][j]-=f*A[i][j]}}const x=Array(n).fill(0);for(let i=n-1;i>=0;i--){let s=A[i][n];for(let j=i+1;j<n;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i]}return x}
function polyfit(pts,d){const A=[],b=[];for(let i=0;i<=d;i++){A.push([]);for(let j=0;j<=d;j++)A[i].push(pts.reduce((s,[x])=>s+x**(i+j),0));b.push(pts.reduce((s,[x,y])=>s+y*x**i,0))}return solve(A,b)}
const pv=(c,x)=>c.reduce((s,a,i)=>s+a*x**i,0);
WORLDS.push({id:'num',n:'Algorithms and Numerical Mathematics',code:'ELEC1703',cr:10,ic:'M',k:'MATLAB logic, arrays, Taylor, roots, fitting, numerical calculus',lv:[
{n:'Program logic & arrays',k:'Program structure, conditionals, loops, arrays and matrices in MATLAB',ic:'M',
 ideas:['MATLAB arrays start at index 1, not 0','a:b:c builds a vector from a to c in steps of b','.* and .^ act element by element; * is matrix multiplication','numel(x) counts elements; size(A) gives rows and columns','for k = 1:N … end; if … elseif … else … end'],
 ctr:[{id:'e',l:'Loop body',sel:[['i','s = s + k'],['sq','s = s + k^2'],['f','s = s * k'],['inv','s = s + 1/k^2']],v:'i'},{id:'N',l:'N',mn:1,mx:20,st:1,v:6,f:v=>v}],
 sim(v){const st=v.e=='f'?1:0,step={i:(s,k)=>s+k,sq:(s,k)=>s+k*k,f:(s,k)=>s*k,inv:(s,k)=>s+1/(k*k)}[v.e];let s=st;const p=[[0,st]],rows=[];for(let k=1;k<=v.N;k++){s=step(s,k);p.push([k,s]);if(k<=8)rows.push(`<tr><td>${k}</td><td>${r3(s)}</td></tr>`)}
  const body={i:'s = s + k;',sq:'s = s + k^2;',f:'s = s * k;',inv:'s = s + 1/k^2;'}[v.e];
  return{ck:code(`s = ${st};\nfor k = 1:${v.N}\n    ${body}\nend\ndisp(s)   % ${r3(s)}`)+html(`<table class=tt><tr><th>k</th><th>s after</th></tr>${rows.join('')}${v.N>8?'<tr><td>…</td><td>…</td></tr>':''}</table>`),
  plot:'<h3>s after each pass</h3>'+plot([{c:'s2',p}],{xr:[0,v.N],yr:[0,Math.max(...p.map(q=>q[1]))*1.1||1],xl:'k',yl:'s',dots:p.map(q=>[q[0],q[1],'mkd',3])}),
  rd:[['Final s',r3(s)],['Passes',v.N]],note:v.e=='inv'?'1/k² converges: it creeps toward π²/6 ≈ 1.645 however large N gets.':'Trace a loop by writing a table: one row per pass.'}},
 q:[
 ()=>{const a=rint(1,4),b=pick([2,3,5]),c=a+b*rint(3,8);return{t:'How many elements does x have?'+code(`x = ${a}:${b}:${c};`),a:(c-a)/b+1,u:'',h:'(last − first)/step + 1',s:`(${c} − ${a})/${b} + 1 = <b>${(c-a)/b+1}</b>`}},
 ()=>{const v=shuf([2,4,6,8,10,12,14]).slice(0,5),i=rint(2,5);return{t:'What does y equal?'+code(`x = [${v.join(' ')}];\ny = x(${i});`),a:v[i-1],u:'',h:'MATLAB counts from 1.',s:`x(${i}) = <b>${v[i-1]}</b>`}},
 ()=>{const n=rint(3,8);return{t:'What is displayed?'+code(`s = 0;\nfor k = 1:${n}\n    if mod(k,2) == 0\n        s = s + k;\n    end\nend\ndisp(s)`),a:Array.from({length:n},(_,i)=>i+1).filter(k=>k%2==0).reduce((a,b)=>a+b,0),u:'',h:'Only even k are added.',s:`<b>${Array.from({length:n},(_,i)=>i+1).filter(k=>k%2==0).reduce((a,b)=>a+b,0)}</b>`}},
 ()=>{const r=rint(2,4),c=rint(2,5);return{t:`A is ${r}×${c}. How many rows does A' (its transpose) have?`,a:c,u:'',h:'Transpose swaps rows and columns.',s:`<b>${c}</b>`}},
 ()=>mc('x = [1 2 3]; which expression gives [1 4 9]?','x.^2',['x^2','x*x','x*2'],'Element-wise operators have a dot.','<code>x.^2</code> squares each element; <code>x^2</code> tries a matrix power and fails for a row vector.'),
 ()=>{const v=shuf([3,7,1,9,4,6,2]).slice(0,6),k=pick([3,4,5]);return{t:'What is numel(y)?'+code(`x = [${v.join(' ')}];\ny = x(x > ${k});`),a:v.filter(a=>a>k).length,u:'',h:'Logical indexing keeps elements where the condition is true.',s:`kept: [${v.filter(a=>a>k).join(' ')}] → <b>${v.filter(a=>a>k).length}</b>`}}
 ]},
{n:'Taylor series & error',k:'Maclaurin/Taylor expansions, truncation and relative error',ic:'A',
 ideas:['f(x) ≈ f(a) + f′(a)(x−a) + f″(a)(x−a)²/2! + …','Truncation error is roughly the first term left out','Absolute error = |true − approx|; relative = absolute / |true|','Smaller |x − a| → faster convergence'],
 ctr:[{id:'x',l:'x',mn:0,mx:3,st:.05,v:1,f:v=>v.toFixed(2)},{id:'N',l:'Terms',mn:1,mx:10,st:1,v:3,f:v=>v}],
 sim(v){const err=[];let s=0;for(let k=0;k<10;k++){s+=v.x**k/fact(k);err.push([k+1,Math.log10(Math.max(1e-12,Math.abs(Math.exp(v.x)-s)))])}const ap=tayl(k=>1/fact(k),v.x,v.N),tr=Math.exp(v.x);
  return{ck:html(`<div class=bigexpr>e^${v.x.toFixed(2)} ≈ ${Array.from({length:Math.min(v.N,5)},(_,k)=>k==0?'1':k==1?'x':`x^${k}/${k}!`).join(' + ')}${v.N>5?' + …':''}</div>`),
  plot:'<h3>Error against number of terms</h3>'+plot([{c:'s2',p:err}],{xr:[1,10],yr:[-12,1],yt:[-12,-8,-4,0].map(k=>[k,'10^'+k]),xl:'terms',yl:'|error|',mk:[[v.N,err[v.N-1][1]]]}),
  rd:[['Approx',r3(ap)],['True',r3(tr)],['Abs error',sci(Math.abs(tr-ap))],['Rel error',r3(Math.abs(tr-ap)/tr*100)+'%'],['Next term',sci(v.x**v.N/fact(v.N))]],note:'The error drops faster than geometrically: each term divides by a bigger factorial. The “next term” is a good estimate of the error.'}},
 q:[
 ()=>{const x=pick([.1,.2,.3]);const s=1+x+x*x/2+x**3/6;return{t:`Estimate e^${x} with four terms of its Maclaurin series.`,a:s,u:'',h:'1 + x + x²/2 + x³/6',s:`<b>${s.toFixed(5)}</b>`}},
 ()=>{const x=pick([.2,.5]),ap=1-x*x/2,e=Math.abs(Math.cos(x)-ap);return{t:`cos ${x} ≈ 1 − x²/2. What is the absolute error (in units of 10⁻⁴)?`,a:e*1e4,u:'×10⁻⁴',h:'|cos x − (1 − x²/2)|',s:`cos ${x} = ${Math.cos(x).toFixed(6)}, approx ${ap} → <b>${r3(e*1e4)}×10⁻⁴</b>`}},
 ()=>{const t=pick([2.5,3.14159,10]),a=pick([2.4,3.14,9.8]);return{t:`True value ${t}, computed ${a}. What is the relative error?`,a:Math.abs(t-a)/t*100,u:'%',h:'|true − approx| / |true|',s:`<b>${r3(Math.abs(t-a)/t*100)}%</b>`}},
 ()=>{const x=pick([.1,.2,.5]),n=pick([2,3]);return{t:`For eˣ at x = ${x}, estimate the truncation error after ${n} terms by the first omitted term.`,a:x**n/fact(n),u:'',h:`Next term is x^${n}/${n}!`,s:`<b>${r3(x**n/fact(n))}</b>`}},
 ()=>mc('Taylor series about x = a are most accurate when:','x is close to a',['x is far from a','a = 0 always','the function has no derivatives'],'Powers of (x − a).','Each term contains (x − a)ⁿ, which is small when x is near a.')
 ]},
{n:'Root finding',k:'Bisection and Newton–Raphson methods',ic:'A',
 ideas:['Bisection: halve an interval where f changes sign; error halves every step','Steps for tolerance: n ≥ log₂((b − a)/tol)','Newton: xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)','Newton converges quadratically near the root but can diverge from a bad start'],
 ctr:[{id:'f',l:'Function',sel:Object.entries(RF).map(([k,v])=>[k,v[0]]),v:'sq'},{id:'m',l:'Method',sel:[['b','Bisection'],['n','Newton']],v:'n'},{id:'k',l:'Iterations',mn:0,mx:8,st:1,v:2,f:v=>v}],
 sim(v){const [nm,f,d,[a0,b0]]=RF[v.f];let a=a0,b=b0,x=b0;const it=[];for(let i=0;i<=v.k;i++){if(v.m=='b'){const m=(a+b)/2;it.push(m);if(i<v.k){if(f(a)*f(m)<=0)b=m;else a=m}}else{it.push(x);if(i<v.k)x=x-f(x)/d(x)}}
  const lo=a0-.5,hi=b0+.5,p=Array.from({length:101},(_,k)=>{const t=lo+k/100*(hi-lo);return[t,f(t)]}),ys=p.map(q=>q[1]),cur=it[it.length-1];
  return{ck:html(`<table class=tt><tr><th>n</th><th>xₙ</th><th>f(xₙ)</th></tr>${it.map((t,i)=>`<tr class="${i==it.length-1?'cur':''}"><td>${i}</td><td>${t.toFixed(6)}</td><td>${sci(Math.abs(f(t)))}</td></tr>`).join('')}</table>`),
  plot:'<h3>f(x) = '+nm+'</h3>'+plot([{c:'s1',p},{c:'s3',p:[[lo,0],[hi,0]]}],{xr:[lo,hi],yr:[Math.min(...ys),Math.max(...ys)],xl:'x',dots:it.map(t=>[t,f(t),'mkd',4]),mk:[[cur,f(cur)]]}),
  rd:[['Estimate',cur.toFixed(6)],['|f(x)|',sci(Math.abs(f(cur)))]],note:v.m=='n'?'Newton doubles the number of correct digits each step once it is close.':'Bisection is slow but cannot fail if the starting interval brackets a root.'}},
 q:[
 ()=>{const c=pick([2,3,5,7]),x0=pick([1,2]),x1=x0-(x0*x0-c)/(2*x0);return{t:`Apply one Newton step to f(x) = x² − ${c} from x₀ = ${x0}.`,a:x1,u:'',h:'x₁ = x₀ − f(x₀)/f′(x₀), f′ = 2x.',s:`x₁ = ${x0} − (${x0*x0-c})/(${2*x0}) = <b>${r3(x1)}</b>`}},
 ()=>{const c=pick([2,3,5,6]),a=1,b=3,m=2,nb=(m*m-c)>0?[a,m]:[m,b],m2=(nb[0]+nb[1])/2;return{t:`Bisection on f(x) = x² − ${c}, starting with [1, 3]. What is the midpoint after the second step?`,a:m2,u:'',h:'First midpoint 2; keep the half where the sign changes.',s:`f(2) = ${4-c} → interval [${nb.join(', ')}] → <b>${m2}</b>`}},
 ()=>{const L=pick([1,2,4]),t=pick([1e-3,1e-4,1e-6]),n=Math.ceil(Math.log2(L/t));return{t:`Bisection starts on an interval of width ${L}. How many steps guarantee an error below ${t}?`,a:n,u:'steps',h:'n ≥ log₂(width / tol)',s:`log₂(${L}/${t}) = ${r3(Math.log2(L/t))} → <b>${n}</b>`}},
 ()=>{const x0=pick([0,.5]),f=x=>Math.cos(x)-x,d=x=>-Math.sin(x)-1,x1=x0-f(x0)/d(x0);return{t:`Newton’s method on f(x) = cos x − x from x₀ = ${x0}. What is x₁?`,a:x1,u:'',h:'f′(x) = −sin x − 1',s:`<b>${r3(x1)}</b>`}},
 ()=>mc('When can Newton–Raphson fail badly?','When f′(x) is near zero at an iterate',['When the root is simple','When f is a polynomial','When started close to the root'],'Look at the denominator.','Dividing by a tiny f′ throws the next guess far away.')
 ]},
{n:'Interpolation & curve fitting',k:'Linear and polynomial interpolation, least-squares fitting',ic:'A',
 ideas:['Linear interpolation: y = y₁ + (x − x₁)(y₂ − y₁)/(x₂ − x₁)','Least squares minimises the sum of squared residuals','Straight-line fit: m = (nΣxy − ΣxΣy)/(nΣx² − (Σx)²)','A high-degree polynomial through noisy data overfits and wiggles'],
 ctr:[{id:'d',l:'Fit degree',mn:1,mx:6,st:1,v:1,f:v=>v}],
 sim(v){const c=polyfit(DATA,v.d),p=Array.from({length:101},(_,k)=>{const x=k/100*7;return[x,pv(c,x)]}),sse=DATA.reduce((s,[x,y])=>s+(y-pv(c,x))**2,0);
  return{ck:plot([{c:'s2',p}],{xr:[0,7],yr:[0,9],xl:'x',yl:'y',dots:DATA.map(([x,y])=>[x,y,'mkd',5])}),
  plot:'<h3>Coefficients</h3>'+html(`<div class=bigexpr style="font-size:15px">y = ${c.map((a,i)=>`${r3(a)}${i?'x'+(i>1?'^'+i:''):''}`).reverse().join(' + ').replace(/\+ -/g,'− ')}</div>`),
  rd:[['Sum sq. error',r3(sse)],['Parameters',v.d+1],['Points',DATA.length]],note:v.d>=5?'Overfitting: the curve chases the noise and swings wildly between points.':'Raise the degree: the error falls, but past 2 or 3 the curve starts fitting noise, not the trend.'}},
 q:[
 ()=>{const x1=rint(0,3),x2=x1+rint(2,4),y1=rint(1,10),y2=rint(1,20),x=x1+1,y=y1+(x-x1)*(y2-y1)/(x2-x1);return{t:`Interpolate linearly between (${x1}, ${y1}) and (${x2}, ${y2}). What is y at x = ${x}?`,a:y,u:'',h:'y = y₁ + (x − x₁)(y₂ − y₁)/(x₂ − x₁)',s:`<b>${r3(y)}</b>`}},
 ()=>{const m=rint(1,4),c=rint(0,5),xs=[0,1,2,3],ys=xs.map(x=>m*x+c+pick([-1,0,1])*.5),n=4,sx=6,sy=ys.reduce((a,b)=>a+b),sxy=xs.reduce((s,x,i)=>s+x*ys[i],0),sxx=14,mm=(n*sxy-sx*sy)/(n*sxx-sx*sx);return{t:`Fit a least-squares straight line to (0, ${ys[0]}), (1, ${ys[1]}), (2, ${ys[2]}), (3, ${ys[3]}). What is the slope?`,a:mm,u:'',h:'m = (nΣxy − ΣxΣy)/(nΣx² − (Σx)²)',s:`Σx = 6, Σy = ${r3(sy)}, Σxy = ${r3(sxy)}, Σx² = 14 → <b>${r3(mm)}</b>`}},
 ()=>{const y=[rint(0,5),rint(0,5),rint(0,5)],x=.5,L=y[0]*(x-1)*(x-2)/2+y[1]*x*(x-2)/(-1)+y[2]*x*(x-1)/2;return{t:`A quadratic passes through (0, ${y[0]}), (1, ${y[1]}), (2, ${y[2]}). What is its value at x = 0.5?`,a:L,u:'',h:'Lagrange form, or solve for a, b, c in ax² + bx + c.',s:`<b>${r3(L)}</b>`}},
 ()=>mc('Ten noisy data points are fitted with a degree-9 polynomial. What is likely?','It passes through every point but oscillates between them',['It gives the best prediction for new data','It is a straight line','It cannot be computed'],'n points fix a degree n−1 polynomial exactly.','It interpolates the noise exactly: zero residual, but poor behaviour between and beyond the points (overfitting).')
 ]},
{n:'Numerical calculus',k:'Trapezium and Simpson’s rules, finite-difference derivatives',ic:'A',
 ideas:['Trapezium: (h/2)[f₀ + 2f₁ + … + 2fₙ₋₁ + fₙ], error ∝ h²','Simpson (n even): (h/3)[f₀ + 4f₁ + 2f₂ + 4f₃ + … + fₙ], error ∝ h⁴','Forward difference f′ ≈ (f(x+h) − f(x))/h, error ∝ h','Central difference f′ ≈ (f(x+h) − f(x−h))/2h, error ∝ h²'],
 ctr:[{id:'f',l:'Function',sel:Object.entries(IF).map(([k,v])=>[k,v[0]]),v:'sin'},{id:'m',l:'Rule',sel:[['t','Trapezium'],['s','Simpson']],v:'t'},{id:'n',l:'Strips n',mn:2,mx:20,st:2,v:4,f:v=>v}],
 sim(v){const [nm,f,b,ex]=IF[v.f],h=b/v.n;let s=0;for(let i=0;i<=v.n;i++){const w=v.m=='t'?(i==0||i==v.n?1:2):(i==0||i==v.n?1:i%2?4:2);s+=w*f(i*h)}s*=v.m=='t'?h/2:h/3;
  const p=Array.from({length:101},(_,k)=>[k/100*b,f(k/100*b)]),tz=[];for(let i=0;i<=v.n;i++)tz.push([i*h,f(i*h)]);const poly=[[0,0],...tz,[b,0]];
  return{ck:plot([{c:'s1',p},{c:'s3',p:poly}],{xr:[0,b],yr:[0,Math.max(...p.map(q=>q[1]))*1.1],xl:'x',yl:nm,dots:tz.map(q=>[q[0],q[1],'mkd',3])}),
  plot:'<h3>Estimate against exact</h3>'+hbars([['Estimate',s,ex*1.2,s.toFixed(6),'--cu'],['Exact',ex,ex*1.2,ex.toFixed(6),'--sig']]),
  rd:[['Estimate',s.toFixed(6)],['Exact',ex.toFixed(6)],['Error',sci(Math.abs(s-ex))]],note:'Double n: trapezium error falls about 4×, Simpson’s about 16×.'}},
 q:[
 ()=>{const n=pick([2,4]),h=1/n;let s=0;for(let i=0;i<=n;i++)s+=(i==0||i==n?1:2)*Math.exp(i*h);s*=h/2;return{t:`Use the trapezium rule with ${n} strips to estimate ∫₀¹ eˣ dx.`,a:s,u:'',h:'h = 1/n; ends ×1, middles ×2, times h/2.',s:`<b>${s.toFixed(4)}</b> (exact ${(Math.E-1).toFixed(4)})`}},
 ()=>{const f=x=>x**3,b=2,n=2,h=1,s=h/3*(f(0)+4*f(1)+f(2));return{t:'Use Simpson’s rule with 2 strips to estimate ∫₀² x³ dx.',a:s,u:'',h:'(h/3)(f₀ + 4f₁ + f₂)',s:`(1/3)(0 + 4 + 8) = <b>${s}</b> (exact, since Simpson is exact for cubics)`}},
 ()=>{const x=pick([1,2]),h=pick([.1,.01]),d=(Math.exp(x+h)-Math.exp(x))/h;return{t:`Estimate the derivative of eˣ at x = ${x} with a forward difference, h = ${h}.`,a:d,u:'',h:'(f(x+h) − f(x))/h',s:`<b>${r3(d)}</b> (true ${r3(Math.exp(x))})`}},
 ()=>{const x=pick([.5,1]),h=.1,d=(Math.sin(x+h)-Math.sin(x-h))/(2*h);return{t:`Estimate d/dx sin x at x = ${x} with a central difference, h = 0.1.`,a:d,u:'',h:'(f(x+h) − f(x−h))/2h',s:`<b>${d.toFixed(5)}</b> (true ${Math.cos(x).toFixed(5)})`}},
 ()=>mc('Halving h in the trapezium rule reduces the error by about:','4×',['2×','16×','it does not change'],'Error ∝ h².','(1/2)² = 1/4: about <b>4×</b> smaller.')
 ]}
]});
