(()=>{
const films=[];
function add(ids,name,draw,script){
 const lines=script.trim().split('\n').map(s=>s.split('|')),quiz=lines.pop();
 films.push({ids,name,draw,lines,quiz});
}
const t=(b,e)=>document.documentElement.lang==='en'?e:b;
const mint='#79eed4',gold='#ffcf82',white='#f4f8ff',blue='#89b4ff',red='#ff9a9a';
const text=(x,y,s,c=white,size=23)=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" font-weight="600">'+esc(s)+'</text>';
const group=(c,s)=>'<g class="'+c+'">'+s+'</g>';
function link(x,y,a,b,bend=0,c=mint){
 const path='M'+x+' '+y+' Q'+((x+a)/2)+' '+((y+b)/2+bend)+' '+a+' '+b;
 return '<path d="'+path+'" stroke="'+c+'" fill="none" stroke-width="3" marker-end="url(#filmArrow)" pathLength="1" class="traceLine"/>'+(typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches?'':'<circle r="6" fill="'+gold+'"><animateMotion dur="1.1s" path="'+path+'" fill="freeze"/></circle>');
}
function node(x,y,s,active,final=false,r=30){
 return group(active?'reveal':'','<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+(active?mint:blue)+'" stroke-width="2" fill="'+(active?mint:'#162641')+'"/>'+(final?'<circle cx="'+x+'" cy="'+y+'" r="'+(r-5)+'" fill="none" stroke="'+(active?'#132844':blue)+'" stroke-width="2"/>':'')+text(x,y+8,s,active?'#0c2435':white,21));
}
function card(x,y,w,s,lit=false,c=mint){
 return '<rect x="'+(x-w/2)+'" y="'+(y-23)+'" width="'+w+'" height="46" rx="9" stroke="'+(lit?c:'#486586')+'" fill="'+(lit?c:'#203657')+'"/>'+text(x,y+8,s,lit?'#0e233a':white,Math.min(24,(w-8)/Math.max(1,String(s).length)*1.6));
}
function tape(s,y,at=-1,x=270,gap=46){
 return Array.from(s,(a,j)=>group(j===at?'reveal':'',card(x+(j-(s.length-1)/2)*gap,y,gap-4,a,j===at,gold))).join('');
}
function chain(labels,k){
 const xs=[90,270,450];return labels.map((a,j)=>j>k?'':(j===k?group('reveal',card(xs[j],125,132,a,true)):card(xs[j],125,132,a))+(j?link(xs[j-1]+68,125,xs[j]-72,125):'')).join('');
}
add([0,1,2,50],'Σ → Σ² → Σ*',k=>{
 let s=tape('ab',36,k===1?0:k===2?1:-1);
 if(!k)return s+text(270,145,'Σ = {a, b}',mint,32)+text(270,210,'|Σ| = 2',gold);
 for(let i=0;i<2;i++){
 if(k===1&&i)continue;
 let x=145+250*i;
 s+=link(247+46*i,62,x,95)+node(x,118,'ab'[i],i===k-1,false,22);
 for(let j=0;j<2;j++)s+=link(x,142,x-50+100*j,173)+card(x-50+100*j,201,72,'ab'[i]+'ab'[j],i===k-1);
 }
 return s+text(270,264,k===3?'Σ⁰ = {ε}   ·   Σ* = Σ⁰ ∪ Σ¹ ∪ …':k===1?'a → 2':'2 × 2 = 4',gold,22);
},`
Σ|ধরো, তোমার কাছে a ও b লেখা দুটি সিল আছে। একই সিল বারবার ব্যবহার করা যায়। সিলের ধরনগুলোর সেটকে বলি অ্যালফাবেট।|Imagine two reusable stamps, a and b. The set of available symbols is the alphabet.
a → aa, ab|দুই ঘরের প্রথমটিতে a বসাই। দ্বিতীয়টিতে আবার দুটোই চলবে। তাই aa আর ab দুটো পথ দেখা যাচ্ছে।|Stamp a first. Both choices remain for the second position, giving aa and ab.
b → ba, bb|প্রথম ঘরে b নিলেও দ্বিতীয় ঘরের পছন্দ কমে না। চারটি পাতা মানে চারটি আলাদা শব্দ। ক্রম বদলালে ab আর ba আলাদা হয়।|Starting with b still leaves two choices. Four leaves mean four strings. Order distinguishes ab from ba.
ε ≠ ∅|একটিও সিল না চাপলে খালি শব্দ ε। শূন্য ঘর পূরণের এই একটিই উপায়। তাই Σ⁰-তে একটি শব্দ আছে। তারকা সব সসীম দৈর্ঘ্য নেয়, শূন্যও নেয়।|Using no stamps gives the empty word ε. That is one way to fill zero positions. Star includes every finite length, including zero.
তিন ঘর হলে কয়টি শব্দ?|How many words of length three?|প্রতিটি ঘরে দুটো স্বাধীন পছন্দ। ২ × ২ × ২ = ৮।|Two choices independently at each position give 2 × 2 × 2 = 8.`);
add([4,5,9,10,11,54],'DFA · Even 1s',k=>{
 const states=[0,1,1,0,1],j=states[k],x=145+250*j;
 let s=tape('1011'.slice(0,k===4?4:3),42,k-1)+node(145,162,'E',!j,true,37)+node(395,162,'O',j,false,37);
 if(!k)s+=link(40,162,101,162);
 else if(k===2)s+=link(x-23,130,x+23,130,-96)+text(x,81,'0',gold);
 else s+=j?link(185,152,354,152,-68)+text(270,107,'1',gold):link(355,172,185,172,68)+text(270,228,'1',gold);
 return s+text(270,269,'#1 = '+[0,1,1,2,3][k]+(k>2?j?'   ✗':'   ✓':''),j?gold:mint);
},`
E = Even · O = Odd|কোনো 1 পড়িনি। শূন্য জোড়, তাই E থেকে শুরু। ডাবল বৃত্ত বলছে ইনপুট এখানে শেষ হলে গ্রহণ। পুরো সংখ্যা জমিয়ে রাখার দরকার নেই।|No ones yet. Zero is even, so start at E. Its double circle means accept if input ends here. Only parity needs storing.
δ(E,1) = O|প্রথম 1 দেখে সংখ্যা এক বাড়ল। জোড়ের সঙ্গে এক যোগ করলে বিজোড়। তাই E থেকে O। δ মানে বর্তমান অবস্থা আর পড়া চিহ্ন দিয়ে পরের অবস্থা বেছে নেওয়া।|The first one adds one to an even count. That makes it odd. Delta chooses the next state from the current state and symbol.
δ(O,0) = O|মাঝের 0 পড়েছি। পড়া এগোলেও 1-এর সংখ্যা বাড়েনি। তাই তীর ঘুরে O-তেই ফিরেছে।|The zero advances the input but contributes no one. The loop returns to O.
101 ✓|আরেকটি 1 পেয়ে মোট দুই। E-তে এসে ইনপুট শেষ, তাই গ্রহণ।|Another one brings the count to two. Input ends in E, so accept.
1011 ✗|এবার শেষে শুধু আরেকটি 1 দিলাম। আগে E ছুঁয়েছিলাম, কিন্তু এখন শেষ হচ্ছে O-তে। সিদ্ধান্ত নাও সব লেখা পড়ার পরে।|Append one more one. We visited E earlier but finish in O. Only the state after the entire input counts.
10110 কি গ্রহণ করবে?|Will 10110 pass?|না। শেষে 0 পড়লেও তিনটি 1 বিজোড়ই থাকে।|No. The last zero leaves the odd count of three unchanged.`);
add([6,7,8,13,51,52,57],'NFA · 01',k=>{
 const xs=[90,270,450],active=[[0],[0,1],[0,2],[0]][k];
 return tape('011'.slice(0,k===3?3:2),40,k-1)+xs.map((x,i)=>node(x,163,'q'+i,active.includes(i),i===2)).join('')+
 (k?link(68,138,112,138,-101)+text(90,81,k===1?'0':'1',gold):'')+(k===1?link(124,163,235,163)+text(180,150,'0'):k===2?link(304,163,415,163)+text(360,150,'1'):'')+
 text(270,248,'{'+active.map(n=>'q'+n).join(', ')+'}'+(k===2?' ✓':k===3?' ✗':''),mint);
},`
Σ*01|শেষে 01 চাই। q0 যেকোনো শুরু পড়ে অপেক্ষা করে। q1 মানে সম্ভাব্য শেষের 0 দেখেছি। q2 মানে শেষ জোড়া মিলেছে।|We want suffix 01. State q0 scans the prefix, q1 has guessed the final zero and q2 has completed the pair.
δ(q0,0) = {q0,q1}|এক 0-তে দুটো তীর। একটি পথ অপেক্ষা করে, অন্যটি ধরে নেয় এখানেই শেষ জোড়ার শুরু। একই ইনপুট দুবার পড়া হয়নি।|One zero activates two possibilities. One waits, one guesses the suffix starts here. The input advances just once.
{q0} ∪ {q2} = {q0,q2}|1-এ q0 থেকে q0 আর q1 থেকে q2। দুই গন্তব্য একসঙ্গে রাখি। ইনপুট এখন শেষ হলে একটি সফল পথই যথেষ্ট।|On one, q0 stays while q1 reaches q2. Take their union. If input ends now one accepting path suffices.
011 ✗|আরেকটি 1 পড়ালে q2 থেকে তীর নেই। সেই পথ হারায়, শুধু q0 বেঁচে থাকে। তাই 01 কোথাও থাকলেই চলে না।|One more one kills the path at q2 because it has no exit. Only q0 survives. Containing 01 is insufficient.
001 পড়লে কোন পথ কাজে লাগে?|Which guess works for 001?|দ্বিতীয় 0-তে q0 থেকে q1 যাও, তারপর 1-এ q2।|Wait until the second zero before taking q1, then reach q2 on one.`);
add([12,14,15,18,56,58],'RE · ab*c',k=>{
 const w=['ac','abc','abbc','abb'][k];
 return text(270,45,'a  ·  b*  ·  c',gold,32)+[55,198,485].map((x,j)=>node(x,150,'q'+j,k===3?j===1:j===2,j===2,26)).join('')+
 link(84,150,166,150)+text(125,132,'a')+(k?link(180,126,216,126,-80)+text(198,78,'b',gold):'')+(k!==3?link(228,150,454,150)+text(342,134,'c'):'')+tape(w,230,k===3?-1:w.length-1)+text(460,238,k===3?'✗':'✓',k===3?red:mint,29);
},`
b* → ε|তারকা চিহ্নটি শুধু b-এর ওপর। b একবারও না নিলে a-এর পর সরাসরি c পড়া যায়। ε মানে কোনো চিহ্ন খরচ হয়নি।|The star applies to b only. With zero repetitions read c right after a. Epsilon means no symbol is consumed.
b* → b|একটি b নিতে মাঝের লুপ একবার ঘুরি। একই অবস্থায় ফিরেছি বলে এখনও c পড়ার সুযোগ আছে।|Take the loop once for one b. Returning to the same state keeps the c exit available.
b* → bb|এবার একই লুপ দুবার। নতুন করে বৃত্ত না এঁকেই যেকোনো সসীম সংখ্যক b পড়তে পারি।|Loop twice. We can handle any finite number of b symbols without adding states.
abb ✗|এবার c বাদ দিলাম। লুপ থেকে শেষ বৃত্তে পৌঁছানোর তীরই নেওয়া যায়নি। তারকা c-কে ঐচ্ছিক করেনি।|Omit c and the final edge cannot be taken. The star did not make c optional.
ab*c আর (ab)*c কি এক?|Are ab*c and (ab)*c equal?|না। দ্বিতীয়টি c নেয়, প্রথমটিতে a আবশ্যক।|No. The second accepts c alone. The first requires a.`);
add([16,17,66],'Pumping · Regular',k=>{
 const a=[3,3,2,4,3][k],word='a'.repeat(a)+'bbb';
 let s=tape(word,48,k===1?1:-1);
 if(k===0)return s+text(270,134,'p = 3',gold,30)+text(270,205,'w = aᵖ bᵖ',mint,33);
 if(k===1)return s+text(270,132,'x = a     y = a     z = abbb',gold)+link(245,148,245,188)+text(270,237,'|xy| = 2 ≤ 3',mint);
 for(let j=0;j<Math.max(3,a);j++){
 let x=177+62*j;
 if(j<a)s+=card(x,139,45,'a',true,j<3?mint:red);
 if(j<3)s+=card(x,231,45,'b',true,j<a?mint:red);
 if(j<a&&j<3)s+=link(x,164,x,201);
 }
 return s+text(46,190,k===4?'✓':'✗',k===4?mint:red,34);
},`
aⁿbⁿ · p = 3|ধরি একটি DFA সমান সংখ্যার দুই ব্লক চিনতে পারে। উদাহরণের জন্য তার সীমা p তিন ধরলাম। তাই তিনটি a আর তিনটি b নিলাম।|Assume a DFA recognizes equal blocks. Illustrate its pumping length p with three. Choose three a symbols and three b symbols.
x · y · z|রঙিন অংশ y। এটুকুই ছোট বা বড় করব। প্রথম তিন ঘরের মধ্যে xy শেষ হতে হবে, তাই y-তে কোনো b ঢুকবে না। y খালিও হতে পারে না।|Only the highlighted y repeats. The prefix xy ends within three positions, so y cannot contain b. It cannot be empty either.
t = 0 → aabbb|শূন্যবার মানে y সরিয়ে ফেলি। দুটি জোড়া হয়। শেষ b-এর সঙ্গী নেই। অথচ সত্যিকারের লুপ হলে বাদ দিলেও গ্রহণ করার কথা।|Zero copies delete y. Two pairs form but the final b has no partner. A genuine loop should be removable without losing acceptance.
t = 2 → aaaabbb|মূল শব্দে ফিরে y দুবার নাও। এবার একটি a বাড়তি। খণ্ডনের জন্য একটি ব্যর্থ মানই যথেষ্ট।|Start from the original and take two copies of y. Now one a is left over. One failing exponent per split suffices.
∀ p · 1 ≤ d ≤ p|ছবিতে আবার শুরুর সমান জোড়া দেখো। যেকোনো p-তে প্রতিপক্ষ y-তে dটি a রাখলে বাদ দেওয়ার পর p−d টি a আর p টি b থাকবে। সব ভাগেই অমিল। তাই ভাষাটি regular নয়।|Return to the original pairs. For any p the opponent can place d positive a symbols in y. Deletion leaves p minus d versus p. Every split fails. The language is not regular.
p=5 হলে কি y নিজেই বেছে নেব?|Do you get to choose y for p=5?|না। এক থেকে পাঁচটি a-এর যেকোনোটি সরালেই b বেশি থাকে।|No. Removing any one to five initial a symbols leaves too many b symbols.`);
add([26,67],'Pumping · CFL',k=>{
 const counts=[[3,4,5],[3,4,5],[3,5,7],[3,3,3],[3,5,5]][k];
 return counts.map((n,j)=>text(50,59+j*75,'abc'[j])+Array.from({length:n},(_,i)=>group('reveal',card(106+i*51,51+j*75,44,'abc'[j],k===1?(j===1?i===3:j===2&&i<2):i>=([3,4,5][j]),gold))).join('')).join('')+text(270,263,counts.join('  <  ')+(k>2?'  ✗':'  ✓'),k>2?red:mint);
},`
i < j < k|প্রতি সারিতে আগের চেয়ে একটি বেশি। p তিন হলে তিনটি a, চারটি b, পাঁচটি c। একটি পার্থক্য নষ্ট হলেই শব্দ বাদ।|Each row has one extra symbol. For p three, choose counts three, four and five. Breaking either strict inequality suffices.
uvxyz · v=b · x=ε · y=cc|শেষ b আর প্রথম দুই c পাশাপাশি। এই তিন ঘর vxy। রঙিন v ও y একই সংখ্যক বার নিতে হবে।|The last b and first two c symbols form a contiguous window of three. Both highlighted pieces v and y must repeat together.
t = 2|একটি b ও দুটি c বাড়ল। এখনও ক্রম ঠিক আছে! এই ভাগে দ্বিগুণ করলেই প্রমাণ হবে ধরে নেওয়াটা ভুল।|One extra b and two extra c symbols preserve both inequalities. Doubling does not always work.
t = 0|মূল শব্দ থেকে ওই তিনটিই সরাও। তিনটি সারিই এখন সমান। তাই এই ভাগে শূন্যবার নিলেই কাজ হয়।|Remove those three from the original. All rows now tie. Pumping down defeats this split.
v=b · y=ε · t=2|এটি অন্য ভাগ। শুধু একটি b বেশি হলে দ্বিতীয় আর তৃতীয় সারি সমান। সাধারণভাবে মাঝের p+1 টি b পেরিয়ে p ঘরের জানালা একসঙ্গে a ও c ছুঁতে পারে না। তাই কোন দিকে আছে দেখে কমাও বা বাড়াও।|A different split repeats just one b. The second and third rows tie. In general p positions cannot span both outer blocks across p+1 middle symbols. Choose the direction according to the window.
v-তে শুধু a থাকলে আর y খালি হলে কী করবে?|What if v contains only a and y is empty?|দ্বিগুণ করো। প্রথম সারি অন্তত দ্বিতীয়টির সমান হবে।|Double it. The first count catches or exceeds the second.`);
add([19,20,21,22,23,59,60],'CFG · aabb',k=>{
 let s=node(270,35,'S',!k,false,23);
 for(let i=1;i<=Math.min(k,3);i++){
 const y=35+i*64,dx=205-(i-1)*68;
 for(const j of i===3?[0]:[-1,0,1]){
 const x=270+j*dx;
 s+=link(270,y-40,x,y-24)+node(x,y,i===3?'ε':j===0?'S':j<0?'a':'b',k===i,false,20);
 }}
 return s+text(270,273,['S','aSb','aaSbb','aaεbb','aabb'][k],mint,24);
},`
S → aSb ∣ ε|S হলো একটি খালি জায়গার মতো, যেটা নিয়ম দিয়ে পূরণ করতে হবে। ডান পাশে দুটি পছন্দ। এখনো কোনো চূড়ান্ত অক্ষর লিখিনি।|S is a placeholder to expand. The right side offers two choices. No terminal has been written yet.
S ⇒ aSb|প্রথম নিয়মে তিনটি সন্তান আঁকি। বাঁয়ে a আর ডানে b স্থির হয়ে গেল। মাঝের S-কে আবার বদলানো যায়।|Draw three children. The outer a and b are permanent. Only the inner S can change.
aSb ⇒ aaSbb|দুই জোড়া চাই বলে ভেতরের S-এ একই কাজ করলাম। বাইরে আগের a আর b মুছে ফেলিনি।|We need two pairs, so expand the inner S again. Keep the outer letters.
aaSbb ⇒ aaεbb|এবার থামতে হবে। তাই S-এর নিচে ε। এর মানে ওই জায়গায় কোনো অক্ষর লিখবে না।|Stop by choosing epsilon. It contributes no letter at that position.
aabb|শুধু পাতাগুলো বাঁ থেকে ডানে পড়ো। S হলো নির্দেশ, আউটপুট নয়। তাই গাছ থেকে ঠিক aabb মেলে।|Read the leaves from left to right. S is an instruction, not output. The yield is aabb.
abab কেন পাওয়া যায় না?|Why is abab impossible?|প্রতিটি নতুন জোড়া আগের জোড়ার ভেতরে আসে। b-এর পরে a বসানোর নিয়ম নেই।|Each pair is nested. No rule can place a after b.`);
add([24,25,27,61],'CNF · CYK',k=>{
 const ys=['S → aB','X → a','S → XB','X       B','S'];
 return text(270,41,ys[k],gold,26)+card(150,231,75,'a',true)+card(390,231,75,'b',true)+(k?link(150,205,150,163)+node(150,133,'X',k===1):'')+link(390,205,390,163)+node(390,133,'B',false)+(k>=2?link(178,118,238,96)+link(362,118,302,96)+node(270,90,'S',k>=3):'')+text(270,245,k===4?'ab ✓':'',mint);
},`
S → aB · B → b|এখানে a সরাসরি অক্ষর, B একটি চলক। CNF-এ পাশাপাশি দুটি ঘর থাকলে দুইটিই চলক হতে হয়।|Here a is a literal symbol and B a variable. A binary CNF rule requires two variables.
X → a|a-কে একটি নাম দাও, ধরি X। X শুধু a-ই বানাতে পারে। তাই অন্য কোনো অক্ষর ভুল করে ঢুকবে না।|Give a a name, X. It can generate only a, so the replacement adds no choices.
S → XB|এখন দুই চলক। S থেকে XB, তারপর aB, তারপর ab। আগের শব্দ বদলায়নি।|Now both children are variables. Expand S to XB, then aB and ab. The word is unchanged.
a → {X} · b → {B}|CYK-তে উল্টো দিকে ভাবো। প্রথম অক্ষর কে বানাতে পারে? X। দ্বিতীয়টিকে B। তাই নিচের দুই ঘরে তাদের নাম।|CYK reads this bottom up. Who could generate the first letter? X. For the second, B. Put them in the base cells.
XB → {S}|বাঁয়ের X ও ডানের B মিলিয়ে যে নিয়মের ডানপাশ হয়, তার বাঁয়ে S। উপরের ঘরে শুরুর চলক আছে বলে গ্রহণ।|The ordered pair XB matches the right side of an S rule. The top cell contains the start symbol, so accept.
ba লিখলে কী হবে?|What happens with ba?|নিচের ক্রম BX। S→BX নেই, তাই বাতিল।|The base order is BX. No S rule matches it, so reject.`);
add([28,29,30,31,62,63,64,65],'PDA · aabb',k=>{
 const h=[0,1,2,1,0,0][k];
 let s=tape('aabb',42,k>0&&k<5?k-1:-1)+text(128,128,'input',blue)+text(128,170,'aabb'.slice(k)||'ε',gold,28)+text(128,229,k===5?'✓':'',mint,32);
 for(let j=0;j<=h;j++)s+=group(j===h&&k>0&&k<3?'fall':'',card(357,245-55*j,100,j?'A':'Z',j===h));
 if(k===3||k===4)s+=group('rise',card(357,245-55*(h+1),100,'A',true,gold));
 return s+text(465,252-h*55,'← top',mint,19);
},`
Z · aⁿbⁿ, n≥1|ভাবো, a পেলেই একটি টোকেন জমা রাখবে, b পেলেই একটি ফেরত দেবে। Z হলো বাক্সের তলা। এখন সব অক্ষর পড়া বাকি।|Deposit a token for each a and return one per b. Z marks the bottom. All letters are unread.
a, Z → AZ|প্রথম a পড়ে একটি A রাখি। Z সরিয়ে ফেললে পরে বুঝতাম না টোকেন কখন শেষ।|Read the first a and push A above Z. Keep Z to detect the bottom.
a, A → AA|দ্বিতীয় a-তে পুরোনো A রেখে আরেকটি বসাই। দুটি টোকেন মানে দুটি b এখনো প্রয়োজন।|Keep the old A and push another. Two tokens mean two b symbols are owed.
b, A → ε|প্রথম b আসায় উপরের A সরল। এই ε মানে ওই A-এর বদলে কিছুই রাখিনি। ইনপুট থেকে কিন্তু b পড়েছি। এখান থেকে আর a নেওয়া যাবে না।|The first b removes the top A. Epsilon replaces that A with nothing. We did consume b. No more a symbols are allowed.
b, A → ε|শেষ b-ও একটি A সরায়। এখন শুধু Z, ইনপুটও খালি।|The last b removes one more A. Only Z remains and the input is empty.
ε, Z → Z|আর অক্ষর না পড়েই final state-এ যাই। এই ε ইনপুটের জায়গায়, তাই কোনো অক্ষর খরচ নেই।|Enter the final state without reading another letter. This epsilon is in the input position.
aab হলে কোথায় আটকে যাবে?|Where does aab get stuck?|তৃতীয় চালের পর ইনপুট শেষ, কিন্তু একটি A বাকি। Z দেখা যাচ্ছে না।|After move three input is empty, but one A still covers Z.`);
add([32,33,34,35,36,68,69],'TM · aabb',k=>{
 const data=[['aabb',0,0],['Xabb',0,1],['Xabb',1,2],['XaYb',2,1],['XaYb',1,-1],['XXYb',0,1],['XXYb',1,3],['XXYY',3,2],['XXYY',2,4]][k],x=j=>270+(j-1.5)*66;
 return tape('□'+data[0]+'□',126,-1,270,66)+link(x(data[1]),63,x(data[2]),94)+text(x(data[2]),51,'▼',gold,30)+text(270,203,['aabb','a → X','a → a','b → Y','← □','a → X','Y → Y','b → Y','XXYY ✓'][k],mint,30)+text(270,251,'X × '+(data[0].split('X').length-1)+'    Y × '+(data[0].split('Y').length-1),blue);
},`
aⁿbⁿ · n≥1|আগে স্ক্যান করে দেখেছি সব a আগে, b পরে। এখন জোড়া মেলাব। হলুদ চিহ্ন মাথার নতুন জায়গা দেখায়। এটি নির্বাচিত কয়েকটি চালের ছবি। নিচে পুরো টেপ ল্যাবে প্রতিটি চাল দেখা যাবে।|We already checked block order. Now match pairs. The yellow marker shows the new head position. These are highlights. Use the tape lab below for every move.
δ(find0,a) = (find1,X,R)|প্রথম ঘরে a দেখে সেখানেই X লিখেছি। X মানে এই a আর গুনব না। তারপর R, তাই মাথা দ্বিতীয় ঘরে।|Overwrite the first a with X to mark it used. Then move right into the second cell.
δ(find1,a) = (find1,a,R)|এখন একটি b খুঁজছি। দ্বিতীয় a-ও দাগালে এক b দিয়ে দুই a গোনা হয়ে যাবে। তাই দ্বিতীয় a যেমন আছে রেখেই ডানে গেলাম।|We need one b. Marking the second a now would count two a symbols for one b. Leave it untouched and move right.
δ(find1,b) = (back,Y,L)|প্রথম b-তে Y লিখে বাঁয়ে ফিরি। X আর Y মিলে একটি সম্পূর্ণ জোড়া।|Write Y on the first b and move left. One X and one Y record a complete pair.
← □|বাঁয়ের ফাঁকা ঘর পর্যন্ত ফিরে যাই। টেপ মুছি না। বাকি a খুঁজতে একই শুরু থেকে আবার পড়তে হবে।|Rewind to the left blank. Keep all marks. We scan from the start to find any remaining a.
XaYb → XXYb|আগের X পেরিয়ে দ্বিতীয় a-তে X। আবার নতুন b লাগবে।|Pass the old X and mark the second a. A fresh b is now required.
Y → Y|আগের Y-কে নতুন b হিসেবে নিতে পারি না। ওটা প্রথম a-এর সঙ্গী। তাই দাগ পার হয়ে ডানে যাই।|The existing Y belongs to the first a. Skip it to find a fresh b.
XXYb → XXYY|শেষ b-তে Y বসালাম। এখন দুটি জোড়া। কিন্তু বাড়তি কিছু আছে কি না পরীক্ষা বাকি।|Mark the last b. Two pairs now match, but we still have to rule out leftovers.
XXYY ✓|ফিরে এসে শেষ স্ক্যানে শুধু দাগ আর শেষে ফাঁকা ঘর। তাই গ্রহণ। বাড়তি b থাকলে এখানে ধরা পড়ত।|Rewind and check that only marks remain up to the blank. Accept. An extra b would be caught here.
aab-তে দ্বিতীয় X হওয়ার পর কী হবে?|What follows the second X on aab?|Y পেরিয়ে ফাঁকা ঘর পাওয়া যাবে। নতুন b নেই, তাই বাতিল।|After Y there is a blank instead of a fresh b. Reject.`);
add([3,37,38,39,40,42],'HALT · D(⟨D⟩)',k=>{
 const path=k===0?['M, w','H','?']:k===1?['D, ⟨D⟩','H: halt','D: loop']:k===2?['D, ⟨D⟩','H: loop','D: halt']:['halt?','opposite','✗'];
 return text(270,52,'H(⟨M⟩, w)',gold,28)+chain(path,k===0?1:2)+(k?link(450,154,90,154,117,red)+text(270,247,'D(⟨D⟩)',red):'');
},`
HALT|ধরি H যেকোনো প্রোগ্রাম M আর ইনপুট w দেখে সবসময় থেমে বলে দেয় M থামবে কি না। ভুল ধরতে D বানাই। D কোড পেলে সেই কোডকে নিজের ইনপুট বানিয়ে H-কে জিজ্ঞেস করে, তারপর উল্টো আচরণ করে।|Assume H always decides whether program M stops on input w. Build D. Given code, D asks H about running that code on itself and behaves in the opposite way.
H: halt → D: loop|এবার D-কে তার নিজের কোড দিলাম। H বলল D থামবে। কিন্তু সেই উত্তর শুনেই D অনন্ত লুপে ঢোকে। তাই প্রথম উত্তর ভুল।|Feed D its own code. If H predicts a halt, D deliberately runs forever. The prediction fails.
H: loop → D: halt|অন্য উত্তরটাও পরীক্ষা করি। H বলল থামবে না। নিয়ম মেনে D সঙ্গে সঙ্গে থেমে যায়। এটাও ভুল।|Try the only other answer. H predicts a loop, so D stops immediately. This prediction also fails.
∄ H|দুই উত্তরই অসম্ভব। তাই সব প্রোগ্রামের জন্য এমন নির্ভুল সিদ্ধান্তকারী নেই। বিশেষ কোনো প্রোগ্রাম থামে কি না অনেক সময়ই বোঝা যায়।|Both possible answers fail. A total correct predictor for all programs cannot exist. Many individual programs are still easy to analyze.
H যদি উত্তর না দেয়?|What if H never answers?|তাহলে H নিজেই decider নয়। decider-কে সব ইনপুটে থামতে হয়।|Then H is not a decider. A decider must halt on every input.`);
add([41],'PCP · 12',k=>[0,1].map((i)=>group(k===i+1?'fall':'',card(155+i*230,68,140,['a','ba'][i],k>i)+card(155+i*230,122,140,['ab','a'][i],k>i))).join('')+text(270,206,['?','a ≠ ab','a·ba = ab·a'][k],gold,26)+text(270,252,k===2?'aba ✓':'',mint),`
1, 2|প্রতিটি কার্ডে উপরের আর নিচের লেখা একসঙ্গেই নিতে হয়। লক্ষ্য হলো কয়েকটি কার্ড সাজিয়ে পুরো দুই লাইন সমান করা।|Take both halves of each tile together. Seek a nonempty sequence whose two concatenated rows agree.
1|প্রথম কার্ডে উপরে a, নিচে ab। নিচে একটি b বাড়তি। এখনই থামলে মিলবে না।|Tile one leaves an extra b on the bottom. We cannot stop yet.
12|দ্বিতীয়টি পাশে বসালে উপরের ba আগের ঘাটতি পূরণ করে। নিচে a যোগ হয়। পুরো দুই লাইনেই aba।|Tile two appends ba above and a below. Both complete rows now spell aba.
21 কি চলে?|Does 21 work?|না। উপরে baa, নিচে aab।|No. The top reads baa and the bottom aab.`);
add([43,47,49],'Time · Space',k=>{
 const n=16>>k;
 return text(270,45,'n = 16',gold)+Array.from({length:16},(_,i)=>group('reveal',card(75+(i%8)*56,101+Math.floor(i/8)*58,48,i+1,i<n))).join('')+text(270,242,'16 ÷ 2'+['⁰','¹','²','³','⁴'][k]+' = '+n,mint,30);
},`
n = 16|সাজানো ১৬টি কার্ড থেকে সবচেয়ে ছোট কার্ডটি খুঁজছি ধরে নাও। এখানে লক্ষ্য অর্ধেক করার সংখ্যা দেখা। প্রতিবার ডানের অর্ধেক বাদ দেব।|Imagine narrowing a sorted row toward the leftmost card. We are counting halvings. Discard the right half each time.
16 → 8|একবার অর্ধেক করলে আটটি। রঙ হারানো ঘর পরের ধাপে ভাবতে হবে না।|One halving leaves eight. Dimmed positions no longer participate.
8 → 4|অবশিষ্ট আটটির অর্ধেক চারটি। প্রতিবার একই সংখ্যক কার্ড সরাচ্ছি না।|Half the remaining eight is four. We discard a different number each time.
4 → 2|তিন ধাপে দুটি। k ধাপে n ভাগ দুইয়ের k ঘাত।|Three halvings leave two. After k steps divide n by two to the power k.
2 → 1|চারবার অর্ধেক। কারণ দুইয়ের চার ঘাত ষোলো। এই গণনা রাউন্ডের। প্রতিটি রাউন্ডে কাজ ধ্রুব হলে তবেই মোট সময় লগারিদমিক।|Four halvings because two to the fourth is sixteen. This counts rounds. Logarithmic time here assumes constant work per round.
৩২ থেকে এক হতে কয় ধাপ?|How many halvings from 32 to one?|পাঁচ। প্রথমেই ১৬ হবে, তারপর আগের চার ধাপ।|Five. One step to sixteen followed by the four shown.`);
add([44,45,46,48],'SAT → CLIQUE',k=>{
 let pos=[[85,90],[85,213],[270,90],[270,213],[455,90],[455,213]],names=['x','y','¬x','z','¬y','¬z'],sel=[0,3,4];
 let s=[85,270,455].map((x,j)=>text(x,35,'C'+(j+1),gold)).join('');
 for(const [i,j] of k>1?[[0,3],[3,4],[4,0]]:k===1?[[0,2]]:[])s+=link(...pos[i],...pos[j],i===4?-50:0,k===1?red:mint);
 return s+pos.map(([x,y],j)=>node(x,y,names[j],k>1&&sel.includes(j))).join('')+text(270,269,['k = 3','x ∧ ¬x ✗','x, z, ¬y','x=1, y=0, z=1 ✓'][k],k===1?red:mint,22);
},`
(x∨y) ∧ (¬x∨z) ∧ (¬y∨¬z)|প্রতি কলাম একটি clause। একেক কলামের যেকোনো একটি সত্য হলেই সেই clause সত্য। তিনটিই সত্য করতে প্রতি কলাম থেকে একটি করে বাছব।|Each column is one clause. One true literal suffices within a column. Select one from every column.
x ↛ ¬x|লাল রেখা ভুল জোড়া দেখায়। x আর তার বিপরীত একই সঙ্গে সত্য নয়। তাই এদের মধ্যে edge আঁকবে না। একই কলামের মধ্যেও নয়।|Red shows a forbidden pair. A variable and its negation cannot both be true. Draw no edge between them or within a column.
x — z — ¬y — x|আলাদা কলামের সব সামঞ্জস্যপূর্ণ জোড়া যুক্ত করার নিয়ম। ছবিতে শুধু একটি সমাধানের তিনটি edge দেখালাম। প্রতিটি জোড়া যুক্ত বলে এটি তিন শীর্ষের clique।|Join all compatible pairs in different columns. Only the three edges of one solution are highlighted here. Every pair is adjacent, giving a clique of size three.
x=1, y=0, z=1|x এবং z সত্য, y মিথ্যা বলে তার বিপরীত সত্য। তিনটি কলামই সন্তুষ্ট। উল্টোভাবে একটি সন্তোষজনক মান থেকে প্রতি কলামে একটি সত্য নিলেই clique হয়।|x and z are true. False y makes its negation true. All clauses hold. Conversely choosing one true literal per clause from a satisfying assignment gives a clique.
একই কলামে edge দিলে সমস্যা কী?|Why forbid edges inside a column?|একটি কলাম বাদ দিয়েও তিন শীর্ষ বাছা যেত। তখন সব clause সত্য হওয়ার নিশ্চয়তা থাকত না।|A triangle could skip a column, losing the guarantee that every clause holds.`);
add([53],'DFA · 010',k=>{
 const i=[0,1,2,3,2,3][k],x=j=>72+132*j;
 return tape('01010',43,k-1)+['ε','0','01','010'].map((v,j)=>node(x(j),159,v,i===j,j===3,35)).join('')+
 (!k?'':k===4?link(x(3)-36,154,x(2)+39,154,-85)+text(402,107,'1',gold):link(x(i-1)+37,157,x(i)-38,157)+text(x(i)-66,143,'01010'[k-1],gold))+
 text(270,247,('01010'.slice(0,k)||'ε')+'  →  '+['ε','0','01','010','01','010'][k]+(i===3?'  ✓':'  ✗'),i===3?mint:gold);
},`
Σ*010|শুধু শেষে 010 চাই। বৃত্তে লিখি, এ পর্যন্ত পড়া লেখার শেষ থেকে কতটুকু 010-এর শুরুর সঙ্গে মেলে। এখনও কিছু পড়িনি, তাই খালি।|We require suffix 010. Each state remembers the longest ending that matches a prefix of 010. Initially it is empty.
0|প্রথম 0 মিলল। তাই 0 লেখা বৃত্তে যাই। এখনই শেষ হলে দুটি চিহ্ন কম।|The first zero matches. Move to state 0. Stopping now would leave two symbols missing.
01|এবার 1। শেষ দুই ঘর 01, পরের 0 পেলে লক্ষ্য মিলবে।|Read one. The last two cells match 01. Another zero completes the goal.
010 ✓|এই মুহূর্তে শেষ হলে গ্রহণ। কিন্তু ডাবল বৃত্তে ঢোকা মানেই থেমে যাওয়া নয়।|Accept if the input ends here. A double circle does not stop the machine.
0101 ✗|শেষের 1-এ পুরো মিল হারালেও শেষের 01 এখনও কাজে লাগে। তাই শুরুর বৃত্তে না ফিরে 01-এ যাই।|The trailing one breaks the full match, but the suffix 01 remains useful. Fall back to 01 instead of the start.
01010 ✓|আবার 0 পেয়ে শেষ তিন ঘর মিলেছে। মাঝের 0 দুটি মিলেই ব্যবহার হয়েছে।|One more zero completes the suffix again. The two occurrences share their middle zero.
0100 পড়লে কোন বৃত্তে যাবে?|Which state follows 0100?|শুধু শেষ 0 মেলে। তাই 0 লেখা বৃত্তে।|Only the last zero matches, so go to state 0.`);
add([55],'DFA · MRT ৳25',k=>{
 const a=[0,10,20,25,30],j=Math.min(k,3);
 return text(270,44,'৳ 25',gold,31)+[0,10,20,25].map((v,i)=>node(68+134*i,136,v,i===j&&k!==4,i===3)).join('')+
 (k>0&&k<4?link(68+134*(k-1)+33,136,68+134*k-35,136)+text(1+134*k,120,k===3?'+5':'+10',gold):'')+
 (k===4?link(336,169,441,216,15,red)+card(470,239,105,'trap',true,red):'')+text(206,244,'৳ '+a[k]+(k===3?' ✓':' ✗'),k===3?mint:gold);
},`
৳0|টিকিটের দাম ঠিক ২৫ টাকা। প্রতিটি বৃত্তে এখন পর্যন্ত কত টাকা জমেছে রাখি। ছবিতে শুধু এই দুই পথের দরকারি বৃত্ত আছে।|The ticket costs exactly 25 taka. Each state stores the sum so far. Only states needed for these two runs are shown.
0 + 10 = 10|প্রথম নোট ১০। ১০ টাকা জমেছে, কিন্তু এখন থামলে টিকিট হবে না।|The first note adds ten. Stopping here is short of the fare.
10 + 10 = 20|আরও ১০ দিলে মোট ২০। হাতে দুই রকম পথ। ৫ নাকি ১০ দিলে ঠিক হবে ভেবে দেখো।|Ten more brings the total to twenty. Predict which next note works, five or ten.
20 + 5 = 25|৫ নিলে লক্ষ্যে পৌঁছাই। ইনপুট শেষ হলে এখানেই গ্রহণ।|Five reaches the target. Accept if input ends here.
20 + 10 = 30|এবার আগের ২০ থেকে অন্য পথ নাও। ১০ দিলে বেশি হয়ে যায়। যেহেতু টাকা ফেরানোর তীর নেই, আর যেকোনো নোটেই ফাঁদে থাকতে হবে।|Return to twenty for the other branch. Ten overshoots. With no refunds every later note stays in the trap.
শুরুতেই ২৫ দিলে?|What if the first note is 25?|সরাসরি ২৫-এর বৃত্তে। এরপর আর নোট দিলে ফাঁদ।|Go straight to 25. Any further note enters the trap.`);

// Each cue marks a quiet boundary in the corresponding recorded lesson.
const bnCues=[[0, 7.78, 14.81, 21.78, 30], [0, 5.81, 11.72, 17.79, 23.85, 30], [0, 6.77, 14.76, 22.74, 30], [0, 7.77, 14.76, 21.8, 30], [0, 6.78, 13.72, 19.81, 25.79, 34], [0, 5.8, 12.8, 18.79, 24.76, 32], [0, 5.74, 11.8, 17.83, 23.78, 30], [0, 5.8, 11.58, 17.77, 23.81, 30], [0, 6.8, 12.72, 18.82, 25.8, 31.81, 38], [0, 5.83, 12.77, 18.77, 24.76, 30.72, 36.78, 42.82, 48.78, 56], [0, 8.75, 16.79, 23.76, 31], [0, 7.82, 14.78, 23], [0, 5.78, 11.76, 17.77, 23.76, 31], [0, 6.8, 13.8, 21.85, 30], [0, 5.76, 11.77, 17.74, 23.79, 30.93, 37], [0, 5.86, 11.82, 17.78, 23.84, 31]];
const enCues=[[0, 7.87, 14.82, 21.84, 30], [0, 5.8, 11.72, 17.65, 23.8, 30], [0, 6.8, 14.77, 22.74, 30], [0, 7.83, 14.8, 21.78, 30], [0, 6.8, 13.8, 19.77, 25.82, 34], [0, 5.81, 12.78, 18.8, 24.83, 32], [0, 5.85, 11.84, 17.81, 23.92, 30], [0, 5.8, 11.82, 17.8, 23.8, 30], [0, 6.84, 12.86, 18.78, 25.8, 31.87, 38], [0, 5.78, 12.74, 18.74, 24.72, 30.64, 36.8, 42.82, 48.74, 56], [0, 8.84, 16.8, 23.83, 31], [0, 7.84, 14.82, 23], [0, 5.82, 11.82, 17.8, 23.78, 31], [0, 6.87, 13.84, 21.72, 30], [0, 5.82, 11.82, 17.81, 23.84, 30.8, 37], [0, 5.88, 11.93, 17.83, 23.78, 31]];
const slides=[["0", "101", "1 + 0 + 1 = 2", "2 → Even ✓", "আমরা দেখব, কতগুলো এক আছে।", "মাঝের শূন্যটা গুনব না। তাই পেলাম দুটি এক।", "দুই জোড় সংখ্যা। তাই এই শব্দটা নেব।", "Count the ones in this word.", "Ignore the middle zero. We have two ones.", "Two is even, so the machine accepts."], ["1", "A={a,b} B={b,c}", "A ∪ B = {a,b,c}", "A ∩ B = {b}", "দুটো তালিকাতেই বি আছে।", "দুই তালিকা এক করলে বি একবারই লিখব।", "মিল খুঁজলে শুধু বি পাব। এটাই ছেদ।", "Both sets contain the letter B.", "For their union, list every element only once.", "Only B is shared. That gives the intersection."], ["2", "Σ = {a,b}", "a → aa, ab", "b → ba, bb", "দুটি অক্ষর দিয়ে দুই ঘর পূরণ করব।", "প্রথমে এ নিলে পরের ঘরে দুটো সুযোগ।", "বি দিয়ে শুরু করলেও তাই। মোট চারটি শব্দ।", "Fill two positions using two letters.", "Start with A. Two choices remain for the next position.", "Starting with B gives two more words. Four in total."], ["3", "1 = 1²", "1 + 3 + … = k²", "k² + 2k + 1 = (k+1)²", "প্রথম বিজোড় সংখ্যা এক। একের বর্গও এক।", "ধরি, প্রথম কয়েকটির যোগফল তাদের সংখ্যার বর্গ।", "পরের বিজোড় সংখ্যাটি যোগ করলে পরের বর্গ পাই।", "One is the first odd number and the first square.", "Assume the first k odd numbers sum to k squared.", "Add the next odd number. We get the next square."], ["4", "E →¹ O", "O →⁰ O", "O →¹ E ✓", "শুরুতে এক ছিল না। প্রথম এক পড়ে বিজোড় হলো।", "শূন্য পড়লে একের সংখ্যা বদলায় না।", "আবার এক পড়লাম। এখন দুটি এক। তাই গ্রহণ করব।", "Start even. Reading one makes the count odd.", "Reading zero leaves the count unchanged.", "Another one makes two. We finish even and accept."], ["5", "→ 0", "00 → 0", "001 → 01 ✓", "শেষে শূন্য এক চাই। প্রথম শূন্যটা মনে রাখি।", "আরেকটা শূন্য এলো। এবার শেষের শূন্যটাই কাজে লাগবে।", "তারপর এক এলো। শেষ দুটো মিলে গেছে।", "We want an ending of zero one. Remember the zero.", "Another zero arrives. Keep the most recent one.", "Now read one. The last two symbols match."], ["6", "q₀ → {q₀,q₁}", "1 → {q₀,q₂}", "11 → {q₀} ✗", "শূন্য পড়ে দুটো পথ খোলা রাখি।", "এক পড়ে একটি পথ শেষ বৃত্তে পৌঁছাল।", "আরেকটা এক পড়লে সেই পথ বন্ধ। তাই বাতিল।", "Reading zero opens two possible paths.", "Reading one brings one path to the final state.", "Another one ends that path. The remaining path fails."], ["7", "p →ε q", "{p,q} →ᵃ r", "r →ε f ✓", "এপসিলন তীরে অক্ষর পড়তে হয় না।", "এবার এ পড়ে পরের বৃত্তে গেলাম।", "আর কিছু না পড়েই শেষ বৃত্তে পৌঁছালাম।", "An epsilon arrow consumes no input.", "Now read A to reach the next state.", "Follow another free arrow to the accepting state."], ["8", "{p,q}", "p → r   q → s", "{r,s} ∩ {s} ≠ ∅", "দুটো বৃত্তকে একসঙ্গে একটা দল ধরি।", "একই অক্ষরে কে কোথায় যায় দেখি।", "নতুন দলে শেষ বৃত্ত আছে। তাই শব্দটা নেব।", "Treat the two active states as one group.", "Follow the same letter from each state.", "The new group contains a final state. Accept."], ["9", "p, q ∉ F", "p →⁰ f ✓", "q →⁰ q ✗", "দুটো বৃত্তের কোনোটাই শেষ বৃত্ত নয়।", "প্রথমটা থেকে শূন্য পড়ে শেষ বৃত্তে যাই।", "দ্বিতীয়টা থেকে পারি না। তাই দুটোকে মেলানো যাবে না।", "Neither state accepts an empty input.", "From the first state, zero leads to acceptance.", "From the other, zero fails. Keep them separate."], ["10", "ε → 0", "1 → 01", "Moore: 01 ≠ Mealy: 1", "মুর যন্ত্র শুরুতেই একটা উত্তর দেয়।", "এক পড়ে নতুন অবস্থায় আরেকটা উত্তর পেলাম।", "মিলি যন্ত্রে শুধু তীর পার হওয়ার সময় উত্তর আসে।", "A Moore machine outputs a value at the start.", "Read one and the new state adds another value.", "A Mealy machine outputs only on the transition."], ["11", "s →ᵃ p", "p →ᵇ f", "ab ∈ L", "ভাষা খালি কি না জানতে শুরু থেকে হাঁটি।", "দুই ধাপেই একটা শেষ বৃত্ত পেলাম।", "অন্তত একটা শব্দ মেলে। তাই ভাষা খালি নয়।", "Start at the initial state to test emptiness.", "Two moves reach an accepting state.", "At least one word works, so the language is not empty."], ["12", "ab*c", "ac ✓   abc ✓", "abb ✗", "তারকা শুধু বি অক্ষরের জন্য।", "বি বাদ দিতে পারি। একবারও নিতে পারি।", "কিন্তু শেষে সি না থাকলে চলবে না।", "The star applies only to B.", "Use no B or use one B. Both work.", "The last C is required. Without it we reject."], ["13", "a + b", "s →ε p →ᵃ r", "s →ε q →ᵇ r", "যোগ চিহ্ন মানে যেকোনো একটা পথ বাছো।", "ওপরের পথে গেলে এ পড়তে হবে।", "নিচের পথে বি পড়েও একই জায়গায় পৌঁছাই।", "Plus here means choose either path.", "Take the upper branch to read A.", "The lower branch reads B and reaches the same destination."], ["14", "p →ᵃ k →ᶜ f", "k →ᵇ k", "p → ab*c → f", "মাঝের বৃত্তে ঢুকতে এ, বের হতে সি লাগে।", "মাঝখানে যতবার ঘুরি ততবার বি পড়ি।", "বৃত্তটা সরিয়ে পুরো পথ এক তীরে লিখলাম।", "Enter the middle state on A. Exit on C.", "Each loop in between reads one B.", "Remove the middle state and summarize the whole path."], ["15", "A: #1 even", "B: ends 1", "11 ✓   01 ✗", "প্রথম যন্ত্র দেখে একের সংখ্যা জোড় কি না।", "দ্বিতীয়টা দেখে শেষ অক্ষর এক কি না।", "দুটো শর্ত চাই। তাই দ্বিতীয় শব্দটা বাদ।", "The first machine checks for an even count of ones.", "The second checks that the word ends in one.", "Intersection needs both. Only the first word passes."], ["16", "w = aaabbb", "y = a → t = 0", "aabbb ✗", "প্রথমে দুই পাশে তিনটা করে অক্ষর।", "প্রথম দিক থেকে একটা এ বাদ দিই।", "বি বেশি রয়ে গেল। যেকোনো বৈধ ভাগেই এমন হবে।", "Start with three letters in each block.", "Remove one A from the first block.", "Too many Bs remain. Every legal split has this problem."], ["17", "a vs aa", "a + b → ab ✓", "aa + b → aab ✗", "একটা এ আর দুটো এ আলাদা করব কীভাবে?", "দুটোর শেষেই একটা করে বি বসাই।", "শুধু প্রথমটা মেলে। তাই আলাদা অবস্থা দরকার।", "How can we distinguish these two prefixes?", "Append the same B to both.", "Only the first balances. That requires separate states."], ["18", "S → aS", "S → b", "aab → ✓", "এ পড়ে আবার শুরুর বৃত্তেই ফিরি।", "বি পড়লে শেষ বৃত্তে যাই।", "তাই দুবার ঘুরে বি পড়লেও শব্দটা মেলে।", "Reading A takes us back to the start.", "Reading B takes us to a final state.", "Two loops and an exit give this accepted word."], ["19", "a*b*", "aⁿbⁿ", "aⁿbⁿcⁿ", "শুধু ক্রম দেখার জন্য অল্প স্মৃতিই যথেষ্ট।", "দুই দলের সংখ্যা মেলাতে একটা স্তূপে দাগ রাখি।", "তিন দল মেলাতে টেপে বারবার ফিরে দাগ দিই।", "Checking order alone needs only finite memory.", "Use a stack to match two block lengths.", "For three equal blocks we can revisit marks on tape."], ["20", "S → aSb", "aSb → aaSbb", "aaSbb → aabb", "একটা এ বসালে শেষে একটা বি বসবে।", "ভেতরে আবার একই নিয়মে আরেক জোড়া বসালাম।", "মাঝের চলক সরালেই দুই পাশে দুটো করে অক্ষর।", "Each A is paired with a B at the end.", "Apply the same rule inside to add another pair.", "Erase the middle variable. Two pairs remain."], ["21", "S → AB", "AB → aB → ab", "AB → Ab → ab", "শুরুতে দুটো চলক পেলাম।", "বাঁ দিক আগে বদলে শব্দটা বানালাম।", "ডান দিক আগে বদলালেও একই গাছ থাকে।", "The start expands into two variables.", "Expand the left one first to build the word.", "Expanding the right one first gives the same tree."], ["22", "2 + 3 × 4", "2 + 12 = 14", "5 × 4 = 20", "ধরি, কোন কাজ আগে হবে তা বলা নেই।", "গুণ আগে করলে উত্তর চৌদ্দ।", "যোগ আগে করলে বিশ। একই লেখার দুটো মানে।", "Suppose the grammar gives neither operation priority.", "Multiply first to get fourteen.", "Add first to get twenty. One expression has two readings."], ["23", "S → aAb", "A → ε", "S → ab", "মাঝের চলকটা খালি হতে পারে।", "খালি মানে ওই ঘরে কিছুই লিখব না।", "তাই খালি নিয়ম সরানোর আগে এই বিকল্প রাখি।", "The middle variable can disappear.", "Epsilon contributes no letter in that position.", "Keep the shorter alternative before removing the empty rule."], ["24", "S → abc", "H → BC", "S → AH", "তিনটা অক্ষরের নাম দিলাম তিনটি বড় হাতের অক্ষর।", "শেষ দুটিকে একসঙ্গে একটা নতুন নাম দিলাম।", "এখন প্রতি ধাপে দুটি করে চলক। শব্দ বদলায়নি।", "Give each letter its own variable.", "Group the last two variables under one new name.", "Now each branching rule has two children. The word is unchanged."], ["25", "a → A    b → B", "AB → {S}", "ab ✓   ba ✗", "প্রথম ঘরে এ, দ্বিতীয় ঘরে বি বানানোর চলক রাখি।", "এই ক্রমে দুটো মিলিয়ে শুরুর চলক পেলাম।", "উল্টো ক্রমের নিয়ম নেই। তাই উল্টো শব্দটা বাদ।", "Record the possible variables for each letter.", "Together in this order they give the start variable.", "The reverse rule is missing. The reversed word fails."], ["26", "aaa bbbb ccccc", "v=b   y=cc", "3,4,5 → 3,3,3 ✗", "প্রতি দলে আগের চেয়ে একটি বেশি।", "শেষের একটা বি আর দুটো সি বাছি।", "এগুলো বাদ দিলে সবাই সমান। শর্ত আর মেলে না।", "Each block has one more letter than the previous block.", "Choose the last B and the first two Cs.", "Delete them. All counts tie, breaking strict increase."], ["27", "S → aS", "aS → aaS", "S → ε ⇒ aa", "প্রতিবার একটি অক্ষরের পরে আবার চলক আসে।", "শুধু এই নিয়মে লেখা শেষ করা যায় না।", "খালি করার নিয়ম দিলে এবার থামতে পারি।", "Each step leaves another variable after the letter.", "With only this rule we can never finish.", "Adding an empty rule lets us finish a word."], ["28", "a → AZ", "aa → AAZ", "aab → AZ", "প্রথম এ পেয়ে একটা টোকেন রাখলাম।", "দ্বিতীয় এ পেয়ে আরও একটা রাখলাম।", "বি পেয়ে ওপরেরটা সরালাম। এখনো একটা বাকি।", "Deposit one token for the first A.", "Deposit another for the next A.", "A B removes the top token. One is still waiting."], ["29", "( → push", "[ → push", ") ≠ ] ✗", "প্রথমে গোল বন্ধনী খুলেছি।", "তার ভেতরে খুলেছি চারকোনা বন্ধনী।", "ভেতরেরটা আগে বন্ধ করতে হবে। তাই এখানে ভুল।", "First open a round bracket.", "Inside it open a square bracket.", "Close the inner one first. A round closer fails here."], ["30", "S → aSb", "aSb → Sb", "Sb → b → ε", "স্তূপের ওপরের চলক বদলে নিয়মটা বসাই।", "সামনের অক্ষর মিললে সেটা সরিয়ে দিই।", "মাঝের চলক খালি করে শেষ অক্ষরটাও মেলাই।", "Expand the variable at the top of the stack.", "Match the first input letter and pop it.", "Erase the middle variable and match the last letter."], ["31", "ab → ba", "ab c ba ✓", "ab ∣ ba", "প্রথম দুই অক্ষর উল্টো করে ফেরত পাব।", "মাঝে সি থাকলে কখন ফিরব বোঝা যায়।", "মাঝের চিহ্ন না থাকলে এই পদ্ধতিতে আন্দাজ করতে হয়।", "The stack gives the first two letters back in reverse.", "A separator tells us exactly when to switch.", "Without it this construction must guess the midpoint."], ["32", "[a] b", "[X] b", "X [b]", "বন্ধনীর ঘরটাতেই এখন মাথা আছে।", "এই ঘরেই আগের অক্ষর মুছে দাগ দিলাম।", "তারপর এক ঘর ডানে গেলাম। আগে লেখা, পরে সরানো।", "The brackets mark the current head position.", "Replace the current letter with a mark here.", "Then move one cell right. Write first, move second."], ["33", "aabb", "XaYb", "XXYY ✓", "দুই পাশে সমান অক্ষর আছে কি না দেখব।", "প্রথম জোড়ায় দাগ দিয়ে বাঁয়ে ফিরি।", "দ্বিতীয় জোড়ার পর আর অক্ষর নেই। তাই গ্রহণ।", "We need matching counts in two ordered blocks.", "Mark the first pair and rewind.", "After the second pair nothing remains. Accept."], ["34", "01 ∣ 10", "[0]1 ∣ 1[0]", "0[1] ∣ [1]0", "এক টেপে দুটি ভাগ করে নাও।", "দুই মাথার জায়গা আলাদা দাগে রাখি।", "দাগ সরিয়ে দুই টেপের কাজ এক টেপে করা যায়।", "Divide one tape into two sections.", "Mark the two head positions separately.", "Move the marks to simulate two tapes on one."], ["35", "⟨M,w⟩", "U → M(w)", "M loops → U loops", "যন্ত্রের নিয়ম আর তার ইনপুট একসঙ্গে দিলাম।", "বড় যন্ত্রটি সেই নিয়ম ধাপে ধাপে নকল করে।", "মূল যন্ত্র না থামলে নকলটাও থামবে না।", "Supply a machine description and its input together.", "The universal machine follows those rules step by step.", "If the original runs forever, so does the simulation."], ["36", "⊢ abc ⊣", "⊢ Xbc ⊣", "⊢ XYZ ⊣", "দুই পাশের সীমানা পার হওয়া যাবে না।", "তাই অক্ষরের জায়গাতেই দাগ রাখছি।", "এক দলের তিনটি অক্ষরই মিলে গেছে।", "Keep the head between the two boundaries.", "Reuse the input cells to store marks.", "All three letters in this group have matched."], ["37", "x ∈ L → ✓", "x ∉ L → ✗ or ∞", "Decider → halt", "শব্দটা ভাষায় থাকলে চিনতে হবে।", "না থাকলে সাধারণ যন্ত্র চলতেই পারে।", "সিদ্ধান্ত দেওয়ার যন্ত্রকে কিন্তু দুই ক্ষেত্রেই থামতে হবে।", "A recognizer must accept every member.", "For a nonmember it might run forever.", "A decider must stop in both cases."], ["38", "H → halt?", "halt → loop", "loop → halt", "ধরি, একটা যন্ত্র সবার থামার খবর বলতে পারে।", "নিজের কোড নিয়ে উল্টো কাজ করি। থামবে বললে চলি।", "চলবে বললে থামি। দুই উত্তরেই ভুল হয়।", "Imagine a predictor that always decides halting.", "On our own code, loop if it predicts a halt.", "Stop if it predicts a loop. Both predictions fail."], ["39", "A ≤ₘ B", "x → f(x)", "B(f(x)) → A(x)", "প্রথম সমস্যার উত্তর পেতে দ্বিতীয়টা কাজে লাগাব।", "আগে প্রশ্নটাকে দ্বিতীয় সমস্যার ভাষায় লিখি।", "হ্যাঁ আর না ঠিক থাকলেই একই উত্তর ব্যবহার করা যায়।", "Use a solver for the second problem to solve the first.", "First translate the question into the new format.", "Preserve yes and no answers to reuse the result."], ["40", "ε ∈ L(M)?", "∅ → No", "{ε} → Yes", "যন্ত্র খালি শব্দ নেয় কি না জানতে চাই।", "খালি ভাষায় একটি শব্দও নেই। তাই উত্তর না।", "শুধু খালি শব্দ থাকলেই উত্তর হ্যাঁ। রাইসের নিয়ম খাটে।", "Does this machine accept the empty word?", "The empty language contains nothing, so no.", "The language containing just epsilon says yes. Rice's theorem applies."], ["41", "1: a / ab", "2: ba / a", "12: aba = aba", "প্রথম কার্ডে নিচে একটা বি বেশি আছে।", "দ্বিতীয় কার্ডের উপরে বি দিয়ে শুরু।", "পাশাপাশি রাখলে দুই লাইনেই একই শব্দ।", "The first tile leaves an extra B below.", "The next tile begins with B on top.", "Side by side, the complete rows agree."], ["42", "L₁: w₁ ✓", "L₂: w₂ ✗", "D: w₁ ✗ w₂ ✓", "প্রথম তালিকায় প্রথম শব্দটা আছে।", "দ্বিতীয় তালিকায় দ্বিতীয় শব্দটা নেই।", "প্রতিবার উল্টো সিদ্ধান্ত নিলে নতুন তালিকা সবার থেকে আলাদা।", "The first language contains the first word.", "The second language excludes the second word.", "Flip every diagonal answer to differ from every listed language."], ["43", "16 → 8", "8 → 4 → 2", "2 → 1", "ষোলোটি জিনিসের অর্ধেক বাদ দিয়ে আটটি রাখি।", "আরও দুবার অর্ধেক করে থাকল দুটি।", "শেষে একটি। মোট চারবার অর্ধেক করেছি।", "Halve sixteen items to get eight.", "Two more halvings leave two items.", "One more leaves one. That took four halvings."], ["44", "A, B, C", "AB ✓ BC ✓", "AC ?", "তিনটি বিন্দুর নাম কেউ আমাদের দিয়েছে।", "প্রথম দুই জোড়ার সংযোগ পাওয়া গেছে।", "শেষ জোড়াও মিললেই ত্রিভুজ। খোঁজা আর যাচাই আলাদা।", "Someone supplies three vertices as a certificate.", "Check the first two pairs for edges.", "One more edge proves a triangle. Verification differs from search."], ["45", "SAT → X", "X ∈ NP", "X: NP-complete", "আগে পরিচিত কঠিন প্রশ্ন নতুন সমস্যায় বদলাই।", "এরপর দেখাই, দেওয়া উত্তর দ্রুত যাচাই করা যায়।", "দুই প্রমাণ একসঙ্গে পেলেই এন পি কমপ্লিট।", "Reduce a known hard problem to the new one.", "Then give a polynomial time certificate verifier.", "Both steps together prove NP completeness."], ["46", "x ∨ y", "¬x ∨ z", "x=1, z=1 ✓", "প্রথম দলে এক্স সত্য নিলাম।", "পরের দলে উল্টোটা নেব না। জেড নিই।", "এরা একসঙ্গে সত্য হতে পারে। তাই সংযোগ দিই।", "Choose X from the first clause.", "Avoid its opposite. Choose Z from the second.", "These choices can both hold. Connect their vertices."], ["47", "A → M → B", "A → M ?", "M → B ?", "বড় পথের মাঝে একটা বিন্দু ধরে দেখি।", "আগে প্রথম অর্ধেক পথ খুঁজে নিই।", "একই জায়গা আবার ব্যবহার করে বাকি পথ পরীক্ষা করি।", "Guess a midpoint on the longer path.", "Check whether the first half is reachable.", "Reuse that workspace to check the second half."], ["48", "Regular ⊆ CFL", "aⁿbⁿ ∈ CFL", "aⁿbⁿ ∉ Regular", "স্তূপ ব্যবহার না করেও ছোট যন্ত্রের কাজ করা যায়।", "দুই দলের সংখ্যা মেলাতে স্তূপ কাজে লাগে।", "সসীম স্মৃতিতে সব দৈর্ঘ্যের হিসাব মেলে না।", "A stack machine can ignore its stack to simulate finite memory.", "A stack helps match two equal blocks.", "Finite memory alone cannot match arbitrary block lengths."], ["49", "SAT ∈ NP", "Yes ↔ No", "UNSAT ∈ coNP", "একটা কাজের মান দিলেই সত্য কি না মেলানো যায়।", "এবার প্রশ্নটা উল্টে নিই। কোনো মানেই কি চলবে না?", "বিপরীত সমস্যাটা তাই কো এন পি শ্রেণিতে পড়ে।", "A satisfying assignment can be verified efficiently.", "Reverse the question. Is there no satisfying assignment?", "The complementary problem therefore belongs to co NP."], ["50", "Σ = {x,y}", "Σ² = {xx,xy,yx,yy}", "2⁵ = 32", "প্রতিটি ঘরে দুটো করে পছন্দ।", "দুই ঘরে চারভাবে অক্ষর বসাতে পারি।", "পাঁচ ঘরে দুইকে পাঁচবার গুণ করলে বত্রিশ।", "Each position has two choices.", "Two positions give four words.", "Five independent positions give two to the fifth, or thirty two."], ["51", "A →⁰ AB", "AB →⁰ ABC", "ABC →¹ AC ✗", "শূন্য পড়ে এ আর বি দুটোই পেলাম।", "আরেকটা শূন্য পড়ে দলে সি যোগ হলো।", "এক পড়ে রইল এ আর সি। ডি নেই, তাই বাতিল।", "Zero activates both A and B.", "A second zero adds C to the set.", "One leaves A and C. Without D we reject."], ["52", "s ↺ a,b", "s →ᵇ p", "p →ᵃ f", "শেষে বি এ চাই। শুরুতে যেকোনো অক্ষর পড়ি।", "বি দেখলে আরেকটা পথ খুলি।", "ঠিক পরেই এ পড়ে শব্দ শেষ হলে গ্রহণ করব।", "For an ending of B A, scan any prefix.", "On B, open an additional path.", "Accept if the next letter is A and input ends there."], ["53", "010 ✓", "0101 → 01", "01010 ✓", "শেষ তিন ঘরে শূন্য এক শূন্য মিলে গেছে।", "আরেকটা এক দিলে শুধু শূন্য এক কাজে থাকে।", "এবার শূন্য দিলেই আবার পুরোটা মিলবে।", "The last three symbols match zero one zero.", "Another one leaves just zero one as a useful ending.", "A zero now completes the match again."], ["54", "00 → EE", "001 → EO ✓", "01 → OO ✗", "দুটি শূন্য আর কোনো এক নেই। দুটো হিসাবই জোড়।", "একটা এক দিলে শুধু দ্বিতীয় হিসাব বিজোড় হয়।", "একটা শূন্য কমালে দুটোই বিজোড়। তাই শর্ত ভাঙে।", "Two zeros and no ones give two even counts.", "Append one. Only the second count becomes odd.", "Remove one zero. Now both are odd, so reject."], ["55", "10 + 10 = 20", "20 + 5 = 25 ✓", "20 + 10 = 30 ✗", "দশ টাকা করে দুবার দিলাম। মোট বিশ।", "এবার পাঁচ দিলে টিকিটের দাম মিলে যায়।", "কিন্তু দশ দিলে বেশি হয়। তাই বাতিল।", "Pay ten twice. The total is twenty.", "Five more pays exactly the ticket price.", "Ten instead would overshoot. Reject that path."], ["56", "0…01", "01 ✓", "01 + 0(0+1)*01", "শুরুতে শূন্য, শেষে শূন্য এক চাই।", "ছোট শব্দে একই শূন্য দুই কাজে লাগে।", "তাই ছোট শব্দটাও আলাদা করে রাখি।", "Start with zero and end with zero one.", "The shortest word shares the same zero.", "Include that short word as a separate choice."], ["57", "a → p", "p ↺ b", "a b* c", "মাঝের বৃত্তে ঢোকার অক্ষর আগে লিখি।", "মাঝে যতবার খুশি ঘুরি। তাই তারকা।", "শেষে বের হওয়ার অক্ষর লিখে তীর জুড়ে দিই।", "Write the letter that enters the middle state.", "The loop can repeat freely. Use a star.", "Append the exit letter to summarize the path."], ["58", "0*10(0+1)*", "S → 0S ∣ 10T", "T → 0T ∣ 1T ∣ ε", "শুরুতে যত খুশি শূন্য বসানো যায়।", "তারপর অবশ্যই এক আর শূন্য লিখতে হবে।", "এরপর যেকোনো অঙ্ক বসাই, অথবা থামি।", "Begin with any number of zeros.", "Then write the required one followed by zero.", "Afterwards add either binary digit or stop."], ["59", "S → aSc ∣ aBc", "B → bB ∣ b", "aabbbcc", "এক পাশে এ দিলে অন্য পাশে সি দিই।", "মাঝখানে অন্তত একটা বি লাগবে।", "তাই দুই জোড়ার মাঝে তিনটি বি রাখা যায়।", "Pair each A with a C on the other side.", "Require at least one B in the middle.", "Two outer pairs can surround three middle letters."], ["60", "S → S + S", "a + (b + c)", "(a + b) + c", "তিনটি নামের মাঝে দুটো যোগ চিহ্ন।", "আগে ডানের দুটোকে একসঙ্গে ধরি।", "বাঁয়ের দুটোও আগে নেওয়া যায়। তাই দুটি গাছ।", "Three names are separated by two plus signs.", "Group the right pair first.", "The left pair can also group first. Two trees exist."], ["61", "S → aAB, A → ε", "S → aB, B → C", "S → XC, X → a", "মাঝের চলক খালি হতে পারে।", "এখানে সেটা সরিয়ে আরেক চলকের নাম খুঁজি।", "অক্ষরকে নতুন নাম দিয়ে দুটি চলক রাখি।", "The middle variable can vanish.", "Remove it and follow the unit rule for B.", "Name the literal so the rule has two variables."], ["62", "(q,ab,Z)", "(q,b,AZ)", "(r,ε,Z)", "তিন ঘরে অবস্থা, বাকি লেখা আর স্তূপ দেখি।", "এ পড়ে টোকেন রাখলাম। শুধু বি বাকি।", "বি পড়ে টোকেন সরালাম। ইনপুটও শেষ।", "Read the state, remaining input and stack in order.", "Read A and push a token. Only B remains.", "Read B and pop the token. Input is exhausted."], ["63", "0 → AA", "00 → AAAA", "001111 → ε ✓", "একটা শূন্যে দুটো টোকেন রাখি।", "দুটো শূন্যে চারটি টোকেন হলো।", "চারটি এক পড়ে সব সরালাম। তাই হিসাব মিলেছে।", "Push two tokens for one zero.", "Two zeros deposit four tokens.", "Four ones remove every token. The ratio matches."], ["64", "01 → 10", "01c10 ✓", "01c01 ✗", "শেষে রাখা একটাই আগে বের হবে।", "মাঝের চিহ্ন পেরিয়ে তাই এক তারপর শূন্য চাই।", "ডানে শূন্য আগে এলে মিলবে না।", "The last one pushed comes out first.", "After the separator we need one then zero.", "A zero first on the right fails the match."], ["65", "ab → AA", "$$ → AA", "ba → ε ✓", "বাঁ দিকের দুই অক্ষরে দুটো টোকেন রাখলাম।", "মাঝের দুটো চিহ্ন শুধু দিক আলাদা করে।", "ডানেও দুটি অক্ষর। বানান আলাদা হলেও দৈর্ঘ্য সমান।", "Two letters on the left deposit two tokens.", "The two dollar signs simply separate the sides.", "Two right letters match the length despite different spelling."], ["66", "0ᵖ1³ᵖ", "y = 0ᵈ", "0ᵖ⁻ᵈ1³ᵖ ✗", "এক যতগুলো, শূন্য তার তিন ভাগের এক ভাগ।", "বদলানোর অংশে শুধু শূন্য থাকতে পারে।", "কয়েকটা শূন্য সরালেই অনুপাত ভাঙে।", "There are three ones for every zero.", "Only zeros can lie in the repeated piece.", "Removing any positive number of zeros breaks the ratio."], ["67", "3 < 4 < 5", "3 < 5 < 7", "3 = 3 = 3 ✗", "পরের দলটা আগের চেয়ে বড় হওয়া চাই।", "একটা বি আর দুটো সি বাড়িয়েও শর্ত মেলে।", "তাই মূল দল থেকে ওগুলো বাদ দিই। এখন সবাই সমান।", "Each block must exceed the previous one.", "Adding one B and two Cs preserves that order.", "Delete those pieces instead. All three counts now tie."], ["68", "aaaabbbbbb", "XXaaYYYbbb", "XXXXYYYYYY ✓", "প্রতি দলে দুটি এ আর তিনটি বি লাগবে।", "একবারে ঠিক ততগুলোয় দাগ দিলাম।", "দ্বিতীয়বার আর কিছু বাকি নেই। তাই গ্রহণ।", "Each group needs two As and three Bs.", "Mark exactly that many in one round.", "Round two leaves nothing unmatched. Accept."], ["69", "0111222", "XYYY222", "XYYYZZZ ✓", "একটা শূন্যের সঙ্গে তিনটি এক আর তিনটি দুই চাই।", "শূন্য আর তিনটি এক দাগালাম।", "তিনটি দুই দাগিয়ে দেখি আর কিছু বাকি নেই।", "Match each zero with three ones and three twos.", "Mark one zero and three ones.", "Mark the three twos. Nothing remains unmatched."]];
const related={0:[1],2:[0],4:[1],5:[14],6:[2],12:[3],16:[4],20:[6],24:[7],25:[7],26:[5],28:[8],32:[9],33:[9],38:[10],41:[11],43:[12],46:[13],50:[0],52:[2],53:[14],54:[1],55:[15],62:[8],66:[4],67:[5]};
function diagram(i,k){
 const r=slides[i],now=r[1+k];
 const title=text(270,40,now,gold,Math.min(30,780/now.length));
 const cell=(x,y,s,on)=>group(on?'fall':'',card(x,y,56,s,on));
 if(i===4){
 const w=i===54?['00','001','01'][k]:'101';
 return title+tape(w,103,i===54?-1:k)+node(140,215,'E',i===54?k!==2:k===2,true)+node(400,215,'O',i===54?k===2:k<2)+
 (i===54?text(270,218,'#0',blue):k===1?link(380,190,420,190,-94)+text(400,136,'0'):k===2?link(365,215,176,215)+text(270,194,'1'):link(176,215,365,215)+text(270,194,'1'));
 }
 if(i===1)return title+'<circle cx="212" cy="157" r="90" fill="#64eecd" fill-opacity=".25" stroke="#64eecd"/><circle cx="328" cy="157" r="90" fill="#97bfff" fill-opacity=".25" stroke="#97bfff"/>'+['a','b','c'].map((x,j)=>cell(175+j*95,157,x,k===1||j===1)).join('')+text(270,278,k===2?'A ∩ B':k===1?'A ∪ B':'A       B',mint);
 if(i===2||i===50){
 const l=i===2?'ab':'xy';
 return title+[0,1].map(j=>{let x=143+j*250;return node(x,98,l[j],k===j+1)+[0,1].map(m=>!k||i===2&&j>=k?'':link(x,130,x-55+m*110,186)+group('reveal',card(x-55+m*110,218,90,l[j]+l[m],true))).join('')}).join('');
 }
 if(i===0)return title+tape('101',113,k===0?-1:2)+link(270,145,270,184)+card(270,220,175,k===0?'#1 = ?':k===1?'1 + 1 = 2':'Even ✓',true);
 if(i===3)return title+Array.from({length:3},(_,y)=>Array.from({length:3},(_,x)=>Math.max(x,y)<=k?cell(204+x*66,95+y*62,'•',Math.max(x,y)===k):'').join('')).join('')+text(270,272,['1','1 + 3 = 4','1 + 3 + 5 = 9'][k],mint);
 if([5,6,7,51,52,53,55].includes(i)){
 const path={5:['ε','0','0','01'],6:['q₀','q₀,q₁','q₀,q₂','q₀'],7:['p','q','r','f'],8:['p,q','p,q','r,s','r,s'],9:['p,q','p,q','f','q'],11:['s','p','f','f'],13:['s','s','p','q'],18:['S','S','f','f'],51:['A','AB','ABC','AC'],52:['s','s','p','f'],53:['ε','010','01','010'],55:['0','20','25','30']}[i];
 const branches=[9,13,55].includes(i);
 const src=branches&&k===2?path[1]:path[k];
 return title+node(108,150,src,false,false,49)+link(162,150,374,150,-45)+node(432,150,path[k+1],true,false,49)+text(270,243,k? r[k]:'',blue,21);
 }
 if([28,29,30,31,62,63,64,65].includes(i)){
 let v=({28:['A','AA','A'],29:['(','([','(['],30:['bSa','bS',''],31:['ab','','ab'],62:['','A',''],63:['AA','AAAA',''],64:['01','','01'],65:['AA','AA','']})[i][k];
 return title+card(270,254,86,'Z')+Array.from(v,(a,j)=>group(j===v.length-1?'fall':'',card(270,204-50*j,86,a,true))).join('')+text(385,262-v.length*50,'← top',gold,19);
 }
 if(i===54)return title+tape(['00','001','01'][k],105)+card(160,209,140,k===2?'#0 = 1':'#0 = 2',true,k===2?red:mint)+card(380,209,140,k?'#1 = 1':'#1 = 0',true);
 if([32,33,36,68,69].includes(i)){
 let w=now.replace(/[\[\] ✓⊢⊣]/g,'');
 return title+tape(w,155,i===32?(k===2?1:0):-1,270,Math.min(55,500/w.length))+text(270,235,k?r[k]+'  →  '+w:'',mint,20);
 }
 if([15,16,26,43,66,67].includes(i)&&i!==15){
 let counts=({16:[[3,3],[2,3],[2,3]],26:[[3,4,5],[3,4,5],[3,3,3]],43:[[8],[4,2],[1]],66:[[2,6],[1,6],[1,6]],67:[[3,4,5],[3,5,7],[3,3,3]]})[i][k];
 return title+counts.map((n,j)=>text(55,110+j*65,i===43?n:i===66?j:'abc'[j],mint)+Array.from({length:n},(_,z)=>group('reveal',card(107+z*50,102+j*65,42,i===43?'•':z+1,true,j===1?gold:mint))).join('')).join('');
 }
 return title+[0,1,2].map(j=>j>k?'':group(j===k?'reveal':'',card(270,90+76*j,420,r[1+j],j===k))+(j?link(270,40+76*j,270,63+76*j):'')).join('');
}
for(const [i,r] of slides.entries()){
 const lines=[0,1,2].map(j=>[r[1+j],r[4+j],r[7+j]]);
 const lesson=lessons[i];
 films.push({ids:[i],name:lesson.t,draw:k=>diagram(i,k),lines,get quiz(){return [lesson.q,lesson.q,lesson.answers[lesson.correct]+' · '+lesson.why,lesson.answers[lesson.correct]+' · '+lesson.why]}});
}
const times={"en11": [0, 6.0, 12.0, 17.98, 24.0, 30.0, 36.0, 41.89, 48.0, 54.0, 59.98, 66.0, 72.0, 78.0, 84.03, 90], "en12": [0, 6.0, 12.0, 18.0, 24.0, 30.0, 36.0, 42.0, 47.89, 54.0, 60.0, 66.0, 72.0, 78.0, 84.0, 90], "bn5": [0, 6.07, 12.0, 17.72, 24.0, 30.0, 36.15, 41.89, 48.0, 54.0, 60.0, 65.94, 72.0, 77.62, 83.86, 90], "bn3": [0, 6.0, 12.0, 18.0, 24.0, 30.0, 35.93, 42.0, 48.0, 54.0, 60.0, 66.0, 72.0, 78.0, 84.03, 90], "bn6": [0, 6.0, 12.0, 18.0, 24.0, 30.0, 36.0, 42.0, 47.97, 54.0, 59.98, 66.0, 72.0, 78.0, 84.0, 90], "bn10": [0, 5.94, 11.85, 18.0, 23.83, 30.0, 36.0, 42.0, 48.0, 54.0, 60.0, 66.0, 72.0, 78.0, 84.0, 90], "bn1": [0, 6.01, 11.81, 18.0, 24.0, 30.0, 35.98, 42.0, 48.0, 54.0, 60.0, 66.0, 72.02, 77.95, 83.97, 90], "bn7": [0, 5.83, 11.87, 18.0, 23.81, 30.0, 36.0, 42.0, 47.97, 53.95, 60.0, 66.0, 72.0, 78.0, 84.0, 90], "bn2": [0, 6.0, 12.0, 17.88, 24.0, 30.01, 36.0, 41.93, 47.96, 54.0, 59.91, 65.65, 71.8, 77.79, 83.65, 90], "en8": [0, 5.65, 12.08, 18.12, 24.0, 30.0, 36.01, 42.0, 48.0, 54.0, 60.0, 66.03, 71.87, 78.01, 84.0, 90], "bn8": [0, 6.0, 12.0, 18.0, 24.0, 30.0, 36.0, 42.0, 48.14, 54.0, 60.0, 66.0, 72.0, 78.0, 84.0, 90], "bn12": [0, 5.62, 11.58, 17.75, 23.55, 29.53, 35.9, 41.83, 47.99, 53.9, 59.83, 65.99, 72.0, 77.83, 83.96, 90], "bn4": [0, 5.75, 11.74, 18.0, 24.11, 29.66, 35.97, 42.05, 47.43, 54.0, 60.0, 66.0, 72.0, 78.0, 83.99, 90], "bn11": [0, 6.0, 12.0, 18.0, 24.0, 30.06, 35.84, 41.99, 47.79, 54.0, 60.0, 66.0, 72.0, 78.0, 84.0, 90], "en9": [0, 5.89, 12.01, 18.0, 24.0, 30.0, 36.0, 42.0, 48.0, 54.0, 60.0, 66.0, 72.0, 78.0, 84.0, 90], "en10": [0, 6.0, 12.0, 18.02, 24.0, 30.0, 36.0, 41.99, 48.0, 54.09, 60.0, 65.89, 72.0, 78.0, 84.0, 90], "en13": [0, 6.03, 12.0, 18.05, 23.94, 30.0, 36.0, 42.0, 48.0, 54.09, 60.0, 66.0, 72.02, 77.93, 84.0, 90], "en7": [0, 6.05, 12.0, 17.99, 24.08, 30.0, 36.09, 42.0, 48.0, 54.0, 60.0, 65.97, 72.04, 77.91, 84.0, 90], "en4": [0, 5.62, 12.05, 17.98, 24.0, 30.0, 36.0, 42.0, 48.0, 54.14, 59.83, 66.07, 71.86, 77.53, 83.91, 90], "en5": [0, 5.99, 11.95, 18.0, 23.88, 29.84, 35.98, 41.87, 47.79, 54.0, 60.0, 66.18, 72.0, 78.0, 84.0, 90], "en1": [0, 6.16, 12.03, 18.06, 24.07, 30.08, 36.04, 42.03, 48.0, 54.1, 60.03, 65.96, 72.0, 77.79, 84.0, 90], "en2": [0, 6.0, 12.0, 18.0, 23.99, 29.94, 36.0, 42.0, 47.99, 54.0, 60.0, 66.0, 72.0, 78.12, 84.0, 90], "en6": [0, 6.0, 12.0, 18.0, 24.0, 30.0, 36.0, 42.0, 48.0, 54.0, 60.0, 66.0, 72.0, 78.0, 84.0, 90], "bn9": [0, 6.0, 12.0, 18.0, 24.0, 30.0, 36.0, 42.0, 48.0, 54.0, 60.0, 66.0, 72.0, 78.0, 84.0, 90], "en3": [0, 6.0, 12.0, 18.0, 24.0, 30.12, 36.0, 42.02, 48.0, 54.0, 60.0, 66.02, 72.05, 78.0, 83.93, 90], "bn13": [0, 5.89, 12.0, 17.82, 24.0, 30.0, 36.0, 42.0, 48.0, 53.92, 59.96, 66.16, 72.0, 78.0, 83.62, 90]};
for(const [lang,arr] of [['bn',bnCues],['en',enCues]])for(let i=0;i<70;i++){
 const a=i%5*3;
 arr.push(i<5?[0,6,12,18]:times[lang+Math.floor(i/5)].slice(a,a+4));
}
function listFor(id){
 const ids=[16+id,...(related[id]||[])];
 return ids.map(n=>'<option value="'+n+'">'+esc(n>=16?t('এই পাঠ · ','This lesson · ')+lessons[id].t:t('আরও দেখো · ','More · ')+films[n].name)+'</option>').join('');
}
const captionsOnly=()=>which>=16&&which<21;

let recorded=false, audioLanguage='', cues=bnCues;
function chooseVoice(value){
 audioLanguage=value==='en'?'en':'bn';
 cues=audioLanguage==='en'?enCues:bnCues;
}
function audioLabel(){return audioLanguage==='bn'?'বাংলা':'English'}
function soundStatus(){return voice?'🔊 '+audioLabel()+t(' · কৃত্রিম শিক্ষক-কণ্ঠ',' · AI narration'):t('🔇 শব্দ বন্ধ','🔇 Muted')}
function readyNote(){return audioLabel()+t(' · ব্যাখ্যা শুনতে প্লে চাপো।',' · Press play to hear the explanation.')}

const track=typeof Audio!=='undefined'?new Audio():null;
let generation=0,position=0;
function haltTrack(){
 generation++;
 if(!track)return;
 track.onended=track.ontimeupdate=track.onerror=track.onplaying=track.onwaiting=null;
 track.pause();
}
function playTrack(){
 const id=++generation,bounds=cues[which],file=which<16?audioLanguage+'-'+(which+1)+'.mp3':'guide-'+audioLanguage+Math.floor((which-16)/5)+'.mp3';
 if(track.getAttribute('src')!==file || track.error){track.src=file;track.load()}
 if(position<bounds[scene]||position>=bounds[scene+1])position=bounds[scene];
 track.currentTime=position;track.playbackRate=speed;track.muted=!voice;
 const note=el('voiceNote');
 note.textContent=t('অডিও লোড হচ্ছে…','Loading audio…');
 const status=()=>{note.textContent=soundStatus()};
 const fail=()=>{if(generation!==id)return;stop();note.textContent=t('অডিও চালু হয়নি। আবার প্লে চাপো অথবা তীর দিয়ে দৃশ্য দেখো।','Audio could not start. Press play to retry or use the scene arrows.')};
 track.onplaying=status;
 track.onwaiting=()=>{note.textContent=t('অডিও লোড হচ্ছে…','Loading audio…')};
 track.onerror=fail;
 track.ontimeupdate=()=>{
 if(generation!==id||track.seeking)return;
 position=track.currentTime;
 if(position>=bounds[bounds.length-1]-.10){
 track.ended||track.pause();stop();position=0;note.textContent=t('ক্লাস শেষ। আবার শুনতে প্লে চাপো।','Class complete. Press play to replay.');return;
 }
 let wanted=0;
 while(wanted+2<bounds.length&&position>=bounds[wanted+1])wanted++;
 if(scene!==wanted){scene=wanted;show(true)}
 };
 track.onended=()=>{if(generation!==id)return;position=0;stop();note.textContent=t('ক্লাস শেষ। আবার শুনতে প্লে চাপো।','Class complete. Press play to replay.')};
 track.play().catch(fail);
}

let which=0,scene=0,clock=0,playing='',speed=1,voice=recorded,spoken=null;
const el=id=>document.getElementById(id);
const synth=typeof window!=='undefined'?window.speechSynthesis:null;
function btn(key,label,cls=''){return '<button type="button" data-film="'+key+'" class="'+cls+'">'+esc(label)+'</button>'}
function labels(){
 if(!el('filmScreen'))return;
 el('moviePlay').textContent=playing==='film'?t('Ⅱ বিরতি','Ⅱ Pause'):t('▶ ক্লাস চালাও','▶ Play class');
 el('slowPlay').textContent=playing==='lab'?t('Ⅱ বিরতি','Ⅱ Pause'):t('▶ আমার উদাহরণ ধীরে চালাও','▶ Explain my example slowly');
 el('movieVoice').textContent=voice?t('🔊 শব্দ বন্ধ করো','Mute'):t('🔇 শব্দ চালু করো','Unmute');
 el('movieVoice').setAttribute('aria-pressed',String(voice));
}
function stop(){
 if(!captionsOnly()&&recorded&&playing==='film'&&!track.ended&&!track.seeking)position=track.currentTime;haltTrack();playing='';clearTimeout(clock);
 if(spoken){spoken.onend=null;spoken.onerror=null;synth.cancel();spoken=null}
 labels();
}
function speak(msg,after){
 if((recorded&&playing!=='lab')||!voice||!synth)return false;
 const v=synth.getVoices().find(x=>x.lang.toLowerCase().startsWith(t('bn','en')));
 if(!v){
 if(recorded)return false;
 el('voiceNote').textContent=t('এই ব্রাউজারে বাংলা কণ্ঠ পাওয়া যায়নি। নিচে বাংলায় প্রতিটি দৃশ্যের ব্যাখ্যা আছে।','No English voice found in this browser. Follow the captions below.');
 voice=false;labels();return false;
 }
 el('voiceNote').textContent='';
 const u=spoken=new SpeechSynthesisUtterance(msg);u.voice=v;u.lang=v.lang;u.rate=Math.min(1.5,speed*.92);
 u.onend=()=>{if(spoken!==u)return;spoken=null;clearTimeout(clock);if(after)clock=setTimeout(after,900)};
 u.onerror=()=>{if(spoken!==u)return;spoken=null;clearTimeout(clock);voice=false;labels();el('voiceNote').textContent=t('অডিও চলছে না। লেখা দেখে এগিয়ে যাও।','Audio unavailable. Continue with captions.');if(after)clock=setTimeout(after,8500)};
 synth.speak(u);return true;
}
function schedule(msg,after){
 const wait=Math.max(6500,Math.min(35000,msg.split(/\s+/).length*490+1400))/speed;
 const useSpeech=speak(msg,after);
 clock=setTimeout(()=>{if(spoken){spoken.onend=spoken.onerror=null;synth.cancel();spoken=null}after()},useSpeech?wait*3+6000:wait);
}
function show(fromAudio=false){
 const {draw,lines,quiz,name}=films[which],line=lines[scene],caption=t(line[1],line[2]);
 el('filmScreen').innerHTML='<svg role="img" aria-label="'+esc(name+' · '+line[0])+'" viewBox="0 0 540 290"><defs><marker id="filmArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#b8cde5"/></marker></defs>'+draw(scene)+'</svg><div class="subtitles" aria-live="polite"><b>'+esc(line[0])+'</b><p>'+esc(caption)+'</p></div>';
 el('movieVoice').hidden=captionsOnly();
 el('filmLanguage').parentElement.hidden=captionsOnly();
 el('filmLanguage').parentElement.style.display=captionsOnly()?'none':'flex';
 el('movieCount').textContent=(scene+1)+' / '+lines.length;
 el('filmRange').max=lines.length-1;el('filmRange').value=scene;
 el('moviePrev').disabled=!scene;el('movieNext').disabled=scene===lines.length-1;
 el('filmCheck').innerHTML='<details><summary>'+esc(t(quiz[0],quiz[1]))+'</summary><p>'+esc(t(quiz[2],quiz[3]))+'</p></details>';
 labels();
 if(captionsOnly()){
 const next=()=>{if(scene===2){stop();position=0}else{scene++;show()}};
 const device=synth&&synth.getVoices().find(v=>v.lang.toLowerCase().startsWith(audioLanguage));
 el('movieVoice').hidden=!device;
 el('filmLanguage').parentElement.hidden=false;
 el('filmLanguage').parentElement.style.display='flex';
 el('voiceNote').textContent=device?t('ডিভাইসের কণ্ঠ · ','Device voice · ')+audioLabel():t('এখানে লেখা ও ছবি আছে। ডিভাইসে এই ভাষার কণ্ঠ পাওয়া যায়নি।','Captions and visuals only. No device voice for this language.');
 if(playing==='film'){
 if(voice&&device){
 const u=spoken=new SpeechSynthesisUtterance(line[audioLanguage==='bn'?1:2]);
 u.voice=device;u.lang=device.lang;u.rate=.9*speed;
 u.onend=()=>{if(u===spoken){spoken=null;clearTimeout(clock);clock=setTimeout(next,700)}};
 synth.speak(u);
 }
 clock=setTimeout(()=>{if(spoken){spoken.onend=null;spoken=null;synth.cancel()}next()},(voice&&device?16000:6000)/speed);
 }

 return;
 }
 if(recorded){if(playing==='film'&&!fromAudio)playTrack();return}
 if(playing==='film')schedule(caption,()=>{if(scene+1>=lines.length)stop();else{scene++;show()}});
 else if(voice)speak(caption);
}
function slow(){
 const msg=frames[step].label+'. '+tutorReason(index,step,document.documentElement.lang==='en');
 labels();schedule(msg,()=>{if(step===frames.length-1)stop();else{setStep(step+1);slow()}});
}
function setup(){
 stop();
 if(!el('lessonLab')||el('filmScreen'))return;
 which=index===2?0:index===4?1:16+index;scene=0;
 if(!audioLanguage&&document.documentElement.lang==='bn')speed=.9;
 const host=el('lessonLab').querySelector('.lab-content');
 host.insertAdjacentHTML('afterbegin','<section class="cinema"><div class="filmbar"><strong>'+t('এই পাঠের অ্যানিমেশন','Lesson animation')+'</strong><label style="display:flex;align-items:center;gap:8px;color:#fff">'+t('অডিও','Audio')+' <select id="filmLanguage"><option value="bn">বাংলা</option><option value="en">English</option></select></label><select id="filmSelect" aria-label="'+t('ক্লাস বেছে নাও','Choose a class')+'">'+listFor(index)+'</select></div><div id="filmScreen"></div><div class="filmcontrols"><input type="range" min="0" id="filmRange" aria-label="'+t('দৃশ্য','Scene')+'"><span id="movieCount"></span><button id="moviePrev" data-film="prev" aria-label="'+t('আগের দৃশ্য','Previous scene')+'">◀</button><button id="moviePlay" class="mainfilm" data-film="play"></button><button id="movieNext" data-film="next" aria-label="'+t('পরের দৃশ্য','Next scene')+'">▶</button>'+btn('again',t('শুরু থেকে','Restart'))+'<select id="movieSpeed" aria-label="'+t('গতি','Speed')+'">'+[.75,.9,1,1.25,1.5,2].map(n=>'<option value="'+n+'" '+(speed===n?'selected':'')+'>'+n+'×</option>').join('')+'</select><button id="movieVoice" data-film="voice"></button></div><div class="filmnote" role="status" id="voiceNote"></div><div id="filmCheck"></div></section>');
 el('visual').closest('.lab-stage').insertAdjacentHTML('beforebegin','<div class="slowbar"><button id="slowPlay" data-film="slow"></button><span>'+t('নিচের ল্যাবে বর্তমান ধাপ থেকে কারণসহ দেখো।','Follow the lab below with reasons, starting at the current step.')+'</span></div>');
 recorded=!!track;
 if(!audioLanguage){
 if(document.documentElement.lang==='bn')speed=.9;
 let value=document.documentElement.lang;
 try{value=localStorage.getItem('tocVoice:'+value)||value}catch{}
 chooseVoice(value);
 }
 el('filmLanguage').value=audioLanguage;
 if(recorded&&track.getAttribute('src')===null)voice=true;
 if(!synth&&!recorded)el('movieVoice').hidden=true;
 position=0;el('filmSelect').value=which;if(recorded)el('voiceNote').textContent=readyNote();
 show();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const k=b.dataset.film;
 if(!k){if(playing||spoken)stop();return}
 if(recorded&&!captionsOnly()&&k==='voice'){
 voice=!voice;track.muted=!voice;labels();
 el('voiceNote').textContent=soundStatus();
 if(voice&&!playing){if(timer){stopPlay();renderFrame()}playing='film';show()}
 return;
 }
 const last=playing;stop();if(timer){stopPlay();renderFrame()}
 if(k==='slow'){
 if(last==='lab')return;
 if(step===frames.length-1)setStep(0);
 playing='lab';el('slowPlay').scrollIntoView({block:'center'});slow();return;
 }
 if(k==='play'){
 if(last==='film'){if(recorded)el('voiceNote').textContent=t('বিরতি · এখান থেকেই আবার চালাও','Paused · Press play to resume');return;}
 if(scene===films[which].lines.length-1&&(!recorded||!position)){scene=0;position=0}
 playing='film';
 }
 if(k==='next')scene++;
 if(k==='prev')scene--;
 if(k==='again')scene=0;
 if(recorded&&['next','prev','again'].includes(k)){position=cues[which][scene];playing='film'}
 if(k==='voice'){voice=!voice;playing=last;if(last==='lab'){slow();return}}
 show();
},true);
document.addEventListener('input',e=>{
 if(e.target.id==='filmRange'){stop();if(timer){stopPlay();renderFrame()}scene=Number(e.target.value);if(recorded){position=cues[which][scene];el('voiceNote').textContent=t('এখান থেকে শুনতে প্লে চাপো।','Press play to listen from here.')}show()}
 if(e.target.id==='simInput')stop();
});
document.addEventListener('change',e=>{
 if(e.target.id==='filmLanguage'){
 const resume=playing==='film';
 stop();
 chooseVoice(e.target.value);
 try{localStorage.setItem('tocVoice:'+document.documentElement.lang,audioLanguage)}catch{}
 position=cues[which][scene];
 el('voiceNote').textContent=readyNote();
 if(resume)playing='film';
 show();return;
 }
 if(e.target.id==='filmSelect'){stop();if(timer){stopPlay();renderFrame()}which=Number(e.target.value);scene=0;position=0;if(recorded)el('voiceNote').textContent=readyNote();show()}
 if(e.target.id==='movieSpeed'){if(!captionsOnly()&&recorded&&playing==='film'){speed=Number(e.target.value);track.playbackRate=speed;return}const last=playing;stop();speed=Number(e.target.value);playing=last;if(last==='lab')slow();else show()}
 if(e.target.closest('#inputPanel'))stop();
});
document.addEventListener('submit',stop,true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
if(typeof MutationObserver!=='undefined')new MutationObserver(setup).observe(el('mainContent'),{childList:true});
})();
