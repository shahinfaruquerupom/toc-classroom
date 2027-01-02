(()=>{
const lang=()=>document.documentElement.lang==='en',T=(a,b)=>lang()?b:a;
const btn=(action,text,cls='')=>'<button type="button" class="'+cls+'" data-ss="'+action+'">'+esc(text)+'</button>';
const calc=n=>({'# mod 2':n%2,'2^#':2**n,'#²':n*n,'3×#−3':3*n-3,'3×#':3*n,'#+1':n+1,'2^(#−1)':2**(n-1),'#−1':n-1,'2^(#−2)':2**(n-2),'2×#':2*n,'#':n,'#+2':n+2,'2^#−1':2**n-1,'#−2':n-2,'#×(#+1)/2':n*(n+1)/2,'#+4':n+4,'2×#+1':2*n+1,'3^#':3**n,'#+7':n+7,'#×(#−1)/2−1':n*(n-1)/2-1,'2^# mod #':2**n%n,'2':2,'2^(#−3)':2**(n-3),'# mod 3':n%3,'abs(5×#−25)':Math.abs(5*n-25),'2×#−1':2*n-1,'2×#−3':2*n-3,'3':3,'0':0,'5×#':5*n,'7×#':7*n});
const names=()=>T(['চিহ্ন','অর্থ','ধারণা','তুলনা','হিসাব','খাতায়','ভুল ধরো','প্রয়োগ','নতুন সমস্যা','বিশ্লেষণ'],['Notation','Meaning','Concept','Compare','Calculate','On paper','Find the flaw','Apply','Challenge','Analyze']);
function tasks(i,n){
 const l=lessons[i],e=+lang(),key=e?'en':'bn',t=tutorLessons[i],r=masteryRows[i],c=classroomCases[i],a=practiceData[i],b=traps[i],s=t.symbols;
 const sub=(x,m)=>x.replaceAll('#',m),v=m=>calc(m)[a[2]],explain=m=>sub(a[3+e],m)+'   '+sub(a[2],m)+' = '+v(m);
 const sign=(k,reverse)=>{const row=s[k],options=[row,...s.filter(x=>x!==row).slice(-2)].map(x=>x[reverse?0:e+1]);
 return [reverse?T('কোন চিহ্নের অর্থ এটি? ','Which notation means this? ')+row[e+1]:T('এই পাঠে কী বোঝায়? ','What does this mean here? ')+row[0],options,0,row[0]+' → '+row[1+e]]};
 const goal=t[key].method,other=tutorLessons[(i+31)%70][key].method;
 const steps=[goal[0],goal[1],other[2]];
 return [sign(0,false),sign(1,true),[l.q,l.answers,l.correct,l.why],[c[e],[c[2],c[3]],0,c[4]+' · '+c[5+e]],
 [sub(a[e],n),null,v(n),explain(n)],[studyChecks[i][key][0],[],null,studyChecks[i][key][1]],
 [b[e],T(['না','হ্যাঁ'],['No','Yes']),+b[2],b[e+3]],
 [T('এই পাঠের সমাধানপদ্ধতিতে কোন ধাপটি অন্য বিষয় থেকে এসেছে?','Which instruction comes from another topic?'),steps,2,lessons[(i+31)%70].t+' · '+T('এখানে বরং এই ধাপটি দরকার। ','Use this step here instead. ')+goal[2]],
 challenge(i,n,!!e),
 [r[2],[],null,r[3]+' · '+r[4+e]]]
}
const valid=(record,j)=>j!==8||record?.version===2;
const history=()=>Object.fromEntries(Object.entries(readStore('tocStudio1',{})).filter(([k,v])=>valid(v,+k.split('-')[1]))),id=(i,j)=>i+'-'+j;
function path(i){
 const h=history(),miss=Object.keys(h).filter(k=>h[k].ok===false&&valid(h[k],+k.split('-')[1])).sort((x,y)=>h[y].errors-h[x].errors||h[x].at-h[y].at);
 const reviews=readStore('tocReview2',{}),weak=Object.keys(reviews).find(k=>reviews[k].ok===false&&!h[id(k,2)]?.ok);
 const goal=miss[0]?.split('-').map(Number);
 const target=goal?.[0]??(weak!==undefined?+weak:i);
 const first=Array.from({length:10},(_,k)=>k).find(k=>!h[id(target,k)]?.ok);
 const next=goal?.[1]??(weak!==undefined?2:first);
 const base=studyChecks[target].pr.find(k=>!done.has(k));
 const count=Object.values(h).filter(o=>o.ok).length;
 const result=readStore('tocExam3',{})[i];
 if(!goal&&weak===undefined&&next==null&&(!result||!result.pass))return '<p>'+T('অনুশীলন শেষ। এবার সমাধান না দেখে দক্ষতা পরীক্ষা দাও।','Practice complete. Try the mastery test without hints.')+'</p>'+btn('open:8',tabs()[8],'ss-main');
 return '<div class="ss-path"><strong>'+T('তোমার পরের কাজ','Your next step')+'</strong> · '+count+'/700 '+T('সম্পন্ন, নিজের যাচাইসহ','completed, including self-checks')+'<p>'+
 (goal?T('আগে ভুলটা আবার করো। ','Retry a missed problem. ')+names()[next]+' · '+h[miss[0]].errors+T(' বার ভুল',' misses'):weak!==undefined?T('কুইজে ভুল হয়েছিল। ধারণাটি ঝালিয়ে নাও।','Review the lesson missed in the quiz.'):next==null?T('এই দশটি শেষ। পরের পাঠে যাও।','All ten complete. Continue to the next lesson.'):T('নিজে চেষ্টা করে ফল মিলিয়ে নাও।','Solve before checking.'))+'</p>'+
 (next==null&&target===69?btn('map',T('কোর্স ম্যাপ','Course map')):btn('goto:'+(next==null?target+1:target)+':'+(next??0),lessons[next==null?Math.min(target+1,69):target].t+' · #'+((next??0)+1),'ss-main'))+
 (base!=null&&goal?btn('base:'+base,T('ভিত্তি দেখো · ','Prerequisite · ')+lessons[base].t):'')+'</div>'
}
function svg(k,j){
 if(k===-1)return '<div style="display:flex;flex-wrap:wrap;gap:.45rem;align-items:center;margin:1rem 0">'+seq.slice(1).map((r,n)=>(n?' → ':'')+'<span style="border:1px solid #7af3db;border-radius:9px;padding:.5rem;max-width:100%;overflow-wrap:anywhere;opacity:'+(n<j?1:.45)+';'+(n===j-1?'background:#7af3db;color:#123451':'')+'">'+esc(r[0])+(n<j-1?'<br><span style="font-size:.88em">'+esc(r[1+Number(lang())])+'</span>':'')+'</span>').join('')+'</div>';
 const [title,nodes,finals,edges]=drawings[k],tree=k===5;
 const at=i=>tree?[[230,31],[95,108],[230,108],[365,108],[230,189]][i]:[52+356*i/(nodes.length-1),119];
 const shapes=[];
 if(!tree&&j)shapes.push('<path d="M4 119 H27" marker-end="url(#ssArrow)"/>');
 edges.slice(0,Math.max(0,j-nodes.length)).forEach(([a,b,label])=>{
 const [x,y]=at(a),[X,Y]=at(b),rev=a>b,dir=rev?-1:1;
 if(a===1&&b===1&&label.startsWith(')')){
 shapes.push('<path class="ss-ink" d="M217 137 c-55 80 81 80 26 0" marker-end="url(#ssArrow)"/><text x="230" y="215">'+label+'</text>');return}
 if(a-b>1&&!tree){shapes.push('<path class="ss-ink" d="M'+x+' 141 Q230 256 '+X+' 142" marker-end="url(#ssArrow)"/><text x="230" y="216">'+label+'</text>');return}
 const d=tree?'M'+x+' '+(y+20)+' L'+X+' '+(Y-20):a===b?'M'+(x-13)+' 101 c-55 -80 81 -80 26 0':'M'+(x+dir*21)+' '+(119-dir*8)+' Q'+(x+X)/2+' '+(119-dir*32)+' '+(X-dir*22)+' '+(119-dir*8);
 shapes.push('<path class="ss-ink" d="'+d+'" '+(tree?'':'marker-end="url(#ssArrow)"')+'/><text x="'+(x+X)/2+'" y="'+(a===b?30:rev?163:90)+'">'+label+'</text>')
 });
 nodes.slice(0,j).forEach((name,i)=>{const [x,y]=at(i);shapes.push('<g class="'+(j===i+1?'ss-fresh':'')+'" transform="translate('+x+' '+y+')"><circle r="20" fill="#123451"/>'+(finals.includes(i)?'<circle r="16"/>':'')+'<text y="5">'+name+'</text></g>')});
 return '<svg role="img" aria-label="'+esc(title)+'" viewBox="0 0 460 220"><defs><marker id="ssArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#7af3db" stroke="none"/></marker></defs><g stroke="#7af3db" stroke-width="2" fill="none">'+(j?shapes.join(''):'')+'</g></svg>'
}
let revision=0,voiceFallback=false;
let clock,spoken,current,root,idx,tab,num,sel,pos,seq,auto=false;
function stopBoard(){
 revision++;clearTimeout(clock);auto=false;voiceFallback=false;
 if(spoken){spoken.onend=null;spoken.onerror=null;spoken=null;window.speechSynthesis.cancel()}
}
const foundations=()=>idx===0&&root?.dataset?.home!=='true'?zeroRows:[];
function sequence(){
 const e=+lang(),l=lessons[idx],t=tutorLessons[idx],key=e?'en':'bn';
 if(tab===6)return formulaRows(idx);
 if(tab===1)return [...foundations(),[l.t,t.bn.intro,t.en.intro],...t.bn.method.map((x,j)=>[T('ধাপ ','Step ')+(j+1),x,t.en.method[j]]),[T('উদাহরণ','Example'),l.ex,englishLessons[idx].ex],...l.steps.map((x,j)=>['✎ '+(j+1),x,englishLessons[idx].steps[j]||englishLessons[idx].ex]),[T('মনে রাখো','Remember'),l.tip,englishLessons[idx].tip]];
 if(tab===3)return proofs[sel][1];
 if(sel===-1)return [[l.t,t.bn.intro,t.en.intro],...t.bn.method.map((v,i)=>[T('ধাপ ','Step ')+(i+1),v,t.en.method[i]])];
 const [title,nodes,final,edges,bn,en]=drawings[sel];
 return [[title,bn,en],...nodes.map((s,i)=>[s,'এবার '+s+' আঁকো। '+(sel===5?'গাছের স্তর ও ক্রম খেয়াল করো।':(i?'':'বাইরে থেকে শুরুর তীর দাও। ')+(final.includes(i)?'গ্রহণযোগ্য, তাই দুটি বৃত্ত।':'একটি বৃত্ত দাও।')),'Draw '+s+'. '+(sel===5?'Keep the order and level of the tree.':(i?'':'Add the start arrow. ')+(final.includes(i)?'Draw two circles for acceptance.':'Use a single circle.'))]),...edges.map(([a,b,s])=>[nodes[a]+' → '+nodes[b]+'   '+s,(sel===5?'শাখা জোড়ো। ':a===b?'নিজের কাছে ফেরে, তাই লুপ। ':'তীরের মাথা গন্তব্যে দাও। '),(sel===5?'Connect the branch. ':a===b?'Draw a loop to the same state. ':'Point the arrow at the destination. ')])]
}
const tabs=()=>T([null,'শূন্য থেকে ধাপে ধাপে শিখি','আঁকা শিখি','প্রমাণ ল্যাব','১০টি প্রশ্ন','আমার পথ','সূত্র বুঝি','নিজে DFA আঁকি','দক্ষতা পরীক্ষা'],[null,'Step by Step from Scratch','Draw along','Proof lab','10 problems','My path','Read the formula','Build a DFA','Mastery test']);
function shell(i,home=false){
 if(home)return '<div class="desk-note"><button type="button" data-lesson="0">'+T('প্রথম পাঠ · What is Theory of Computation? →','Lesson 1 · What is Theory of Computation? →')+'</button></div>';
 return '<section class="ss panel" id="studio" data-topic="'+i+'" data-home="'+home+'"><h2>'+T('নিজে শেখার ক্লাস','Self-study classroom')+'</h2><div class="ss-tabs">'+tabs().map((s,k)=>s?btn('open:'+(k===1?0:k),k===1&&i!==0?T('ধাপে ধাপে শিখি','Step by Step'):s):'').join('')+'</div><div class="ss-body">'+('<p>'+T('এই পাঠের ব্যাখ্যা ও উদাহরণ ধাপে ধাপে পড়ো।','Read this lesson and its examples step by step.')+'</p>')+'</div><details class="pad"><summary>'+T('খসড়া বোর্ডে নিজে লেখো','Open scratch whiteboard')+'</summary></details></section>'
}
function open(k,arg){
 stopBoard();pos=k===1?foundations().length:0;
 if(k===0)k=1;
 tab=k;
 root.querySelectorAll('.ss-tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j+1===k)));
 sel=arg??(k===2?(lessonSketch[idx]??-1):k===3?(lessonProof[idx]??0):0);
 if(k===7){drawPractice(current,lang());return}
 if(k===8){startTest();return}
 if(k===4){num=history()[id(idx,sel)]?.num||3+idx%4;problem(sel);return}
 if(k===5){current.innerHTML=path(idx);return}
 seq=sequence();
 const menu=k===2?drawings:k===3?proofs:null;
 current.innerHTML=(menu?'<p>'+ (k===2?T('এই পাঠের ধাপ অথবা তালিকা থেকে আলাদা চিত্র বেছে নাও।','Follow this lesson or choose a separate diagram.'):(lessonProof[idx]===undefined?T('অন্যান্য পাঠের প্রমাণ সংগ্রহ','Proofs from other lessons'):T('প্রমাণ সংগ্রহ','Proof library')))+'</p><select aria-label="'+tabs()[k]+'">'+(k===2?'<option value="-1" '+(sel===-1?'selected':'')+'>'+esc(lessons[idx].t)+' · '+T('ধাপচিত্র','Flow')+'</option>':'')+menu.map(([s],i)=>'<option value="'+i+'" '+(i===sel?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select>':'')+
 '<div class="ss-board"></div><div class="ss-ctrl">'+btn('prev','← '+T('আগে','Back'))+btn('next',T('পরের ধাপ','Next step')+' →','ss-main')+btn('play',T('▶ চালাও','▶ Play'))+btn('voice','▷ English voice')+'<select class="speech-rate" aria-label="English voice speed"><option value=".75">0.75×</option><option selected value=".9">0.9×</option><option value="1">1×</option><option value="1.15">1.15×</option></select>'+btn('reset','↺ '+T('শুরু','Restart'))+'</div><div class="ss-status" role="status"></div>';
 if(k===1){
  const board=current.querySelector('.ss-board');
  board.classList.add('ss-reading');
  current.append(board);
  board.innerHTML=seq.map(([title,bn,en],i)=>
   (foundations().length&&(i===0||i===foundations().length)?'<h3>'+(i===0?T('ভিত্তি','Foundations'):T('মূল পাঠ','Lesson'))+'</h3>':'')+
   '<div class="ss-reading-step"><strong>'+esc(title)+'</strong><p>'+esc(T(bn,en))+'</p></div>'
  ).join('');
 }
 if(menu)current.querySelector('select')?.addEventListener('change',e=>open(k,+e.target.value));
 if(k===2){
  if(typeof stopPlay==='function')stopPlay();
  pos=1;
  if(!document.hidden&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return run(false);
 }
 frame()
}
function frame(){
 const row=seq[pos],board=current.querySelector('.ss-board');
 board.classList.toggle('ss-drawing',tab===2);
 if(tab===1){
  const steps=board.querySelectorAll('.ss-reading-step');
  steps.forEach((step,i)=>step.classList.toggle('ss-active',i===pos));
  if(pos||auto||board.dataset.started)steps[pos].scrollIntoView({block:'center'});
  board.dataset.started='1';
 }else board.innerHTML='<small>'+tabs()[tab]+' · '+(pos+1)+' / '+seq.length+'</small>'+(tab===2?'<progress max="'+(seq.length-1)+'" value="'+pos+'"></progress>'+svg(sel,pos)+(pos&&sel!==-1?'<div class="ss-cue">'+esc(seq[0][1+Number(lang())])+'</div>':''):'')+
 seq.slice(tab===2?pos:Math.max(0,pos-2),pos+1).map((r,k,arr)=>'<div class="'+(k===arr.length-1?'ss-line':'ss-before')+'"><strong>'+esc(r[0])+'</strong><p>'+esc(r[1+Number(lang())])+'</p></div>').join('');
 if(tab===3&&pos===seq.length-1)board.insertAdjacentHTML('beforeend','<div class="ss-box" style="color:var(--text)">'+esc(proofChecks[sel][+lang()])+'<div>'+btn('proof:1',T('হ্যাঁ','Yes'))+btn('proof:0',T('না','No'))+'</div><div role="status"></div></div>');
 current.querySelector('[data-ss=prev]').disabled=!pos;
 current.querySelector('[data-ss=next]').disabled=pos===seq.length-1;
 current.querySelector('[data-ss=play]').textContent=auto?T('Ⅱ বিরতি','Ⅱ Pause'):pos===seq.length-1?T('▶ আবার চালাও','▶ Replay'):T('▶ চালাও','▶ Play');
 current.querySelector('.ss-status').textContent=voiceFallback?T('ইংরেজি কণ্ঠ চালু হয়নি। অ্যানিমেশন চলবে।','English speech unavailable. The animation will continue.'):pos===seq.length-1?T('এবার খাতা বন্ধ করে নিজের ভাষায় বলো।','Now explain it without your notes.'):'';
}
function run(audio){
 if(!root.isConnected)return stopBoard();
 auto=true;frame();
 const ticket=++revision;
 const advance=()=>{
  if(ticket!==revision||!auto)return;
  clearTimeout(clock);spoken=null;
  if(pos<seq.length-1){pos++;run(audio&&!voiceFallback)}
  else{auto=false;voiceFallback=false;frame()}
 };
 const duration=tab===2&&sel!==-1?(pos===0?650:pos<=drawings[sel][1].length?2300:3100):Math.max(3800,seq[pos][1+Number(lang())].length*75);
 const silent=()=>{if(tab===2&&pos===seq.length-1){auto=false;current.querySelector('[data-ss=play]').textContent=T('▶ আবার চালাও','▶ Replay');current.querySelector('.ss-status').textContent=T('আঁকা শেষ। এবার নিজে চেষ্টা করো।','Drawing complete. Now try it yourself.')}else clock=setTimeout(advance,duration)};
 if(!audio)return silent();
 const fallback=()=>{
  if(ticket!==revision||!auto||voiceFallback)return;
  clearTimeout(clock);voiceFallback=true;
  if(spoken){spoken.onend=spoken.onerror=null;spoken=null;window.speechSynthesis?.cancel()}
  frame();silent()
 };
 try{
  const synth=window.speechSynthesis;
  if(!synth||!window.SpeechSynthesisUtterance)return fallback();
  const voices=synth.getVoices(),voice=voices.filter(v=>/^en([-_]|$)/i.test(v.lang)).sort((a,b)=>Number(/natural|premium|enhanced/i.test(b.name))-Number(/natural|premium|enhanced/i.test(a.name)))[0];
  if(!voice&&voices.length)return fallback();
  const line=englishSpeech((tab===2||tab===6?seq[pos][0]+'. ':'')+seq[pos][2]);
  spoken=new SpeechSynthesisUtterance(line);spoken.lang=voice?.lang||'en-US';if(voice)spoken.voice=voice;
  spoken.rate=Number(current.querySelector('.speech-rate').value);
  spoken.onend=advance;spoken.onerror=fallback;
  spoken.onstart=()=>{if(ticket!==revision)return;clearTimeout(clock);clock=setTimeout(fallback,Math.max(12000,line.length*180))};
  clock=setTimeout(fallback,3500);synth.speak(spoken)
 }catch{fallback()}
}
function problem(j){
 const h=history(); if(h[id(idx,j)]?.num&&sel!==j)num=h[id(idx,j)].num; const q=tasks(idx,num)[j],opts=q[1],key=id(idx,j);
 sel=j;
 const level=j<3?T('সহজ','Easy'):j<7?T('মাঝারি','Medium'):T('কঠিন','Hard');
 let order=opts?.map((_,k)=>k);
 if(order)for(let k=order.length-1;k;k--){let m=Math.floor(Math.random()*(k+1));[order[k],order[m]]=[order[m],order[k]]}
 current.innerHTML='<div class="ss-picker">'+names().map((s,k)=>btn('q:'+k,(k+1)+(h[id(idx,k)]?.ok?' ✓':h[id(idx,k)]?' ↺':''),k===j?'ss-main':'')).join('')+'</div><strong>'+level+' · '+names()[j]+'</strong><p>'+esc(q[0])+'</p>'+
 (opts===null?'<input inputmode="text" aria-label="'+T('সংখ্যায় উত্তর','Numeric answer')+'" placeholder="'+T('সংখ্যায় উত্তর','Numeric answer')+'">'+btn('number',T('যাচাই','Check'),'ss-main')+btn('new',T('মান বদলাও','Change values')):opts.length?order.map(k=>btn('pick:'+k,opts[k])).join(''):'<textarea aria-label="'+T('খসড়া','Scratchpad')+'" placeholder="'+T('এখানে নিজের সমাধান লেখো বা খাতায় করো।','Write your attempt here or on paper.')+'"></textarea>')+
 '<div class="ss-response" role="status"></div>'+btn('reveal',T('সমাধান দেখো','Show solution'))+(j<9?btn('q:'+(j+1),T('পরের প্রশ্ন','Next problem')+' →'):btn('open:5',T('আমার পথ','My path')))
}
function grade(answer){
 const q=tasks(idx,num)[sel],opts=q[1],h=history(),key=id(idx,sel),out=current.querySelector('.ss-response'),self=opts?.length===0;
 const ok=answer===q[2],show=answer===null;
 if(!show){
 const was=h[key];h[key]={version:2,num,ok:self?answer===1:ok,errors:(was?.errors||0)+Number(self?!answer:!ok),at:Date.now()};save('tocStudio1',h);
 current.querySelector('[data-ss="q:'+sel+'"]').textContent=(sel+1)+(h[key].ok?' ✓':' ↺')
 }
 const choice=opts?.length?opts[q[2]]:q[2];
 const why=!show&&!ok&&!self?(opts?(sel===0||sel===1?T('তোমার নির্বাচনটি বোঝায় ','Your selection belongs with ')+tutorLessons[idx].symbols.find(r=>r.includes(opts[answer]))?.[sel===0?0:lang()?2:1]:T('তুমি বেছেছ ','You chose ')+opts[answer]):T('তোমার উত্তর সঠিক মান থেকে ','Your answer is off by ')+Math.abs(answer-choice)+T(' ঘর। ',' units. ')):'';
 out.innerHTML='<div class="ss-box"><strong>'+(show?T('সমাধান','Solution'):(self?answer:ok)?T('✓ মিলেছে','✓ Correct'):T('আবার চেষ্টা করো','Try again'))+'</strong><p>'+esc(why)+'</p>'+(self?'':'<b>'+esc(String(choice))+'</b>')+'<p>'+esc(q[3])+'</p>'+
 (self&&show?btn('self:1',T('আমার উত্তর মিলেছে','My answer matches'))+btn('self:0',T('আরও চর্চা চাই','Review again')):'')+(!show&&!h[key].ok?btn('q:'+sel,T('আবার করো','Retry'))+btn('open:1',T('ব্যাখ্যায় ফিরি','Review the method')):'')+'</div>'
}
function go(i,k,j){
 loadLesson(i);root=document.getElementById('studio');idx=i;current=root.querySelector('.ss-body');open(k,j);if(k!==1)root.scrollIntoView({block:'start'})
}
document.addEventListener('toggle',e=>{if(e.target.matches?.('#studio .pad')&&e.target.open&&!e.target.querySelector('canvas'))attachPad(e.target,lang())},true);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-ss]');
 if(!b){if(auto&&e.target.closest('button')){stopBoard();if(root?.isConnected)frame()}return}
 const was=auto;stopBoard();root=b.closest('#studio');idx=Number(root.dataset.topic);current=root.querySelector('.ss-body');
 const [a,x,y]=b.dataset.ss.split(':');let n=+x;
 if(a==='exam'){markTest();return}
 if(a==='lesson'){go(n,1);return}
 if(a==='proof'){
 const check=proofChecks[sel];b.parentElement.nextElementSibling.textContent=(check[2]===n?'✓ ':T('আবার ভাবো। ','Reconsider. '))+check[3+Number(lang())];return
 }
 if(a==='open')return open(n,y===undefined?undefined:+y);
 if(a==='goto')return go(n,4,+y);
 if(a==='base')return go(n,1);
 if(a==='map')return showOverview();
 if(a==='q')return problem(n);
 if(a==='new'){num=num===8?3:num+1;return problem(sel)}
 if(a==='pick'||a==='self')return grade(n);
 if(a==='reveal')return grade(null);
 if(a==='number'){
 const raw=current.querySelector('input').value.trim().replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)).replace('−','-');
 if(!/^[+-]?\d+$/.test(raw)||!Number.isSafeInteger(Number(raw))){current.querySelector('.ss-response').textContent=T('একটি পূর্ণসংখ্যা লেখো।','Enter an integer.');return}return grade(Number(raw))
 }
 if(a==='play'||a==='voice'){if(typeof stopPlay==='function')stopPlay();if(was&&a==='play')return frame();if(pos===seq.length-1)pos=0;if(tab===2&&pos===0&&a==='play')pos=1;return run(a==='voice')}
 pos=a==='reset'?0:Math.max(0,Math.min(seq.length-1,pos+(a==='next'?1:-1)));frame()
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&auto){stopBoard();if(root.isConnected)frame()}});

let testItems;
function startTest(){
 const past=readStore('tocExam3',{})[idx],n=past?.n?3+(past.n-2+Math.floor(Math.random()*5))%6:3+Math.floor(Math.random()*6),qs=tasks(idx,n);
 testItems=[1,2,4,6,8].map(j=>({j,q:qs[j],n}));
 current.innerHTML='<p>'+esc(lessons[idx].t)+'</p><p>'+T('৫টির মধ্যে অন্তত ৪টি এবং শেষ অঙ্কটি ঠিক হলে পরের পাঠের সুপারিশ পাবে। সব উত্তর দিয়ে একবারে মিলিয়ে দেখো।','Score at least 4 of 5 including the final challenge to advance. Submit all answers together.')+(past?T(' আগের ফল ',' Last score ')+past.score+'/5':'')+'</p>'+
 testItems.map(({q},i)=>'<fieldset><legend>'+(i+1)+' · '+esc(q[0])+'</legend>'+(q[1]?q[1].map((v,k)=>'<label><input type="radio" name="mt'+i+'" value="'+k+'"> '+esc(v)+'</label>').join(''):'<input type="text" aria-label="'+T('উত্তর ','Answer ')+(i+1)+'">')+'</fieldset>').join('')+btn('exam',T('ফল দেখি','Submit test'),'ss-main')+'<div role="status"></div>';
}
function markTest(){
 const picks=Array.from(current.querySelectorAll('fieldset'),el=>el.querySelector('input:checked,input[type=text]')?.value.trim().replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)).replace('−','-'));
 const out=current.querySelector('[role=status]');
 if(picks.some(v=>!v||!/^[-+]?[0-9]+$/.test(v)||!Number.isSafeInteger(+v))){out.textContent=T('সব উত্তর দাও। অঙ্কে পূর্ণসংখ্যা লেখো।','Complete every item using integers for calculations.');return}
 const h=history();let score=0;
 const review=testItems.map(({q,j,n},i)=>{
 const ok=+picks[i]===q[2],key=id(idx,j);
 if(ok)score++;
 h[key]={version:2,num:n,ok,errors:(h[key]?.errors||0)+Number(!ok),at:Date.now()};
 return '<div class="ss-box"><b>'+(ok?'✓ ':'✗ ')+(i+1)+' · '+esc(q[0])+'</b><p>'+T('তোমার উত্তর ','Your answer ')+esc(q[1]?.[+picks[i]]??picks[i])+' → '+esc(q[1]?.[q[2]]??q[2])+'</p>'+esc(q[3])+(ok?'':btn('open:4:'+j,T('আবার চেষ্টা','Retry')))+'</div>'
 }).join('');
 save('tocStudio1',h);
 const pass=score>=4&&h[id(idx,8)].ok,old=readStore('tocExam3',{});old[idx]={pass,score,n:testItems[0].n};save('tocExam3',old);
 current.innerHTML='<strong>'+score+'/5 · '+(pass?T('লক্ষ্য পূরণ হয়েছে','Target reached'):T('ভুলগুলো দেখে আবার দাও','Review and retry'))+'</strong><div>'+(pass&&idx<69?btn('lesson:'+(idx+1),T('পরের পাঠ · ','Next lesson · ')+lessons[idx+1].t,'ss-main'):btn('open:1',T('মূল পাঠ আবার দেখি','Review this lesson')))+btn('open:8',T('আবার পরীক্ষা','Retake'))+'</div>'+review
}
window.showReadingBoard=section=>{
 if(!section){stopBoard();root=null;return}
 if(section===root)return;
 root=section;
 idx=Number(root.dataset.topic);
 current=root.querySelector('.ss-body');
 open(0);
};
window.classStudio=home=>shell(home?Math.max(0,lessons.findIndex((_,i)=>!done.has(i))):index,home);
})();
