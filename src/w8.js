const PYS={sum:['total = 0\nfor i in range(1, N + 1):\n    total += i',N=>{let t=0;const r=[];for(let i=1;i<=N;i++){t+=i;r.push([i,t])}return[t,r]}],sq:['squares = [i**2 for i in range(N)]\ntotal = sum(squares)',N=>{let t=0;const r=[];for(let i=0;i<N;i++){t+=i*i;r.push([i,t])}return[t,r]}],ev:['evens = [i for i in range(N) if i % 2 == 0]\ntotal = len(evens)',N=>{let t=0;const r=[];for(let i=0;i<N;i++){if(i%2==0)t++;r.push([i,t])}return[t,r]}],fac:['total = 1\nfor i in range(2, N + 1):\n    total *= i',N=>{let t=1;const r=[];for(let i=2;i<=N;i++){t*=i;r.push([i,t])}return[t,r]}]};
const KEYS=[15,22,37,41,8,29,50,63,12,77,34,91];
const GN=['A','B','C','D','E','F'],GP=[[50,40],[160,25],[280,45],[60,150],[170,120],[290,155]],GE=[[0,1,4],[0,3,2],[1,2,5],[1,4,1],[3,4,3],[2,5,2],[4,5,6],[1,3,6],[2,4,4]];
function dijk(s){const n=6,d=Array(n).fill(Infinity),p=Array(n).fill(-1),done=Array(n).fill(false);d[s]=0;for(let it=0;it<n;it++){let u=-1;for(let i=0;i<n;i++)if(!done[i]&&(u<0||d[i]<d[u]))u=i;done[u]=true;for(const[a,b,w]of GE){const v=a==u?b:b==u?a:-1;if(v>=0&&d[u]+w<d[v]){d[v]=d[u]+w;p[v]=u}}}return[d,p]}
function bfs(s){const adj=GN.map((_,i)=>GE.filter(e=>e[0]==i||e[1]==i).map(e=>e[0]==i?e[1]:e[0]).sort((a,b)=>a-b)),seen=[s],q=[s];while(q.length){const u=q.shift();for(const v of adj[u])if(!seen.includes(v)){seen.push(v);q.push(v)}}return seen.map(i=>GN[i]).join(' → ')}
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,median=a=>{const b=[...a].sort((x,y)=>x-y),m=b.length>>1;return b.length%2?b[m]:(b[m-1]+b[m])/2},pstd=a=>{const m=mean(a);return Math.sqrt(mean(a.map(x=>(x-m)**2)))};
function bubble(a,k){a=[...a];let c=0;for(let p=0;p<k;p++)for(let i=0;i<a.length-1-p;i++){c++;if(a[i]>a[i+1])[a[i],a[i+1]]=[a[i+1],a[i]]}return[a,c]}
function insertion(a,k){a=[...a];let c=0;for(let i=1;i<=Math.min(k,a.length-1);i++){let j=i;while(j>0){c++;if(a[j-1]>a[j]){[a[j-1],a[j]]=[a[j],a[j-1]];j--}else break}}return[a,c]}
const bars=(a,hi)=>`<div class=sortbars>${a.map((v,i)=>`<div><b style="height:${v/Math.max(...a)*100}%;background:var(${hi&&hi(i)?'--ink':'--mu'})"></b><span>${v}</span></div>`).join('')}</div>`;
WORLDS.push({id:'ai',n:'Computational Foundations of AI',code:'ELEC1301',cr:20,ic:'M',k:'Python, data analysis, algorithms, data structures, sorting, graphs, time series on MCUs',lv:[
{n:'Python fundamentals',k:'Software design basics, variables, lists, loops, functions in Python',ic:'M',
 ideas:['Python lists start at index 0; x[-1] is the last element','range(a, b, s) runs a, a+s, … stopping before b','// is whole-number division, % is the remainder, ** is power','for loops repeat; if/elif/else decides; def makes a function','Indentation (spaces) marks which lines belong inside a loop or function'],
 ctr:[{id:'p',l:'Program',sel:[['sum','Sum 1..N'],['sq','Sum of squares'],['ev','Count evens'],['fac','Factorial']],v:'sum'},{id:'N',l:'N',mn:1,mx:10,st:1,v:5,f:v=>v}],
 sim(v){const[c,f]=PYS[v.p],[t,rows]=f(v.N);return{ck:code('N = '+v.N+'\n'+c+'\nprint(total)   # '+t)+html(`<table class=tt><tr><th>i</th><th>total after</th></tr>${rows.slice(0,10).map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>`),
  plot:'<h3>Python counts from 0</h3>'+html(`<div class=bits>${['a','b','c','d','e'].map((x,i)=>`<i>${x}</i>`).join('')}</div><div class=bits>${[0,1,2,3,4].map(i=>`<i style="border:0;font-size:12px">${i}</i>`).join('')}</div><p class=sub>x = ['a','b','c','d','e'] → x[0] is 'a', x[4] (or x[-1]) is 'e'. range(${v.N}) gives 0 to ${v.N-1}.</p>`),
  rd:[['Output',t],['Loop passes',rows.length]],note:'MATLAB starts at 1, Python at 0. Mixing them up is the most common first-year bug.'}},
 q:[
 ()=>{const x=shuf([3,8,1,9,4,7,2]).slice(0,6),i=rint(0,5);return{t:'What is printed?'+code(`x = [${x.join(', ')}]\nprint(x[${i}])`),a:x[i],u:'',h:'Python counts from 0.',s:`x[${i}] = <b>${x[i]}</b>`}},
 ()=>{const x=shuf([5,12,7,3,9,6]);return{t:'What is printed?'+code(`x = [${x.join(', ')}]\nprint(x[-2])`),a:x[x.length-2],u:'',h:'Negative indexes count from the end: −1 is last.',s:`<b>${x[x.length-2]}</b>`}},
 ()=>{const a=rint(0,3),b=a+rint(6,15),s=pick([1,2,3]);return{t:`How many numbers does range(${a}, ${b}, ${s}) produce?`,a:Math.ceil((b-a)/s),u:'',h:'It starts at a and stops before b.',s:`<b>${Math.ceil((b-a)/s)}</b>: ${Array.from({length:Math.ceil((b-a)/s)},(_,k)=>a+k*s).join(', ')}`}},
 ()=>{const n=rint(4,10);return{t:'What is printed?'+code(`total = 0\nfor i in range(${n}):\n    total += i\nprint(total)`),a:n*(n-1)/2,u:'',h:`range(${n}) is 0 to ${n-1}.`,s:`0 + 1 + … + ${n-1} = <b>${n*(n-1)/2}</b>`}},
 ()=>{const a=rint(11,50),b=rint(3,9);return{t:`What is ${a} // ${b} in Python?`,a:Math.floor(a/b),u:'',h:'// keeps the whole-number part.',s:`<b>${Math.floor(a/b)}</b> (remainder ${a%b})`}},
 ()=>mc('x = [10, 20, 30]. What does x[3] do in Python?','Raises an IndexError',['Returns 30','Returns 10','Returns None'],'Valid indexes are 0, 1, 2.','There are three elements at indexes 0–2, so x[3] is out of range: <b>IndexError</b>.')
 ]},
{n:'Data analysis with Python',k:'Mean, median, spread, outliers; lists and NumPy-style calculations',ic:'A',
 ideas:['Mean = sum / count','Median = middle value after sorting (average the two middles if the count is even)','Standard deviation measures spread: √(mean of (x − mean)²) (population form)','The median resists outliers; the mean does not','Range = max − min'],
 ctr:[{id:'n',l:'Data points',mn:5,mx:50,st:1,v:20,f:v=>v},{id:'s',l:'Noise',mn:0,mx:5,st:.1,v:2,f:v=>v.toFixed(1)},{id:'o',l:'Outlier',sel:[['0','None'],['1','Add one big value']],v:'0'}],
 sim(v){seed=11;const d=Array.from({length:v.n},()=>+(20+gauss()*v.s).toFixed(1));if(v.o=='1')d[0]=80;const m=mean(d),md=median(d),sd=pstd(d),hi=Math.max(...d,30);
  return{ck:plot([],{xr:[0,v.n+1],yr:[0,hi*1.1],xl:'sample',yl:'value',dots:d.map((y,i)=>[i+1,y,'mkd',4]),hl:[[m,'mean '+r3(m)],[md,'median '+r3(md)]]}),
  plot:'<h3>In Python</h3>'+code(`import numpy as np\ndata = np.array([${d.slice(0,6).join(', ')}${v.n>6?', ...':''}])\nprint(data.mean())      # ${r3(m)}\nprint(np.median(data))  # ${r3(md)}\nprint(data.std())       # ${r3(sd)}`),
  rd:[['Mean',r3(m)],['Median',r3(md)],['Std dev',r3(sd)],['Range',r3(Math.max(...d)-Math.min(...d))]],note:'Add the outlier: the mean jumps, the median barely moves. Use the median when data has spikes.'}},
 q:[
 ()=>{const d=Array.from({length:5},()=>rint(1,20));return{t:`Find the mean of [${d.join(', ')}].`,a:mean(d),u:'',h:'Add them up, divide by how many.',s:`${d.reduce((a,b)=>a+b,0)} / 5 = <b>${r3(mean(d))}</b>`}},
 ()=>{const n=pick([5,6]),d=Array.from({length:n},()=>rint(1,30));return{t:`Find the median of [${d.join(', ')}].`,a:median(d),u:'',h:'Sort first. Even count: average the two middle values.',s:`sorted: ${[...d].sort((a,b)=>a-b).join(', ')} → <b>${median(d)}</b>`}},
 ()=>{const m=rint(3,8),k=pick([1,2,3]),d=[m-k,m,m+k,m];return{t:`Find the population standard deviation of [${d.join(', ')}].`,a:pstd(d),u:'',h:'Mean, then the average of squared differences, then √.',s:`mean ${m}; squared differences ${d.map(x=>(x-m)**2).join(', ')} → average ${mean(d.map(x=>(x-m)**2))} → <b>${r3(pstd(d))}</b>`}},
 ()=>{const d=Array.from({length:6},()=>rint(1,40));return{t:`What is the range of [${d.join(', ')}]?`,a:Math.max(...d)-Math.min(...d),u:'',h:'max − min',s:`<b>${Math.max(...d)-Math.min(...d)}</b>`}},
 ()=>mc('A sensor log has one huge glitch value. Which summary is least affected?','The median',['The mean','The maximum','The range'],'Which one only cares about the middle?','Sorting puts the glitch at the end; the middle value hardly changes.')
 ]},
{n:'Algorithms & complexity',k:'Fundamentals of algorithms, searching, Big-O performance analysis',ic:'A',
 ideas:['Big-O describes how work grows with input size n','Linear search: up to n checks → O(n)','Binary search (sorted data): halve each time → at most ⌊log₂n⌋ + 1 checks','Two nested loops over n → O(n²); doubling n makes it 4× slower','Performance also includes memory and energy, important on MCUs'],
 ctr:[{id:'n',l:'Input size n',mn:10,mx:1000,st:10,v:100,f:v=>v}],
 sim(v){const F=[['log₂n',n=>Math.log2(n),'s3'],['n',n=>n,'s1'],['n log₂n',n=>n*Math.log2(n),'s2'],['n²',n=>n*n,'s2']];const L=x=>Math.log10(Math.max(1,x));
  return{ck:plot(F.map(([_,f,c])=>({c,p:Array.from({length:60},(_,k)=>{const n=10+k*990/59;return[n,L(f(n))]})})),{xr:[10,1000],yr:[0,6],yt:[0,2,4,6].map(k=>[k,'10^'+k]),xl:'n',yl:'steps',mk:F.map(([l,f])=>[v.n,L(f(v.n))])}),
  plot:'<h3>Steps at n = '+v.n+'</h3>'+hbars(F.map(([l,f])=>[l,L(f(v.n)),6,Math.round(f(v.n)).toLocaleString(),'--ink'])),
  rd:[['Binary search',Math.floor(Math.log2(v.n))+1+' checks'],['Linear search',v.n+' checks'],['n²',(v.n*v.n).toLocaleString()]],note:'At n = 1000, binary search needs 10 checks; linear search up to 1000; an n² algorithm a million steps.'}},
 q:[
 ()=>{const n=pick([100,1000,1e6,64,500]);return{t:`Worst case: how many comparisons does binary search need on ${n.toLocaleString()} sorted items?`,a:Math.floor(Math.log2(n))+1,u:'',h:'⌊log₂n⌋ + 1',s:`log₂${n} ≈ ${r3(Math.log2(n))} → <b>${Math.floor(Math.log2(n))+1}</b>`}},
 ()=>{const t=pick([1,2,5]),k=pick([2,3,10]);return{t:`An O(n²) algorithm takes ${t} s for n = 1000. Roughly how long for n = ${1000*k}?`,a:t*k*k,u:'s',h:'Time ∝ n²: multiply by k².',s:`${t} × ${k}² = <b>${t*k*k} s</b>`}},
 ()=>{const n=rint(5,20),m=rint(3,12);return{t:'How many times does the print run?'+code(`for i in range(${n}):\n    for j in range(${m}):\n        print(i, j)`),a:n*m,u:'',h:'Inner loop runs fully for every outer pass.',s:`${n} × ${m} = <b>${n*m}</b>`}},
 ()=>mc('What is the Big-O of checking every pair in a list of n items?','O(n²)',['O(n)','O(log n)','O(n log n)'],'About n×n/2 pairs.','n(n−1)/2 pairs grows like n² → <b>O(n²)</b>.'),
 ()=>mc('Binary search needs the data to be:','sorted',['stored in a dictionary','all unique','in a linked list'],'It throws away half by comparing with the middle.','Only on sorted data can one comparison rule out half the items.')
 ]},
{n:'Data structures',k:'Lists, stacks, queues, dictionaries and hash tables',ic:'M',
 ideas:['Stack: last in, first out (push / pop)','Queue: first in, first out (enqueue / dequeue)','Hash table: index = hash(key) mod table size; average O(1) lookup','Collision: two keys land on the same slot; linear probing tries the next slot','Load factor = items / slots; keep it below about 0.7'],
 ctr:[{id:'m',l:'Table size',sel:[['7','7'],['10','10'],['11','11'],['13','13']],v:'11'},{id:'k',l:'Keys inserted',mn:1,mx:10,st:1,v:6,f:v=>v}],
 sim(v){const m=+v.m,T=Array(m).fill(null);let col=0;for(const key of KEYS.slice(0,Math.min(v.k,m))){let h=key%m;while(T[h]!==null){col++;h=(h+1)%m}T[h]=key}
  return{ck:html(`<div class=bits>${T.map((x,i)=>`<i style="width:44px;flex-direction:column;height:52px;display:flex;justify-content:center;background:${x!==null?'var(--pcb)':'none'}"><small style="font-size:10px;color:var(--mu)">${i}</small>${x??''}</i>`).join('')}</div><p class=sub>Keys: ${KEYS.slice(0,v.k).join(', ')}; slot = key % ${m}; on a clash, try the next slot.</p>`),
  plot:'<h3>How full is it?</h3>'+hbars([['Load factor',v.k/m,1,r3(Math.min(v.k,m)/m),v.k/m>.7?'--bad':'--ok'],['Collisions',col,10,String(col),'--ink']]),
  rd:[['Load factor',r3(Math.min(v.k,m)/m)],['Collisions',col]],note:'Prime table sizes (7, 11, 13) spread keys more evenly than 10.'}},
 q:[
 ()=>{const k=rint(10,99),m=pick([7,10,11,13]);return{t:`A hash table of size ${m} uses slot = key % ${m}. Which slot does key ${k} go to?`,a:k%m,u:'',h:'Remainder after dividing by the table size.',s:`${k} = ${Math.floor(k/m)}×${m} + ${k%m} → <b>${k%m}</b>`}},
 ()=>{const p=shuf(['A','B','C','D']),pops=rint(1,2);const st=[...p];for(let i=0;i<pops;i++)st.pop();const ok=st[st.length-1];return mc(`Push ${p.join(', ')} onto an empty stack, then pop ${pops} time${pops>1?'s':''}. What is now on top?`,ok,p.filter(x=>x!=ok).slice(0,3),'Last in, first out.',`Removed ${p.slice(-pops).reverse().join(', ')} → top is <b>${ok}</b>`)},
 ()=>{const p=shuf(['A','B','C','D']);return mc(`Enqueue ${p.join(', ')} into an empty queue. Which leaves first?`,p[0],p.slice(1),'First in, first out.',`<b>${p[0]}</b>`)},
 ()=>{const n=pick([30,70,140]),m=pick([100,200]);return{t:`A hash table has ${m} slots holding ${n} items. What is the load factor?`,a:n/m,u:'',h:'items / slots',s:`<b>${r3(n/m)}</b>`}},
 ()=>mc('Which Python type gives fast lookup by key?','dict',['list','tuple','str'],'Think hash table.','A <b>dict</b> is a hash table: average O(1) lookup by key.')
 ]},
{n:'Sorting & hashing',k:'Bubble, insertion and merge sort; comparisons; hashing in practice',ic:'A',
 ideas:['Bubble sort: swap neighbours; after each pass the largest unsorted item reaches the end','Bubble/insertion sort: up to n(n−1)/2 comparisons → O(n²)','Merge sort: split in halves, sort, merge → O(n log n), log₂n levels','Python’s sorted() uses Timsort: O(n log n)','Hashing maps data to a fixed-size value, used for fast lookup and checking'],
 ctr:[{id:'a',l:'Algorithm',sel:[['b','Bubble sort'],['i','Insertion sort']],v:'b'},{id:'k',l:'Passes',mn:0,mx:7,st:1,v:1,f:v=>v}],
 sim(v){const A=[29,10,14,37,13,5,41,22],[r,c]=v.a=='b'?bubble(A,v.k):insertion(A,v.k);
  return{ck:bars(r,i=>v.a=='b'?i>=A.length-v.k:i<=v.k),plot:'<h3>Start</h3>'+bars(A),rd:[['After pass '+v.k,r.join(', ')],['Comparisons',c],['Worst case total',A.length*(A.length-1)/2]],note:v.a=='b'?'Dark bars are already in their final place at the end.':'Dark bars on the left form a sorted section that grows each pass.'}},
 q:[
 ()=>{const a=shuf([3,9,1,7,5,8,2]).slice(0,5),[r]=bubble(a,1);return{t:`After one pass of bubble sort (ascending) on [${a.join(', ')}], what is the first element?`,a:r[0],u:'',h:'Walk left to right, swapping neighbours that are out of order.',s:`→ [${r.join(', ')}] → <b>${r[0]}</b>`}},
 ()=>{const n=pick([5,8,10,20]);return{t:`Worst case: how many comparisons does bubble sort make on ${n} items?`,a:n*(n-1)/2,u:'',h:'n(n−1)/2',s:`<b>${n*(n-1)/2}</b>`}},
 ()=>{const n=pick([8,16,32,64,1024]);return{t:`How many levels of splitting does merge sort use on ${n} items?`,a:Math.log2(n),u:'',h:'log₂n',s:`<b>${Math.log2(n)}</b>`}},
 ()=>mc('Which algorithm is O(n log n) in the worst case?','Merge sort',['Bubble sort','Insertion sort','Linear search'],'Divide and conquer.','<b>Merge sort</b> always splits in half and merges in linear time per level.'),
 ()=>{const a=shuf([4,1,3,2,6,5]).slice(0,5);const big=Math.max(...a);return{t:`After the first pass of bubble sort on [${a.join(', ')}], what is the last element?`,a:big,u:'',h:'The largest value bubbles to the end.',s:`<b>${big}</b>`}}
 ]},
{n:'Graphs & optimisation',k:'Graphs, BFS/DFS, shortest paths (Dijkstra), optimisation',ic:'I',
 ideas:['A graph has nodes (vertices) and edges; edges may have weights','Degree = number of edges at a node; Σ degrees = 2 × edges','BFS visits neighbours level by level (uses a queue); DFS goes deep first (uses a stack)','Dijkstra finds shortest paths when all weights are non-negative','A complete graph on n nodes has n(n−1)/2 edges'],
 ctr:[{id:'s',l:'Start',sel:GN.map((x,i)=>[String(i),x]),v:'0'},{id:'t',l:'Destination',sel:GN.map((x,i)=>[String(i),x]),v:'5'}],
 sim(v){const s=+v.s,t=+v.t,[d,p]=dijk(s),path=[];for(let u=t;u>=0;u=p[u])path.unshift(u);const onP=(a,b)=>path.some((x,i)=>i&&((path[i-1]==a&&x==b)||(path[i-1]==b&&x==a)));
  let o='';for(const[a,b,w]of GE){const[x1,y1]=GP[a],[x2,y2]=GP[b];o+=`<line x1=${x1} y1=${y1} x2=${x2} y2=${y2} stroke="var(${onP(a,b)?'--ink':'--ln'})" stroke-width=${onP(a,b)?4:2} /><text x=${(x1+x2)/2+4} y=${(y1+y2)/2-4} class=tk>${w}</text>`}
  GP.forEach(([x,y],i)=>o+=`<circle cx=${x} cy=${y} r=15 fill="var(${i==s||i==t?'--ink':'--card'})" stroke="var(--ink)" stroke-width=2 /><text x=${x} y=${y+5} text-anchor=middle style="fill:var(${i==s||i==t?'--bg':'--ink'})">${GN[i]}</text>`);
  return{ck:svg(o),plot:'<h3>Shortest distance from '+GN[s]+'</h3>'+hbars(d.map((x,i)=>[GN[i],x,Math.max(...d),String(x),i==t?'--ink':'--mu'])),
  rd:[['Shortest path',path.map(i=>GN[i]).join(' → ')],['Distance',d[t]],['BFS order from '+GN[s],bfs(s)]],note:'Dijkstra always settles the closest unvisited node next. The dark line is the cheapest route, not the one with fewest edges.'}},
 q:[
 ()=>{const n=pick([4,5,6,10]);return{t:`How many edges does a complete graph on ${n} nodes have?`,a:n*(n-1)/2,u:'',h:'n(n−1)/2',s:`<b>${n*(n-1)/2}</b>`}},
 ()=>{const e=pick([5,7,9,12]);return{t:`A graph has ${e} edges. What is the sum of all node degrees?`,a:2*e,u:'',h:'Each edge adds 1 to two nodes.',s:`<b>${2*e}</b>`}},
 ()=>{const ab=rint(1,9),bc=rint(1,9),ac=rint(2,18);return{t:`Edges: A–B = ${ab}, B–C = ${bc}, A–C = ${ac}. What is the shortest distance from A to C?`,a:Math.min(ac,ab+bc),u:'',h:'Compare the direct edge with going via B.',s:`direct ${ac}, via B ${ab+bc} → <b>${Math.min(ac,ab+bc)}</b>`}},
 ()=>mc('Which data structure does breadth-first search use?','A queue',['A stack','A hash table','A heap only'],'Level by level, oldest first.','BFS takes the earliest-discovered node next: a <b>queue</b>.'),
 ()=>mc('Dijkstra’s algorithm can fail when:','some edge weights are negative',['the graph has cycles','the graph is undirected','there are more than 10 nodes'],'It assumes a settled node never gets cheaper.','A negative edge could make an already-settled node cheaper later.')
 ]},
{n:'Time series on MCUs',k:'Sampling, buffers, moving-average filtering, memory and energy on microcontrollers',ic:'M',
 ideas:['A time series is samples taken at a fixed interval Δt = 1/fₛ','Moving average of N samples smooths noise (a simple low-pass filter)','Its delay is about (N − 1)/2 samples','Buffer memory = N × bytes per sample','Energy = power × time; sleeping between samples saves energy'],
 ctr:[{id:'N',l:'Window N',mn:1,mx:20,st:1,v:5,f:v=>v},{id:'s',l:'Noise',mn:0,mx:1,st:.05,v:.4,f:v=>v.toFixed(2)}],
 sim(v){seed=21;const n=100,x=Array.from({length:n},(_,i)=>Math.sin(2*PI*i/50)+gauss()*v.s),y=x.map((_,i)=>{const a=x.slice(Math.max(0,i-v.N+1),i+1);return mean(a)});
  return{ck:plot([{c:'s3',p:x.map((q,i)=>[i,q])},{c:'s1',p:y.map((q,i)=>[i,q])}],{xr:[0,n],yr:[-2.5,2.5],xl:'sample'})+legend([['--mu','raw samples'],['--ink','moving average']]),
  plot:'<h3>On the microcontroller</h3>'+code(`buf = [0] * ${v.N}       # ring buffer\ni = 0\ndef new_sample(s):\n    global i\n    buf[i] = s\n    i = (i + 1) % ${v.N}\n    return sum(buf) / ${v.N}`),
  rd:[['Delay',r3((v.N-1)/2)+' samples'],['Buffer (int16)',v.N*2+' bytes'],['Noise left',r3(pstd(y.map((q,i)=>q-Math.sin(2*PI*i/50)).slice(v.N)))]],note:'A bigger window removes more noise but adds delay and blunts fast changes.'}},
 q:[
 ()=>{const d=Array.from({length:6},()=>rint(10,30)),N=pick([3,4]);return{t:`Samples: ${d.join(', ')}. What is the ${N}-point moving average at the last sample?`,a:mean(d.slice(-N)),u:'',h:`Average the last ${N} values.`,s:`(${d.slice(-N).join(' + ')})/${N} = <b>${r3(mean(d.slice(-N)))}</b>`}},
 ()=>{const N=pick([64,256,1000]),b=pick([2,4]);return{t:`A buffer stores ${N} samples of ${b} bytes each. How many bytes of RAM?`,a:N*b,u:'bytes',h:'N × bytes per sample',s:`<b>${N*b}</b>`}},
 ()=>{const P=pick([5,20,50]),t=pick([2,10,60]);return{t:`An MCU draws ${P} mW for ${t} s. How much energy?`,a:P*t,u:'mJ',h:'E = P × t',s:`<b>${P*t} mJ</b>`}},
 ()=>{const fs=pick([100,250,1000]);return{t:`Sampling at ${fs} Hz, what is the time between samples?`,a:1000/fs,u:'ms',h:'Δt = 1/fₛ',s:`<b>${r3(1000/fs)} ms</b>`}},
 ()=>mc('A moving-average filter acts as a:','low-pass filter',['high-pass filter','band-stop filter','amplifier'],'It smooths fast wiggles.','Averaging removes fast changes (noise) and keeps slow trends: <b>low-pass</b>.')
 ]}
]});
const MAT1=WORLDS.find(w=>w.id=='mat');
WORLDS.push({id:'em2',alias:'mat',n:'Engineering Mathematics',code:'ELEC1702',cr:10,ic:'A',k:'Same topics as the first five ELEC1701 levels: logs, calculus, series, vectors, complex numbers',lv:MAT1.lv.slice(0,5)});
