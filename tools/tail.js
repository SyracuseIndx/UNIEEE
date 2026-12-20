const PLANS={ai:['22 Mar','11 Apr 2027'],em2:['21 Dec 2026','10 Jan 2027'],mat:['21 Dec 2026','10 Jan 2027'],cir:['11 Jan','31 Jan 2027'],phy:['1 Feb','21 Feb 2027'],dig:['22 Feb','7 Mar 2027'],com:['8 Mar','21 Mar 2027'],num:['22 Mar','31 Mar 2027'],des:['1 Apr','11 Apr 2027']};
const ORDER=['mat','em2','cir','phy','dig','com','num','ai','des'];
const MODS=ORDER.map(id=>WORLDS.find(w=>w.id==id));
const exs=l=>{const out=[];for(let t=0;t<30&&out.length<2;t++){const q=pick(l.q)();if(q.o||!isFinite(q.a))continue;if(out.some(o=>o.t==q.t))continue;out.push(q)}return out};
const ONLY=location.hash.slice(1);
let h=ONLY?'':`<section class=cover><h1>EEE Year 1 notes</h1><p class=lead>University of Leeds, Electronic and Electrical Engineering, Year 1. Nine modules, 56 topics (ELEC1702 shares its five topics with ELEC1701). Each topic explains the big idea in plain English, gives an everyday picture, defines every symbol, shows a step-by-step method and a fully worked example, lists common mistakes, and ends with quick checks, practice questions and key words in Portuguese.</p>
<table class=plan><tr><th>Module</th><th>Credits</th><th>Study block</th><th>Module exam</th></tr>${MODS.map(w=>`<tr><td><b>${w.code}</b> ${w.n}</td><td>${w.cr}</td><td>${PLANS[w.id][0]} – ${PLANS[w.id][1]}</td><td>${PLANS[w.id][1]}</td></tr>`).join('')}<tr><td colspan=2><b>Mock week and Year 1 final exam</b></td><td>12 – 18 Apr 2027</td><td>18 Apr 2027</td></tr></table>
<p class=small>Leeds Term 1 (2027/28) starts Monday 27 September 2027. UCAS equal-consideration deadline 13 January 2027, 18:00 UK time, applies only if Leeds requires a new application. Practise each topic in the EEE Year 1 Quest game.</p>
<h2>Contents</h2><ol class=toc>${MODS.map(w=>`<li><b>${w.code} ${w.n}</b><br><span>${w.lv.map(l=>l.n).join(' · ')}</span></li>`).join('')}</ol></section>`;
for(const w of MODS.filter(m=>!ONLY||m.id==ONLY)){h+=`<section class="mod${ONLY?' solo':''}"><header><div class=code>${w.code} · ${w.cr} credits · study ${PLANS[w.id][0]} – ${PLANS[w.id][1]}</div><h1>${w.n}</h1><p class=lead>${w.k}.</p></header>`;
 w.lv.forEach((l,i)=>{const x=EXP[w.id+'.'+i];h+=`<article><h2>${i+1}. ${l.n}</h2><p class=one>${l.k}.</p>
 <h3>The big idea</h3><p>${x.big}</p><h3>Picture it</h3><p>${x.pic}</p>
 <h3>What the symbols mean</h3><table class=terms>${x.terms.map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>
 <h3>How to solve it, step by step</h3><ol>${x.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
 <div class=wk><h3>Worked example</h3><p><b>${x.ex.q}</b></p><ol>${x.ex.s.map(s=>`<li>${s}</li>`).join('')}</ol><p><b>Answer: ${x.ex.a}</b></p></div>
 <h3>Common mistakes</h3><ul>${x.oops.map(s=>`<li>${s}</li>`).join('')}</ul>
 <h3>Formula sheet</h3><ul>${l.ideas.map(s=>`<li>${s}</li>`).join('')}</ul>
 <h3>Check yourself</h3><ol>${x.chk.map(([q,a])=>`<li>${q} <span class=hid>(answer: ${a})</span></li>`).join('')}</ol>
 <h3>More practice</h3>${exs(l).map((q,k)=>`<div class=ex><p><b>Practice ${k+1}.</b> ${q.t}</p>${q.svg?`<div class=fig>${q.svg}</div>`:''}<p class=sol><b>Solution.</b> ${q.s}</p></div>`).join('')}
 <p class=ptw><b>Key words:</b> ${x.pt.map(([e,p])=>`${e} → <i>${p}</i>`).join(' · ')}</p></article>`});
 h+=`<article class=cornell><h2>My notes: ${w.code}</h2><div class=cg><div><b>Cues and questions</b></div><div><b>Notes</b></div></div><div class=sum><b>Summary</b></div></article></section>`}
document.body.innerHTML=h;
