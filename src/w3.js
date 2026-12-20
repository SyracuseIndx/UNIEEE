const LAYERS=[['IP','network'],['TCP','transport'],['UDP','transport'],['Ethernet frames','data link'],['SMTP (email)','application'],['HTTP','application'],['Voltage levels on the cable','physical']];
const binom=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
const repErr=(n,p)=>{let s=0;for(let k=Math.floor(n/2)+1;k<=n;k++)s+=binom(n,k)*p**k*(1-p)**(n-k);return s};
WORLDS.push({id:'com',n:'Introduction to Communication Systems',code:'ELEC1401',cr:20,ic:'A',k:'Internet layers, signals, filters, sampling, modulation, coding',lv:[
{n:'Networks & the Internet',k:'Layering, TCP/IP, packet switching, delays',ic:'I',
 ideas:['TCP/IP layers: application → transport (TCP/UDP) → network (IP) → data link → physical','Packet switching shares links; each router stores then forwards','Transmission delay = bits / link rate','Propagation delay = distance / signal speed (≈ 2×10⁸ m/s in cable)','TCP gives reliable, ordered delivery; UDP does not'],
 ctr:[{id:'L',l:'Packet size',mn:64,mx:1500,st:1,v:1500,f:v=>v+' bytes'},{id:'R',l:'Link rate',mn:4,mx:9,st:.05,v:6,f:v=>eng(10**v,'b/s')},{id:'d',l:'Distance',mn:1,mx:10000,st:1,v:1000,f:v=>v+' km'},{id:'h',l:'Links',mn:1,mx:5,st:1,v:2,f:v=>v}],
 sim(v){const R=10**v.R,tt=8*v.L/R,tp=v.d*1e3/2e8/v.h,tot=v.h*(tt+tp);let o='';for(let i=0;i<=v.h;i++){const x=40+i*260/v.h;o+=(i<v.h?W(x,90,40+(i+1)*260/v.h,90):'')+`<rect x=${x-16} y=74 width=32 height=32 rx=${i==0||i==v.h?4:16} fill="var(--card)" stroke="var(--ink)" stroke-width=2 />`+txt(x,130,i==0?'host':i==v.h?'server':'router')}
  return{ck:svg(o+txt(170,40,v.h+' links, '+v.d+' km in total')),I:R/1e6,
  plot:'<h3>Where the time goes</h3>'+hbars([['Transmit (all hops)',v.h*tt,tot,eng(v.h*tt,'s'),'--sig'],['Propagate',v.h*tp,tot,eng(v.h*tp,'s'),'--cu']]),
  rd:[['Transmission / hop',eng(tt,'s')],['Propagation / hop',eng(tp,'s')],['End-to-end',eng(tot,'s')]],note:'Slow links are dominated by transmission time; long fast links by propagation. No upgrade beats the speed of light.'}},
 q:[
 ()=>{const L=pick([500,1000,1500]),R=pick([1e6,10e6,100e6]),t=8*L/R;return{t:`How long does it take to put a ${L}-byte packet onto a ${eng(R,'b/s')} link?`,a:t*1e3,u:'ms',h:'Transmission delay = 8L / R',s:`8 × ${L} / ${eng(R,'b/s')} = <b>${eng(t,'s')}</b>`}},
 ()=>{const d=pick([100,1000,5000,10000]);return{t:`What is the propagation delay over ${d} km of fibre (signal speed 2×10⁸ m/s)?`,a:d*1e3/2e8*1e3,u:'ms',h:'t = distance / speed',s:`${d}×10³ / 2×10⁸ = <b>${eng(d*1e3/2e8,'s')}</b>`}},
 ()=>{const N=pick([2,3,4]),L=1000,R=pick([1e6,10e6]),tt=8*L/R;return{t:`A ${L}-byte packet crosses ${N} store-and-forward links, each ${eng(R,'b/s')}. Ignoring propagation and queueing, what is the total delay?`,a:N*tt*1e3,u:'ms',h:'Each router must receive the whole packet before forwarding it.',s:`${N} × ${eng(tt,'s')} = <b>${eng(N*tt,'s')}</b>`}},
 ()=>{const [p,l]=pick(LAYERS);return mc(`In the TCP/IP model, which layer does “${p}” belong to?`,l,shuf(['physical','data link','network','transport','application'].filter(x=>x!=l)).slice(0,3),'Work from the wire (physical) up to the user (application).',`${p} is a <b>${l}</b>-layer concern.`)},
 ()=>{const M=pick([10,50,100]),R=pick([10,20,100]);return{t:`How long does it take to send a ${M} MB file over a ${R} Mb/s link (1 MB = 8 Mb, ignore overheads)?`,a:M*8/R,u:'s',h:'Bytes to bits ×8, then divide by the rate.',s:`${M} × 8 / ${R} = <b>${r3(M*8/R)} s</b>`}},
 ()=>mc('What is the main advantage of packet switching over circuit switching?','Links are shared, so idle capacity is not wasted',['Delay is always fixed','No addressing is needed','Packets can never be lost'],'Think about a phone call that sits silent.','Packets from many users share each link on demand, so bursts of data use capacity efficiently.')
 ]},
{n:'Signals & harmonics',k:'Sine waves, frequency, phase, amplitude, sums of harmonics (MATLAB-style)',ic:'A',
 ideas:['x(t) = A sin(2πft + φ); period T = 1/f; ω = 2πf','A phase shift φ is a time shift φ/(360 f)','Square wave = fundamental + odd harmonics at 1/3, 1/5, 1/7… amplitude','Sawtooth = all harmonics at 1/n amplitude','More harmonics → sharper edges → more bandwidth'],
 ctr:[{id:'w',l:'Target shape',sel:[['sq','Square'],['saw','Sawtooth']],v:'sq'},{id:'N',l:'Harmonics',mn:1,mx:25,st:1,v:3,f:v=>v},{id:'f',l:'Fundamental',mn:100,mx:2000,st:10,v:500,f:v=>eng(v,'Hz')}],
 sim(v){const T=1e3/v.f,ks=[];for(let k=1,c=0;c<v.N;k++){if(v.w=='sq'&&k%2==0)continue;ks.push(k);c++}const amp=k=>v.w=='sq'?4/(PI*k):2/(PI*k)*(k%2?1:-1);
  const p=[];for(let i=0;i<=300;i++){const t=i/300*2*T;let y=0;for(const k of ks)y+=amp(k)*Math.sin(2*PI*k*t/T);p.push([t,y])}
  const st=ks.map(k=>`<div style="height:${Math.abs(amp(k))/amp(1)*100}%" title="${k}f"></div>`).join('');
  return{ck:plot([{c:'s1',p}],{xr:[0,2*T],yr:[-1.5,1.5],xl:'t (ms)'}),
  plot:`<h3>Spectrum: ${ks.length} components</h3><div class=spec>${st}</div><div style="font-size:13px;color:var(--mu)">bars at ${ks.slice(0,6).map(k=>k+'f').join(', ')}${ks.length>6?'…':''}</div>`,
  rd:[['Period',eng(T/1e3,'s')],['ω',eng(2*PI*v.f,'rad/s')],['Highest harmonic',eng(ks[ks.length-1]*v.f,'Hz')],['Bandwidth used',eng(ks[ks.length-1]*v.f,'Hz')]],note:'Add harmonics and the edges sharpen, but the overshoot at each edge (Gibbs ripple) never quite goes away.'}},
 q:[
 ()=>{const f=pick([50,250,1000,2500]);return{t:`What is the period of a ${eng(f,'Hz')} sine wave?`,a:1e3/f,u:'ms',h:'T = 1/f',s:`T = 1/${f} = <b>${eng(1/f,'s')}</b>`}},
 ()=>{const f=pick([50,60,1000]);return{t:`What is the angular frequency of a ${f} Hz signal?`,a:2*PI*f,u:'rad/s',h:'ω = 2πf',s:`ω = 2π × ${f} = <b>${r3(2*PI*f)} rad/s</b>`}},
 ()=>{const f=pick([1e3,2e3,5e3]),ph=pick([45,90,180]),dt=ph/360/f;return{t:`Two ${eng(f,'Hz')} sine waves are ${ph}° out of phase. What time shift is that?`,a:dt*1e6,u:'µs',h:'Δt = (φ/360) × T',s:`(${ph}/360) × ${eng(1/f,'s')} = <b>${eng(dt,'s')}</b>`}},
 ()=>{const A=pick([2,5,10]),f=pick([50,100]),ph=pick([0,30,90]),t=pick([1,2,2.5]),y=A*Math.sin(2*PI*f*t/1e3+ph*PI/180);return{t:`x(t) = ${A} sin(2π·${f}t + ${ph}°). What is x at t = ${t} ms?`,a:y,u:'',h:'Work in radians: 2π·f·t + φ·π/180.',s:`angle = ${r3(2*PI*f*t/1e3+ph*PI/180)} rad → x = <b>${r3(y)}</b>`}},
 ()=>{const f=pick([1,2,5,10]),k=pick([3,5,7]);return{t:`A ${f} kHz square wave: what is the frequency of its ${k==3?'3rd':k+'th'} harmonic?`,a:f*k,u:'kHz',h:'The nth harmonic is at n × f.',s:`${k} × ${f} kHz = <b>${f*k} kHz</b>`}},
 ()=>{const k=pick([3,5,7]);return{t:`In a square wave, the ${k}th harmonic’s amplitude is what fraction of the fundamental’s?`,a:1/k,u:'(ratio)',h:'Square-wave harmonics fall as 1/n.',s:`<b>1/${k} = ${r3(1/k)}</b>`}}
 ]},
{n:'Filters & bandwidth',k:'RC low-pass, high-pass and band-pass filters, bandwidth, spectrum',ic:'C',
 ideas:['Cut-off f_c = 1/(2πRC); gain there is −3 dB (×0.707)','Low-pass: |H| = 1/√(1+(f/f_c)²); falls 20 dB per decade above f_c','High-pass: |H| = (f/f_c)/√(1+(f/f_c)²)','Band-pass passes f_L to f_H; bandwidth = f_H − f_L','Gain in dB = 20 log₁₀|H|'],
 ctr:[{id:'t',l:'Filter',sel:[['lp','Low-pass'],['hp','High-pass']],v:'lp'},{id:'R',l:'R',mn:100,mx:10000,st:100,v:1000,f:fR},{id:'C',l:'C',mn:1,mx:1000,st:1,v:100,f:v=>eng(v*1e-9,'F')},{id:'f',l:'Test freq',mn:1,mx:6,st:.01,v:3,f:v=>eng(10**v,'Hz')}],
 sim(v){const fc=1/(2*PI*v.R*v.C*1e-9),H=f=>{const x=f/fc;return v.t=='lp'?1/Math.sqrt(1+x*x):x/Math.sqrt(1+x*x)};const p=[];for(let k=0;k<=120;k++){const lf=1+k/120*5;p.push([lf,20*Math.log10(H(10**lf))])}const f=10**v.f;
  return{ck:(v.t=='lp'?CK.lpf:CK.hpf)('R '+fR(v.R),'C '+eng(v.C*1e-9,'F')),
  plot:'<h3>Frequency response</h3>'+plot([{c:'s2',p}],{xr:[1,6],yr:[-60,5],xt:logT(1,6,'Hz'),yt:[[-60,'−60'],[-40,'−40'],[-20,'−20'],[-3,'−3'],[0,'0']],xl:'f',yl:'dB',mk:[[v.f,20*Math.log10(H(f))],[Math.log10(fc),-3,'f_c']]}),
  rd:[['Cut-off f_c',eng(fc,'Hz')],['Gain at test f',r3(H(f))+' ×'],['In dB',r3(20*Math.log10(H(f)))+' dB'],['Phase',r3((v.t=='lp'?-1:1)*Math.atan(v.t=='lp'?f/fc:fc/f)*180/PI)+'°']],note:'One decade past the corner, a first-order filter is down about 20 dB: the voltage is one tenth.'}},
 q:[
 ()=>{const R=pick([1e3,2.2e3,10e3]),C=pick([10,47,100]),fc=1/(2*PI*R*C*1e-9);return{t:`What is the cut-off frequency of an RC filter with R = ${fR(R)} and C = ${C} nF?`,svg:CK.lpf('R '+fR(R),'C '+C+' nF'),a:fc,u:'Hz',h:'f_c = 1/(2πRC)',s:`f_c = <b>${eng(fc,'Hz')}</b>`}},
 ()=>{const k=pick([2,5,10,100]),g=20*Math.log10(1/Math.sqrt(1+k*k));return{t:`A first-order low-pass filter is driven at ${k} × f_c. What is its gain in dB?`,a:g,u:'dB',h:'|H| = 1/√(1 + (f/f_c)²), then 20 log₁₀.',s:`|H| = ${r3(1/Math.sqrt(1+k*k))} → <b>${r3(g)} dB</b>`}},
 ()=>{const fc=pick([1e3,2e3,5e3]),f=pick([500,1000,2000]),H=1/Math.sqrt(1+(f/fc)**2);return{t:`A low-pass filter has f_c = ${eng(fc,'Hz')}. What fraction of a ${eng(f,'Hz')} input amplitude gets through?`,a:H,u:'×',h:'|H| = 1/√(1 + (f/f_c)²)',s:`<b>${r3(H)}</b>`}},
 ()=>{const fl=pick([300,500,1000]),fh=pick([3400,8000,20000]);return{t:`A band-pass filter passes ${fl} Hz to ${eng(fh,'Hz')}. What is its bandwidth?`,a:(fh-fl)/1e3,u:'kHz',h:'Bandwidth = f_H − f_L',s:`<b>${eng(fh-fl,'Hz')}</b>`}},
 ()=>mc('You need to remove 50 Hz mains hum from a 1–5 kHz sensor signal. Which filter?','High-pass with f_c of a few hundred Hz',['Low-pass with f_c = 50 Hz','Low-pass with f_c = 10 Hz','High-pass with f_c = 20 kHz'],'Keep the wanted band, block the lower interference.','A high-pass corner well above 50 Hz but below 1 kHz blocks the hum and keeps the signal.')
 ]},
{n:'Sampling & conversion',k:'Analogue vs digital, sampling theorem, ADC/DAC, quantisation noise',ic:'M',
 ideas:['Sample at more than twice the highest frequency (Nyquist)','Under-sampling folds a tone to an alias |f − k·fₛ|','n-bit ADC: 2ⁿ levels; step = range/2ⁿ','Quantisation SNR ≈ 6.02n + 1.76 dB','Bit rate = fₛ × n'],
 ctr:[{id:'f',l:'Signal f',mn:100,mx:6000,st:50,v:1000,f:v=>eng(v,'Hz')},{id:'fs',l:'Sample rate',mn:500,mx:20000,st:100,v:8000,f:v=>eng(v,'Hz')},{id:'n',l:'ADC bits',mn:1,mx:8,st:1,v:3,f:v=>v+' bits'}],
 sim(v){const Tw=2/v.f,q=2/2**v.n,Q=x=>Math.max(-1,Math.min(1-q,Math.floor(x/q)*q))+q/2,an=[],st=[],ds=[];for(let k=0;k<=300;k++){const t=k/300*Tw;an.push([t*1e3,Math.sin(2*PI*v.f*t)])}
  for(let k=0;k*1/v.fs<=Tw;k++){const t=k/v.fs,y=Q(Math.sin(2*PI*v.f*t));ds.push([t*1e3,y,'mkd',4]);st.push([t*1e3,y],[Math.min(Tw,(k+1)/v.fs)*1e3,y])}
  const al=Math.abs(v.f-v.fs*Math.round(v.f/v.fs));
  return{ck:plot([{c:'s3',p:an},{c:'s2',p:st}],{xr:[0,Tw*1e3],yr:[-1.2,1.2],xl:'t (ms)',dots:ds})+legend([['--mu','analogue'],['--cu','sampled + quantised']]),
  plot:'<h3>Is it sampled fast enough?</h3>'+hbars([['Signal',v.f,Math.max(v.fs,2*v.f),eng(v.f,'Hz'),'--sig'],['Nyquist limit fₛ/2',v.fs/2,Math.max(v.fs,2*v.f),eng(v.fs/2,'Hz'),v.fs>2*v.f?'--ok':'--bad']]),
  rd:[['Nyquist rate',eng(2*v.f,'Hz')],['Appears as',eng(al,'Hz')],['Levels',2**v.n],['Step (±1 V)',eng(q,'V')],['SQNR',r3(6.02*v.n+1.76)+' dB'],['Bit rate',eng(v.fs*v.n,'b/s')]],note:v.fs>2*v.f?'Sampled above twice the signal frequency: the tone can be rebuilt.':'Aliasing! The samples trace a slower, false tone.'}},
 q:[
 ()=>{const f=pick([3.4,4,15,20]);return{t:`A signal contains frequencies up to ${f} kHz. What is the minimum (Nyquist) sampling rate?`,a:2*f,u:'kHz',h:'fₛ > 2 f_max',s:`2 × ${f} = <b>${2*f} kHz</b>`}},
 ()=>{const n=pick([8,10,12]),V=pick([3.3,5]),s=V/2**n;return{t:`A ${n}-bit ADC spans 0 to ${V} V. What is one step (1 LSB)?`,a:s*1e3,u:'mV',h:'Step = range / 2ⁿ',s:`${V} / ${2**n} = <b>${eng(s,'V')}</b>`}},
 ()=>{const fs=pick([8,44.1,48]),n=pick([8,16]);return{t:`Audio is sampled at ${fs} kHz with ${n} bits per sample (mono). What is the bit rate?`,a:fs*n,u:'kb/s',h:'Bit rate = fₛ × n',s:`${fs} × ${n} = <b>${r3(fs*n)} kb/s</b>`}},
 ()=>{const n=pick([8,12,16]);return{t:`What is the ideal quantisation SNR of a ${n}-bit converter?`,a:6.02*n+1.76,u:'dB',h:'SQNR ≈ 6.02n + 1.76 dB',s:`<b>${r3(6.02*n+1.76)} dB</b>`}},
 ()=>{const fs=pick([8,10]),f=pick([6,7,9,12]),al=Math.abs(f-fs*Math.round(f/fs));return{t:`A ${f} kHz tone is sampled at ${fs} kHz. At what frequency does it appear after sampling?`,a:al,u:'kHz',h:'Alias = |f − k fₛ| for the nearest whole k.',s:`|${f} − ${fs*Math.round(f/fs)}| = <b>${al} kHz</b>`}},
 ()=>mc('Why is digital transmission preferred over analogue for long links?','Regenerators can restore clean bits, so noise does not build up',['Digital signals need less bandwidth in every case','Digital signals have no noise at all','Analogue cannot be amplified'],'What happens to noise at each repeater?','An analogue repeater amplifies the noise along with the signal; a digital one decides 0 or 1 and sends a fresh, clean pulse.')
 ]},
{n:'Modulation',k:'Bits and symbols, line codes, RF modulation, BPSK and QPSK',ic:'A',
 ideas:['A symbol carries k = log₂M bits','Symbol (baud) rate = bit rate / k','BPSK: two phases 180° apart, 1 bit/symbol','QPSK: four phases 90° apart, 2 bits/symbol','More points → more bits per symbol but closer together, so less noise margin'],
 ctr:[{id:'M',l:'Scheme',sel:[['2','BPSK'],['4','QPSK'],['8','8-PSK'],['16','16-QAM']],v:'4'},{id:'s',l:'Noise',mn:0,mx:.5,st:.01,v:.1,f:v=>v.toFixed(2)},{id:'Rb',l:'Bit rate',mn:1,mx:100,st:1,v:10,f:v=>v+' kb/s'}],
 sim(v){const M=+v.M,k=Math.log2(M);let pts=[];if(M==16){for(const a of[-3,-1,1,3])for(const b of[-3,-1,1,3])pts.push([a/3,b/3])}else for(let i=0;i<M;i++){const a=2*PI*i/M+(M==4?PI/4:0);pts.push([Math.cos(a),Math.sin(a)])}
  seed=7;const ds=[];for(let i=0;i<240;i++){const p=pts[i%M];ds.push([p[0]+gauss()*v.s,p[1]+gauss()*v.s,'nz',2])}for(const p of pts)ds.push([p[0],p[1],'mkd',5]);
  const dmin=Math.min(...pts.flatMap((a,i)=>pts.slice(i+1).map(b=>Math.hypot(a[0]-b[0],a[1]-b[1]))));
  const bits=[1,0,1,1,0,0,1,0],sp=[],cr=[];bits.forEach((b,i)=>{sp.push([i,b?1:-1],[i+1,b?1:-1]);for(let j=0;j<=20;j++){const t=i+j/20;cr.push([t,(b?1:-1)*Math.sin(2*PI*2*t)*.8-2.6])}});
  return{ck:plot([{c:'s1',p:sp},{c:'s2',p:cr}],{xr:[0,8],yr:[-3.6,1.4],yt:[[1,'1'],[-1,'0'],[-2.6,'BPSK']],xl:'bit',h:170}),
  plot:'<h3>Constellation with noise</h3>'+plot([],{xr:[-1.5,1.5],yr:[-1.5,1.5],xl:'I',yl:'Q',dots:ds,h:240}),
  rd:[['Bits / symbol',k],['Symbol rate',r3(v.Rb/k)+' kBd'],['Closest points',r3(dmin)],['Noise / gap',r3(v.s/dmin)]],note:'Turn up the noise on 16-QAM and the clouds overlap long before BPSK’s do. That is the price of more bits per symbol.'}},
 q:[
 ()=>{const M=pick([2,4,8,16,64]);return{t:`How many bits does each symbol carry in a ${M}-point constellation?`,a:Math.log2(M),u:'bits',h:'k = log₂M',s:`log₂${M} = <b>${Math.log2(M)}</b>`}},
 ()=>{const M=pick([2,4,16]),R=pick([10,100,1000]),k=Math.log2(M);return{t:`A ${R} kb/s stream is sent with ${M==2?'BPSK':M==4?'QPSK':'16-QAM'}. What is the symbol rate?`,a:R/k,u:'kBd',h:'Symbol rate = bit rate / log₂M',s:`${R} / ${k} = <b>${r3(R/k)} kBd</b>`}},
 ()=>{const M=pick([4,16,64]),S=pick([1,2,5]);return{t:`A link runs at ${S} MBd using a ${M}-point scheme. What is the bit rate?`,a:S*Math.log2(M),u:'Mb/s',h:'Bit rate = symbol rate × log₂M',s:`${S} × ${Math.log2(M)} = <b>${S*Math.log2(M)} Mb/s</b>`}},
 ()=>mc('In QPSK, the four symbols differ by:','phase, in steps of 90°',['amplitude only','frequency, in four tones','phase, in steps of 180°'],'Q is for quadrature.','QPSK uses four carrier phases 90° apart, two bits per symbol.'),
 ()=>mc('Why is modulation onto an RF carrier needed for radio?','Antennas must be comparable to λ, so low frequencies would need huge antennas',['Baseband signals cannot carry bits','It removes all noise','It reduces the bit rate'],'Think back to wavelength and antenna size.','Radiating efficiently needs an antenna near λ/4; a carrier moves the signal to a frequency where that is practical, and lets many users share the spectrum.')
 ]},
{n:'Coding & compression',k:'Parity, repetition codes, error detection and correction, compression',ic:'M',
 ideas:['Even parity adds a bit so the total number of 1s is even; detects any single error','Repetition code (n copies, majority vote) corrects up to (n−1)/2 errors','Code rate = data bits / sent bits','Hamming distance = number of positions where two codewords differ','Compression removes redundancy: ratio = original size / compressed size'],
 ctr:[{id:'p',l:'Bit error prob.',mn:0,mx:.3,st:.005,v:.05,f:v=>v.toFixed(3)},{id:'n',l:'Repetition',sel:[['1','None (n = 1)'],['3','n = 3'],['5','n = 5'],['7','n = 7']],v:'3'}],
 sim(v){const n=+v.n,cur=[1,3,5,7].map(m=>({c:m==n?'s2':'s3',p:Array.from({length:61},(_,k)=>[k*.005,repErr(m,k*.005)])}));const pe=repErr(n,v.p);
  seed=Math.round(v.p*1000)+n;const data=[1,0,1,1],rx=data.map(b=>Array.from({length:n},()=>srand()<v.p?1-b:b)),dec=rx.map(g=>g.reduce((a,b)=>a+b,0)>n/2?1:0);
  return{ck:html(`<table class=tt><tr><th>sent</th><th>received copies</th><th>decoded</th></tr>${data.map((b,i)=>`<tr><td>${b}</td><td>${rx[i].join(' ')}</td><td style="color:var(${dec[i]==b?'--ok':'--bad'})">${dec[i]}</td></tr>`).join('')}</table>`),
  plot:'<h3>Decoded error probability</h3>'+plot(cur,{xr:[0,.3],yr:[0,.3],xl:'channel p',yl:'P(error)',mk:[[v.p,pe]]}),
  rd:[['Decoded P(error)',r3(pe)],['Code rate',r3(1/n)],['Improvement',pe>0?r3(v.p/pe)+'×':'—']],note:'Repetition buys reliability with bandwidth: n = 3 triples the bits sent. Real codes (Hamming, LDPC) do far better per bit.'}},
 q:[
 ()=>{const b=Array.from({length:7},()=>rint(0,1)),ones=b.reduce((a,c)=>a+c,0);return{t:`What even-parity bit should be appended to <b>${b.join('')}</b>?`,a:ones%2,u:'(0 or 1)',h:'Count the 1s; make the total even.',s:`${ones} ones → parity bit <b>${ones%2}</b>`}},
 ()=>{const p=pick([.01,.05,.1]),e=3*p*p*(1-p)+p**3;return{t:`Each bit flips with probability ${p}. With a 3× repetition code and majority vote, what is the probability a data bit is decoded wrongly?`,a:e,u:'',h:'Wrong if 2 or 3 copies flip: 3p²(1−p) + p³',s:`<b>${r3(e)}</b> (vs ${p} uncoded)`}},
 ()=>{const a=Array.from({length:8},()=>rint(0,1)),b=a.map(x=>Math.random()<.35?1-x:x),d=a.reduce((s,x,i)=>s+(x!=b[i]),0);return{t:`What is the Hamming distance between ${a.join('')} and ${b.join('')}?`,a:d,u:'',h:'Count positions that differ.',s:`<b>${d}</b>`}},
 ()=>{const k=pick([4,7,11]),r=pick([3,4]);return{t:`A block code sends ${k} data bits plus ${r} check bits. What is the code rate?`,a:k/(k+r),u:'',h:'Rate = k/n',s:`${k}/${k+r} = <b>${r3(k/(k+r))}</b>`}},
 ()=>{const o=pick([10,24,50]),c=pick([2,4,5]);return{t:`A ${o} MB file compresses to ${r3(o/c)} MB. What is the compression ratio?`,a:c,u:':1',h:'Ratio = original / compressed',s:`<b>${c} : 1</b>`}},
 ()=>{const r=pick(['110','101','011','001','100','010']),d=[...r].filter(x=>x=='1').length>=2?1:0;return mc(`A 3× repetition code receives <b>${r}</b>. What is decoded?`,String(d),[String(1-d),'error detected only','cannot decide'],'Majority vote.',`Two or more 1s → 1; otherwise 0. Decoded: <b>${d}</b>`)}
 ]}
]});
