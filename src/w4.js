const EXPR={maj:['A·B + A·C + B·C',(a,b,c)=>(a&b)|(a&c)|(b&c)],mux:['A·B + A̅·C',(a,b,c)=>(a&b)|((1-a)&c)],x3:['A ⊕ B ⊕ C',(a,b,c)=>a^b^c],oc:['(A + B)·C̅',(a,b,c)=>(a|b)&(1-c)],nd:['(A·B)̅ + C',(a,b,c)=>(1-(a&b))|c]};
const tt3=f=>[0,1,2,3,4,5,6,7].map(i=>{const a=i>>2&1,b=i>>1&1,c=i&1;return[a,b,c,f(a,b,c)]});
WORLDS.push({id:'dig',n:'Digital Electronics and Microcontrollers',code:'ELEC1620',cr:20,ic:'T',k:'Gates, Boolean algebra, binary arithmetic, flip-flops, MCUs, C++',lv:[
{n:'Logic gates',k:'AND, OR, NOT, NAND, NOR, XOR and truth tables',ic:'T',
 ideas:['AND: 1 only if all inputs are 1. OR: 1 if any input is 1','NAND and NOR are the inverted versions; each is universal','XOR: 1 when the inputs differ','A truth table with n inputs has 2ⁿ rows'],
 ctr:[{id:'g',l:'Gate',sel:['AND','OR','NAND','NOR','XOR','XNOR','NOT'].map(x=>[x,x]),v:'NAND'},{id:'A',l:'Input A',sel:[['0','0'],['1','1']],v:'1'},{id:'B',l:'Input B',sel:[['0','0'],['1','1']],v:'0'}],
 sim(v){const a=+v.A,b=+v.B,f=GATES[v.g],y=f(a,b),one=v.g=='NOT';const rows=one?[[0],[1]]:[[0,0],[0,1],[1,0],[1,1]];
  return{ck:gate(v.g,a,b,y),
  plot:`<h3>Truth table</h3><table class=tt><tr>${one?'<th>A</th>':'<th>A</th><th>B</th>'}<th>Y</th></tr>${rows.map(r=>{const yy=f(r[0],r[1]);const cur=one?r[0]==a:r[0]==a&&r[1]==b;return`<tr class="${cur?'cur':''}">${r.map(x=>`<td>${x}</td>`).join('')}<td><b>${yy}</b></td></tr>`}).join('')}</table>`,
  rd:[['Output Y',y],['Expression',{AND:'A·B',OR:'A + B',NAND:'(A·B)̅',NOR:'(A + B)̅',XOR:'A ⊕ B',XNOR:'(A ⊕ B)̅',NOT:'A̅'}[v.g]]],note:'NAND with both inputs tied together is a NOT gate. That is the first step to building anything from NANDs alone.'}},
 q:[
 ()=>{const g=pick(['AND','OR','NAND','NOR','XOR','XNOR']),a=rint(0,1),b=rint(0,1),y=GATES[g](a,b);return{t:`What is the output of this ${g} gate?`,svg:gate(g,a,b,'?'),a:y,u:'(0 or 1)',h:'Read the gate’s rule, then apply the inputs.',s:`${g}(${a}, ${b}) = <b>${y}</b>`}},
 ()=>{const n=pick([2,3,4,5]);return{t:`How many rows does the truth table of a ${n}-input function have?`,a:2**n,u:'rows',h:'Each input doubles the combinations.',s:`2^${n} = <b>${2**n}</b>`}},
 ()=>mc('Which gate gives 1 only when its two inputs are different?','XOR',['XNOR','NAND','OR'],'“Exclusive” OR.','XOR = 1 for 01 and 10.'),
 ()=>mc('Why are NAND gates called universal?','Any logic function can be built from NANDs alone',['They are the fastest gate','They have the most inputs','They need no power supply'],'Can you make NOT, AND and OR from NAND?','NOT = NAND with inputs tied; AND = NAND + NOT; OR via De Morgan. So everything can be NANDs.'),
 ()=>{const g=pick(['AND','OR','NAND','NOR']),a=rint(0,1),b=rint(0,1),c=rint(0,1),m=GATES[g](a,b),y=GATES.XOR(m,c);return{t:`A ${g} gate takes A = ${a}, B = ${b}. Its output and C = ${c} feed an XOR gate. What is the final output?`,a:y,u:'(0 or 1)',h:'Work left to right.',s:`${g} → ${m}; ${m} XOR ${c} = <b>${y}</b>`}}
 ]},
{n:'Boolean algebra',k:'Combinational logic, Boolean laws, De Morgan, minterms and K-maps',ic:'T',
 ideas:['A + A·B = A; A·(A + B) = A (absorption)','A + A̅·B = A + B','De Morgan: (A·B)̅ = A̅ + B̅ and (A + B)̅ = A̅·B̅','Sum of products: OR together a term for each 1 row (minterm)','K-map: group adjacent 1s in powers of two to simplify'],
 ctr:[{id:'e',l:'Function',sel:Object.entries(EXPR).map(([k,v])=>[k,v[0]]),v:'maj'},{id:'A',l:'A',sel:[['0','0'],['1','1']],v:'1'},{id:'B',l:'B',sel:[['0','0'],['1','1']],v:'0'},{id:'C',l:'C',sel:[['0','0'],['1','1']],v:'1'}],
 sim(v){const [name,f]=EXPR[v.e],t=tt3(f),a=+v.A,b=+v.B,c=+v.C,y=f(a,b,c),mins=t.map((r,i)=>r[3]?i:-1).filter(i=>i>=0);
  const km=[0,1].map(A=>[[0,0],[0,1],[1,1],[1,0]].map(([B,C])=>f(A,B,C)));
  return{ck:html(`<div class=bigexpr>Y = ${name}</div><table class=tt><tr><th>A</th><th>B</th><th>C</th><th>Y</th></tr>${t.map(r=>`<tr class="${r[0]==a&&r[1]==b&&r[2]==c?'cur':''}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td><b>${r[3]}</b></td></tr>`).join('')}</table>`),
  plot:`<h3>Karnaugh map</h3><table class="tt km"><tr><th>A \\ BC</th><th>00</th><th>01</th><th>11</th><th>10</th></tr>${km.map((r,A)=>`<tr><th>${A}</th>${r.map(x=>`<td class="${x?'one':''}">${x}</td>`).join('')}</tr>`).join('')}</table>`,
  rd:[['Y now',y],['Minterms',`Σm(${mins.join(',')})`],['Number of 1s',mins.length]],note:'In the K-map, columns run 00, 01, 11, 10 so that neighbours differ by one bit. Adjacent 1s can be merged.'}},
 q:[
 ()=>{const k=pick(Object.keys(EXPR)),[n,f]=EXPR[k],a=rint(0,1),b=rint(0,1),c=rint(0,1);return{t:`Evaluate Y = ${n} for A = ${a}, B = ${b}, C = ${c}.`,a:f(a,b,c),u:'(0 or 1)',h:'Bar means NOT; · is AND; + is OR; ⊕ is XOR.',s:`Y = <b>${f(a,b,c)}</b>`}},
 ()=>{const k=pick(Object.keys(EXPR)),[n,f]=EXPR[k],m=tt3(f).filter(r=>r[3]).length;return{t:`How many rows of the truth table of Y = ${n} give Y = 1?`,a:m,u:'rows',h:'Try all eight combinations, or reason it out.',s:`<b>${m}</b>`}},
 ()=>mc('By De Morgan’s theorem, (A·B)̅ equals:','A̅ + B̅',['A̅·B̅','A + B','(A + B)̅'],'Break the bar, change the operator.','Breaking the bar over AND turns it into OR of the complements: <b>A̅ + B̅</b>.'),
 ()=>{const [q,ok,bad]=pick([['A + A·B',' A',['A·B','B','1']],['A·(A + B)','A',['A + B','B','A·B']],['A + A̅·B','A + B',['A','B','A·B']],['A·A̅','0',['A','1','A̅']],['A + 1','1',['A','0','A̅']]]);return mc(`Simplify ${q}.`,ok.trim(),bad,'Use absorption and the basic identities.',`${q} = <b>${ok.trim()}</b>`)},
 ()=>{const m=shuf([0,1,2,3,4,5,6,7]).slice(0,3).sort((a,b)=>a-b),r=rint(0,7);return{t:`Y = Σm(${m.join(',')}) over inputs A B C (A is the most significant bit). What is Y when ABC = ${bin(r,3)}?`,a:m.includes(r)?1:0,u:'(0 or 1)',h:'Convert ABC to decimal and check whether it is in the list.',s:`${bin(r,3)} = ${r} → Y = <b>${m.includes(r)?1:0}</b>`}}
 ]},
{n:'Binary arithmetic',k:'Binary, hex, two’s complement, addition and overflow',ic:'T',
 ideas:['Binary place values: 128 64 32 16 8 4 2 1','Hex groups 4 bits: 0x3F = 0011 1111 = 63','Two’s complement: invert the bits and add 1 to negate','8-bit signed range: −128 to +127','Overflow: adding two numbers of the same sign gives the other sign'],
 ctr:[{id:'A',l:'A',mn:-128,mx:127,st:1,v:45,f:v=>v},{id:'B',l:'B',mn:-128,mx:127,st:1,v:100,f:v=>v}],
 sim(v){const s=v.A+v.B,w=((s+128)%256+256)%256-128,ov=s!==w,u=((v.A&255)+(v.B&255));
  return{ck:html(bitbox(v.A,8,'A')+bitbox(v.B,8,'B')+'<hr>'+bitbox(w,8,'A+B')),
  plot:`<h3>Flags</h3><div class=rd style="margin-top:0"><div><small>Carry out</small><b>${u>255?1:0}</b></div><div><small>Overflow</small><b style="color:var(${ov?'--bad':'--ok'})">${ov?1:0}</b></div><div><small>Zero</small><b>${w==0?1:0}</b></div><div><small>Negative</small><b>${w<0?1:0}</b></div></div>`,
  rd:[['A hex','0x'+(v.A&255).toString(16).toUpperCase().padStart(2,'0')],['A unsigned',v.A&255],['True sum',s],['8-bit result',w]],note:ov?'Overflow: the true answer does not fit in 8 signed bits, so it wrapped round.':'Try A = 100, B = 50: two positives that come out negative.'}},
 q:[
 ()=>{const x=rint(1,255);return{t:`Convert the unsigned binary number <b>${bin(x)}</b> to decimal.`,a:x,u:'',h:'Add the place values of each 1.',s:`<b>${x}</b>`}},
 ()=>{const x=rint(16,255),h=x.toString(16).toUpperCase();return{t:`What is 0x${h} in decimal?`,a:x,u:'',h:'Each hex digit is worth 16× the one to its right.',s:`${parseInt(h[0],16)}×16 + ${parseInt(h[1],16)} = <b>${x}</b>`}},
 ()=>{const x=rint(-128,-1);return{t:`The 8-bit two’s-complement pattern <b>${bin(x)}</b> represents which signed number?`,a:x,u:'',h:'MSB = 1 means negative: value = unsigned − 256.',s:`${x&255} − 256 = <b>${x}</b>`}},
 ()=>{const x=rint(20,250),h='0x'+x.toString(16).toUpperCase(),bad=new Set();while(bad.size<3){const y=x+pick([-16,16,-1,1,32,-32]);if(y!=x&&y>0&&y<256)bad.add('0x'+y.toString(16).toUpperCase())}return mc(`Write ${x} in hexadecimal.`,h,[...bad],'Divide by 16: quotient is the first digit, remainder the second.',`${x} = ${Math.floor(x/16)}×16 + ${x%16} → <b>${h}</b>`)},
 ()=>{const a=rint(40,120),b=rint(40,120),s=a+b;return mc(`In 8-bit signed arithmetic, does ${a} + ${b} overflow?`,s>127?'Yes':'No',[s>127?'No':'Yes','Only if there is a carry out','Cannot tell without hex'],'The largest 8-bit signed value is 127.',`${a} + ${b} = ${s} ${s>127?'> 127, so it overflows':'fits within 127, no overflow'}.`)},
 ()=>{const n=pick([10,50,100,200,1000,5000]);return{t:`How many bits are needed to give ${n} different values?`,a:Math.ceil(Math.log2(n)),u:'bits',h:'Smallest k with 2^k ≥ N',s:`2^${Math.ceil(Math.log2(n))} = ${2**Math.ceil(Math.log2(n))} ≥ ${n} → <b>${Math.ceil(Math.log2(n))}</b>`}}
 ]},
{n:'Flip-flops & counters',k:'ALUs, flip-flops, registers, counter and timer circuits',ic:'T',
 ideas:['A D flip-flop copies D to Q on the clock edge','An n-bit counter counts 0 to 2ⁿ − 1','Each stage of a ripple counter halves the frequency: f/2ⁿ','A mod-N counter needs ⌈log₂N⌉ flip-flops','An ALU combines adders and logic, selected by an op code'],
 ctr:[{id:'n',l:'Counter bits',mn:1,mx:4,st:1,v:3,f:v=>v},{id:'f',l:'Clock',mn:1,mx:100,st:1,v:8,f:v=>v+' kHz'}],
 sim(v){const n=v.n,cyc=Math.min(2**n+2,18),sg=[];const clk=[];for(let i=0;i<cyc;i++)clk.push([i,2*n+.2],[i,2*n+1],[i+.5,2*n+1],[i+.5,2*n+.2]);clk.push([cyc,2*n+.2]);sg.push({c:'s1',p:clk});
  for(let b=0;b<n;b++){const p=[];for(let i=0;i<cyc;i++){const q=(i>>b)&1,y=2*(n-1-b)+(q?1:.2);p.push([i,y],[i+1,y])}sg.push({c:'s2',p})}
  return{ck:plot(sg,{xr:[0,cyc],yr:[0,2*n+1.3],yt:[[2*n+.6,'CLK'],...Array.from({length:n},(_,b)=>[2*(n-1-b)+.6,'Q'+b])],xt:[[0,'0'],[4,'4'],[8,'8'],[12,'12'],[16,'16']].filter(x=>x[0]<=cyc),xl:'clock cycles',h:60+30*n}),
  plot:`<h3>Counting</h3><div class=countrow>${Array.from({length:Math.min(2**n,16)},(_,i)=>`<span>${bin(i,n)}</span>`).join('')}</div>`,
  rd:[['Max count',2**n-1],['States',2**n],['MSB frequency',eng(v.f*1e3/2**n,'Hz')]],note:'Each Q line runs at half the frequency of the one above it. A counter is also a frequency divider.'}},
 q:[
 ()=>{const n=pick([3,4,6,8]);return{t:`What is the largest number an ${n}-bit binary counter reaches?`,a:2**n-1,u:'',h:'2ⁿ − 1',s:`<b>${2**n-1}</b>`}},
 ()=>{const N=pick([5,10,12,24,60,100]);return{t:`How many flip-flops are needed for a mod-${N} counter?`,a:Math.ceil(Math.log2(N)),u:'',h:'Smallest k with 2^k ≥ N',s:`<b>${Math.ceil(Math.log2(N))}</b>`}},
 ()=>{const f=pick([1,8,16,32]),k=pick([3,4,8,10]);return{t:`A ${f} MHz clock drives a ${k}-stage ripple counter. What frequency comes out of the last stage?`,a:f*1e6/2**k/1e3,u:'kHz',h:'f / 2^k',s:`${f} MHz / ${2**k} = <b>${eng(f*1e6/2**k,'Hz')}</b>`}},
 ()=>mc('A positive-edge D flip-flop has D = 1. What does Q do?','Becomes 1 at the next rising clock edge',['Becomes 1 immediately','Toggles on every edge','Stays at its old value forever'],'Edge-triggered.','Q samples D only at the clock edge, then holds it.'),
 ()=>{const a=rint(3,15),b=rint(3,15),s=(a+b)&15;return{t:`A 4-bit ALU adds A = ${a} and B = ${b}. What 4-bit result appears (ignore the carry)?`,a:s,u:'',h:'Keep only the low 4 bits: (A + B) mod 16.',s:`${a+b} mod 16 = <b>${s}</b>${a+b>15?' (with carry out = 1)':''}`}},
 ()=>mc('Which input combination is not allowed on an active-high SR latch?','S = 1, R = 1',['S = 0, R = 0','S = 1, R = 0','S = 0, R = 1'],'Set and reset at once.','S = R = 1 forces both outputs to the same value, and the latch ends up in an unpredictable state when released.')
 ]},
{n:'Microcontroller peripherals',k:'MCU architecture, timers, PWM, ADC, serial',ic:'M',
 ideas:['Timer period = prescaler × (top + 1) / f_clk','PWM average voltage = duty × V_supply','ADC: 1 LSB = V_ref / 2ⁿ','UART frame: start + 8 data + stop = 10 bits per byte','GPIO pins need resistors for LEDs; never drive motors directly'],
 ctr:[{id:'d',l:'Duty cycle',mn:0,mx:100,st:1,v:25,f:v=>v+'%'},{id:'f',l:'PWM freq',mn:50,mx:20000,st:50,v:1000,f:v=>eng(v,'Hz')},{id:'V',l:'Supply',sel:[['3.3','3.3 V'],['5','5 V']],v:'3.3'}],
 sim(v){const V=+v.V,T=1/v.f,p=[];for(let i=0;i<3;i++){p.push([i,0],[i,V],[i+v.d/100,V],[i+v.d/100,0])}p.push([3,0]);const avg=V*v.d/100;
  return{ck:svg(`<circle cx=170 cy=80 r=46 fill="var(--cu)" opacity=${(.1+.9*v.d/100).toFixed(2)} /><circle cx=170 cy=80 r=46 fill=none stroke="var(--ink)" stroke-width=2 />`+txt(170,160,'LED brightness ≈ duty cycle')),
  plot:'<h3>PWM output</h3>'+plot([{c:'s2',p},{c:'s3',p:[[0,avg],[3,avg]]}],{xr:[0,3],yr:[0,V*1.15],xl:'periods',yl:'V',hl:[[avg,'average '+r3(avg)+' V']]}),
  rd:[['Period',eng(T,'s')],['High time',eng(T*v.d/100,'s')],['Average',eng(avg,'V')]],note:'The LED is not dimmer in voltage: it flashes faster than the eye can follow, and the eye averages it.'}},
 q:[
 ()=>{const f=pick([8,16,48]),ps=pick([8,64,256,1024]),top=pick([255,999,9999,65535]),T=ps*(top+1)/(f*1e6);return{t:`A timer clocked at ${f} MHz uses prescaler ${ps} and counts 0 to ${top}. What is its overflow period?`,a:T*1e3,u:'ms',h:'T = prescaler × (top + 1) / f_clk',s:`${ps} × ${top+1} / ${f}×10⁶ = <b>${eng(T,'s')}</b>`}},
 ()=>{const V=pick([3.3,5,12]),d=pick([10,25,40,75]);return{t:`A ${V} V PWM signal has ${d}% duty. What is its average voltage?`,a:V*d/100,u:'V',h:'V_avg = duty × V',s:`<b>${r3(V*d/100)} V</b>`}},
 ()=>{const n=pick([10,12,16]),V=pick([3.3,5]);return{t:`A ${n}-bit ADC has V_ref = ${V} V. What voltage is one LSB?`,a:V/2**n*1e3,u:'mV',h:'LSB = V_ref / 2ⁿ',s:`<b>${eng(V/2**n,'V')}</b>`}},
 ()=>{const th=pick([0.2,0.5,1,2.5]),T=pick([1,2,5,10]);return{t:`A PWM wave is high for ${th} ms of every ${T} ms. What is the duty cycle?`,a:th/T*100,u:'%',h:'Duty = t_high / T',s:`<b>${r3(th/T*100)}%</b>`}},
 ()=>{const b=pick([9600,19200,115200]);return{t:`A UART runs at ${b} baud with 8N1 framing (10 bits per byte). How many bytes per second?`,a:b/10,u:'bytes/s',h:'Bytes/s = baud / 10',s:`<b>${b/10}</b>`}},
 ()=>mc('Why should a GPIO pin not drive a DC motor directly?','The pin can only source a few mA; a motor needs far more and kicks back voltage',['Motors only run on AC','GPIO pins are input-only','The motor would run too fast'],'Check a datasheet’s pin current rating.','Use a transistor or H-bridge driver with a flyback diode; the pin only switches the driver.')
 ]},
{n:'C++ for embedded systems',k:'Variables, operators, control statements, functions, bit manipulation',ic:'M',
 ideas:['Integer division truncates: 17 / 5 = 3, and 17 % 5 = 2','Set bit n: reg |= (1 << n). Clear: reg &= ~(1 << n). Toggle: reg ^= (1 << n)','Mask the low nibble: x & 0x0F','x >> 1 halves an unsigned value; x << 1 doubles it','for (int i = 0; i < n; i++) runs n times'],
 ctr:[{id:'A',l:'A',mn:0,mx:255,st:1,v:182,f:v=>v},{id:'B',l:'B / shift',mn:0,mx:255,st:1,v:15,f:v=>v},{id:'op',l:'Operator',sel:[['&','A & B'],['|','A | B'],['^','A ^ B'],['<<','A << (B%8)'],['>>','A >> (B%8)'],['~','~A']],v:'&'}],
 sim(v){const a=v.A,b=v.B,r={'&':a&b,'|':a|b,'^':a^b,'<<':(a<<(b%8))&255,'>>':a>>(b%8),'~':(~a)&255}[v.op];
  return{ck:html(bitbox(a,8,'A')+(v.op=='~'?'':v.op.length==2?`<div class=bits><span>shift</span><b style="padding:6px">${b%8}</b></div>`:bitbox(b,8,'B'))+'<hr>'+bitbox(r,8,'result')),
  plot:'<h3>In code</h3>'+code(`uint8_t a = ${a}, b = ${b};\nuint8_t r = ${v.op=='~'?'~a':v.op.length==2?`a ${v.op} ${b%8}`:'a '+v.op+' b'};  // ${r}`),
  rd:[['Result',r],['Hex','0x'+r.toString(16).toUpperCase().padStart(2,'0')],['Binary',bin(r)]],note:'& with a mask keeps bits, | sets them, ^ flips them. These three are the daily tools of register programming.'}},
 q:[
 ()=>{const x=rint(16,255);return{t:'What does r hold?'+code(`uint8_t x = ${x};\nuint8_t r = x & 0x0F;`),a:x&15,u:'',h:'0x0F keeps the low four bits.',s:`${bin(x)} & 00001111 = <b>${x&15}</b>`}},
 ()=>{const x=rint(0,127),n=rint(0,7);return{t:'What does r hold?'+code(`uint8_t x = ${x};\nuint8_t r = x | (1 << ${n});`),a:x|(1<<n),u:'',h:`1 << ${n} = ${1<<n}`,s:`<b>${x|(1<<n)}</b>`}},
 ()=>{const n=pick([5,10,20,100]),s=n*(n+1)/2;return{t:'What is s after this loop?'+code(`int s = 0;\nfor (int i = 1; i <= ${n}; i++) {\n  s += i;\n}`),a:s,u:'',h:'Sum of 1 to n = n(n+1)/2',s:`<b>${s}</b>`}},
 ()=>{const a=rint(11,50),b=rint(3,9);return{t:'What is printed?'+code(`int a = ${a}, b = ${b};\ncout << a / b << " " << a % b;`)+'Enter the first number (a / b).',a:Math.floor(a/b),u:'',h:'Integer division drops the fractional part.',s:`${a} / ${b} = <b>${Math.floor(a/b)}</b>, remainder ${a%b}`}},
 ()=>{const n=rint(1,7);return mc(`Which line sets bit ${n} of reg without changing the others?`,`reg |= (1 << ${n});`,[`reg = (1 << ${n});`,`reg &= (1 << ${n});`,`reg ^= ${n};`],'OR with a single-bit mask.',`<code>reg |= (1 &lt;&lt; ${n});</code> turns on just that bit.`)},
 ()=>{const x=pick([8,20,64,100,200]);return{t:'What is y?'+code(`unsigned int x = ${x};\nunsigned int y = (x >> 2) + (x << 1);`),a:(x>>2)+(x<<1),u:'',h:'>> 2 divides by 4; << 1 multiplies by 2.',s:`${x>>2} + ${x<<1} = <b>${(x>>2)+(x<<1)}</b>`}}
 ]}
]});
