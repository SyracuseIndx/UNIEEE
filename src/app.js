/* ---------- plan & deadlines ---------- */
const WCOL=new Proxy({},{get:()=>'var(--ink)'});
const PLAN=[['mat','2026-12-21','2027-01-10'],['cir','2027-01-11','2027-01-31'],['phy','2027-02-01','2027-02-21'],['dig','2027-02-22','2027-03-07'],['com','2027-03-08','2027-03-21'],['num','2027-03-22','2027-03-31'],['des','2027-04-01','2027-04-11']];
const START='2026-12-20',FINAL='2027-04-18',MOCK='2027-04-12';
const MILES=[['2027-01-13','UCAS equal-consideration deadline (only if Leeds says you must apply as a new student)','admin'],[FINAL,'Year 1 final exam passed (12/15 or better)','final']];
const D=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const addD=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)};
const fmtD=s=>D(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const today=()=>iso(new Date());
function tasks(){const W=Object.fromEntries(WORLDS.map(w=>[w.id,w])),out=[];
 for(const m of MILES)out.push({d:m[0],t:m[1],k:m[2]});
 for(const[id,a,b]of PLAN){const w=W[id];if(!w)continue;const days=(D(b)-D(a))/864e5,span=Math.max(days-7,days*.7),n=w.lv.length;
  w.lv.forEach((l,i)=>out.push({d:addD(a,Math.round((i+1)*span/n)),t:l.n,w:id,i,k:'lvl'}));
  out.push({d:b,t:`${w.n}: module exam (6/10 or better)`,w:id,k:'ex'});
  const r1=addD(b,7)<FINAL?addD(b,7):addD(FINAL,-1),r2=addD(b,21)<FINAL?addD(b,21):addD(FINAL,-1);
  out.push({d:r1,t:`Review: retake the ${w.code} exam`,w:id,k:'rv'});
  if(r2!=r1)out.push({d:r2,t:`Spaced review: retake the ${w.code} exam`,w:id,k:'rv'})}
 return out.sort((x,y)=>x.d<y.d?-1:x.d>y.d?1:0)}
function done(t){if(t.k=='lvl')return(S.stars[t.w+'.'+t.i]||0)>0;if(t.k=='ex')return(S.stars[t.w+'.ex']||0)>=6;if(t.k=='rv')return(S.hist[t.w]||[]).some(h=>h.d>=addD(t.d,-7)&&h.s>=6);if(t.k=='final')return(S.stars.final||0)>=12;return!!S.ticks[t.d+t.t]}

/* ---------- state ---------- */
let S;
const fresh=()=>({xp:0,stars:{},hist:{},ticks:{},notes:{},all:false,view:'home',w:0,lv:0,tab:'notes',sim:{},run:null,ex:{}});
const KEEP=['xp','stars','hist','ticks','notes','all','sim','lastBackup','rate'];
function save(){try{localStorage.setItem('eee1-quest',JSON.stringify(Object.fromEntries(KEEP.map(k=>[k,S[k]]))))}catch(e){}}
const WL=()=>WORLDS[S.w],LVL=()=>WL().lv[S.lv];
function simVals(){const l=LVL(),o={};for(const c of l.ctr)o[c.id]=c.v;return Object.assign(o,S.sim[WL().id+'.'+S.lv]||{})}
const RANKS=[[0,'Breadboard novice'],[200,'Solder apprentice'],[600,'Circuit analyst'],[1200,'Lab demonstrator'],[2200,'Year 2 ready'],[3500,'Chartered engineer']];
function hud(){$('#xpv').textContent=S.xp;let r=RANKS[0],nx=null;for(let i=0;i<RANKS.length;i++)if(S.xp>=RANKS[i][0]){r=RANKS[i];nx=RANKS[i+1]}$('#rank').textContent=r[1];$('#xpb').style.width=(nx?(S.xp-r[0])/(nx[0]-r[0])*100:100)+'%';
 document.querySelectorAll('.nav button').forEach(b=>b.setAttribute('aria-current',(b.dataset.act==S.view||(b.dataset.act=='home'&&['world','lvl'].includes(S.view)))?'page':'false'))}
const starStr=n=>'★'.repeat(n||0)+'☆'.repeat(3-(n||0));
const st=(w,i)=>S.stars[WORLDS[w].id+'.'+i]||0;
const open=(w,i)=>S.all||i==0||st(w,i-1)>0;
const wdone=w=>WORLDS[w].lv.filter((_,i)=>st(w,i)>0).length;
const exOpen=w=>S.all||wdone(w)==WORLDS[w].lv.length;
const finOpen=()=>S.all||WORLDS.every(w=>(S.stars[w.id+'.ex']||0)>=6);
function nextTask(){const t=today();return tasks().find(x=>!done(x)&&x.k!='admin')||null}

const enc=()=>'EEE1:'+btoa(unescape(encodeURIComponent(JSON.stringify(Object.fromEntries(KEEP.map(k=>[k,S[k]]))))));
function dec(c){c=c.trim().replace(/\s+/g,'');if(!c.startsWith('EEE1:'))throw 0;const o=JSON.parse(decodeURIComponent(escape(atob(c.slice(5)))));if(typeof o.xp!='number'||typeof o.stars!='object')throw 0;return o}
const lvCount=o=>Object.entries(o.stars||{}).filter(([k,v])=>/\.\d+$/.test(k)&&v>0).length;
function backupHTML(){const lb=S.lastBackup,days=lb?Math.round((D(today())-D(lb))/864e5):null;
 return `<div class="pane backup" id=backup><h3>Back up your progress</h3><p class=sub>Progress lives only in this browser. Copy the code and keep it somewhere safe (a note, an email to yourself). Paste it on any device to carry on. Last backup: <b>${lb?fmtD(lb)+(days?` (${days} day${days>1?'s':''} ago)`:' (today)'):'never'}</b>.</p>
 <div class=brow><button class=pri data-act=bcopy>Copy progress code</button><span id=bmsg class=sub role=status></span></div>
 <textarea id=bcode readonly aria-label="Your progress code" ${S.showCode?'':'hidden'}>${S.showCode?enc():''}</textarea>
 <h3 style="margin-top:16px">Restore from a code</h3><textarea id=brest placeholder="Paste a code that starts with EEE1:" aria-label="Code to restore"></textarea>
 <div class=brow><button data-act=brest>Check code</button><span id=rmsg class=sub role=status></span></div></div>`}

/* ---------- views ---------- */
function render(){hush();hud();const app=$('#app');
 if(S.view=='home')return homeV(app);
 if(S.view=='plan')return planV(app);
 if(S.view=='world')return worldV(app);
 if(S.view=='run'){app.innerHTML=`<div class=top><button data-act=back>← Back</button><h2>${S.run.title}</h2></div><div id=qa></div>`;return renderQ()}
 lvlV(app)}

function homeV(app){const nt=nextTask(),t=today(),late=tasks().filter(x=>!done(x)&&x.d<t&&x.k!='admin').length;
 app.innerHTML=`<section class=hero><div><h2>Leeds EEE, Year 1</h2><p>Seven worlds, one for each compulsory first-year module. Read the notes, play with the lab, clear the challenge. Your plan covers the whole year in under four months, finishing on 18 April 2027, well before Leeds Term 1 on 27 September.</p></div>
 ${nt?`<div class="pane next" style="--wc:${WCOL[nt.w]||'var(--cu)'}"><small>Next deadline · ${fmtD(nt.d)}${nt.d<t?' · overdue':''}</small><b>${nt.t}</b>${nt.w?`<button class=pri data-act=goto data-w="${nt.w}" data-i="${nt.i??''}" data-k="${nt.k}">Start</button>`:''}${late?`<small style="color:var(--bad)">${late} task${late>1?'s':''} overdue</small>`:''}</div>`:''}</section>
 <div class=intro><button data-act=plan>See the full plan</button><button data-act=all aria-pressed=${S.all}>${S.all?'Revision mode on':'Unlock all levels'}</button><button data-act=revise>Quick revision (5 questions)</button><button data-act=gobackup>${!S.lastBackup||(D(today())-D(S.lastBackup))/864e5>=7?'Back up progress (due)':'Back up progress'}</button></div>
 <div class=map>${WORLDS.map((w,i)=>{const n=w.lv.length,dn=wdone(i);return`<button class=lv data-act=world data-w=${i} style="--wc:${WCOL[w.id]}">${icon(w.ic)}<h3>${w.n}</h3><small>${w.code} · ${w.cr} credits · ${w.k}</small><span class=prog><i style="width:${dn/n*100}%"></i></span><span class=stars>${dn}/${n} levels${S.stars[w.id+'.ex']!=null?' · exam '+S.stars[w.id+'.ex']+'/10':''}</span></button>`}).join('')}
 <button class="lv boss" data-act=final ${finOpen()?'':'disabled'}>${icon('A')}<h3>Year 1 final exam</h3><small>Fifteen questions from every module. ${finOpen()?'Ready when you are.':'Score 6/10 on every module exam to unlock.'}</small><span class=stars>${S.stars.final!=null?'Best: '+S.stars.final+'/15':''}</span></button></div>`}

function planV(app){const T=tasks(),t=today(),a=D(START),b=D(addD(FINAL,1)),pc=s=>((D(s)-a)/(b-a)*100).toFixed(2);
 const months=[];for(let m=new Date(2027,0,1);m<b;m.setMonth(m.getMonth()+1))months.push(`<span style="left:${pc(iso(m))}%">${m.toLocaleDateString('en-GB',{month:'short'})}</span>`);
 const W=Object.fromEntries(WORLDS.map(w=>[w.id,w]));const nd=T.filter(done).length;
 const groups={};for(const x of T){const k=x.d.slice(0,7);(groups[k]=groups[k]||[]).push(x)}
 app.innerHTML=`<div class=top><h2>Your plan: 20 Dec 2026 to 18 Apr 2027</h2></div>
 <div class=pane><div class=tl><div class=months>${months.join('')}</div>${PLAN.map(([id,f,to])=>`<div class=tlrow><span>${W[id].code}</span><div><b style="left:${pc(f)}%;width:${pc(to)-pc(f)}%;background:${WCOL[id]}" title="${W[id].n}">${W[id].n}</b></div></div>`).join('')}
 <div class=tlrow><span>Exams</span><div><b style="left:${pc(MOCK)}%;width:${pc(FINAL)-pc(MOCK)+.5}%;background:var(--ink)">Mocks</b></div></div>
 <i class=now style="left:calc(4.5em + (100% - 4.5em) * ${Math.max(0,Math.min(100,pc(t)))/100})"></i></div>
 <p class=sub style="margin-top:12px">${nd} of ${T.length} tasks done. Each level: read the notes, play the lab, clear the challenge. About three to five levels a week, a module exam at the end of each block, then reviews one and three weeks later. Mock week 12–18 April. The module order is a suggestion.</p></div>
 <div class=plan>${Object.entries(groups).map(([m,xs])=>`<section><h3>${D(m+'-01').toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</h3><ul>${xs.map(x=>{const ok=done(x),late=!ok&&x.d<t;return`<li class="${ok?'ok':late?'late':''}" style="--wc:${WCOL[x.w]||'var(--ink)'}"><time>${fmtD(x.d).replace(/ \d{4}$/,'')}</time><span>${x.w?`<em>${W[x.w].code}</em> `:''}${x.t}</span>${x.k=='admin'?`<button class=tick data-act=tick data-key="${x.d+x.t}" aria-pressed=${ok}>${ok?'Done':'Mark done'}</button>`:x.w?`<button data-act=goto data-w="${x.w}" data-i="${x.i??''}" data-k="${x.k}">${ok?'Done ✓':'Go'}</button>`:`<span class=tag>${ok?'Done ✓':''}</span>`}</li>`}).join('')}</ul></section>`).join('')}</div>${backupHTML()}`}

function worldV(app){const w=WL(),wi=S.w;
 app.innerHTML=`<div class=top><button data-act=home>← Worlds</button><h2>${w.n}</h2><span class=sub>${w.code} · ${w.cr} credits</span></div>
 <div class=map>${w.lv.map((l,i)=>{const due=tasks().find(x=>x.k=='lvl'&&x.w==w.id&&x.i==i);return`<button class=lv data-act=lv data-i=${i} ${open(wi,i)?'':'disabled'} style="--wc:${WCOL[w.id]}">${icon(l.ic)}<h3>${l.n}</h3><small>${l.k}</small><span class=stars>${starStr(st(wi,i))}${due?` <em class=due>due ${fmtD(due.d).replace(/ \d{4}$/,'')}</em>`:''}</span></button>`}).join('')}
 <button class="lv boss" data-act=exam ${exOpen(wi)?'':'disabled'}>${icon('A')}<h3>${w.code} exam</h3><small>Ten mixed questions. ${exOpen(wi)?'Score 6 or more to pass.':'Clear every level to unlock.'}</small><span class=stars>${S.stars[w.id+'.ex']!=null?'Best: '+S.stars[w.id+'.ex']+'/10':''}</span></button></div>`}

function lvlV(app){const l=LVL(),w=WL();
 app.innerHTML=`<div class=top><button data-act=world data-w=${S.w}>← ${w.code}</button><h2>${l.n}</h2><div class=tabs role=tablist>${[['notes','Notes'],['lab','Lab'],['ch','Challenge']].map(([k,t])=>`<button role=tab data-act=tab data-t=${k} aria-selected=${S.tab==k}>${t}</button>`).join('')}</div></div><div id=body></div>`;
 const b=$('#body');
 if(S.tab=='lab'){b.innerHTML=labHTML();updSim()}
 else if(S.tab=='notes'){b.innerHTML=notesHTML()}
 else{b.innerHTML='<div id=qa></div>';if(!S.run||S.run.kind!='lvl'||S.run.w!=S.w||S.run.lv!=S.lv)newRun('lvl');renderQ()}}

function expHTML(x){if(!x)return '';const sec=(i,h,b)=>`<section class=xs data-sec=${i}><h3>${h} <button class=say1 data-act=sayfrom data-k=${i} aria-label="Read ${h} aloud">▶</button></h3>${b}</section>`;
 return `<div class=xp1><div class=listen role=group aria-label="Voiceover"><button class=pri data-act=say>▶ Listen</button><button data-act=pause>❚❚ Pause</button><button data-act=hush>■ Stop</button><label>Speed <select id=rate>${[['0.8','Slow'],['1','Normal'],['1.2','Fast']].map(([v,t])=>`<option value=${v} ${String(S.rate||'0.8')==v?'selected':''}>${t}</option>`).join('')}</select></label><span id=saymsg class=sub role=status></span></div>
 ${sec(0,'The big idea',`<p>${x.big}</p>`)}${sec(1,'Picture it',`<p>${x.pic}</p>`)}
 ${sec(2,'What the symbols mean',`<table class=terms>${x.terms.map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>`)}
 ${sec(3,'How to solve it, step by step',`<ol>${x.steps.map(t=>`<li>${t}</li>`).join('')}</ol>`)}
 ${sec(4,'Worked example',`<div class=wk><p><b>${x.ex.q}</b></p><ol>${x.ex.s.map(t=>`<li>${t}</li>`).join('')}</ol><p class=ans>Answer: ${x.ex.a}</p></div>`)}
 ${sec(5,'Common mistakes',`<ul class=oops>${x.oops.map(t=>`<li>${t}</li>`).join('')}</ul>`)}
 ${sec(6,'Check yourself',x.chk.map(([q,a])=>`<details class=chk><summary>${q}</summary><p>${a}</p></details>`).join(''))}
 ${sec(7,'Key words: English → Português',`<p class=pt>${x.pt.map(([e,p])=>`<span><b>${e}</b> → ${p}</span>`).join('')}</p>`)}</div>`}

/* ---------- voiceover ---------- */
const TTS=typeof window!='undefined'&&'speechSynthesis' in window?window.speechSynthesis:null;
const SUB={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₐ':'a','ₓ':'x','ₙ':'n','ᵢ':'i'};
function speakify(t,bool){if(bool)t=t.replace(/·/g,' AND ').replace(/ \+ /g,' OR ').replace(/⊕/g,' XOR ').replace(/([A-Z])̅/g,'NOT $1').replace(/\)̅/g,') all inverted');return t.replace(/<[^>]+>/g,' ').replace(/\|([A-Za-z])\|/g,' the size of $1 ').replace(/rad\/s/g,' radians per second').replace(/∞/g,' infinity').replace(/(\d)–(\d)/g,'$1 to $2').replace(/…/g,' up to ').replace(/[₀-₉ₐₓₙᵢ]/g,c=>SUB[c]||c)
 .replace(/kΩ/g,' kilohms').replace(/MΩ/g,' megohms').replace(/Ω·m/g,' ohm metres').replace(/Ω/g,' ohms')
 .replace(/µF/g,' microfarads').replace(/nF/g,' nanofarads').replace(/pF/g,' picofarads').replace(/mA\b/g,' milliamps').replace(/µA/g,' microamps').replace(/µs/g,' microseconds').replace(/\bms\b/g,' milliseconds').replace(/µm/g,' micrometres').replace(/µ/g,' micro ')
 .replace(/kHz/g,' kilohertz').replace(/MHz/g,' megahertz').replace(/\bHz\b/g,' hertz').replace(/mH\b/g,' millihenries').replace(/kb\/s/g,' kilobits per second').replace(/Mb\/s/g,' megabits per second').replace(/\bdB\b/g,' decibels')
 .replace(/x²/g,'x squared').replace(/²/g,' squared').replace(/³/g,' cubed').replace(/⁴/g,' to the fourth').replace(/ⁿ/g,' to the n').replace(/⁻¹/g,' inverse').replace(/\^\(?([^ )]+)\)?/g,' to the power $1 ')
 .replace(/√/g,' square root of ').replace(/≈/g,' about ').replace(/≥/g,' at least ').replace(/≤/g,' at most ').replace(/≠/g,' not equal to ').replace(/→/g,' to ').replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/∥/g,' in parallel with ').replace(/π/g,' pi ').replace(/°/g,' degrees').replace(/∫/g,' integral of ').replace(/Σ/g,' sum of ').replace(/θ/g,' theta ').replace(/φ/g,' phi ').replace(/τ/g,' tau ').replace(/ω/g,' omega ').replace(/ζ/g,' zeta ').replace(/λ/g,' lambda ').replace(/ρ/g,' rho ').replace(/σ/g,' sigma ').replace(/δ/g,' delta ').replace(/μ/g,' mu ').replace(/ε/g,' epsilon ').replace(/Δ/g,' change in ').replace(/✓/g,' correct.').replace(/−/g,' minus ').replace(/\//g,' over ').replace(/ = /g,' equals ').replace(/=/g,' equals ').replace(/ \+ /g,' plus ').replace(/·/g,' times ').replace(/\s+/g,' ').trim()}
function sayChunks(x){const L=[];L.push([0,'The big idea. '+x.big]);L.push([1,'Picture it. '+x.pic]);L.push([2,'What the symbols mean. '+x.terms.map(([a,b])=>a+': '+b+'.').join(' ')]);L.push([3,'How to solve it, step by step. '+x.steps.map((t,i)=>'Step '+(i+1)+'. '+t).join(' ')]);
 L.push([4,'Worked example. '+x.ex.q+' '+x.ex.s.map((t,i)=>'Step '+(i+1)+'. '+t).join(' ')+' Answer: '+x.ex.a+'.']);L.push([5,'Common mistakes. '+x.oops.join(' ')]);L.push([6,'Check yourself. '+x.chk.map(([q,a])=>q+' ... The answer is: '+a+'.').join(' ')]);
 const bool=WL().id=='dig'&&[0,1].includes(S.lv);const out=L.map(([k,t])=>({k,t:speakify(t,bool),lang:'en'}));out.push({k:7,t:'Key words in Portuguese.',lang:'en'});for(const[e,p]of x.pt){out.push({k:7,t:e,lang:'en'},{k:7,t:p.replace(/\(.*?\)/g,''),lang:'pt'})}return out}
function voice(lang){const vs=TTS.getVoices();const pref=lang=='pt'?['pt-PT','pt-BR','pt']:['en-GB','en-US','en'];for(const p of pref){const v=vs.find(v=>v.lang&&v.lang.replace('_','-').startsWith(p));if(v)return v}return null}
function hl(k){document.querySelectorAll('.xs').forEach(e=>e.classList.toggle('speaking',e.dataset.sec==String(k)))}
function sayFrom(k){const m=$('#saymsg');if(!TTS){if(m)m.textContent='Voiceover is not available in this browser.';return}const x=EXP[WL().id+'.'+S.lv];if(!x)return;TTS.cancel();
 const ch=sayChunks(x).filter(c=>c.k>=k),rate=+(S.rate||0.8);if(m)m.textContent='';
 ch.forEach((c,i)=>{const u=new SpeechSynthesisUtterance(c.t);const v=voice(c.lang);if(v)u.voice=v;u.lang=c.lang=='pt'?(v?v.lang:'pt-PT'):(v?v.lang:'en-GB');u.rate=rate;
  u.onstart=()=>{hl(c.k);const el=document.querySelector(`.xs[data-sec="${c.k}"]`);if(el&&c.t.length>20)el.scrollIntoView({block:'nearest',behavior:'smooth'})};
  if(i==ch.length-1)u.onend=()=>hl(-1);u.onerror=()=>hl(-1);TTS.speak(u)})}
function hush(){if(TTS)TTS.cancel();hl(-1)}
if(TTS&&TTS.onvoiceschanged!==undefined)TTS.onvoiceschanged=()=>{};

function notesHTML(){const l=LVL(),key=WL().id+'.'+S.lv,n=S.notes[key]||{},ex=S.ex[key]||(S.ex[key]=[0,1].map(()=>{let q;for(let t=0;t<8;t++){q=pick(l.q)();if(!q.o)break}return q}));
 return `<div class=grid><div class=pane style="grid-column:1/-1">${expHTML(EXP[key])}</div>
 <div class=pane><h3>Formula sheet</h3><ul class=ideas>${l.ideas.map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class=pane><h3>Try these</h3>${ex.map((q,i)=>`<div class=wex><p><b>Practice ${i+1}.</b> ${q.t}</p>${q.svg||''}<details><summary>Show solution</summary><div>${q.o?'<b>'+q.o[q.a]+'</b><br>':''}${q.s}</div></details></div>`).join('')}<button data-act=newex>New questions</button></div>
 <div class="pane cornell"><h3>My notes (Cornell layout)</h3><div class=cg><label>Cues and questions<textarea id="n_c" data-k="c" placeholder="Key words, questions to test yourself">${n.c||''}</textarea></label><label>Notes<textarea id="n_n" data-k="n" placeholder="Your own explanation, diagrams in words, mistakes to avoid">${n.n||''}</textarea></label></div><label>Summary<textarea id="n_s" data-k="s" placeholder="Three sentences in your own words">${n.s||''}</textarea></label><small class=sub>Saved in this browser as you type.</small>
 <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><button class=pri data-act=tab data-t=lab>Open the lab</button><button data-act=tab data-t=ch>Take the challenge</button></div></div></div>`}

function labHTML(){const l=LVL(),v=simVals();
 return `<div class=grid><div class=pane><div id=ck></div><div style="margin-top:12px">${l.ctr.map(c=>c.sel?`<label class=ct><span>${c.l}</span><select id=s_${c.id}>${c.sel.map(([k,t])=>`<option value="${k}" ${String(v[c.id])==k?'selected':''}>${t}</option>`).join('')}</select></label>`:`<label class=ct><span>${c.l}</span><input type=range id=s_${c.id} min=${c.mn} max=${c.mx} step=${c.st} value=${v[c.id]}><output id=o_${c.id}></output></label>`).join('')}</div></div>
 <div class=pane><div id=pl></div><div class=rd id=rd></div><div class=note id=nt></div></div></div>`}

function updSim(){const l=LVL(),v=simVals();let r;try{r=l.sim(v)}catch(e){r={ck:'',plot:'',rd:[],note:'This lab could not draw: '+e.message}}
 for(const c of l.ctr)if(!c.sel){const o=document.getElementById('o_'+c.id);if(o)o.textContent=c.f(v[c.id])}
 const ia=Math.abs(r.I||0)*1e3,sp=Math.max(.25,Math.min(5,2/Math.sqrt(ia+.01))).toFixed(2);
 $('#ck').innerHTML=ia>1e-4?r.ck.replace('class=ckt',`class="ckt live" style="--sp:${sp}s"`):r.ck;
 $('#pl').innerHTML=r.plot;$('#rd').innerHTML=r.rd.map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('');$('#nt').textContent=r.note}

/* ---------- challenges ---------- */
function gen(g){for(let t=0;t<5;t++){try{const q=g();if(q&&(q.o||isFinite(q.a)))return q}catch(e){}}return{t:'Skipped question.',a:0,u:'',h:'',s:''}}
function newRun(kind){let qs=[],title='',n=5;const take=(pool,k)=>{const o=[];const s=shuf(pool);for(let i=0;i<k;i++)o.push(gen(s[i%s.length]));return o};
 if(kind=='lvl'){qs=take(LVL().q,5)}
 else if(kind=='exam'){qs=take(WL().lv.flatMap(l=>l.q),10);title=WL().code+' exam'}
 else if(kind=='final'){qs=take(WORLDS.flatMap(w=>w.lv.flatMap(l=>l.q)),15);title='Year 1 final exam'}
 else{const pool=[];WORLDS.forEach((w,wi)=>w.lv.forEach((l,i)=>{const s=st(wi,i);if(s>0)for(let k=0;k<4-s;k++)pool.push(...l.q)}));qs=take(pool.length?pool:WORLDS[0].lv[0].q,5);title='Quick revision'}
 S.run={kind,w:S.w,lv:S.lv,wid:WL().id,qs,res:[],fb:null,hint:false,done:false,i:0,title}}
function renderQ(){const R=S.run,box=$('#qa');if(!box)return;const n=R.qs.length;
 const dots=`<div class=dots>${R.qs.map((_,k)=>`<i class="${R.res[k]==null?(k==R.i&&!R.done?'cur':''):R.res[k]?'ok':'no'}"></i>`).join('')}</div>`;
 if(R.done){const ok=R.res.filter(Boolean).length;let body;
  if(R.kind=='lvl'){const s=ok==5?3:ok==4?2:ok==3?1:0;body=`<div class=big>${starStr(s)}</div><p>${ok} of 5 correct. ${s?(s==3?'Perfect run.':'Level cleared.'):'You need 3 correct to clear this level.'}</p>`}
  else body=`<div class=big>${ok}/${n}</div><p>${R.kind=='rev'?'Revision done: the weaker levels come up more often.':ok/n>=.6?'Pass. Well done.':'Not yet: go back to the notes for the topics you missed.'}</p>`;
  const nx=R.kind=='lvl'&&WL().lv[S.lv+1]&&open(S.w,S.lv+1);
  box.innerHTML=`<div class="pane end">${dots}${body}<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class=pri data-act=again>Play again</button>${nx?`<button data-act=lv data-i=${S.lv+1}>Next level →</button>`:''}<button data-act=plan>Plan</button></div></div>`;return}
 const q=R.qs[R.i],fb=R.fb;
 const ans=q.o?`<div class=opts>${q.o.map((o,k)=>`<button data-act=opt data-k=${k} ${fb?'disabled':''} class="${fb?(k==q.a?'right':k==fb.val?'wrong':''):''}">${o}</button>`).join('')}</div>`:`<form id=af class=ans><input id=ain inputmode=decimal autocomplete=off placeholder="e.g. 2.5 or 1e5" aria-label="answer ${q.u}" ${fb?'disabled':''} value="${fb?fb.val:''}"><span class=unit>${q.u}</span>${fb?'':'<button class=pri>Check</button>'}</form>`;
 box.innerHTML=`<div class=grid><div class=pane><div class=qhead>${dots}<span class=sub>Question ${R.i+1} of ${n}</span></div><div class=qt>${q.t}</div>${q.svg||''}</div>
 <div class=pane><h3>Your answer</h3>${ans}
 ${!fb&&!R.hint?'<button data-act=hint style="margin-top:10px">Hint (half XP)</button>':''}${R.hint&&!fb?`<div class=hint>${q.h}</div>`:''}
 ${fb?`<div class="fb ${fb.ok?'ok':'no'}"><h4>${fb.ok?'Correct':'Not quite'}${fb.ok||q.o?'':' — answer: '+r3(q.a)+' '+q.u}</h4><div>${q.s}</div></div><button class=pri data-act=next style="margin-top:12px">${R.i+1<n?'Next question':'See result'}</button>`:''}</div></div>`}
function mark(ok,val){const R=S.run;R.res[R.i]=ok;R.fb={ok,val};if(ok)S.xp+=R.hint?10:20;save();renderQ();hud()}
function check(){const raw=$('#ain').value.trim().replace(',','.').replace(/−/g,'-');if(!raw)return;const x=parseFloat(raw);if(isNaN(x))return;const a=S.run.qs[S.run.i].a;mark(Math.abs(x-a)<=Math.max(Math.abs(a)*.025,1e-9),raw)}
function next(){const R=S.run;R.i++;R.fb=null;R.hint=false;if(R.i>=R.qs.length){R.done=true;const ok=R.res.filter(Boolean).length;
  if(R.kind=='lvl'){const s=ok==5?3:ok==4?2:ok==3?1:0,k=R.wid+'.'+R.lv,o=S.stars[k]||0;if(s>o){S.xp+=(s-o)*20;S.stars[k]=s}}
  else if(R.kind=='exam'){const k=R.wid+'.ex';S.stars[k]=Math.max(S.stars[k]||0,ok);(S.hist[R.wid]=S.hist[R.wid]||[]).push({d:today(),s:ok});S.xp+=ok*10}
  else if(R.kind=='final'){S.stars.final=Math.max(S.stars.final||0,ok);S.xp+=ok*15}
  else S.xp+=ok*5;save()}
 renderQ();hud()}

/* ---------- events ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act,d=b.dataset;
 const go=v=>{S.view=v;render();scrollTo(0,0)};
 if(a=='home')go('home');else if(a=='plan')go('plan');
 else if(a=='world'){S.w=+d.w;go('world')}
 else if(a=='lv'){S.lv=+d.i;S.tab='notes';go('lvl')}
 else if(a=='goto'){const wi=WORLDS.findIndex(w=>w.id==d.w);S.w=wi;if(d.k=='lvl'){S.lv=+d.i;S.tab='notes';go('lvl')}else if(exOpen(wi)){newRun('exam');go('run')}else go('world')}
 else if(a=='tab'){S.tab=d.t;render()}
 else if(a=='all'){S.all=!S.all;save();render()}
 else if(a=='exam'){newRun('exam');go('run')}
 else if(a=='final'){newRun('final');go('run')}
 else if(a=='revise'){newRun('rev');go('run')}
 else if(a=='back'){go(S.run.kind=='exam'?'world':'home')}
 else if(a=='hint'){S.run.hint=true;renderQ()}
 else if(a=='opt'){const k=+d.k;mark(k==S.run.qs[S.run.i].a,k)}
 else if(a=='next')next();
 else if(a=='again'){newRun(S.run.kind);renderQ()}
 else if(a=='newex'){delete S.ex[WL().id+'.'+S.lv];render()}
 else if(a=='gobackup'){S.view='plan';render();document.getElementById('backup').scrollIntoView()}
 else if(a=='bcopy'){const c=enc();S.lastBackup=today();S.showCode=true;save();const ta=$('#bcode');ta.hidden=false;ta.value=c;ta.select();
  const ok=()=>{$('#bmsg').textContent='Copied. Paste it somewhere safe.'},no=()=>{$('#bmsg').textContent='Copy was blocked: select the code below and copy it yourself.'};
  try{navigator.clipboard.writeText(c).then(ok,no)}catch(x){no()}}
 else if(a=='brest'){const m=$('#rmsg');try{const o=dec($('#brest').value);S.pending=o;m.innerHTML=`Code holds ${o.xp} XP and ${lvCount(o)} cleared levels. This replaces the progress in this browser. <button data-act=bconfirm class=pri>Replace my progress</button>`}catch(x){m.textContent='That code is not valid. Check you copied all of it, starting with EEE1:'}}
 else if(a=='bconfirm'){if(S.pending){for(const k of KEEP)if(S.pending[k]!==undefined)S[k]=S.pending[k];S.pending=null;S.run=null;S.ex={};save();render();$('#rmsg')&&($('#rmsg').textContent='Progress restored.')}}
 else if(a=='say')sayFrom(0);
 else if(a=='sayfrom')sayFrom(+d.k);
 else if(a=='pause'){if(TTS){if(TTS.paused){TTS.resume();b.textContent='❚❚ Pause'}else if(TTS.speaking){TTS.pause();b.textContent='▶ Resume'}}}
 else if(a=='hush')hush();
 else if(a=='tick'){S.ticks[d.key]=!S.ticks[d.key];save();render()}});
document.addEventListener('submit',e=>{if(e.target.id=='af'){e.preventDefault();check()}});
document.addEventListener('input',e=>{const t=e.target,id=t.id;
 if(id.startsWith('n_')){const k=WL().id+'.'+S.lv;S.notes[k]=S.notes[k]||{};S.notes[k][t.dataset.k]=t.value;save();return}
 if(!id.startsWith('s_')||S.view!='lvl')return;const k=id.slice(2),c=LVL().ctr.find(c=>c.id==k),key=WL().id+'.'+S.lv;S.sim[key]=S.sim[key]||{};S.sim[key][k]=c.sel?t.value:+t.value;updSim();save()});
document.addEventListener('change',e=>{if(e.target.id=='rate'){S.rate=e.target.value;save();return}if(e.target.tagName=='SELECT'&&e.target.id.startsWith('s_'))e.target.dispatchEvent(new Event('input',{bubbles:true}))});
function start(d){let saved={};try{saved=JSON.parse(localStorage.getItem('eee1-quest')||'{}')}catch(e){}
 S=Object.assign(fresh(),saved,d&&d.view?d:{});if(!S.ex)S.ex={};window.claude?.hot?.snapshot?.(()=>S);render()}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
