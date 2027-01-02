(()=>{
const T=(bn,en)=>document.documentElement.lang==='en'?en:bn;
const button=(key,label,attr='')=>'<button type="button" data-study="'+key+'" '+attr+'>'+esc(label)+'</button>';
const go=i=>'<button data-lesson="'+i+'">'+(i+1)+' · '+esc(lessons[i].t)+'</button>';
const box=(html,cls='')=>'<div class="box '+cls+'">'+html+'</div>';
const math=x=>'<div class="math">'+esc(x)+'</div>';
const para=x=>'<p>'+esc(x)+'</p>';
const fold=(label,html)=>'<details><summary>'+esc(label)+'</summary>'+html+'</details>';
const panel=(title,html,id='')=>'<section class="panel study" '+(id?'id="'+id+'"':'')+'><h2>'+esc(title)+'</h2>'+html+'</section>';
const opts=(xs,sel)=>xs.map((x,i)=>'<option value="'+i+'" '+(i===sel?'selected':'')+'>'+esc(x)+'</option>').join('');
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>i+a);
const stages=[[0,3,'ভাষা ও যুক্তি','Language and logic'],[4,18,'সসীম স্মৃতি','Finite memory'],[19,31,'ব্যাকরণ ও স্ট্যাক','Grammars and stacks'],[32,36,'টেপে গণনা','Tape computation'],[37,42,'কোন সমস্যা সমাধানযোগ্য','Computability'],[43,49,'সময় ও জায়গা','Complexity'],[50,57,'মিডটার্ম','Midterm'],[58,69,'ফাইনাল','Final']];
const scores=()=>readStore('tocReview2',{});
function record(id,ok){
 let data=scores();data[id]={ok,at:Date.now()};save('tocReview2',data);
}
function roadmap(){
 const data=scores(),weak=Object.keys(data).filter(k=>!data[k].ok).map(Number);
 const next=weak[0]??lessons.findIndex((l,i)=>!data[i]?.ok);
 return panel(T('নিজে শেখার পরিকল্পনা','Independent study plan'),
 para(T('একটি পাঠ পড়ো। উদাহরণের পরের ধাপ ঢেকে নিজে অনুমান করো। তারপর কুইজ দাও। ভুল হলে আগে সেই পাঠে ফেরো।','Read a lesson, predict the next step before revealing it, then answer its quiz. Revisit mistakes first.'))+
 box((weak.length?T('আবার দেখো','Review first'):T('পরের লক্ষ্য','Next goal'))+' '+(next<0?T('সব কুইজে সঠিক উত্তর দিয়েছ। এবার মডেল টেস্ট দাও।','All quizzes passed. Try a mock exam.'):go(next))+(weak.length>1?weak.slice(1).map(go).join(''):''))+
 fold(T('আট ধাপে পুরো পথ ও অধ্যায় পরীক্ষা','Eight stages and chapter tests'),stages.map(([a,b,bn,en],k)=>{
 const ids=range(a,b);return box('<b>'+(k+1)+' · '+T(bn,en)+'</b> · '+(a+1)+'–'+(b+1)+para(T('শেষ চেষ্টায় সঠিক ','Correct last time ')+ids.filter(i=>data[i]?.ok).length+'/'+ids.length)+go(ids.find(i=>!data[i]?.ok)??a)+button('test:'+k,T('অধ্যায় পরীক্ষা','Chapter test')))}).join(''))+
 fold(T('সময় ধরে মডেল টেস্ট','Timed mock exams'),para(T('দুই পরীক্ষাই বহুনির্বাচনী অনুশীলন। প্রতি প্রশ্নে ১। সময় শেষে জমা হবে। পাতা ছাড়লে চলমান পরীক্ষা বন্ধ হবে।','Both are practice MCQ tests, one point per question. Auto-submit at timeout. Leaving this page ends the attempt.'))+button('test:8','Midterm · 10 min')+button('test:9','Final · 15 min'))+
 '<div id="attempt"></div>'+para(T('প্রতি পাঠের সর্বশেষ উত্তর রাখা হয়। পরীক্ষার পর ফল ও ভুলের কারণ নিচে দেখো।','The latest result per lesson is stored in this browser. Review answers and reasons below after submitting.')),'studyPlan');
}
let examTimer;
function test(k){
 clearInterval(examTimer);
 const root=$('#attempt'),ids=k<8?range(...stages[k].slice(0,2)):k===8?range(50,57):range(58,69);
 if(root.querySelector('.clock'))return startClock(root);
 root.innerHTML='<h3>'+T('নিজেকে যাচাই','Knowledge check')+'</h3><span class="clock"></span>'+ids.map((i,j)=>{
 const l=lessons[i];return box('<b>'+(j+1)+'. '+esc(l.q)+'</b><div>'+l.answers.map((a,n)=>'<label style="display:block"><input type="radio" name="review'+i+'" value="'+n+'">'+esc(a)+'</label>').join('')+'</div>')}).join('')+button('submit',T('জমা দাও','Submit'),'class="primary"');
 root.dataset.kind=k===8?'mid':k===9?'final':'chapter';root.dataset.ids=ids.join(',');root.dataset.end=Date.now()+60000*(k===8?10:k===9?15:ids.length*2);
 root.scrollIntoView({block:'center'});startClock(root);
}
function startClock(root){
 function tick(){
 if(!root.isConnected||!root.querySelector('.clock')){clearInterval(examTimer);return}
 const sec=Math.ceil((+root.dataset.end-Date.now())/1000);
 if(sec<=0)return grade(root);
 root.querySelector('.clock').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
 }
 examTimer=setInterval(tick,500);tick();root.querySelector('h3').scrollIntoView({block:'center'});
}
function grade(root){
 clearInterval(examTimer);
 let count=0;const ids=root.dataset.ids.split(',').map(Number);
 const review=ids.map(i=>{
 const l=lessons[i],pick=root.querySelector('input[name="review'+i+'"]:checked'),ok=!!pick&&+pick.value===l.correct;
 if(ok)count++;record(i,ok);
 return box((ok?'✓ ':'✗ ')+esc(l.q)+para(T('তোমার উত্তর — ','You chose — ')+(pick?l.answers[pick.value]:'—'))+para(T('সঠিক — ','Correct — ')+l.answers[l.correct])+para(l.why)+(ok?'':go(i)),ok?'corrected':'retry')}).join('');
 window.tocAccount?.score(root.dataset.kind,count,ids.length);
 $('#studyPlan').outerHTML=roadmap();const r=$('#attempt');r.innerHTML='<h3>'+T('ফল ','Score ')+count+'/'+ids.length+'</h3>'+review;r.querySelector('h3').scrollIntoView({block:'center'});
}
const proofModes=['aⁿbⁿ','0ⁿ1³ⁿ','0²ⁿ1⁴ⁿ','aⁿbⁿcⁿ','aⁱbʲcᵏ · i < j < k'];
function splits(mode,p){
 const s=['a'.repeat(p)+'b'.repeat(p),'0'.repeat(p)+'1'.repeat(3*p),'0'.repeat(2*p)+'1'.repeat(4*p),'a'.repeat(p)+'b'.repeat(p)+'c'.repeat(p),'a'.repeat(p)+'b'.repeat(p+1)+'c'.repeat(p+2)][mode];
 const rows=[],cf=mode>=3;
 if(!cf){for(let a=0;a<p;a++)for(let b=a+1;b<=p;b++)rows.push([s.slice(0,a),s.slice(a,b),s.slice(b)])}
 else for(let a=0;a<s.length;a++)for(let b=a;b<=Math.min(s.length,a+p);b++)for(let c=b;c<=Math.min(s.length,a+p);c++)for(let d=c;d<=Math.min(s.length,a+p);d++)if(b>a||d>c)rows.push([s.slice(0,a),s.slice(a,b),s.slice(b,c),s.slice(c,d),s.slice(d)]);
 return {s,rows};
}
const pump=(row,t)=>row.map((v,j)=>j%2?v.repeat(t):v).join('');
function belongs(m,w){
 const [a,b,c]=[...('abc')].map(x=>w.split(x).length-1),z=w.split('0').length-1,o=w.length-z;
 return [!!a&&/^a+b+$/.test(w)&&a===b,!!z&&/^0+1+$/.test(w)&&o===3*z,!!z&&/^0+1+$/.test(w)&&z%2===0&&o===2*z,/^a*b*c*$/.test(w)&&a===b&&b===c,/^a*b*c*$/.test(w)&&a<b&&b<c][m];
}
function proofLab(m,p=3,k=0,t=1){
 const {s,rows}=splits(m,p),row=rows[k],cf=m>=3,w=pump(row,t),ok=belongs(m,w);
 const why=[
 ['y-তে শুধু a। বাদ দিলে b একই থাকে, a কমে।','Only a occurs in y. Removing it changes a alone.'],
 ['y-তে শুধু 0। 1 একই থাকলে প্রয়োজনীয় 0-এর সংখ্যা বদলানো যায় না।','Only zeros are pumped. Unchanged ones force the original zero count.'],
 ['4p টি 1 থেকে n=p নির্দিষ্ট। 0 একটি কমলেও 2p আর থাকে না।','The 4p ones force n=p. Even one missing zero breaks the required 2p.'],
 ['p ঘরের জানালা a ও c দুটোই ছুঁতে পারে না। বাদ দিলে অন্তত একটি সংখ্যা কমে, আরেকটি একই থাকে।','A window of p cannot touch both a and c. Deletion lowers at least one count while another stays fixed.'],
 ['v,y-তে c না থাকলে দ্বিগুণ করো। b বাড়লে c-কে ছুঁবে, নইলে a বাড়লে b-কে ছুঁবে। c থাকলে a নেই। এবার বাদ দিলে b কমে a-কে ছুঁবে অথবা c কমে b-কে ছুঁবে। ক্রম ভাঙলেও বাতিল।','If neither piece contains c, double them. Either b catches c or a catches b. If c occurs, a cannot. Delete both pieces so b drops to a or c drops to b or below. Broken order also rejects.']
 ][m];
 const fail=rows.filter(r=>[0,2].some(x=>!belongs(m,pump(r,x)))).length;
 return '<div id="pumpStudy">'+para(T('ভাবো, একটি পথ একই বৃত্তে ফিরে এসেছে। পথটি বাদ দিলে বা দুবার ঘুরলে গন্তব্য কি পাল্টাবে? DFA-তে pটি অবস্থা হলে প্রথম p অক্ষরে শুরুর অবস্থাসহ p+1 বার অবস্থান দেখা যায়। তাই একটি অবস্থার পুনরাবৃত্তি নিশ্চিত। CFL-এ একই যুক্তি লম্বা parse tree-র পথে একই চলক ফিরে আসা নিয়ে।','A loop returns to its starting state. With p DFA states, the first p letters visit p+1 positions including the start, so one repeats. In a tall CFL parse tree a repeated variable instead wraps two pieces around an inner subtree.'))+
 box(math(cf?'w = uvxyz     |vxy| ≤ p     |vy| > 0     uvᵗxyᵗz':'w = xyz     |xy| ≤ p     |y| > 0     xyᵗz')+para(T('p ভাষার দাবি করা সীমা। তুমি অন্তত p দৈর্ঘ্যের বৈধ w নাও। প্রতিপক্ষ ভাগ ঠিক করে। তুমি এমন t খোঁজো যাতে শব্দটি ভাষা ছাড়ে। | | মানে দৈর্ঘ্য। ε মানে খালি।','p is the promised length. Choose a member w of length at least p. An opponent picks a legal split. Find a repetition count t that breaks membership. Bars measure length and ε is empty.')))+
 '<label>L <select data-pump="m">'+opts(proofModes,m)+'</select></label> <label>p <select data-pump="p">'+opts([1,2,3,4,5],p-1)+'</select></label>'+
 math('w = '+s)+'<label>'+T('ভাগ ','Split ')+'<input data-pump="k" type="range" min="0" max="'+(rows.length-1)+'" value="'+k+'"> '+(k+1)+' / '+rows.length+'</label>'+
 math(row.map((x,j)=>(cf?'uvxyz':'xyz')[j]+'='+(x||'ε')).join('  '))+
 [0,1,2,3].map(x=>button('pump:'+x,'t = '+x,'aria-pressed="'+(x===t)+'"')).join('')+
 box(math((w||'ε')+'  '+(ok?'✓ ∈ L':'✗ ∉ L'))+math([...new Set(s)].map(c=>c+' × '+(w.split(c).length-1)).join('   '))+para(t===1?T('একবার নিলে মূল শব্দই থাকে। এবার ০ বা ২ চেষ্টা করো।','One copy restores the original. Try zero or two.'):ok?T('এই t কাজ করেনি। ভাগ একই রেখে অন্য t নাও।','This t did not break membership. Keep the split and try another t.'):T('এই ভাগটি খণ্ডন হয়েছে। এবার অন্য ভাগ নাও।','This split is defeated. Try another split.')),ok?'':'corrected')+
 fold(T('সব ভাগের প্রমাণ কীভাবে লিখব?','How do I cover every split?'),math('∀p≥1  ∃w∈L, |w|≥p  ∀ split  ∃t≥0 : pumped(w,t) ∉ L')+para(T('বিপরীত ধরে শুরু করো। যেকোনো p-এর জন্য নিই ','Assume the contrary. For any p choose ')+['aᵖbᵖ','0ᵖ1³ᵖ','0²ᵖ1⁴ᵖ','aᵖbᵖcᵖ','aᵖbᵖ⁺¹cᵖ⁺²'][m])+para(T(...why))+para(T('তাই lemma-র দাবি ভাঙে। এই ভাষাটি ','This contradicts the lemma. The language is ')+(cf?'non-CFL':'non-regular'))+para(fail+'/'+rows.length+T(' ভাগে ০ বা ২ কাজ করেছে এই p-তে। শুধু এই পরীক্ষা সব p-এর প্রমাণ নয়। Lemma মিলে গেলেও regular বা CFL সিদ্ধান্ত নেওয়া যায় না।',' splits fail at 0 or 2 for this p. Finite testing cannot prove the claim for all p. Passing the lemma is insufficient for membership in the class.')))+
 '<input type="hidden" value="'+t+'"></div>';
}
const machines=[['aⁿbⁿ · n≥1','ab',[1,1],'aabb'],['aⁿbⁿcⁿ · n≥1','abc',[1,1,1],'aabbcc'],['a²ᵖb³ᵖ · p≥0','ab',[2,3],'aabbb'],['0ⁿ1³ⁿ2³ⁿ · n≥1','012',[1,3,3],'0111222']];
function tapeRun(m,w){
 const [,abc,ratio]=machines[m],tape=['□',...w,'□'],frames=[];
 let h=1,state='check0',round=0;
 const log=(why,rule='')=>frames.push({h,state,tape:tape.slice(),why,rule,round});
 const move=(q,char,d,why)=>{
 const rule='δ('+state+', '+tape[h]+') = ('+q+', '+char+', '+d+')';
 tape[h]=char;h+=d==='R'?1:d==='L'?-1:0;state=q;log(why,rule);
 };
 const stop=(ok,why)=>{move(ok?'accept':'reject',tape[h],'S',why);return frames};
 const rewind=()=>{
 while(h>0)move('back',tape[h],'L',T('বাঁয়ে এক ঘর। লেখা বদলাতে হবে না।','Move left one cell without changing the tape.'));
 move('find0',tape[h],'R',T('বাঁয়ের ফাঁকা ঘর পাওয়া গেছে। প্রথম ঘরে ফিরি।','Left blank found. Return to the first cell.'));
 };
 log(T('মাথা প্রথম ঘরে। আগে ব্লকের ক্রম পরীক্ষা করি।','Start at the first cell. Check block order before counting.'));
 if(!w)return stop(m===2,T('খালি শব্দ শুধু p=0 অনুমোদিত মডেলে মেলে।','Only the model allowing p=0 accepts empty input.'));
 let last=0;
 while(h<=w.length){
 const j=abc.indexOf(tape[h]);
 if(j<last||j>last+1||(h===1&&j!==0))return stop(false,T('ব্লক উল্টো হয়েছে অথবা একটি ব্লক বাদ পড়েছে।','A block is out of order or missing.'));
 last=j;move('check'+last,tape[h],'R',T('এই চিহ্ন একই বা ঠিক পরের ব্লকের।','This symbol belongs to the current or next block.'));
 }
 if(last!==abc.length-1)return stop(false,T('শেষ ব্লক পাওয়া যায়নি।','Missing final block.'));
 rewind();
 while(true){
 while(tape[h]==='X')move('find0','X','R',T('X আগেই গোনা হয়েছে।','X has already been counted.'));
 if(tape[h]!==abc[0]){
 while('YZ'.includes(tape[h]))move('finish',tape[h],'R',T('মিলেছে এমন চিহ্নগুলো পার হই।','Pass matched markers.'));
 return stop(tape[h]==='□',tape[h]==='□'?T('শুধু দাগ বাকি। প্রতিটি দল সম্পূর্ণ।','Only markers remain. All groups are complete.'):T('প্রথম ব্লক শেষ, অন্য ব্লকে বাড়তি চিহ্ন আছে।','First block exhausted with unmatched symbols remaining.'));
 }
 round++;
 for(let j=0;j<abc.length;j++){
 const mark='XYZ'[j];
 if(j)while(tape[h]===abc[j-1]||tape[h]===mark)move('find'+j,tape[h],'R',T('আগের ব্লকের বাকি অংশ বা পুরোনো দাগ পেরিয়ে খুঁজি ','Skip the previous block or old markers to find ')+abc[j]);
 for(let r=1;r<=ratio[j];r++){
 if(tape[h]!==abc[j])return stop(false,T('এই দলে আরও দরকার ','This group still needs ')+(ratio[j]-r+1)+' × '+abc[j]);
 const end=r===ratio[j]&&j===abc.length-1;
 move(end?'back':r===ratio[j]?'find'+(j+1):'take'+j+'_'+r,mark,end?'L':'R',T('একই ঘর দুবার না গুনতে দাগ দিই। ','Mark to prevent counting twice. ')+abc[j]+' → '+mark+' · '+r+'/'+ratio[j]);
 }
 }
 rewind();
 }
}
let tapeTimer,trace,at;
function pause(){clearInterval(tapeTimer);tapeTimer=null}
function tmBody(m){
 const [label,abc,r,w]=machines[m];
 return '<div id="tmStudy">'+para(T('ভাবো, টিকিট মিলিয়ে প্রতিবার একই অনুপাতে কুপন কাটছ। X,Y,Z কাটা কুপনের দাগ। সব কুপন মেলার আগে গ্রহণ করা যাবে না।','Imagine punching coupons in fixed batches. X, Y and Z are punch marks. Every coupon must be accounted for.'))+
 '<label>'+T('নিয়ম ','Rule ')+'<select id="tmMode">'+opts(machines.map(x=>x[0]),m)+'</select></label>'+
 box(math([...abc].map((c,j)=>r[j]+' × '+c+' → '+'XYZ'[j]).join('   '))+para(T('প্রথমে ক্রম দেখো → বামে ফেরো → একটি দল দাগাও → আবার ফেরো → বাড়তি ঘর খোঁজো। প্রতি সফল রাউন্ডে প্রথম ব্লক ছোট হয়, তাই অনন্ত লুপ হবে না।','Check order → rewind → mark one batch → rewind → look for leftovers. Each successful round shrinks the first unmarked block, so the machine halts.')))+
 '<label>'+T('ইনপুট ','Input ')+'<input maxlength="18" id="tmWord" value="'+w+'"></label>'+button('run',T('শুরু','Load'),'class="primary"')+button('bad',T('একটি বেশি দিয়ে দেখো','Try one extra'))+
 para(T('সর্বোচ্চ ১৮টি চিহ্ন। খালি ঘর মানে ε। লিখে শুরু চাপো।','Up to 18 symbols. Clear for ε. Press Load after editing.'))+
 '<div id="tapeView" aria-live="polite"></div>'+button('prev','←')+button('play','▶ / Ⅱ')+button('next','→')+button('end',T('শেষ দেখো','Jump to end'))+
 fold(T('তীর আর টেপ কীভাবে পড়ব?','How do I read a transition?'),math('δ(find0, a) = (find1, X, R)')+para(T('aⁿbⁿ-এ find0 বৃত্ত থেকে find1-এ তীর আঁকো। তীরে a/X,R লেখো। পুরোনো ঘরে a দেখে X লিখি, তারপর ডানে যাই। ▲ এখন নতুন ঘর দেখায়। L বামে, S স্থির, □ ফাঁকা। find1 এখন b খুঁজবে।','For aⁿbⁿ draw an arrow from find0 to find1 labelled a/X,R. Read a, overwrite it with X and move right. ▲ now points at the next cell. L is left, S stays, □ is blank. find1 searches for b.')))+
 '</div>';
}
function tapeView(){
 const v=$('#tapeView');if(!v){pause();return}
 const f=trace[at];if(at===trace.length-1)pause();
 v.innerHTML=box(math((at+1)+'/'+trace.length+' · '+T('রাউন্ড ','Round ')+f.round+' · '+f.state)+'<div class="cells">'+f.tape.map((c,i)=>'<span class="'+(i===f.h?'active':'')+'">'+esc(c)+'</span>').join('')+'</div>'+math(f.rule)+para(f.why),f.state==='accept'?'corrected':f.state==='reject'?'retry':'');
}
function loadTape(bad){
 pause();const m=+$('#tmMode').value,input=$('#tmWord');
 if(bad)input.value=machines[m][3]+machines[m][1].slice(-1);
 if([...input.value].some(c=>!machines[m][1].includes(c))){trace=null;$('#tapeView').textContent=T('অনুমোদিত চিহ্ন ','Allowed symbols ')+machines[m][1];return}
 trace=tapeRun(m,input.value);at=0;tapeView();
}
const drills=`
16|p=4, w=aaaabbbb, x=aa, y=aab। ভাগটি বৈধ?|p=4, w=aaaabbbb, x=aa, y=aab. Legal split?|0|y অখালি হলেও xy-এর দৈর্ঘ্য ৫। সীমা ৪।|Although y is nonempty, xy has length five, above four.
16|একটি ভাগে t=0 ব্যর্থ হলেই কি non-regular প্রমাণ হয়?|Does one split failing at t=0 prove nonregularity?|0|প্রতিপক্ষ অন্য বৈধ ভাগ নিতে পারে। প্রত্যেক ভাগের জন্য অন্তত একটি ব্যর্থ t চাই।|An opponent can choose another split. Defeat every legal split with some t.
26|v খালি, y=b হলে কি অখালি থাকার শর্ত মেলে?|If v is empty and y=b, is the nonempty condition met?|1|দুটির মোট দৈর্ঘ্য ধনাত্মক চাই। আলাদাভাবে দুটিরই হওয়া লাগে না।|Their total length must be positive. Either piece can vanish.
26|p=3, (3,4,5), v=b, y=cc। দ্বিগুণ করলেই কি i<j<k ভাঙে?|p=3, counts (3,4,5), v=b and y=cc. Does doubling break i<j<k?|0|ফল (3,5,7)। বরং t=0-তে (3,3,3) হয়।|It gives (3,5,7). Use t=0 for (3,3,3).
32|δ(q,a)=(r,X,R) কি ডানের ঘরে X লেখে?|Does δ(q,a)=(r,X,R) write X in the cell to the right?|0|আগে বর্তমান ঘরে X, তারপর মাথা ডানে।|Overwrite the current cell before moving right.
33|abab-তে সংখ্যা সমান। aⁿbⁿ মেশিন নেবে?|Equal counts in abab. Does aⁿbⁿ accept?|0|প্রথম b-এর পরে a থাকায় ব্লকের ক্রম ভাঙে।|The a after b violates block order.
34|দুই টেপ একটিতে অনুকরণ করতে মাথার স্থানও রাখতে হবে?|Must a one-tape simulation store both head positions?|1|দাগ দিয়ে দুই মাথা রাখলে একবার স্ক্যান করে চিহ্ন পড়া ও পরের স্ক্যানে লেখা যায়।|Mark both heads. Scan to read and scan again to update.
35|U সব মেশিন অনুকরণ করলে কি সব ইনপুটে থামে?|Does a universal simulator always halt?|0|নিজ অবস্থায় চিরকাল ডানে চলে এমন মেশিন অনুকরণ করে দেখো। কোনো শেষ ধাপ নেই।|Simulate a machine that keeps moving right in one state. There is no final step.
36|স্থির ইনপুটে সীমিত টেপের LBA-তে সম্ভাব্য configuration সসীম?|For fixed input, does an LBA have finitely many configurations?|1|k ঘরে সর্বোচ্চ Q × k × gᵏ বিন্যাস, Q অবস্থা ও g টেপ চিহ্ন। একই বিন্যাসে লুপ হতে পারে।|For k cells, Q states and g symbols there are at most Q × k × gᵏ configurations. Repetitions may loop.
37|L ও তার complement দুটোই recognizable হলে কি L decidable?|If both L and its complement are recognizable, is L decidable?|1|দুই যন্ত্রকে পালা করে এক ধাপ দাও। ঠিক একটি গ্রহণ করবেই। কোনটি গ্রহণ করেছে তা দেখে উত্তর দাও।|Alternate one step each. Exactly one must eventually accept. Its identity decides the answer.
37|Recognizer-কে দশ লাখ ধাপে থামিয়ে না বললে কি সবসময় decider পাওয়া যায়?|Does rejecting after a million steps always yield a correct decider?|0|বৈধ শব্দে দশ লাখ এক ধাপ পরে গ্রহণ করতে পারে। নিশ্চিত সীমা ছাড়া timeout প্রমাণ নয়।|A member might be accepted one step later. A timeout needs a proven bound.
38|D নিজের বর্ণনায় H-এর ভবিষ্যদ্বাণী উল্টে দেয়। H থামবে বললে D লুপ করবে?|D reverses H on its own encoding. If H predicts halt, does D loop?|1|ঠিক তাই। H লুপ বললে D থামে। দুই ক্ষেত্রেই H ভুল। তাই এমন সর্বজনীন decider নেই।|Yes. If H predicts looping, D halts instead. Both predictions fail, ruling out a total halting decider.
38|M reject করলে ⟨M,w⟩ কি HALT-এ থাকে?|If M rejects w, is ⟨M,w⟩ in HALT?|1|reject একটি থামার ফল। A_TM-এ কিন্তু গ্রহণ দরকার।|Rejection halts. A_TM instead requires acceptance.
39|A undecidable, B ≤ₘ A। এ থেকেই B undecidable?|A is undecidable and B ≤ₘ A. Must B be undecidable?|0|B খালি ভাষা হতে পারে। সব ইনপুট A-এর একটি স্থির না-উত্তরে পাঠাও। প্রয়োজন A ≤ₘ B।|B could be empty. Map every input to a fixed nonmember of A. The needed direction is A ≤ₘ B.
39|A ≤ₘ B এবং B recognizable হলে A recognizable?|Does A ≤ₘ B with B recognizable imply A recognizable?|1|প্রথমে total f গণনা করো। B-এর recognizer f(x)-এ ঠিক তখন গ্রহণ করে যখন x∈A।|Compute total f, then run the B recognizer. It accepts f(x) exactly when x belongs to A.
40|মেশিনে ৭টি state আছে কি না Rice দিয়ে undecidable দেখানো যায়?|Does Rice prove that having seven states is undecidable?|0|বর্ণনা থেকেই গুনতে পারো। একই ভাষায় অগম্য state যোগ করলেও উত্তর বদলায়।|Count states in the description. Unreachable states change the answer without changing the language.
40|L(M)-এ অন্তত একটি জোড় দৈর্ঘ্যের শব্দ আছে কি না Rice-এর আওতায়?|Does Rice cover containing an even-length word?|1|খালি ভাষায় মিথ্যা। শুধু ε থাকলে সত্য। একই ভাষা হলে উত্তর এক, আর এটি অ-তুচ্ছ।|False for the empty language, true for {ε}. This nontrivial property depends on the language alone.
41|টাইল (a,ab), (ba,a) ক্রম 12 কি মেলে?|Do tiles (a,ab), (ba,a) match in order 12?|1|উপরে a·ba, নিচে ab·a। দুটোই aba। একেক ঘরে সমতা দরকার নেই।|Top a·ba and bottom ab·a both give aba. Individual tiles need not match.
41|দৈর্ঘ্য ১০ পর্যন্ত না মিললে কি PCP-র উত্তর না?|Does finding no PCP solution through length ten settle no?|0|লম্বা সমাধান বাদ যায়নি। দৈর্ঘ্য বাড়িয়ে খুঁজলে হ্যাঁ পাওয়া যায়, না হলে খোঁজ চলতে পারে।|Longer matches remain possible. Enumeration recognizes yes but can continue forever.
42|সসীম binary বর্ণনায় কি সব binary ভাষার যন্ত্র লেখা যায়?|Can finite binary descriptions represent recognizers for every binary language?|0|যন্ত্র তালিকাভুক্ত করা যায়। ভাষার যেকোনো তালিকার i-তম ভাষায় i-তম শব্দের সদস্যতা উল্টে নতুন ভাষা পাওয়া যায়।|Machines are enumerable. Flip membership of word i in language i to escape any language list.
42|A_TM-এর complement কি recognizable?|Is the complement of A_TM recognizable?|0|A_TM নিজে recognizable। দুপাশ চিনতে পারলে পালা করে চালিয়ে undecidable সমস্যা মিটে যেত।|A_TM is recognizable. Having both would decide it by dovetailing, a contradiction.
43|n থেকে বারবার অর্ধেক করে ১ পর্যন্ত গেলে O(log n) ধাপ?|Does halving n repeatedly to one take O(log n) steps?|1|১৬→৮→৪→২→১। k ধাপ পরে n/2ᵏ, তাই k প্রায় log₂ n।|16→8→4→2→1. After k steps n/2ᵏ remains, so k is about log₂ n.
43|প্রতি ধাপে একই ১০টি ঘর ব্যবহার করে n বার চললে অতিরিক্ত জায়গা Θ(n)?|Does reusing the same ten work cells n times cost Θ(n) extra space?|0|একই ঘর আবার গুনবে না। দশটি স্থির ঘর Θ(1), মোট সময় আলাদা।|Count distinct work cells, not visits. Ten fixed cells cost constant space.
44|NP মানেই কি polynomial সময়ে সমাধান অসম্ভব?|Does NP mean no polynomial algorithm exists?|0|P-এর সমস্যা certificate উপেক্ষা করে সরাসরি পরীক্ষা করা যায়। তাই P⊆NP।|A verifier may ignore its certificate and solve a P problem directly. Thus P⊆NP.
44|kটি আলাদা শীর্ষের clique যাচাই করতে সব জোড়া পরীক্ষা যথেষ্ট?|Can we verify k distinct clique vertices by checking all pairs?|1|প্রথমে নাম ও সংখ্যা মিলাও। এরপর k(k−1)/2 জোড়ায় edge চাই। খুঁজে বার করা ভিন্ন কাজ।|Validate labels and count, then check k(k−1)/2 edges. Finding the set is a separate task.
45|SAT ≤ₚ X প্রমাণই X-কে NP-complete বলার জন্য যথেষ্ট?|Does SAT ≤ₚ X alone prove X NP-complete?|0|এটি NP-hard দেয়। X∈NP দেখাতে polynomial verifier-ও দাও।|It gives NP-hardness. Supply a polynomial verifier for membership in NP.
45|A ≤ₚ B এবং B∈P হলে A∈P?|Do A ≤ₚ B and B∈P imply A∈P?|1|রূপান্তরের সময় polynomial বলে আউটপুটের দৈর্ঘ্যও polynomial। এরপর B চালালেও মোট সময় polynomial।|A polynomial transformation has polynomial output length. Composing it with the B solver preserves polynomial time.
46|(x∨y)∧(¬x∨y) কি x=0,y=1-এ সত্য?|Is (x∨y)∧(¬x∨y) true at x=0,y=1?|1|দুই clause-এই y সত্য। তাই AND-ও সত্য।|Each clause contains true y, so the conjunction holds.
46|3-SAT থেকে CLIQUE-এ আলাদা clause-এর x ও ¬x জুড়ব?|In 3-SAT to CLIQUE should x and ¬x in different clauses share an edge?|0|এক assignment-এ দুটো সত্য হতে পারে না। তাই ভিন্ন clause ও পরস্পর বিরোধী নয় এমন জোড়াই জোড়া হয়।|No assignment makes both true. Connect only compatible occurrences in different clauses.
47|Savitch-এ s=log n হলে নির্ধারিত জায়গার ঊর্ধ্বসীমা O(log² n)?|Does Savitch give deterministic O(log² n) space for s=log n?|1|পথের মাঝের বিন্যাস ধরে দুই অর্ধ পরীক্ষা করি। O(s) স্তরে O(s) জায়গা করে রাখলে O(s²)।|Try a midpoint and recurse on both halves. O(s) levels storing O(s) bits each give O(s²).
47|Polynomial space মানেই polynomial time?|Does a polynomial space bound itself guarantee polynomial running time for the same machine?|0|n bit কাউন্টার সব 2ⁿ মান ঘুরতে পারে। জায়গা n হলেও সময় সূচকীয়।|An n-bit counter can visit all 2ⁿ values using linear space and exponential time.
48|সব regular ভাষা কি CFL?|Is every regular language context-free?|1|PDA স্ট্যাক ব্যবহার না করেও DFA অনুকরণ করতে পারে। উল্টো পথে aⁿbⁿ বাধা।|A PDA can ignore its stack and simulate a DFA. Equal blocks aⁿbⁿ separate the reverse direction.
48|সসীম উদাহরণে দ্রুত চললেই P প্রমাণিত?|Do fast results on finite samples prove membership in P?|0|সব দৈর্ঘ্যের সব ইনপুটের জন্য একটি polynomial ঊর্ধ্বসীমার যুক্তি চাই।|You need a polynomial worst-case bound across all input lengths.
49|SAT∈NP থেকে UNSAT∈coNP আসে?|Does SAT∈NP imply UNSAT∈coNP?|1|বৈধ সূত্রের জগতে UNSAT-এর বিপরীত SAT। সংজ্ঞা সরাসরি প্রয়োগ করো।|Over valid formulas the complement of UNSAT is SAT. Apply the definition.
49|P ⊊ EXPTIME থেকে কি P ≠ NP প্রমাণ হয়?|Does P strictly inside EXPTIME prove P ≠ NP?|0|মাঝের NP প্রথম শ্রেণির সমান হলেও বাইরের দুই শ্রেণি আলাদা থাকতে পারে।|The intermediate class NP could equal the smaller class without violating strict separation of the endpoints.
`.trim().split('\n').map(x=>x.split('|'));
function drawForm(){
 return '<div id="drawLab">'+para(T('লক্ষ্য — জোড় সংখ্যক 1। E শুরু। প্রতিটি তীরের গন্তব্য বেছে নাও, তারপর কোন বৃত্ত গ্রহণ করবে ঠিক করো।','Goal — even number of ones. Start at E. Choose destinations, then select accepting states.'))+
 ['E','O'].map((q,j)=>'<div>'+[0,1].map(a=>'<label>'+q+' —'+a+'→ <select>'+opts(['E','O'],j)+'</select></label>').join('')+'<label><input type="checkbox">'+q+' ∈ F</label></div>').join('')+
 '<div id="drawPreview"></div>'+button('verify',T('সব শব্দের জন্য যাচাই','Verify for all words'))+'<div id="witness"></div></div>';
}
function graph(check){
 const root=$('#drawLab'),dest=[...root.querySelectorAll('select')].map(e=>+e.value),accept=[...root.querySelectorAll('input')].map(e=>e.checked);
 const paths=['M118 74 C5 -10 205 -10 142 74','M160 91 Q240 40 320 91','M320 120 Q240 170 160 120','M338 74 C275 -10 475 -10 362 74'];
 const spots=[[85,23],[240,56],[240,166],[395,23]];
 $('#drawPreview').innerHTML='<svg viewBox="0 0 480 190" role="img" aria-label="DFA"><defs><marker id="headD" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="currentColor"/></marker></defs><path d="M25 105H95" stroke="currentColor" marker-end="url(#headD)"/>'+[130,350].map((x,i)=>'<circle cx="'+x+'" cy="105" r="34" stroke="currentColor" fill="none"/>'+(accept[i]?'<circle cx="'+x+'" cy="105" r="29" stroke="currentColor" fill="none"/>':'')+'<text x="'+x+'" y="112" text-anchor="middle" fill="currentColor">'+('EO'[i])+'</text>').join('')+
 paths.map((path,i)=>{let chars=[0,1].filter(c=>dest[2*Math.floor(i/2)+c]===i%2);return chars.length?'<path d="'+path+'" stroke="currentColor" fill="none" marker-end="url(#headD)"/><text x="'+spots[i][0]+'" y="'+spots[i][1]+'" fill="currentColor" text-anchor="middle">'+chars.join(',')+'</text>':''}).join('')+'</svg>';
 $('#witness').textContent=check?T('সঠিক। প্রতিটি পৌঁছানো জোড়ায় ফল এক। 0-তে অবস্থা থাকে, 1-এ পাল্টায়।','Correct. All reachable pairs agree. Zero preserves parity and one toggles it.'):'';
 if(!check)return;
 const queue=[[0,0,'']],seen=new Set();
 for(const [a,b,w] of queue){
 const key=2*a+b;if(seen.has(key))continue;seen.add(key);
 if(accept[a]!==(!b)){
 $('#witness').textContent=(w||'ε')+' → '+('EO'[a])+' · '+(b?T('বিজোড়। বাতিল চাই।','Odd. Must reject.'):T('জোড়। গ্রহণ চাই।','Even. Must accept.'))+T(' এই ছোটতম ভুলটির পথ দেখো।',' Trace this shortest counterexample.');return}
 for(let x=0;x<2;x++)queue.push([dest[2*a+x],b^x,w+x]);
 }
}
function walkthrough(id){
 const lessonsByStep=id===16||id===26?[
 ['কোন মডেলের সীমা দেখাচ্ছ?','Which limitation are you proving?'],
 ['aⁿbⁿ → PDA ✓ · DFA ✗','স্ট্যাকে প্রতিটি a জমিয়ে b-তে সরানো যায়। অথচ DFA অসীম সংখ্যক ভিন্ন গণনা মনে রাখতে পারে না। তাই regular lemma দিয়ে non-CFL প্রমাণ কোরো না।','A stack can push once per a and pop per b. A DFA cannot distinguish unbounded counts. Failing regular pumping does not prove non-CFL.'],
 ['A ⇒* vAy ⇒* vxy','উপরের A আর নিচের A একই চলক। মাঝের পথ বাদ দিলে থাকে x। দুবার নিলে vvxyy। বাইরে u ও z একই থাকে।','The upper and lower A are the same variable. Bypassing the path leaves x. Repeating twice gives vvxyy. The outside u and z stay fixed.'],
 ['A → aAb ∣ ε · aabb → ab, aaabbb','v=a, x=ab, y=b নাও। একই সংখ্যক বার দুই পাশ বাড়ায় সমতা থাকে। এটি একটি ভাগের উদাহরণ।','Take v=a, x=ab, y=b. Repeating both sides equally preserves balance. This illustrates a single split.']
 ]:id<=36?[
 ['মেশিন বানানোর আগে কাগজে কী লিখব?','What goes on paper before drawing states?'],
 ['aⁿbⁿ · aabb → XaYb → XXYY','প্রথমে a+b+ ক্রম নিশ্চিত করো, এখানে + মানে অন্তত একবার। k রাউন্ডের শুরুতে Xᵏaⁿ⁻ᵏYᵏbⁿ⁻ᵏ থাকাই আমাদের শর্ত।','Check a+b+ order, where + means one or more. After k rounds our invariant is Xᵏaⁿ⁻ᵏYᵏbⁿ⁻ᵏ.'],
 ['find0 → find1 → back → find0','প্রথম অচিহ্নিত a-তে X। অবশিষ্ট a ও পুরোনো Y পার হয়ে প্রথম b-তে Y। এখন বামে ফিরে একই কাজ। এতে দুই দাগের সংখ্যা একসঙ্গে বাড়ে।','Mark the first unmarked a as X. Cross remaining a and old Y to mark the first b as Y, then rewind. Both counts increase together.'],
 ['aab → XaY → XXY ✗ · abb → XYb ✗','একদিকে b ফুরিয়ে যায়, অন্যদিকে b রয়ে যায়। তাই দাগানোর সময় ও শেষ স্ক্যান দুই জায়গায় পরীক্ষা লাগে।','One run exhausts b early, the other leaves b behind. This is why marking and final scanning both need rejection cases.']
 ]:id<=42?[
 ['প্রমাণ অনুশীলন · HALT থেকে A_TM','Proof rehearsal · HALT to A_TM'],
 ['HALT ≤ₘ A_TM','ধরো A_TM-এর নির্ভুল decider আছে। তাকে দিয়ে থামার প্রশ্ন মেটাতে হবে। তাই ইনপুট হিসেবে থামার সমস্যার ⟨M,w⟩ নাও।','Suppose an A_TM decider exists. We want to decide halting with it, so begin with a halting instance ⟨M,w⟩.'],
 ['f(⟨M,w⟩) = ⟨N,ε⟩','N ইনপুট উপেক্ষা করে M(w) অনুকরণ করে। M হ্যাঁ বা না যেভাবেই থামুক, N গ্রহণ করে। f শুধু এই নির্দেশের কোড লেখে, M শেষ হওয়া পর্যন্ত অপেক্ষা করে না।','N ignores its input and simulates M(w). If M halts either way, N accepts. The mapping only writes this code. It never waits for M to finish.'],
 ['M rejects → N accepts · M loops → N loops','M না বললেও N হ্যাঁ বলে, এই পরিবর্তনটাই দরকার। এখন M থামে ঠিক তখনই N খালি শব্দ গ্রহণ করে।','Changing a rejection to acceptance is essential. Now M halts exactly when N accepts the empty word.'],
 ['HALT ∉ Decidable ⇒ A_TM ∉ Decidable','কাল্পনিক decider-কে ⟨N,ε⟩ দিলে HALT-এর উত্তর মেলে। এটি অসম্ভব। উল্টো তীর এ যুক্তি দিত না।','Running the supposed decider on ⟨N,ε⟩ would decide HALT, a contradiction. The opposite arrow would not establish this conclusion.']
 ]:[
 ['হাতে করো · SAT থেকে CLIQUE','Work it through · SAT to CLIQUE'],
 ['(x∨y) ∧ (¬x∨z) ∧ (¬y∨¬z)','প্রতিটি clause থেকে একটি সত্য literal চাই। প্রতিটি উপস্থিতির জন্য একটি করে শীর্ষ আঁকলে তিন দলে ছয়টি শীর্ষ হবে।','Choose a true literal per clause. Draw a distinct vertex per occurrence, giving six vertices in three groups.'],
 ['k=3 · x ↔ z ↔ ¬y ↔ x','আলাদা দলের মধ্যে পরস্পর বিরোধী নয় এমন সব জোড়া জোড়ো। x ও ¬x জুড়বে না। এখানে x=1, z=1, y=0 দিলে নির্বাচিত তিনটিই সত্য।','Connect all compatible pairs in distinct groups. Never join x to ¬x. With x=1, z=1, y=0 the selected triangle is true.'],
 ['SAT ⇒ clique · clique ⇒ SAT','একটি সত্য assignment থেকে প্রতি দলে একটি সত্য literal নিলে তারা বিরোধী হয় না। উল্টো দিকে তিন শীর্ষের clique একই দল থেকে দুইটি নিতে পারে না। তাদের সত্য করলে সব clause মেলে।','A satisfying assignment supplies compatible true literals, one per group. Conversely a triangle cannot take two from one group. Make its compatible literals true to satisfy every clause.'],
 ['N(N−1)/2 · N=6 → 15','Nটি উপস্থিতির সব জোড়া দেখলেও সর্বোচ্চ ১৫টি পরীক্ষা। সাধারণ ক্ষেত্রে O(N²) জোড়া। এখানে দুই literal-এর ছোট উদাহরণ, একই নির্মাণ 3-SAT-এ তিনটি করে চলে।','At most fifteen candidate pairs for six occurrences. In general there are O(N²) pairs. This small example uses two literals per clause. The construction also works for three.']
 ];
 return fold(T(...lessonsByStep[0]),'<ol>'+lessonsByStep.slice(1).map(([x,b,e])=>'<li>'+math(x)+para(T(b,e))+'</li>').join('')+'</ol>');
}

function extra(i){
 const id=({66:16,67:26,68:33,69:33})[i]??i;
 let html='';
 if([16,26].includes(id))html+=proofLab(({16:0,26:3,66:1,67:4})[i]);
 if([32,33,34,35,36].includes(id))html+=tmBody(i===68?2:i===69||i===36?3:0);
 if([4,5,54].includes(i))html+=drawForm();
 const rows=drills.map((r,k)=>+r[0]===id?box('<strong>'+esc(T(r[1],r[2]))+'</strong><div>'+button('choice:'+k+':1',T('হ্যাঁ','Yes'))+button('choice:'+k+':0',T('না','No'))+'</div><div role="status"></div>'):'').join('');
 if(rows)html+=walkthrough(id);
 if(rows)html+='<h3>'+T('যুক্তি যাচাই','Reasoning check')+'</h3>'+rows;
 if(!html)return '';
 return panel([16,26].includes(id)?T('ভাগ বদলে প্রমাণ শেখো','Pumping proof explorer'):id>=32&&id<=36?T('এক ঘর করে টেপ পড়ো','Single-step tape lab'):id<10||id===54?T('নিজের DFA আঁকো','Build a DFA'):T('নিজে যুক্তি দাও','Make your case'),html,'deepStudy');
}
const oldPractice=practiceMarkup,oldGuide=learnerGuide,oldJump=tutorJump;
learnerGuide=en=>roadmap()+oldGuide(en);
practiceMarkup=(i,en)=>extra(i)+oldPractice(i,en);
tutorJump=en=>oldJump(en).replace('</nav>',([4,5,16,26,54,66,67,68,69].includes(index)||index>=32&&index<=49?'<a href="#deepStudy">'+T('বিশেষ অনুশীলন','Guided exercises')+'</a>':'')+'</nav>');
function updatePump(key,t){
 const mode=+$('#pumpStudy select').value,p=+$('#pumpStudy [data-pump=p]').value+1,k=+$('#pumpStudy input').value;
 $('#pumpStudy').outerHTML=proofLab(mode,p,key==='m'||key==='p'?0:k,t??1);
 if(key)$('#pumpStudy [data-pump='+key+']').focus({preventScroll:true});
}
document.addEventListener('change',e=>{
 if(e.target.dataset.pump)updatePump(e.target.dataset.pump);
 if(e.target.id==='tmMode'){$('#tmStudy').outerHTML=tmBody(+e.target.value);loadTape(false)}
 if(e.target.closest('#drawLab'))graph(false);
});
document.addEventListener('input',e=>{
 if(e.target.id==='tmWord'){pause();trace=null;$('#tapeView').textContent=T('শুরু চাপো।','Press Load.')}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.answer!==undefined&&index>=0)record(index,+b.dataset.answer===lessons[index].correct);
 if(!b.dataset.study)return;
 const [cmd,n,v]=b.dataset.study.split(':');
 if(cmd==='choice'){
 const row=drills[n],ok=v===row[3];
 record(index,ok);
 b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 b.parentElement.nextElementSibling.innerHTML=box((ok?T('✓ ঠিক। ','✓ Correct. '):T('✗ আবার ভাবো। ','✗ Reconsider. '))+esc(T(row[4],row[5])),ok?'corrected':'retry');
 }
 if(cmd==='verify')graph(true);
 if(cmd==='test')test(+n);
 if(cmd==='submit')grade($('#attempt'));
 if(cmd==='pump')updatePump('',+n);
 if(cmd==='run'||cmd==='bad')loadTape(cmd==='bad');
 if(!trace||!['play','next','prev','end'].includes(cmd))return;
 if(cmd==='play'){
 if(tapeTimer){pause();return}
 if(at===trace.length-1)at=0;
 tapeView();tapeTimer=setInterval(()=>{at++;tapeView()},650);return;
 }
 pause();at=cmd==='end'?trace.length-1:Math.min(trace.length-1,Math.max(0,at+(cmd==='next'?1:-1)));tapeView();
});
if(typeof MutationObserver!=='undefined')new MutationObserver(changes=>{
 if(!changes.some(c=>c.target.id==='mainContent'))return;
 pause();clearInterval(examTimer);trace=null;
 if($('#tmMode'))loadTape(false);
 if($('#drawLab'))graph(false);
}).observe(document.querySelector('#mainContent'),{childList:true});
})();
