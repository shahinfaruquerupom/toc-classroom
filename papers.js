// Original worked solutions for the visible DIU prompts. No inferred missing pages.
const past=[];
const addPaper=(term,exam,q,id,parts)=>past.push({term,exam,q,id,parts});
const pair=(math,bn,en)=>[math,bn,en];
const cnfPapers=[
['Fall 2024','Q3 · alternative (+ ε)',{S:['ASB',''],A:['aASAB','a','c'],B:['SbS','A','bb']}],
['Spring 2025','Q3',{S:['AX','B',''],A:['aS',''],B:['bA','C'],C:['cB',''],X:['aB','b']}],
['Fall 2025','Q2',{S:['AB','aS','B'],A:['aA',''],B:['bB','C'],C:['a',''],D:['dD']}],
['Spring 2026','Q2',{S:['Aba','bB',''],A:['aA','BC','CD'],B:['bB','','b'],C:['D','Ab',''],D:['d','S']}],
['Fall 2026','Q2',{S:['aAa','bBb',''],A:['C','a'],B:['C','b'],C:['CD',''],D:['A','B','ab']}]
];
function normalize(g){
 const V=x=>/^[A-Z]$/.test(x), unique=a=>[...new Set(a)],names=Object.keys(g);
 const fixed=(set,f)=>{let old;do{old=set.size;for(const x of names)if(g[x].some(w=>f(w,set)))set.add(x)}while(old!==set.size);return set};
 const nullable=fixed(new Set(),(w,s)=>[...w].every(x=>s.has(x)));
 const noeps={R:nullable.has('S')?['S','']:['S']};
 for(const x of names)noeps[x]=unique(g[x].flatMap(w=>[...w].reduce((a,b)=>a.flatMap(p=>nullable.has(b)?[p+b,p]:[p+b]),['']))).filter(Boolean);
 const unit={},chains=[];
 for(const x of Object.keys(noeps)){
  const seen=new Set([x]);for(const y of seen)for(const w of noeps[y])if(V(w))seen.add(w);
  chains.push(x+' ⇒* {'+[...seen].join(',')+'}');
  unit[x]=unique([...seen].flatMap(y=>noeps[y].filter(w=>!V(w))));
 }
 const prod=new Set();let old;
 do{old=prod.size;for(const [x,a] of Object.entries(unit))if(a.some(w=>[...w].every(y=>!V(y)||prod.has(y))))prod.add(x)}while(old!==prod.size);
 const reach=new Set(['R']),clean={};
 for(const x of reach){clean[x]=unit[x].filter(w=>[...w].every(y=>!V(y)||prod.has(y)));for(const w of clean[x])for(const y of w)if(V(y))reach.add(y)}
 const rules={},helpers=new Map();
 function make(a){
 if(a.length<3)return a.join(' ');
 const key=a.slice(1).join(' ');
 if(!helpers.has(key)){const name='H'+(helpers.size+1);helpers.set(key,name);rules[name]=[make(a.slice(1))]}
 return a[0]+' '+helpers.get(key);
 }
 for(const [x,a] of Object.entries(clean))rules[x]=a.map(w=>w.length<2?w:make([...w].map(y=>{if(V(y))return y;rules['T'+y]=[y];return 'T'+y})));
 const fmt=o=>Object.entries(o).map(([x,ws])=>x+' → '+(ws.length?ws.map(w=>w||'ε').join(' ∣ '):'∅')).join('\n');
 return {rules,parts:[
 pair(fmt(g),'প্রশ্নের grammar কপি করে নাও। S মূল শুরু। নিচে R নতুন শুরু, ফলে ডানপাশে R আসবে না।','Copy the question grammar. S is the old start. Use fresh R so the new start never occurs on a right side.'),
 pair('Nullable = {'+[...nullable].join(', ')+'}\n'+fmt(noeps),'সরাসরি ε দেওয়া চলক দিয়ে শুরু করো। কোনো ডানপাশের সব চলক ফাঁকা হতে পারলে বামপাশও চিহ্নিত করো। প্রতিটি nullable অবস্থান রাখা ও বাদ দেওয়ার সব আলাদা রূপ নাও। খালি শব্দ থাকলে শুধু R-এ রাখো।','Start with direct ε rules and mark a left side when its entire right side can vanish. Keep every distinct choice of nullable occurrences. Preserve the empty word only at R if it was generated.'),
 pair(chains.join(' · ')+'\n'+fmt(unit),'এখানে ⇒* কেবল একক চলকের তীর ধরে যাওয়া বোঝাচ্ছে। প্রতিটি সারির সেট থেকে একক নিয়ম ছাড়া বাকি সব বিকল্প কপি করো। চক্রে একই নাম দ্বিতীয়বার নিও না।','Here ⇒* follows only unit edges. Copy every nonunit alternative from that row’s closure. Visit each variable only once even around cycles.'),
 pair('Generating = {'+[...prod]+'}\nReachable = {'+[...reach]+'}\n'+fmt(clean),'আগে যেগুলো কোনো terminal শব্দে শেষ হতে পারে না সেগুলো সরাও। তারপর R থেকে আর যাদের দেখা যায় না তাদের বাদ দাও।','Discard nongenerating variables and their rules first. Then start at R and remove variables no longer reachable.'),
 pair('CNF · start R\n'+fmt(rules),'লম্বা নিয়মে Ta মানে একটি চলক, যার মান a। H দিয়ে দুই বা বেশি ঘরের লেজকে এক নামে ধরেছি। প্রতিটি বিকল্পে এখন দুই চলক, একটি terminal অথবা অনুমোদিত R → ε। সহায়ক চলকের নাম আলাদা হলেও চলে।','Ta is one variable for terminal a inside a longer rule. Each H names a shared suffix. Check each alternative for two variables, one terminal, or the allowed R → ε. Helper names need not match another answer.')
 ]};
}
for(const [term,q,g] of cnfPapers)addPaper(term,'Final',q+' · CNF',61,normalize(g).parts);
const mids=[
['Fall 2024','00110',{A:['A','AB'],B:['C',''],C:['','']},'C','A=q₀, B=q₁, C=q₂'],
['Spring 2025','00110',{A:['A','B'],B:['C','B'],C:['A','B']},'C','A=q₀, B=q₁, C=q₂'],
['Fall 2025','1001101',{A:['A','AB'],B:['C',''],C:['','D'],D:['','']},'D','A=q₀, B=q₁, C=q₂, D=q₃'],
['Spring 2026','abbab',{A:['AB','A'],B:['C','C'],C:['D',''],D:['D','D']},'D','A=p, B=q, C=r, D=s'],
['Fall 2026','00111',{A:['AB','A'],B:['C','C'],C:['D',''],D:['D','D']},'D','A,B,C,D']
];
function tableSolution([term,w,T,F,key]){
 const alphabet=w.includes('a')?'ab':'01',set=s=>s?'{'+[...s].join(',')+'}':'∅';
 const next=(S,c)=>[...new Set([...S].flatMap(x=>[...T[x][alphabet.indexOf(c)]]))].sort().join('');
 let s='A';
 const out=[pair(key+' · F='+set(F)+'\n'+Object.entries(T).map(([x,r])=>x+' : '+[...alphabet].map((a,j)=>a+'→'+set(r[j])).join('   ')).join('\n'),'মূল নামের পাশে ছোট নাম দিয়েছি। শুরু {A}। প্রতিটি ঘরে গন্তব্যের সেট নাও।','Use the key for the original state names. Start in {A}. A cell contains the set of destinations.')];
 for(const [j,c] of [...w].entries()){
 const to=next(s,c);out.push(pair(w.slice(0,j+1)+' : '+set(s)+' ─'+c+'→ '+([...s].map(x=>set(next(x,c))).join(' ∪ ')||'∅')+' = '+set(to),'বাঁ দিকের পড়া অংশে এবার '+c+' যোগ হয়েছে। আগের সেটের প্রতিটি অবস্থা থেকে এই কলাম নিয়ে পুনরাবৃত্তি বাদ দাও।','Append '+c+' to the prefix. Collect that column for each old state and remove duplicates.'));s=to;
 }
 const ok=s.includes(F);
 out.push(pair(set(s)+' ∩ '+set(F)+' = '+(ok?set(F):'∅')+' → '+(ok?'Accept':'Reject'),ok?'সব ইনপুট শেষে অন্তত একটি চূড়ান্ত পথ আছে।':'শেষ সেটে কোনো চূড়ান্ত অবস্থা নেই।',ok?'At least one path ends in a final state.':'No final state survives after all input.'));
 const queue=new Set(['A']),rows=[];for(const x of queue){rows.push((x.includes(F)?'◎ ':'')+set(x)+' : '+[...alphabet].map(a=>{const y=next(x,a);queue.add(y);return a+'→'+set(y)}).join('   '))}
 out.push(pair(rows.join('\n'),'সমতুল্য DFA আঁকতে প্রতি সারিতে একটি বৃত্ত নাও। প্রথমটিতে শুরুর তীর। ◎ দেওয়া সারিগুলো দ্বিবৃত্ত। এই টেবিল থেকেই প্রতিটি তীর সরাসরি আঁকো।','Draw one circle per reachable row, start at the first row, double the ◎ rows and draw the labeled edges directly from the table.'));
 return out;
}
for(const m of mids)addPaper(m[0],'Midterm','Q1(b) · δ* · '+m[1]+' + DFA',51,tableSolution(m));
const terms=mids.map(m=>m[0]);
function solution(n,m,q,id,text){
 addPaper(terms[n],m?'Midterm':'Final',q,id,text.trim().split('\n').map(s=>s.split('|')));
}
solution(0,1,'Q1(a,c) · ε, ∅, RE',50,`
Σ={y,z,0} · Σ²={yy,yz,y0,zy,zz,z0,0y,0z,00}|প্রথম ঘর স্থির করে দ্বিতীয় ঘরে তিনটি অক্ষর ঘোরাও। ε দৈর্ঘ্য শূন্যের শব্দ, ∅ সদস্যহীন সেট। {ε}-তে একটি সদস্য।|Fix the first symbol and cycle through three second symbols. ε is the empty word, ∅ contains no members, and {ε} has one.
a*b+b*a = {aⁱb:i≥0} ∪ {bʲa:j≥0}|শুধু b অথবা a-ও চলে। ab এবং bba চলে, ε বা aba নয়।|Both b and a work with zero repetitions. ab and bba work but ε and aba do not.
`);
solution(1,1,'Q1 · L*, suffix 10',50,`
L={a,b,c} · L*={ε,a,b,c,aa,ab,ac,ba,bb,bc,ca,cb,cc,…}|সব সসীম দৈর্ঘ্য নিতে হয়। Σ⁺-এ ε থাকবে না। শুধু দুই ঘর লিখে শেষ করলে তারকা বোঝায় না।|Include every finite length. Σ⁺ omits ε. Two-symbol words alone are not the whole star.
(a+b)(a+b)a(a+b)*|প্রথম দুই ঘর যেকোনো, তৃতীয়টি a। পরে যেকোনো দৈর্ঘ্য। যেমন bba চলে, aab চলে না।|Two arbitrary letters then a required a, followed by any suffix. Thus bba works and aab fails.
q₀ : 0→q₀,1→q₁ · q₁ : 0→q₂,1→q₁ · q₂ : 0→q₀,1→q₁|q₁ শেষ 1 মনে রাখে। q₂ শেষ 10 বোঝায় এবং একমাত্র চূড়ান্ত। তাই ভাষা (0+1)*10।|q₁ remembers a last 1. The only accepting state q₂ means the word ends in 10, giving (0+1)*10.
`);
solution(2,1,'Q1(a) · Powers',50,`
Σ²={aa,ab,ac,ba,bb,bc,ca,cb,cc}|তিনটি করে দুটি স্বাধীন পছন্দ। তাই ৯টি। aa আর ab আলাদা, একই অক্ষর দুবার চলবে।|Three independent choices per position give nine words. Repeated letters are allowed.
Σ* = Σ⁺ ∪ {ε}|Σ⁰={ε}। অক্ষর না নিয়েও শব্দটি বানানো যায়, সেজন্য তারকায় এটি থাকে।|Σ⁰={ε}. The star allows zero choices, while plus starts at length one.
`);
solution(3,1,'Q1(a) · Σ⁴',50,`
xxxx xxxy xxyx xxyy · xyxx xyxy xyyx xyyy · yxxx yxxy yxyx yxyy · yyxx yyxy yyyx yyyy|প্রথম দুই অক্ষর xx,xy,yx,yy স্থির করে শেষ দুই ঘর ঘোরাও। ৪×৪=১৬টি।|Fix each two-letter prefix, then cycle over all four endings. This gives sixteen.
Σ={x,y} · 2⁵=32|দৈর্ঘ্য ঠিক পাঁচ। তাই ছোট শব্দ যোগ করো না।|Use exactly five positions. Do not add shorter words.
`);
solution(4,1,'Q1(a) · Alphabet vs language',50,`
Σ={a,b,c} ⇒ Σ²={aa,ab,ac,ba,bb,bc,ca,cb,cc}|অক্ষরের সেট Σ, সেই অক্ষর থেকে বানানো শব্দের যেকোনো উপসেট L⊆Σ*।|An alphabet is a set of symbols. A language is any subset of all finite words over it.
L={ab,bc} ⊆ Σ² ⊆ Σ*|ab একটি শব্দ, {ab} একটি ভাষা। এই দুইটির বন্ধনী একইভাবে লিখো না।|ab is a word while {ab} is a language. The braces matter.
`);
for(const [n,words] of [[1,['CSE228','BATCH65','SPRING2025']],[2,['Batch66','CSE228','Dept','CSE','TOC']],[4,['0101','101','011']]]){
 const prefixes=new Set(['']);for(const w of words)for(let k=1;k<=w.length;k++)prefixes.add(w.slice(0,k));
 const state=p=>(words.includes(p)?'◎':'')+(p||'s');
 addPaper(terms[n],'Midterm','Q2(a) · Finite words',52,[
 [words.join(' + '),'শুধু এই সম্পূর্ণ শব্দগুলো চাই। একই শুরু একবার আঁকো। বড় আর ছোট হাতের অক্ষর আলাদা রেখেছি।','Accept exactly these words. Share prefixes and preserve case.'],
 [[...prefixes].filter(x=>x).map(x=>state(x.slice(0,-1))+' ─'+x.at(-1)+'→ '+state(x)).join('\n'),'s শুরু। বৃত্তের নাম এখন পর্যন্ত পড়া অংশ। ◎ চূড়ান্ত। বাকি সব NFA তীর ফাঁকা।','Start at s. Name a state by the prefix read. Double the ◎ states. Unlisted NFA edges are absent.'],
 [words[0]+' ✓ / '+words[0]+words[0]+' ✗','ঠিক শব্দে শেষ হলে গ্রহণ। শেষের পরে বাড়তি অক্ষর নিতে নতুন লুপ দেওয়া যাবে না।','Accept at the exact word end. Adding a loop after completion would allow unwanted extra letters.']
 ]);
}
solution(0,1,'Q2(a) · aba, bba, bbb',52,`
→s ↺a,b   s ─a→ p ─b→ q ─a→ ◎ f ↺a,b|aba যেকোনো স্থানে হলে আগে ও পরে লুপ। s থেকে a-তে দুটি পথ, একটি লুপ এবং অন্যটি অনুমান।|For contains aba, loop before and after the match. An a can stay or start a guess.
→s ↺a,b   s ─b→ p ─b→ q ─a→ ◎ f|শেষে bba চাইলে f-তে আর লুপ দিও না। abba চলে, abbaa চলে না।|Remove the final loop for a suffix. abba works but abbaa fails.
→s ↺a,b   s ─b→ p ─b→ q ─b→ ◎ f|শেষ তীর b করলেই bbb। অনুল্লিখিত তীর ∅।|Use b as the last edge for bbb. All omitted moves are empty.
`);
solution(4,1,'Q2(a,b) · ab or bab, no 00, parity',53,`
Σ*ab + Σ*bab = Σ*ab · s ↺a,b · s ─a→ p ─b→ ◎f|bab-এর শেষই ab। আলাদা শাখা নিলে ভুল নয় কিন্তু দরকার নেই।|Every bab suffix already ends in ab. The longer alternative is redundant.
→◎S : 0→Z,1→S · ◎Z : 0→T,1→S · T ↺0,1|Z মানে শেষটি 0। পরপর দুটি 0 এলেই ফাঁদ T। ε-তে 00 নেই তাই শুরু চূড়ান্ত।|Z remembers a zero. A second consecutive zero reaches trap T. The empty input avoids 00, so the start accepts.
EE : a→OE,b→EO · EO : a→OO,b→EE · OE : a→EE,b→OO · OO : a→EO,b→OE|প্রথম ঘর a, দ্বিতীয় b। শুরু EE। জোড় a অথবা বিজোড় b বলে F={EE,EO,OO}।|Track a first and b second. Start EE. Even a or odd b makes F={EE,EO,OO}.
`);
solution(3,1,'Q2(a) · Bounded counts',52,`
(i,j) ─0→ (1,j) · (i,j) ─1→ (i,j+1), j<2|i=0,1 বলে 0 দেখেছি কি না। j=0,1,2 হলো 1-এর সংখ্যা। শুরু (0,0), চূড়ান্ত (1,0),(1,1),(1,2)। তৃতীয় 1-এ পথ নেই।|i records whether a zero occurred, j counts ones. Start (0,0), accept all three states with i=1. There is no transition on a third one.
q₀…q₄ : qᵢ ↺a,c · qᵢ ─b→ qᵢ₊₁ (i<4)|সর্বোচ্চ চার b হলে পাঁচটিই চূড়ান্ত। শুরু q₀। পঞ্চম b-তে কোনো পথ নেই।|All five states accept at most four b symbols. Start q₀. No fifth b move exists.
s ↺a,b · s ─b→ p ─a→ ◎f ─a→ ◎g · p ─b→ ◎h|ba,bb,baa প্রশ্নের শেষে দেওয়া {a,b} ধরেছি। {0,1} লেখা থাকলে তা অক্ষরগুলোর সঙ্গে অসঙ্গত।|Use the stated letter alphabet for ba, bb and baa. A binary alphabet in the same prompt conflicts with the requested suffixes.
`);
solution(3,1,'Q2(b) · aba or bab',53,`
s:(a→A,b→B) · A:(a→A,b→AB) · B:(a→BA,b→B)|বৃত্তে যত বড় প্রাসঙ্গিক শেষাংশ আছে রাখো। লক্ষ্য দুটির শুরু a ও b।|Store the longest relevant suffix. The two patterns begin with a and b.
AB:(a→F,b→B) · BA:(a→A,b→F) · ◎F ↺a,b|পূর্ণ মিলের পরে যেকোনো অক্ষর চলে। abba-তে মিল নেই, ababa প্রথম তিন ঘরেই সফল।|After a full match either symbol loops. abba fails while ababa succeeds in its first three positions.
`);
solution(1,1,'Q2(b,c) · ID, 1101, subset',55,`
232-15- → [001…981] · 0→A,1…8→B,9→C|নির্দিষ্ট prefix-এর জন্য প্রতি অক্ষরে একটি তীর। এরপর শতকের অঙ্ক দিয়ে তিন পথে ভাগ।|Draw one edge per prefix character. Branch on the hundreds digit.
A:0→D,1…9→E · B:0…9→E · C:0…7→E,8→H · D:1…9→F · E:0…9→F · H:0…1→F|F একমাত্র চূড়ান্ত। বাকি সব তীর ও বাড়তি অক্ষর ফাঁদে। এতে 000,982 বাদ এবং 001,981 গৃহীত।|Only F accepts. All omitted or extra moves lead to a looping trap. This includes 001 and 981 but excludes 000 and 982.
1101 · (0,1) : s=(s,A), A=(s,B), B=(C,B), C=(s,F), F=(s,B)|A,B,C,F যথাক্রমে 1,11,110,1101 মেলার অবস্থা। শেষ 11011-তে শুধু 11 কাজে লাগে, তাই F থেকে 1-এ B।|States A,B,C,F remember 1,11,110,1101. On 11011 only suffix 11 survives, hence F to B on 1.
10 · s ↺0,1 · s ─1→ p ─0→ f · A={s}, B={s,p}, C={s,f}|NFA-র f চূড়ান্ত। DFA-তে 0,1 কলামে A→(A,B), B→(C,B), C→(A,B)। শুরু A, শুধু C চূড়ান্ত।|NFA final f gives one accepting subset C. In 0,1 order use A→(A,B), B→(C,B), C→(A,B). Start at A.
`);
solution(2,1,'Q2(b) · PRD, 010, odd counts',55,`
PRD-2 → 0→A ∣ 1…9→B · A:1…9→F · B:0…9→F|প্রথম পাঁচ অক্ষর হুবহু। তারপর 01–99। F চূড়ান্ত। অমিল, অতিরিক্ত বা 00 ফাঁদে।|Match the five literal prefix characters, then 01–99. Only F accepts. Trap 00, extra and mismatching symbols.
010 · (0,1) : s=(A,s), A=(A,B), B=(F,s), F=(A,B)|A=0, B=01, F=010। শুধু F চূড়ান্ত। 0101 শেষে 01, তাই B।|A=0, B=01, F=010. Only F accepts. 0101 retains suffix 01 so reaches B.
EE=(OE,EO), EO=(OO,EE), OE=(EE,OO), OO=(EO,OE)|০ ও ১-এর parity এই ক্রমে। প্রতিটি জোড়ায় প্রথম তীর 0-এর, দ্বিতীয়টি 1-এর। শুরু EE। দুটোই বিজোড় চাইলে শুধু OO চূড়ান্ত।|Track zeros then ones. Each pair lists the destination on 0 then 1. Start EE. Only OO accepts when both counts must be odd.
`);
solution(0,1,'Q2(b) · Suffix and parity',53,`
010 · (0,1) : s=(A,s), A=(A,B), B=(F,s), F=(A,B)|শুরু s। A,B,F যথাক্রমে 0,01,010। 010 শেষে চাইলে শুধু F চূড়ান্ত।|Start s. A,B,F remember 0,01,010. Only F accepts the required suffix.
EE=(OE,EO), EO=(OO,EE), OE=(EE,OO), OO=(EO,OE)|প্রথম ঘর 0, দ্বিতীয় 1। কলাম 0,1। জোড় 0 ও বিজোড় 1 চাইলে শুরু EE, চূড়ান্ত EO।|Store zero parity then one parity. Columns 0,1. Start EE and accept only EO.
`);
const regularAnswers=[
['R=0+1 · R*110R* · R1R*+RR1R* · R*101','110 দুই পাশে যেকোনো অংশ। দ্বিতীয় বা তৃতীয় ঘরে 1 হলে আগে এক বা দুই অক্ষর। শেষের 101-এর পর আর কিছু নয়।','Allow material on either side of 110. Put one or two letters before the required 1. Leave no trailing symbols after 101.'],
['R=0+1 · 1011R*+10R*011R* · 0*110* · R*(00+11)','প্রথমটির 0 ভাগ হতে পারে। দ্বিতীয়টিতে মোট দুইটি 1 পাশাপাশি ধরেছি। যদি শুধু একটি maximal 11 run এবং অন্য বিচ্ছিন্ন 1 চলে, তবে (0+10)*11(0+01)*।','The first permits overlap. The second assumes exactly two ones total. For exactly one maximal pair with isolated ones elsewhere use (0+10)*11(0+01)*.'],
['A=a+b, R=0+1, D=b+d · A*(aba+bab)A* · DbD*+DDbD* · R*(101+010)','একই সঙ্গে দুটো নয়, যেকোনো একটি substring। মাঝেরটিতে নির্ধারিত অক্ষর b ধরে দ্বিতীয় বা তৃতীয় স্থান নিয়েছি।','The first allows either substring. For the middle question we take b as the required symbol in position two or three.'],
['R=0+1 · 01+0R*01 · R*1011R* · 0*(10*10*10*)*','01 নিজেই প্রথম শর্ত মেলায়। মাঝখানে বলতে দুপাশে অন্তত একটি করে চাইলে RR*1011RR*। তৃতীয়টিতে একসঙ্গে তিনটি 1 যোগ হয়, শূন্যটিও বৈধ।','01 satisfies both endpoints. If middle strictly requires nonempty sides use RR*1011RR*. The last adds ones in groups of three and permits zero ones.'],
['U=(aa)*, V=a(aa)*, A=a+b · UbUbU+VbVbU+VbUbV+UbVbV · A*(abaA*bab+babA*aba+abab+baba)A* · AAbA*','দুটি b-এর বাইরে তিনটি a-ব্লকের শূন্য বা দুটি বিজোড় চাই। দ্বিতীয়টিতে দুই মিল আলাদা অথবা overlap করে। তৃতীয়টিতে ঠিক দুই ঘর পার হয়ে b।','With two b symbols, zero or two a-runs must be odd. For both substrings include disjoint orders and overlaps. The third consumes exactly two letters before b.']
];
const reSets=[['1(1+0)*0','(ab)*(ab+a*b)'],['(0+1)*1(0+1)','(ba*)*+abb'],['(ab)*(ab+a*b)','(ba*)*+bab'],['(a+b)*bab*','((ba*)*+a)*bb'],['(a+b)*(ab+a*b)','((ba*)*a*b)*abb']];
function thompson(re){
 let pos=0,c=0,arrows=[];
 function edge(x,a,y){arrows.push('q'+x+' ─'+a+'→ q'+y)}
 function atom(){
 let x,y,a=re[pos++];
 if(a==='('){[x,y]=sum();if(re[pos++]!==')')throw Error(re)}
 else{x=c++;y=c++;edge(x,a,y)}
 while(re[pos]==='*'){pos++;let u=c++,v=c++;edge(u,'ε',x);edge(u,'ε',v);edge(y,'ε',x);edge(y,'ε',v);x=u;y=v}
 return [x,y]
 }
 function seq(){let [x,y]=atom();while(pos<re.length&&!')+'.includes(re[pos])){const [u,v]=atom();edge(y,'ε',u);y=v}return [x,y]}
 function sum(){let [x,y]=seq();while(re[pos]==='+'){pos++;const [u,v]=seq(),a=c++,b=c++;edge(a,'ε',x);edge(a,'ε',u);edge(y,'ε',b);edge(v,'ε',b);x=a;y=b}return [x,y]}
 const [x,y]=sum();if(pos!==re.length)throw Error(re);
 return re+' · → q'+x+' · ◎ q'+y+'\n'+arrows.join('\n');
}
const eliminate=[
['A=a+b · A*aA(ε+A)','শুরুতে লুপ যতবার খুশি। তারপর a এবং আরও একটি অক্ষরে প্রথম চূড়ান্ত। চাইলে এক অক্ষর বেশি নিয়ে দ্বিতীয় চূড়ান্ত।','Loop arbitrarily, take a and one more letter to the first final, optionally one more to the second.'],
['(1+01+001)*000(0+1)*','ছবির ফেরত তীর দুটি 1-এ q₀ ধরে নিলে 1, 01 বা 001 পড়ে শুরুতে ফিরি। পরপর 000 হলেই q₃।','Reading both 1-edges as returns to q₀, the return paths are 1, 01 and 001. Three consecutive zeros enter q₃.'],
['A=a+b · A*aA(ε+b)','শেষ ঐচ্ছিক তীরে শুধু b। তার আগে q₂-তেও থামা যায়।','The optional last edge takes only b. Stopping earlier at q₂ is allowed.'],
['1+01','সরাসরি 1 অথবা 0-এর পর 1। চূড়ান্ত অবস্থা থেকে আরও পড়লেই ফাঁদ।','Take 1 directly or reach the final on 01. Any extra input goes to the trap.'],
['0*1(1+0(0+1))*','q₃ বাদ দিলে q₂-তে ফেরার নতুন পথ 0(0+1)। পুরোনো 1 লুপের সঙ্গে যোগ করে তারকা দাও।','Removing q₃ adds the return 0(0+1) to the existing 1 loop at q₂. Star their union.']
];
for(let i=0;i<5;i++){
 addPaper(terms[i],'Midterm','Q3(a) · Regular expressions',56,[regularAnswers[i]]);
 addPaper(terms[i],'Midterm','Q3(b) · RE → ε-NFA',57,reSets[i].map(re=>pair(thompson(re),'উপরে যে RE লেখা আছে সেটির তীরতালিকা। স্ক্যানের অস্পষ্ট বন্ধনী মিলিয়ে নিও। প্রতি q একটি বৃত্ত। পাশাপাশি অংশে ε সেতু, + এ দুই পথ, * এ এড়িয়ে যাওয়া ও ফিরে আসা।','Edges for the displayed reading of the scanned expression. Verify unclear parentheses. Draw a circle per q. ε links consecutive parts, + branches, and * adds a bypass and a return.')));
 addPaper(terms[i],'Midterm','Q3(c) · FA → RE',57,[pair('Rᵢⱼ ← Rᵢⱼ + Rᵢₖ(Rₖₖ)*Rₖⱼ','অবস্থা k বাদ দিলে পুরোনো পথ রাখো। k-তে ঢুকে লুপ ঘুরে বের হওয়া নতুন পথ যোগ করো।','Keep old paths and add those entering k, repeating its loop and leaving.'),eliminate[i]]);
}
for(const b of boards.filter(b=>b.title.startsWith('DIU ·')&&!b.title.endsWith('Q1(b)'))){
 const [,term,rest]=b.title.split(' · '),[exam,q]=rest.split(' ');
 addPaper(term,exam,q,b.ids[0], [[q,...b.intro],...b.lines,['?',b.check[0]+' '+b.check[2],b.check[1]+' '+b.check[3]]]);
}
solution(0,0,'Q2(a) · Prefix',60,`
S→OSS ∣ a ∣ b ∣ c · O→+ ∣ * ∣ /|প্রথম চিহ্নটি অপারেটর হলে ঠিক দুটি পূর্ণ expression লাগবে।|An operator requires two complete operands.
L: S ⇒ OSS ⇒ +SS ⇒ +aS ⇒ +aOSS ⇒ +a*SS ⇒ +a*bS ⇒ +a*bc|বামদিকের প্রথম চলক বদলাও।|Replace the leftmost variable each time.
R: S ⇒ OSS ⇒ OSOSS ⇒ OSOSc ⇒ OSObc ⇒ OS*bc ⇒ Oa*bc ⇒ +a*bc|ডানের পূর্ণ অংশ *bc আগে গড়েছি।|Build the right subtree first.
+(a, *(b,c))|মূল +, বাম পাতা a। ডানে * এর সন্তান b,c। প্রথম a একাই পূর্ণ operand, তাই ভাগের দ্বিতীয় উপায় নেই।|Root + has leaf a and subtree *(b,c). Since a finishes the first operand, the split is forced.`);
solution(0,0,'Q2(b) · RE → CFG',58,`
0*10(0+1)* → S→0S ∣ 10T, T→0T ∣ 1T ∣ ε|প্রথম 1-এর ঠিক পরেই 0 চাই। T ইচ্ছেমতো suffix বানায়।|The first 1 must be followed by 0. T generates any suffix.
S ⇒ 10T ⇒ 101T ⇒ 1010T ⇒ 10100T ⇒ 101001T ⇒ 101001 ✓|শুরুতে 0 না নিলেও চলে।|The initial star can repeat zero times.
011010 → 0 · 11 · 010 ✗|পরে 10 থাকলেও প্রথম 1-এর পর 1।|A later 10 cannot fix the first 11.`);
solution(1,0,'Q2(a) · (b+a11)*(b0+a00)',60,`
E→I ∣ E+E ∣ E*E ∣ (E) · I→a ∣ b ∣ Ia ∣ Ib ∣ I0 ∣ I1|নিচে ⇒* একাধিক ক্ষুদ্র ধাপ সংক্ষেপ করে।|⇒* abbreviates a sequence of replacements.
L: I ⇒ I1 ⇒ I11 ⇒ a11 · I ⇒ I0 ⇒ b0 · I ⇒ I0 ⇒ I00 ⇒ a00|শেষ digit আগে আলাদা করি।|Peel off the last digit first.
E ⇒ E*E ⇒ (E)*E ⇒ (E+E)*E ⇒ (I+E)*E ⇒ (b+E)*E ⇒ (b+I)*E ⇒* (b+a11)*E ⇒ (b+a11)*(E) ⇒ (b+a11)*(E+E) ⇒* (b+a11)*(b0+E) ⇒* (b+a11)*(b0+a00)|প্রথমে বাম বন্ধনীর কাজ শেষ।|Complete the left parenthesis first.
R: E ⇒ E*E ⇒ E*(E) ⇒ E*(E+E) ⇒* E*(E+a00) ⇒* E*(b0+a00) ⇒ (E)*(b0+a00) ⇒ (E+E)*(b0+a00) ⇒* (E+a11)*(b0+a00) ⇒* (b+a11)*(b0+a00)|এবার ডানের চলক আগে।|Expand the rightmost variable first.
*(+(b,a11), +(b0,a00))|বন্ধনীর বাইরে শুধু *। এই শব্দের একটাই গাছ। তবে a+b*a-তে + বা * দুটোই মূল হতে পারে, তাই grammar ambiguous।|Only * lies outside parentheses. This string has one tree, though a+b*a allows either root and proves grammar ambiguity.`);
solution(1,0,'Q2(b) · (a+b)*bab*',58,`
S→aS ∣ bS ∣ baT · T→bT ∣ ε|S যেকোনো prefix নেয়। নির্দিষ্ট ba-এর পর T শুধু b নেয়।|S handles any prefix. Only b may follow the required ba.
S ⇒ aS ⇒ abS ⇒ abbaT ⇒ abbabT ⇒ abbabbT ⇒ abbabb ✓|ভাগ ab · ba · bb।|Split as ab · ba · bb.
S ⇒ baT ⇒ babT ⇒ babbT ⇒ babbbT ⇒ babbb ✓|prefix খালি। baa ব্যর্থ, কারণ শেষে a থাকে।|Empty prefix. baa fails because the last a cannot be generated after ba.`);
solution(2,0,'Q1(a) · Postfix',60,`
S→SSO ∣ T · O→+ ∣ − ∣ * ∣ / · T→x ∣ y ∣ z|শেষ চিহ্ন / মূল। অপারেটর দেখলে আগের দুই গাছ জোড়া দাও।|The last operator is the root. Combine the last two trees for each operator.
x,y → (x−y) → (x−y),y,x,z → (x−y),y,(x+z) → (x−y),(y*(x+z)) → (x−y)/(y*(x+z))|ডান সন্তান আগে pop হয়। প্রতিটি পদক্ষেপ বাধ্যতামূলক, তাই একটি গাছ।|Pop the right child first. Every combination is forced, giving one tree.
L: S ⇒ SSO ⇒ SSOSO ⇒* xyOSO ⇒ xy−SO ⇒ xy−SSOO ⇒* xy−ySOO ⇒ xy−ySSOOO ⇒* xy−yxzOOO ⇒ xy−yxz+OO ⇒ xy−yxz+*O ⇒ xy−yxz+*/|⇒* ধাপে বামের S→T→পাতা বারবার প্রয়োগ।|⇒* repeats S→T→leaf from the left.
R: S ⇒ SSO ⇒ SS/ ⇒ SSSO/ ⇒ SSS*/ ⇒ SSSSO*/ ⇒ SSSS+*/ ⇒* Syxz+*/ ⇒ SSOyxz+*/ ⇒ SS−yxz+*/ ⇒* xy−yxz+*/|ডান থেকে z,x,y তৈরি করো, তারপর −,y,x।|Produce z,x,y from the right, then −,y,x.`);
solution(2,0,'Q1(b) · Equal counts, RE',59,`
S→aSbS ∣ bSaS ∣ ε|এক জোড়া যোগে সমতা থাকে। প্রথমবার সংখ্যা সমান হলে সেই অংশের প্রথম ও শেষ চিহ্ন বিপরীত, ভেতর ও বাকি অংশও সমান। তাই সব বৈধ শব্দ পাওয়া যায়।|Each pair preserves balance. At the first return to equal counts, the endpoints differ and the inside and remainder are balanced. This covers every valid word.
S ⇒ aSbS ⇒ abS ⇒ abbSaS ⇒ abbaS ⇒ abba|শুধু aSb হলে ba বাদ পড়ত।|Using only aSb would miss ba.
0*101(0+1)* · S→0S ∣ 101T · T→0T ∣ 1T ∣ ε|বাঁয়ে শূন্যের পুনরাবৃত্তি, মাঝে বাধ্যতামূলক 101, শেষে স্বাধীন পছন্দ।|Leading zeros, mandatory 101, then any binary tail.`);
solution(3,0,'Q1(b) · Logs, RE',59,`
S→LSOS ∣ ES ∣ ε|L এর সঙ্গী O। ভেতরের S nested login নেয়, শেষ S পরের ঘটনা নেয়। এখানে E স্বাধীন ঘটনা ধরা হয়েছে।|Match L with O. The first S allows nesting, the second permits later events. E is treated as an independent event.
S ⇒ LSOS ⇒ LLSOSOS ⇒ LLESOSOS ⇒ LLEESOSOS ⇒ LLEEOSOS ⇒ LLEEOOS ⇒ LLEEOO|ভেতরের দুই E শেষে তিনটি খালি S সরাও।|After two messages use ε three times.
10(10+1)*(0+11)* · S→10A · A→10A ∣ 1A ∣ B · B→0B ∣ 11B ∣ ε|B-তে গেলে A-তে ফেরা যায় না। 11 একবারে জোড়া।|The switch to B is irreversible. Its 11 is a pair.`);
solution(4,0,'Q1(b) · RE, aᵐbⁿcᵐ',59,`
(0+1)10(0+1)* · S→010T ∣ 110T · T→0T ∣ 1T ∣ ε|শুরুতে একটি bit বাধ্যতামূলক, শেষে শূন্যটিও চলবে।|Exactly one bit precedes 10. The tail may be empty.
S→aSc ∣ aBc · B→bB ∣ b|একটি a এবং c একই সঙ্গে আসে। অন্তত একটি b লাগে।|Each outer step adds a matched pair. The base forces at least one b.
S ⇒ aSc ⇒ aaBcc ⇒ aabBcc ⇒ aabbBcc ⇒ aabbbcc|দুই জোড়া ও তিনটি b।|Two pairs surround three b symbols.`);
for(const [n,q,L,w,pumped,why,reason] of [
 [0,'Q4(a)','aⁱbʲaⁱ','aᵖbaᵖ','aᵖ⁻ᵈbaᵖ','একমাত্র b দুই পাশের সীমা ঠিক রাখে। বাঁয়ে কম a পড়ে।','The single b fixes the boundary. The left block is now shorter.'],
 [1,'Q4(a)','0²ⁿ1⁴ⁿ','0²ᵖ1⁴ᵖ','0²ᵖ⁻ᵈ1⁴ᵖ','4p টি 1 থাকায় n=p হতেই হবে, অথচ 0 কম।','The 4p ones force n=p, but there are too few zeros.'],
 [2,'Q3(a)','xⁿy²ⁿ','xᵖy²ᵖ','xᵖ⁻ᵈy²ᵖ','y এর সংখ্যা আগের মতোই। x কমায় দ্বিগুণ সম্পর্ক ভেঙেছে।','Removing x without removing y breaks the double count.'],
 [4,'Q3(a)','0ⁿ1³ⁿ','0ᵖ1³ᵖ','0ᵖ⁻ᵈ1³ᵖ','3p টি 1 এর জন্য p টি 0 চাই, এখন আছে p−d।','The 3p ones require p zeros, but only p−d remain.']
])addPaper(terms[n],'Final',q+' · '+L,66,[
 pair('w = '+w+' ∈ L','ধরি regular। pumping length p≥1 পাওয়ার পর এই শব্দ নিই।','Assume regularity. After receiving pumping length p≥1 choose this witness.'),
 pair('w=uvz, |uv|≤p, |v|=d≥1','যেভাবেই ভাগ করি v প্রথম ব্লকের ভেতরে। d নিজের পছন্দে স্থির করিনি।','Every legal split places v inside the first block. We do not choose d.'),
 pair('uv⁰z = '+pumped+' ∉ L',why+' সব ভাগেই t=0 ব্যর্থ। তাই regular নয়।',reason+' Every split fails at t=0, contradicting regularity.')]);
for(const [n,q,id,L,abc,ratio] of [[0,'Q4(b)',68,'aⁿb²ⁿ','ab',[1,2]],[1,'Q4(b)',69,'aⁿbⁿcⁿ','abc',[1,1,1]],[2,'Q3(b)',69,'xⁿy²ⁿz²ⁿ','xyz',[1,2,2]],[3,'Q4(b)',69,'0ⁿ1³ⁿ2³ⁿ','012',[1,3,3]],[4,'Q3(b)',68,'a²ᵖb³ᵖ','ab',[2,3]]]){
 const demo=k=>ratio.map((r,i)=>'XYZ'[i].repeat(r*k)+abc[i].repeat(r*(2-k))).join('');
 addPaper(terms[n],'Final',q+' · TM · '+L,id,[
 pair([...abc].join('⁺')+'⁺ · ε '+(n===4?'✓':'✗'),'প্রথমে ডানে গিয়ে ব্লকের ক্রম দেখো। ক্রম ভুল বা ব্লক অনুপস্থিত হলে বাতিল। খালি শব্দের ফল আলাদা করে উপরে দেওয়া। বাম প্রান্তে ফেরো।','Scan right to check block order and presence. Reject malformed blocks. Handle empty input separately as shown. Rewind.'),
 ...ratio.map((r,i)=>pair('q'+i+' → '+r+' × ('+abc[i]+' → '+'XYZ'[i]+', R)',(i?'আগের ব্লকের বাকি চিহ্ন ও এই ব্লকের মার্ক পার হও। ':'প্রথমে X পার হও। ')+r+'টি আলাদা অবস্থায় একটি করে চিহ্ন বদলাও। তার আগে পরের ব্লক বা ফাঁকা ঘর এলে বাতিল।', (i?'Skip remaining earlier symbols and markers for this block. ':'Skip initial X markers. ')+'Use '+r+' counting state(s), marking one symbol each. Reject if the next block or blank arrives too soon.')),
 pair([0,1,2].map(demo).join(' → '),'প্রতি রাউন্ড শেষে বাম প্রান্তে ফেরো। রাউন্ড শুরুর সময় প্রথম ব্লক শেষ হলে ডানে শুধু মার্ক আছে কি না দেখো। শুধু মার্ক হলে গ্রহণ।','Rewind after each round. If the first block is exhausted at the start of a round, accept exactly when only marks remain.'),
 pair(demo(0)+abc.at(-1)+' ✗','প্রতি রাউন্ডে ঠিক এক সেট মুছে যায়, তাই শেষে বাড়তি একটি চিহ্ন ধরা পড়ে। প্রতিবার প্রথম ব্লক ছোট হয় বলে মেশিন থামে।','Each round consumes one ratio group, so the spare final symbol remains. The unmarked first block shrinks, proving termination.')]);
}
for(const [n,q,w,c] of [[0,'Q1(b)','10011','c'],[4,'Q4(a)','11001','a']]){
 const v=[...w].reverse().join('');
 addPaper(terms[n],'Final',q+' · w'+c+'wᴿ',64,[
 pair(w+c+v+' · δ(p,x,T)=(p,xT)','স্ট্যাকের বাঁয়ে top। x যেকোনো bit, T বর্তমান top। মাঝের চিহ্ন পর্যন্ত প্রতিটি bit জমাও।','Top is at left. For bit x and stack top T push x until the separator.'),
 pair(Array.from({length:w.length+1},(_,i)=>[...w.slice(0,i)].reverse().join('')+'Z').join(' → '),'শেষে পড়া bit আগে বের হবে।','The last bit read will be removed first.'),
 pair('δ(p,'+c+',T)=(r,T) · δ(r,x,x)=(r,ε)','মাঝের চিহ্নে শুধু অবস্থা বদলায়। এরপর bit মিললেই pop।','The separator changes only the state. Then pop on exact matches.'),
 pair(Array.from({length:v.length+1},(_,i)=>v.slice(i)+'Z').join(' → ')+' · δ(r,ε,Z)=(f,Z)','ইনপুট শেষ, Z একা। গ্রহণ। শেষ bit উল্টে দিলে top মিলবে না।','All input consumed with only Z left. Accept. Flipping the last bit would cause a mismatch.')]);
}
for(const n of [1,2]){
 const map=s=>n===1?s:s.replaceAll('a','0').replaceAll('b','1');
 addPaper(terms[n],'Final',(n===1?'Q1(b)':'Q4(b)')+' · PDA IDs',62,[
 pair(map('(q₀,abb,Z) ⊢ (q₁,bb,AAZ) ⊢ (q₁,b,AZ) ⊢ (q₁,ε,Z) ⊢ (q₀,ε,Z) ⊢ (f,ε,ε)'),'প্রথম চিহ্নে দুই A, পরের দুটিতে একটি করে সরাই। শেষ দুই তীরে ইনপুট লাগে না।','Push two A, pop once per remaining symbol. The last two moves consume no input.'),
 pair(map('(q₀,bab,Z) ⊢ (q₂,ab,BZ) ⊢ (q₃,b,Z) ⊢ (q₁,b,AZ) ⊢ (q₁,ε,Z) ⊢ (q₀,ε,Z) ⊢ (f,ε,ε)'),'q₃ থেকে ε তীরে A বসে, ইনপুট থাকে। সরাসরি q₂ গেলে B থেকে যেত। একটি সফল পথই যথেষ্ট।','The ε edge from q₃ pushes A without reading. Going directly to q₂ would leave B. One accepting path suffices.')]);
}
solution(2,0,'Q4(a) · a³ⁿbⁿ',63,`
q₀ —a→ q₁ —a→ q₂ —a,push A→ q₀|প্রথম দুই তীরে stack অপরিবর্তিত। প্রতি তিন a-এর একটি হিসাব।|Leave the stack intact on the first two edges. Count one group per three a.
q₀ —b,A/ε→ r · r —b,A/ε→ r · r —ε,Z/Z→ f|অসম্পূর্ণ দল থেকে b নেওয়া যায় না। r থেকে a নেওয়া যায় না।|No b after a partial group. No a in r.
aaa aaa aaa bbb · Z → AZ → AAZ → AAAZ → AAZ → AZ → Z ✓|প্রতি ফাঁকে একটি দল। একটি a কম হলে q₂-তে আটকে যাবে।|One group per space. One fewer a gets stuck at q₂.`);
solution(3,0,'Q3(a) · id* $$ id*',65,`
δ(p,x,T)=(p,AT) · x∈{a,b}, T∈{A,Z}|প্রতি identifier-এ একটি A। বানান মনে রাখার দরকার নেই।|Push once per identifier. Its spelling does not matter.
δ(p,$,T)=(s,T) · δ(s,$,T)=(r,T)|দুটি $ নিশ্চিত করতে মাঝের s।|The intermediate state enforces exactly two dollar signs.
δ(r,x,A)=(r,ε) · δ(r,ε,Z)=(f,Z)|ডানের প্রতিটি identifier একটি A সরায়। সব input পড়েই গ্রহণ।|Pop once per right identifier. Require all input consumed.
ab$$aa · Z → AZ → AAZ → AAZ → AAZ → AZ → Z ✓ · ab$$a ✗|দ্বিতীয় ক্ষেত্রে একটি A থেকে যায়।|One A remains in the second case.`);
const cflBoard=boards.find(b=>b.title==='CFL · Pumping proof');
addPaper(terms[3],'Final','Q4(a) · i < j < k',67,[['CFL?',...cflBoard.intro],...cflBoard.lines]);
solution(4,0,'Q4(b) · aabb, aaabb',62,`
(q₀,aabb,Z) ⊢ (q₁,abb,Z) ⊢ (q₁,bb,AZ) ⊢ (q₂,b,Z) ⊢ (q₃,ε,Z) ⊢ (f,ε,Z) ✓|প্রথম a স্ট্যাকে নেই। শেষ b-ও তাই Z দেখে আলাদা তীর নেয়।|The first a is unstacked. Its matching last b uses a separate edge on Z.
(q₀,aaabb,Z) ⊢ (q₁,aabb,Z) ⊢ (q₁,abb,AZ) ⊢ (q₁,bb,AAZ) ⊢ (q₂,b,AZ) ⊢ (q₂,ε,Z) ✗|Z এলেও q₂ final নয়। q₃-তে যেতে আরেকটি b দরকার।|Z is exposed but q₂ is nonfinal. One more b is needed to reach q₃.`);
solution(0,0,'Q3 · S→ASB',61,`
S→ASB · A→aASAB ∣ a ∣ c · B→SbS ∣ A ∣ bb|ছবিতে S-এর পরে বিকল্প স্পষ্ট নয়। কেবল ASB লেখা থাকলে এই সমাধান। আলাদা + ε বিভাগটি শুধু S→ε-ও থাকলে প্রযোজ্য।|The scan is unclear. Use this answer if ASB is the only start production. The separate + ε variant applies only with an extra S→ε.
Generating={A,B} · S ⇒ ASB ⇒ …|A থেকে a ও B থেকে bb হয়। S বদলালেই আরেক S থাকে, তাই terminal শব্দে শেষ হয় না।|A yields a and B yields bb. Replacing S always leaves another S. No terminal word can result.
L=∅ · V={S}, P=∅|S-এর নিয়ম বাদে A,B অগম্য। আর unit বা ε নিয়ম নেই। খালি নিয়মসেট CNF-এর শর্ত মানে। S→ε লিখলে ভাষা বদলাবে।|After removing the unproductive start rule, A and B are unreachable. No unit or null rules remain. The empty rule set satisfies CNF. Adding S→ε would change the language.`);
solution(0,0,'Q1(a) · covid-19',60,`
P→ABCD · A→aA ∣ cC ∣ oD ∣ iC · B→ov ∣ ovC · C→id ∣ id-D ∣ ε · D→0…9|এখানে ঝাপসা দ্বিতীয় বিকল্পটি ovC ধরে নিচ্ছি।|Here the blurred second alternative is read as ovC.
P ⇒ cCBCD ⇒ cBCD ⇒ covCD ⇒ covid-DD ⇒ covid-1D ⇒ covid-19|A-এর C খালি, B শুধু ov। P-এর C তৈরি করে id-1। শেষ D দেয় 9।|The C in A vanishes. B produces ov. The outer C supplies id-1 and the final D gives 9.
P ⇒ cCBCD ⇒ cBCD ⇒ covCCD ⇒ covCD ⇒ covid-DD ⇒ covid-1D ⇒ covid-19|এবার B→ovC দিয়ে ভেতরের C খালি করেছি। একই শব্দের দুই বাম derivation তাই ambiguous। যদি B-এর দ্বিতীয় নিয়ম oviC হয়, সেই পথে অতিরিক্ত i আসে। সেক্ষেত্রে এই শব্দের জন্য প্রথম পথটিই চলে।|Here B expands to ovC with its own empty C. Two leftmost derivations prove ambiguity. If the rule is instead oviC, it contributes an extra i and only the first parse fits this word.`);
solution(3,0,'Q3(b) · Given PDA',65,`
L={aⁱbⁱ⁺ʲcʲ : i,j≥1}|q₀ প্রতিটি a-এর জন্য A রাখে। q₁ একই সংখ্যক b পড়ে সেগুলো সরায়। Z পেলে আরও একটি b দিয়ে q₂ শুরু। সেখানে প্রতি b-তে B জমে, q₃-এ প্রতি c-তে একটি B যায়।|q₀ stores an A per a. q₁ removes them with as many b symbols. On Z, another b begins q₂. Its B markers are popped one per c in q₃.
(q₀,aabbbbcc,Z) ⊢ (q₀,abbbbcc,AZ) ⊢ (q₀,bbbbcc,AAZ) ⊢ (q₁,bbbcc,AZ) ⊢ (q₁,bbcc,Z) ⊢ (q₂,bcc,BZ) ⊢ (q₂,cc,BBZ) ⊢ (q₃,c,BZ) ⊢ (q₃,ε,Z) ⊢ (f,ε,Z) ✓|চার b দুই ভাগে কাজ করে।|The four b symbols serve two separate pairs.
(q₀,aaabbbcccc,Z) ⊢ (q₀,aabbbcccc,AZ) ⊢ (q₀,abbbcccc,AAZ) ⊢ (q₀,bbbcccc,AAAZ) ⊢ (q₁,bbcccc,AAZ) ⊢ (q₁,bcccc,AZ) ⊢ (q₁,cccc,Z) ✗|q₁-এ c,Z-এর তীর নেই। ছবি থেকে কপি করা অক্ষরসংখ্যা আলাদা হলে i+j দিয়ে যাচাই করো।|There is no edge for c,Z in q₁. If the scan has different counts, recheck using i+j.`);
past.sort((a,b)=>terms.indexOf(a.term)-terms.indexOf(b.term)||b.exam.localeCompare(a.exam)||a.q.localeCompare(b.q));
function papersPanel(en,id=-1){
 const tr=(b,e)=>en?e:b,list=past.filter(p=>id<0||p.id===id);
 if(!list.length)return '';
 const filters=(key,options)=>'<div class="filters">'+['',...options].map(v=>'<button data-filter="'+key+'" value="'+v+'" aria-pressed="'+(!v)+'">'+(v||tr('সব','All'))+'</button>').join('')+'</div>';
 return '<section id="pastPapers" class="panel papers"><h2>'+tr('DIU CSE228 · প্রশ্ন ধরে সমাধান','DIU CSE228 · Worked past questions')+'</h2><p>'+tr('তোমার দেওয়া ছবির পাঠযোগ্য অংশ ধরে তৈরি অনুশীলনী। এগুলো অফিসিয়াল উত্তর নয়। কয়েকটি পৃষ্ঠা অসম্পূর্ণ বা ঝাপসা। সমাধানের আগে উপরের সূত্রটি মূল প্রশ্নের সঙ্গে মিলিয়ে নাও।','Study solutions based on readable parts of the supplied scans. These are unofficial. Some pages are cropped or unclear. Check the displayed expression against the question first.')+'</p>'+
 (id<0?filters('exam',['Midterm','Final'])+filters('term',terms):'')+'<p aria-live="polite"><b class="paperCount">'+list.length+'</b> '+tr('টি সমাধান বিভাগ','solution groups')+'</p>'+
 list.map(p=>'<details data-term="'+p.term+'" data-exam="'+p.exam+'"><summary>'+esc(p.term+' · '+p.exam+' · '+p.q)+'</summary><ol>'+p.parts.map(row=>'<li><pre>'+esc(row[0])+'</pre><p>'+esc(row[en?2:1])+'</p></li>').join('')+'</ol>'+(id<0?'<button class="subtle" data-lesson="'+p.id+'">'+tr('সংশ্লিষ্ট পাঠ','Related lesson')+' → '+esc(lessons[p.id].t)+'</button>':'')+'</details>').join('')+'</section>';
}
document.addEventListener('click',event=>{
 const button=event.target.closest('.papers button[data-filter]');
 if(!button||!button.dataset.filter)return;
 const panel=button.closest('.papers');
 button.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===button));
 const active=[...panel.querySelectorAll('[aria-pressed=true]')];let count=0;
 panel.querySelectorAll('details').forEach(d=>{d.hidden=active.some(b=>b.value&&d.dataset[b.dataset.filter]!==b.value);if(!d.hidden)count++});
 panel.querySelector('.paperCount').textContent=count;
});
const prePaperGuide=learnerGuide,prePaperPractice=practiceMarkup;
learnerGuide=en=>'<p><a class="paperLink" href="#pastPapers">'+(en?'Jump to DIU past questions':'DIU প্রশ্নের সমাধানে যাও')+' ↓</a></p>'+prePaperGuide(en)+papersPanel(en);
practiceMarkup=(i,en)=>prePaperPractice(i,en)+papersPanel(en,i);
