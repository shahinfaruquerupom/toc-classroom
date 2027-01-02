"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=x=>String(x).replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[a]));
const bn=n=>String(n).replace(/\d/g,c=>"০১২৩৪৫৬৭৮৯"[Number(c)]);
const readStore=globalThis.tocAccount?.read??((key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}});
const save=globalThis.tocAccount?.write??((k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}});
let done=new Set(readStore("tocDone",[]).filter(i=>lessons[i])), theme=readStore("tocTheme","light"), index=-1, openGroups=new Set([0]), selectedAnswer=null, frames=[], step=0, timer=null, simData={}, inputValue="", choiceValue="", showingOverview=true;
const groupIndices=c=>lessons.map((l,i)=>l.c===c?i:-1).filter(i=>i>=0);
function progress(){const percent=Math.round(done.size/lessons.length*100);$("#percent").textContent=percent+"%";$("#bar").style.width=percent+"%";$("#progressText").textContent=bn(done.size)+" / "+bn(lessons.length)+" পাঠ সম্পন্ন";}
function renderNav(){
 const query=$("#search").value.trim().toLowerCase();let found=0;
 $("#curriculum").innerHTML=chapters.map((c,i)=>{
  const ids=groupIndices(i).filter(j=>!query||[lessons[j].t,lessons[j].b,lessons[j].lead,c.title,c.bn].join(" ").toLowerCase().includes(query));found+=ids.length;
  if(!ids.length)return "";
  const isOpen=query||openGroups.has(i),completed=groupIndices(i).filter(j=>done.has(j)).length;
  return '<div class="course-group '+(isOpen?"open":"")+'"><button class="group-title" data-group="'+i+'" aria-expanded="'+!!isOpen+'"><span class="group-icon">'+esc(c.icon)+'</span><div>'+esc(c.title)+'<small>'+esc(c.bn)+' · '+completed+'/'+groupIndices(i).length+'</small></div><span class="group-caret">'+(isOpen?"▾":"▸")+'</span></button><div class="lesson-links">'+ids.map(j=>'<button data-lesson="'+j+'" class="lesson-link '+(index===j&&!showingOverview?"active ":"")+(done.has(j)?"done":"")+'"><span class="status">'+(done.has(j)?"✓":"")+'</span><span>'+esc(lessons[j].t)+'</span></button>').join("")+'</div></div>';
 }).join("")||'<div class="empty-results">মিল পাওয়া যায়নি। অন্য শব্দ লিখে দেখো।</div>';progress();
}
function setTheme(){document.documentElement.classList.toggle("dark",theme==="dark");$("#theme").textContent=theme==="dark"?"☀":"☾";save("tocTheme",theme);if(index>=0&&!showingOverview)renderFrame();}
function closeMenu(){$("#sidebar").classList.remove("visible")}
function showOverview(){
 stopPlay();showingOverview=true;index=-1;renderNav();closeMenu();
 const next=lessons.findIndex((_,i)=>!done.has(i));let current=next===-1?0:next;
 $("#mainContent").innerHTML='<section class="overview-hero"><div class="eyebrow">THEORY OF COMPUTATION · LEARNING PATH</div><h1>কম্পিউটেশন বুঝি,<br>একদম গোড়া থেকে।</h1><p>একজন টিউটরের মতো করে সাজানো বাংলা নোট, প্রতিটি ধারণার worked example, ইন্টার‌্যাক্টিভ মেশিন ও ছোট কুইজ। নিজের গতিতে শিখো, পরীক্ষা করো, তারপর পরের পাঠে যাও।</p><button class="action" data-lesson="'+current+'">'+(done.size?"শেখা চালিয়ে যাও":"প্রথম পাঠ শুরু করো")+'</button></section>'+classStudio(true)+'<div class="overview-stats"><div class="stat"><strong>'+bn(lessons.length)+'</strong><span>সম্পূর্ণ পাঠ</span></div><div class="stat"><strong>'+bn(coreChapterCount)+'</strong><span>মূল অধ্যায়</span></div><div class="stat"><strong>'+bn(done.size)+'</strong><span>তোমার সম্পন্ন পাঠ</span></div></div><h2 class="section-heading">তোমার শেখার পথ</h2><div class="chapter-grid">'+chapters.slice(0,coreChapterCount).map((c,i)=>{const list=groupIndices(i),n=list.filter(j=>done.has(j)).length;return '<button class="chapter-card" data-lesson="'+(list.find(j=>!done.has(j))??list[0])+'"><span class="chapter-icon" style="color:'+c.color+'">'+esc(c.icon)+'</span><div class="content"><small>'+esc(c.level)+' · '+bn(list.length)+' পাঠ</small><strong>'+esc(c.title)+'</strong><p>'+esc(c.bn)+'</p><div class="mini-progress"><span style="width:'+n/list.length*100+'%"></span></div></div></button>'}).join("")+'</div><h2 class="section-heading">কীভাবে পড়বে?</h2><section class="panel"><p>প্রথমে সহজ ব্যাখ্যা, চিহ্ন ও formal definition বুঝে নাও। তারপর কারণসহ লাইভ উদাহরণটি ধাপে ধাপে চালাও। নিজের input দিয়ে DFA, NFA, regex, PDA ও TM-এর মতো lab পরীক্ষা করো। শেষে কুইজে উত্তর দিয়ে পাঠটি সম্পন্ন করো।</p><p>প্রতিটি অধ্যায়ের আগের ধারণা পরের অধ্যায়ে কাজে লাগবে। Advanced topics-এ যাওয়ার আগে Finite Automata, Regular Languages ও CFG/PDA ভালোভাবে অনুশীলন করো।</p></section>'+learnerGuide(false)+renderExamSections();window.scrollTo(0,0);
}
function loadLesson(i){
 i=Number(i);if(!lessons[i])return;stopPlay();index=i;showingOverview=false;selectedAnswer=null;const l=lessons[i],c=chapters[l.c];openGroups.add(l.c);$("#search").value="";renderNav();closeMenu();initSim();
 $("#mainContent").innerHTML='<div class="breadcrumbs"><button class="subtle" id="backMap">কোর্স ম্যাপ</button><span>›</span><span>'+esc(c.title)+'</span><span>›</span><b>পাঠ '+bn(groupIndices(l.c).indexOf(i)+1)+'</b></div><section class="lesson-hero"><div class="lesson-topline"><span class="chapter-label">'+esc(c.title)+'</span><span class="pill">'+esc(c.level)+'</span><span class="pill">'+bn(i+1)+' / '+bn(lessons.length)+'</span></div><h1>'+esc(l.t)+'</h1><div class="translated">'+esc(l.b)+'</div><p class="lead">'+esc(l.lead)+'</p>'+prerequisiteMarkup(i,false)+tutorJump(false)+'</section>'+classStudio(false)+'<div class="main-grid"><div><section class="panel notes" id="lessonNotes"><h2><span class="section-icon">≡</span> বিস্তারিত নোট</h2>'+tutorIntroduction(i,false)+'<div class="formal-label">গাণিতিক সংজ্ঞা</div><div class="formal">'+esc(l.formal)+'</div>'+tutorMethod(i,false)+l.notes.map(p=>'<p>'+esc(p)+'</p>').join("")+'</section><div class="subcards"><section class="callout"><h3>বাস্তবে কী কাজে লাগে?</h3><p>'+esc(l.use)+'</p></section><section class="callout tip"><h3>পরীক্ষার জন্য মনে রাখো</h3><p>'+esc(l.tip)+'</p></section></div></div><section class="panel lab-panel" id="lessonLab"><div class="lab-head"><h2><span class="section-icon">▷</span> লাইভ উদাহরণ</h2><span class="live">Interactive lab</span></div><div class="lab-content"><p class="example-text">'+esc(l.ex)+'</p>'+labGuide(l.sim,false)+'<div id="inputPanel"></div><div class="controls" style="margin:0 0 13px"><button class="secondary" id="resetSim">↺ রিসেট</button><button class="secondary" id="prevStep">আগের ধাপ</button><button class="action" id="nextStep">পরের ধাপ</button><button class="secondary" id="playSim">▶ প্লে</button></div><div class="lab-stage"><div class="sim-visual" id="visual" aria-live="polite"></div><section class="tutor-reason" id="tutorReason" aria-live="polite"></section></div><div class="step-meter" id="meter"></div><div class="tiny" id="stepLabel"></div><ol class="steps-list" id="stepsList"></ol><details class="tutor-trace" id="tutorTrace"></details></div></section></div>'+practiceMarkup(i,false)+'<section class="panel quiz-panel"><h2><span class="section-icon">?</span> নিজেকে যাচাই করো</h2><p class="question">'+esc(l.q)+'</p><div class="answers" id="answers"></div><div id="feedback"></div></section><div class="lesson-nav"><button class="secondary" data-lesson="'+(i-1)+'" '+(i===0?"disabled":"")+' >আগের পাঠ</button><div class="right"><button id="completeBtn" class="secondary">'+(done.has(i)?"✓ সম্পন্ন হয়েছে":"সম্পন্ন হিসেবে চিহ্নিত করো")+'</button><button class="action" id="nextLesson">'+(i===lessons.length-1?"কোর্স ম্যাপ":"পরের পাঠ")+'</button></div></div>';
 renderInputs();renderFrame();renderQuiz();window.scrollTo(0,0);save("tocLastLesson",i);
}
function renderQuiz(){const l=lessons[index];$("#answers").innerHTML=l.answers.map((a,i)=>'<button class="answer '+(selectedAnswer!==null&&i===selectedAnswer?(i===l.correct?"correct":"wrong"):"")+'" data-answer="'+i+'"><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(a)+'</span></button>').join("");$("#feedback").innerHTML=selectedAnswer===null?'<div class="feedback">একটি উত্তর বেছে নাও। তারপর ব্যাখ্যা দেখো।</div>':selectedAnswer===l.correct?'<div class="feedback success">✓ সঠিক! '+esc(l.why)+'</div>':'<div class="feedback error">এবার হয়নি। '+esc(l.why)+' আবার চেষ্টা করো।</div>';}
function toast(str){const t=$("#toast");t.textContent=str;t.style.display="block";clearTimeout(toast.timeout);toast.timeout=setTimeout(()=>t.style.display="none",2600)}
function toggleDone(){if(done.has(index)){done.delete(index);toast("পাঠটি অসম্পন্ন করা হয়েছে।")}else{done.add(index);toast("দারুণ! পাঠটি সম্পন্ন।")}save("tocDone",[...done]);renderNav();$("#completeBtn").textContent=done.has(index)?"✓ সম্পন্ন হয়েছে":"সম্পন্ন হিসেবে চিহ্নিত করো"}
const definitions={
 dfa:{input:"1011",label:"Binary string (0 বা 1)",regex:/^[01]{0,24}$/},
 suffix:{input:"11001",label:"Binary string (0 বা 1)",regex:/^[01]{0,24}$/},
 nfa:{input:"10101",label:"Binary string (0 বা 1)",regex:/^[01]{0,24}$/},
 regex:{input:"11001",label:"Binary string (0 বা 1)",regex:/^[01]{0,24}$/,choices:[["suffix","(0+1)*01"],["blocks","0*1*"],["pair","(01)*"]]},
 pda:{input:"aaabbb",label:"String (a বা b)",regex:/^[ab]{0,16}$/},
 brackets:{input:"(()())",label:"Parentheses ( ) [ ] { }",regex:/^[()[\]{}]{0,16}$/},
 tm:{input:"111",label:"Unary input (শুধু 1)",regex:/^1{0,12}$/},
 mark:{input:"aabb",label:"String (a বা b)",regex:/^[ab]{0,10}$/},
 pump:{input:"2",label:"Pumping times i (0–6)",regex:/^[0-6]$/},
 grammar:{input:"3",label:"জোড়ার সংখ্যা n (0–8)",regex:/^[0-8]$/},
 growth:{input:"8",label:"Input size n (1–20)",regex:/^(?:[1-9]|1[0-9]|20)$/}
};
function initSim(){const l=lessons[index];let config=definitions[l.sim];if(l.t==="What is Theory of Computation?"&&l.sim==="dfa")inputValue="10110";else inputValue=config?.input??"";choiceValue=config?.choices?.[0][0]??"";step=0;makeFrames();}
function renderInputs(){
 const l=lessons[index], config=definitions[l.sim], box=$("#inputPanel");if(!config){box.innerHTML="";return;}
 box.innerHTML='<form class="input-row" id="testForm">'+(config.choices?'<div class="field"><label for="choice">'+esc(config.choiceLabel||"Regular expression")+'</label><select id="choice">'+config.choices.map(([v,label])=>'<option value="'+v+'" '+(v===choiceValue?"selected":"")+'>'+esc(label)+'</option>').join("")+'</select></div>':"")+'<div class="field"><label for="simInput">'+esc(config.label)+'</label><input id="simInput" value="'+esc(inputValue)+'" autocomplete="off" spellcheck="false" maxlength="24" placeholder="ε (খালি ইনপুট)"></div><button class="action" type="submit">ইনপুট সেট করো</button></form><div id="inputError" class="tiny" style="color:var(--red)"></div>';
}
function makeFrames(){
 const l=lessons[index],type=l.sim,w=inputValue;frames=[];simData={type,w};
 const f=(label,extra={})=>frames.push({label,...extra});
 if(["dfa","suffix","nfa"].includes(type)){
   let states=type==="dfa"?["E","O"]:["q₀","q₁","q₂"],final=type==="dfa"?"E":"q₂";simData.states=states;simData.final=final;
   let active=[states[0]];f("শুরু: "+(type==="nfa"?"active state set ":"")+active.join(", "),{active:[...active],pos:0});
   for(let i=0;i<w.length;i++){
     let ch=w[i],old=[...active];
     if(type==="dfa")active=[ch==="0"?active[0]:active[0]==="E"?"O":"E"];
     else if(type==="suffix"){active=[ch==="0"?"q₁":active[0]==="q₁"?"q₂":"q₀"];}
     else{active=["q₀"];if(ch==="0")active.push("q₁");if(ch==="1"&&old.includes("q₁"))active.push("q₂");}
     f(old.join(", ")+" — "+ch+" → "+active.join(", ")+(type==="dfa"?(active[0]==="E"?" (জোড়)":" (বিজোড়)"):""),{active:[...active],pos:i+1,read:ch,prevActive:old});
   }
   let accepted=active.includes(final);f((accepted?"Accept":"Reject")+": পুরো input শেষ। "+(accepted?"Final state পাওয়া গেছে।":"Final state নেই।"),{active:[...active],pos:w.length,result:accepted});
 }else if(type==="pda"||type==="brackets"){
   let stack=["Z₀"],reject=false,phase="push",match={")":"(","]":"[","}":"{"};f("শুরু: stack-এ শুধু Z₀।",{stack:[...stack],pos:0,state:"START"});
   for(let i=0;i<w.length;i++){
    const ch=w[i];let msg="",op="";
    if(type==="pda"){
      if(ch==="a"&&phase==="push"){stack.push("A");msg="a পড়ি → A push।";op="PUSH"}
      else if(ch==="b"&&stack.length>1){phase="pop";stack.pop();msg="b পড়ি → A pop।";op="POP"}
      else{reject=true;msg=ch==="a"?"b phase-এর পরে a — ভুল order।":"b পড়তে A নেই।";op="ERROR"}
    }else{
      if("([{".includes(ch)){stack.push(ch);msg=ch+" → opening bracket push।";op="PUSH"}
      else if(stack.at(-1)===match[ch]){stack.pop();msg=ch+" → matching opening pop।";op="POP"}
      else{reject=true;msg=ch+" → matching opening নেই বা ভুল nesting।";op="ERROR"}
    }
    f(msg,{stack:[...stack],pos:i+1,state:op,...(reject?{result:false}:{})});if(reject)break;
   }
   if(!reject){let accept=stack.length===1;f(accept?"Accept — input শেষ, stack bottom।":"Reject — stack-এ unmatched symbols আছে।",{stack:[...stack],pos:w.length,state:"HALT",result:accept})}
 }else if(type==="tm"){
   let tape=[...w,"B","B"];f("শুরু: head প্রথম cell-এ, state q_scan।",{tape:[...tape],head:0,state:"q_scan"});
   for(let i=0;i<w.length;i++)f("1 পড়ি, 1 রাখি, head ডানে সরাই।",{tape:[...tape],head:i+1,state:"q_scan"});
   tape[w.length]="1";f("Blank B → 1 লিখি। মেশিন halt করে। Output: "+tape.filter(x=>x==="1").join(""),{tape:[...tape],head:w.length+1,state:"q_accept",result:true});
 }else if(type==="mark"){
   const tape=[...w,"B"];f("শুরু: input tape-এ, head প্রথম cell-এ।",{tape:[...tape],head:0,state:"q_start"});
   if(!/^a*b*$/.test(w)){f("Reject: আগে a*, পরে b* হতে হবে।",{tape:[...tape],head:0,state:"q_reject",result:false});return}
   let a=tape.indexOf("a"),error=false;
   while(a!==-1){
     tape[a]="X";f("প্রথম unmarked a → X।",{tape:[...tape],head:a,state:"q_find_b"});
     let b=tape.indexOf("b");if(b===-1){f("Reject: matching b নেই।",{tape:[...tape],head:tape.length-1,state:"q_reject",result:false});error=true;break;}
     tape[b]="Y";f("প্রথম unmarked b → Y।",{tape:[...tape],head:b,state:"q_return"});
     f("Head বামে ফিরে পরের unmarked a খোঁজে।",{tape:[...tape],head:0,state:"q_find_a"});a=tape.indexOf("a");
   }
   if(!error){const ok=!tape.includes("b");f(ok?"Accept: সব a ও b pair matched।":"Reject: অতিরিক্ত b আছে।",{tape:[...tape],head:Math.max(0,tape.indexOf("b")),state:ok?"q_accept":"q_reject",result:ok})}
 }else if(type==="regex"){
    let re={suffix:/^[01]*01$/,blocks:/^0*1*$/,pair:/^(01)*$/}[choiceValue],pat=definitions.regex.choices.find(x=>x[0]===choiceValue)[1];
    simData.pattern=pat;f("Pattern: "+pat,{pos:0,phase:"Pattern"});
    for(let i=0;i<w.length;i++)f("পড়া অংশ: "+w.slice(0,i+1)+" — pattern match এখনও পরীক্ষা হচ্ছে।",{pos:i+1,phase:"পড়া অংশ"});
    let ok=re.test(w);f(ok?"পুরো string pattern-এর সঙ্গে মেলে। Accept।":"পুরো string pattern-এর সঙ্গে মেলে না। Reject।",{pos:w.length,phase:"ফল",result:ok});
 }else if(type==="pump"){
   let n=Number(w),x="0",y="00",z="01111",pumped=x+y.repeat(n)+z;
   f("Original w=00001111; p=4।",{parts:[x,y,z],labels:["x","y","z"]});
   f("y=00; repeat count i="+n+"।",{parts:[x,y,z],labels:["x","y","z"]});
   f("xyⁱz = "+pumped,{parts:[x,y.repeat(n)||"ε",z],labels:["x","yⁱ","z"]});
   let zeros=(pumped.match(/0/g)||[]).length;f(zeros===4?"0 এবং 1 সমান (i=1, original)।":"0-এর সংখ্যা "+zeros+", 1-এর সংখ্যা 4; language-এ নেই।",{parts:[pumped],labels:["Pumped string"],result:zeros===4});
 }else if(type==="grammar"){
   let n=Number(w);f("Start symbol S।",{word:"S"});
   for(let i=1;i<=n;i++)f("S→aSb প্রয়োগ: "+i+" বার।",{word:"a".repeat(i)+"S"+"b".repeat(i)});
   f("S→ε: সব nonterminal শেষ।",{word:"a".repeat(n)+"b".repeat(n)||"ε",result:true});
 }else if(type==="growth"){
   const n=Number(w);for(const val of [...new Set([1,Math.min(4,n),Math.min(8,n),n])])f("n="+val+" → n="+val+", n²="+val*val+", 2ⁿ="+2**val,{n:val});
 }else if(type==="hierarchy"){l.steps.forEach((s,i)=>f(s,{hierarchy:i}));}
 else if(type==="classes"){l.steps.forEach((s,i)=>f(s,{hierarchy:i}));}
 else if(type==="tree"){l.steps.forEach((s,i)=>f(s,{depth:i}));}
 else if(type==="strings"){l.steps.forEach((s,i)=>f(s,{words:i===0?["ε"]:i===1?["a","b"]:i===2?["aa","ab","ba","bb"]:["ε","a","b","aa","ab","ba","bb","…"]}));}
 else{l.steps.forEach(s=>f(s));}
}
function symbolRow(w,pos){return '<div class="symbols">'+(w.length?[...w].map((c,i)=>'<span class="symbol '+(i<pos?"read":i===pos?"current":"")+'">'+esc(c)+'</span>').join(""):'<span class="symbol">ε</span>')+'</div>'}
function resultBadge(f){return "result" in f?'<span class="output '+(f.result?"accept":"reject")+'">'+(f.result?"ACCEPT ✓":"REJECT ✕")+'</span>':'<span class="output">RUNNING</span>'}
function renderFrame(){
 if(showingOverview||!$("#visual"))return;const l=lessons[index],type=l.sim,f=frames[step];if(!f)return;const vis=$("#visual"),caption='<div class="sim-caption">'+esc(f.label)+'</div>';let html="";
 if(["dfa","suffix","nfa"].includes(type)){html='<div class="sim-row"><span class="tiny">INPUT TAPE</span>'+resultBadge(f)+'</div>'+symbolRow(inputValue,f.pos)+'<canvas id="diagram" width="600" height="245" aria-label="Finite automaton state diagram"></canvas><div class="sim-row"><span class="tiny">Active: '+esc(f.active.join(", "))+'</span><span class="tiny">পড়া হয়েছে '+bn(f.pos)+' / '+bn(inputValue.length)+'</span></div>'+caption;}
 else if(type==="pda"||type==="brackets"){html='<div class="sim-row"><span class="tiny">INPUT</span>'+resultBadge(f)+'</div>'+symbolRow(inputValue,f.pos)+'<div class="stack-zone"><div><div class="stack-label">STACK (TOP)</div><div class="stack-box">'+f.stack.map((v,i)=>'<div class="stack-item '+(i===0?"bottom":"")+'">'+esc(v)+'</div>').join("")+'</div></div><span class="output">'+esc(f.state)+'</span></div>'+caption;}
 else if(type==="tm"||type==="mark"){html='<div class="sim-row"><span class="tiny">STATE: '+esc(f.state)+'</span>'+resultBadge(f)+'</div><div class="tiny">READ / WRITE TAPE</div><div class="tape">'+f.tape.map((v,i)=>'<span class="cell '+(i===f.head?"head":"")+'">'+esc(v==="B"?"□":v)+'</span>').join("")+'</div>'+caption;}
 else if(type==="regex"){html='<div class="sim-row"><span class="tiny">PATTERN</span>'+resultBadge(f)+'</div><div class="formal" style="margin:0;width:100%;text-align:center">'+esc(simData.pattern)+'</div>'+symbolRow(inputValue,f.pos)+caption}
 else if(type==="pump"){html='<div class="sim-row"><span class="tiny">STRING DECOMPOSITION</span><span class="output">'+(step>=2?"PUMPED":"ORIGINAL")+'</span></div><div class="word-parts">'+f.parts.map((p,i)=>'<div style="text-align:center"><span class="tiny">'+esc(f.labels[i])+'</span><div class="part '+(i===1?"hot":"")+'">'+esc(p)+'</div></div>').join("")+'</div>'+caption;}
 else if(type==="grammar"){html='<div class="sim-row"><span class="tiny">PRODUCTION</span><span class="output">'+(f.result?"TERMINAL STRING":"DERIVING")+'</span></div><div class="formal" style="margin:0;width:100%;text-align:center">S → aSb | ε</div><div class="word-parts">'+[...f.word].map(v=>'<span class="part '+(v==="S"?"hot":"")+'">'+esc(v)+'</span>').join("")+'</div>'+caption;}
 else if(type==="growth"){const vals=[f.n,f.n*f.n,2**f.n],max=Math.max(...vals),colors=["#1e9b89","#516ce4","#df8841"];html='<div class="sim-row"><span class="tiny">INPUT SIZE</span><span class="output">n = '+f.n+'</span></div><div class="bars">'+vals.map((v,i)=>'<div class="bar-row"><span>'+["n","n²","2ⁿ"][i]+'</span><div class="track"><div class="fill" style="width:'+Math.max(1,Math.log2(v+1)/Math.log2(max+1)*100)+'%;background:'+colors[i]+'"></div></div><b>'+v.toLocaleString("en-US")+'</b></div>').join("")+'</div><span class="tiny">বারের দৈর্ঘ্য logarithmic scale</span>'+caption;}
 else if(type==="hierarchy"||type==="classes"){const classes=type==="classes"?["PSPACE","NP","P","NL","L"]:["Recognizable","Decidable","Context-sensitive","Context-free","Regular"];function nested(i){return '<div class="class-box">'+classes[i]+(i+1<classes.length?nested(i+1):"")+'</div>'}html=nested(0)+(type==="classes"?'<span class="tiny">Containment দেখানো হয়েছে; সব containment strict কি না জানা নেই।</span>':'')+caption;}
 else if(type==="tree"){html='<canvas class="svg-tree" id="treeDiagram" width="560" height="260" aria-label="Parse tree E to E plus T"></canvas>'+caption;}
 else if(type==="strings"){html='<div class="sim-row"><span class="tiny">Σ = {a,b}</span><span class="output">Length '+(step<3?step:"0…∞")+'</span></div><div class="word-parts">'+f.words.map(v=>'<span class="part">'+esc(v)+'</span>').join("")+'</div>'+caption;}
 else{html='<div class="flow-node">'+(step===0?"শুরু: ধাপ ১":"ধাপ "+bn(step+1))+'</div>'+(step>0?'<div class="tiny">'+esc(frames[step-1].label)+'</div><div class="flow-line"></div>':'')+'<div class="flow-step" key="'+step+'">'+esc(f.label)+'</div>'+(step===frames.length-1?'<span class="output">উদাহরণ সম্পন্ন ✓</span>':'<span class="tiny">পরের ধাপে গিয়ে দেখো কী হয়</span>');}
 vis.innerHTML=html;if($("#diagram"))drawMachine($("#diagram"),type,f.active,f);if($("#treeDiagram"))drawTree($("#treeDiagram"),f.depth);
 $("#stepLabel").textContent="ধাপ "+bn(step+1)+" / "+bn(frames.length);$("#prevStep").disabled=step===0;$("#nextStep").disabled=step===frames.length-1;$("#nextStep").textContent=step===frames.length-1?"শেষ ধাপ":"পরের ধাপ";$("#playSim").textContent=timer?"❚❚ বিরতি":"▶ প্লে";
 $("#meter").innerHTML=frames.map((_,i)=>'<button class="'+(i===step?"active":i<step?"done":"")+'" data-step="'+i+'" title="ধাপ '+(i+1)+'" aria-label="ধাপ '+(i+1)+'"></button>').join("");
 $("#stepsList").innerHTML=frames.map((fr,i)=>'<li class="'+(i===step?"selected":i<step?"past":"")+'"><span>'+bn(i+1)+'</span><button data-step="'+i+'">'+esc(fr.label)+'</button></li>').join("");
}
function palette(){let cs=getComputedStyle(document.documentElement);return {text:cs.getPropertyValue("--text").trim(),muted:cs.getPropertyValue("--muted").trim(),accent:cs.getPropertyValue("--accent").trim(),surface:cs.getPropertyValue("--surface").trim(),border:cs.getPropertyValue("--border").trim(),bg:cs.getPropertyValue("--panel").trim(),active:cs.getPropertyValue("--accent2").trim()};}
function drawMachine(canvas,type,active,frame){
 const ctx=canvas.getContext("2d"),p=palette(),n=type==="dfa"?2:3,pts=n===2?[{x:183,y:126,name:"E"},{x:417,y:126,name:"O"}]:[{x:100,y:126,name:"q₀"},{x:300,y:126,name:"q₁"},{x:500,y:126,name:"q₂"}],r=31;
 ctx.clearRect(0,0,600,245);ctx.lineWidth=2.7;ctx.font="bold 18px Segoe UI, Arial";ctx.textAlign="center";ctx.textBaseline="middle";
 function arrow(x,y,angle,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-11*Math.cos(angle-.45),y-11*Math.sin(angle-.45));ctx.lineTo(x-11*Math.cos(angle+.45),y-11*Math.sin(angle+.45));ctx.closePath();ctx.fill()}
 function label(t,x,y,col){const width=ctx.measureText(t).width+12;ctx.fillStyle=p.bg;ctx.fillRect(x-width/2,y-12,width,24);ctx.fillStyle=col;ctx.fillText(t,x,y)}
 function edge(a,b,t,curve=0){
  const A=pts[a],B=pts[b],color=frame?.read && frame.prevActive?.includes(A.name) && t.split(",").map(v=>v.trim()).includes(frame.read) && active.includes(B.name)?p.accent:p.muted;ctx.strokeStyle=color;
  if(a===b){const x=A.x,y=A.y;ctx.beginPath();ctx.moveTo(x-17,y-26);ctx.bezierCurveTo(x-62,y-99,x+62,y-99,x+17,y-26);ctx.stroke();arrow(x+17,y-26,Math.atan2(73,-45),color);label(t,x,y-83,color);return;}
  let dx=B.x-A.x,sgn=Math.sign(dx),start={x:A.x+sgn*r,y:A.y},end={x:B.x-sgn*r,y:B.y},cy=A.y+curve,cx=(A.x+B.x)/2;ctx.beginPath();ctx.moveTo(start.x,start.y);ctx.quadraticCurveTo(cx,cy,end.x,end.y);ctx.stroke();arrow(end.x,end.y,Math.atan2(end.y-cy,end.x-cx),color);label(t,cx,A.y+curve/2+(curve<0?-12:curve>0?12:-15),color)
 }
 if(type==="dfa"){edge(0,0,"0");edge(1,1,"0");edge(0,1,"1",-57);edge(1,0,"1",57)}
 else if(type==="nfa"){edge(0,0,"0, 1");edge(0,1,"0");edge(1,2,"1")}
 else{edge(0,0,"1");edge(1,1,"0");edge(0,1,"0");edge(1,2,"1",-45);edge(2,1,"0",45);edge(2,0,"1",143)}
 ctx.strokeStyle=p.muted;ctx.beginPath();ctx.moveTo(pts[0].x-65,pts[0].y);ctx.lineTo(pts[0].x-r,pts[0].y);ctx.stroke();arrow(pts[0].x-r,pts[0].y,0,p.muted);
 pts.forEach((q,i)=>{const on=active.includes(q.name),final=type==="dfa"?i===0:i===2;ctx.fillStyle=on?p.active:p.surface;ctx.strokeStyle=on?p.accent:p.muted;ctx.lineWidth=on?4:2.4;ctx.beginPath();ctx.arc(q.x,q.y,r,0,Math.PI*2);ctx.fill();ctx.stroke();if(final){ctx.beginPath();ctx.arc(q.x,q.y,r-6,0,Math.PI*2);ctx.stroke()}ctx.fillStyle=on?p.accent:p.text;ctx.font="bold 21px Segoe UI, Arial";ctx.fillText(q.name,q.x,q.y);});
}
function drawTree(canvas,step){
 const ctx=canvas.getContext("2d"),p=palette(),nodes=[{x:280,y:26,t:"E",s:0},{x:127,y:85,t:"E",s:1,p:0},{x:280,y:85,t:"+",s:1,p:0},{x:433,y:85,t:"T",s:1,p:0},{x:127,y:145,t:"T",s:2,p:1},{x:127,y:205,t:"id",s:3,p:4},{x:433,y:145,t:"id",s:3,p:3}];
 ctx.clearRect(0,0,560,260);ctx.strokeStyle=p.muted;ctx.lineWidth=2;nodes.forEach(n=>{if(n.s<=step&&n.p!=null){let parent=nodes[n.p];ctx.beginPath();ctx.moveTo(parent.x,parent.y);ctx.lineTo(n.x,n.y);ctx.stroke()}});nodes.forEach(n=>{if(n.s<=step){ctx.fillStyle=p.active;ctx.strokeStyle=p.accent;ctx.beginPath();ctx.arc(n.x,n.y,22,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle=p.text;ctx.font="bold 18px Segoe UI";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(n.t,n.x,n.y)}});
}
function stopPlay(){if(timer){clearInterval(timer);timer=null}}
function setStep(n){stopPlay();step=Math.max(0,Math.min(frames.length-1,Number(n)));renderFrame()}
function play(){if(timer){stopPlay();renderFrame();return;}if(step===frames.length-1)step=0;timer=setInterval(()=>{if(step<frames.length-1){step++;if(step===frames.length-1)stopPlay();renderFrame()}else{stopPlay();renderFrame()}},950);renderFrame()}
$("#curriculum").addEventListener("click",e=>{const group=e.target.closest("[data-group]");if(group){const i=Number(group.dataset.group);openGroups.has(i)?openGroups.delete(i):openGroups.add(i);renderNav();return;}const b=e.target.closest("[data-lesson]");if(b)loadLesson(b.dataset.lesson)});
$("#search").addEventListener("input",renderNav);
$("#mainContent").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(b.dataset.lesson!==undefined){loadLesson(b.dataset.lesson);return;}if(b.dataset.step!==undefined){setStep(b.dataset.step);if(b.dataset.scrollLab!==undefined)($("#visual").closest('.lab-stage')||$("#visual")).scrollIntoView({behavior:"smooth",block:"center"});return;}if(b.dataset.answer!==undefined){selectedAnswer=Number(b.dataset.answer);renderQuiz();return;}switch(b.id){case"backMap":showOverview();break;case"nextStep":setStep(step+1);break;case"prevStep":setStep(step-1);break;case"resetSim":setStep(0);break;case"playSim":play();break;case"completeBtn":toggleDone();break;case"nextLesson":index===lessons.length-1?showOverview():loadLesson(index+1);break;}});
$("#mainContent").addEventListener("submit",e=>{if(e.target.id!=="testForm")return;e.preventDefault();const value=$("#simInput").value.trim(),config=definitions[lessons[index].sim];if(!config.regex.test(value)){$("#inputError").textContent="সঠিক ইনপুট দাও: "+config.label+"।";return;}$("#inputError").textContent="";inputValue=value;choiceValue=$("#choice")?.value??choiceValue;stopPlay();step=0;makeFrames();renderFrame()});
$("#theme").addEventListener("click",()=>{theme=theme==="light"?"dark":"light";setTheme()});$("#home").addEventListener("click",showOverview);$("#overviewBtn").addEventListener("click",showOverview);$("#menu").addEventListener("click",()=>$("#sidebar").classList.toggle("visible"));$("#main").addEventListener("click",()=>{if(innerWidth<=730)closeMenu()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
setTheme();showOverview();
