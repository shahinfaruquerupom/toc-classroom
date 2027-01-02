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
 const id=++generation,bounds=cues[which],file=audioLanguage+'-'+(which+1)+'.mp3';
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
 if(recorded&&playing==='film'&&!track.ended&&!track.seeking)position=track.currentTime;haltTrack();playing='';clearTimeout(clock);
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
 el('movieCount').textContent=(scene+1)+' / '+lines.length;
 el('filmRange').max=lines.length-1;el('filmRange').value=scene;
 el('moviePrev').disabled=!scene;el('movieNext').disabled=scene===lines.length-1;
 el('filmCheck').innerHTML='<details><summary>'+esc(t(quiz[0],quiz[1]))+'</summary><p>'+esc(t(quiz[2],quiz[3]))+'</p></details>';
 labels();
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
 which=Math.max(0,films.findIndex(f=>f.ids.includes(index)));scene=0;
 const host=el('lessonLab').querySelector('.lab-content');
 host.insertAdjacentHTML('afterbegin','<section class="cinema"><div class="filmbar"><strong>'+t('অ্যানিমেটেড ক্লাস · সম্পর্কিত ধারণা','Animated class · Related concept')+'</strong><label style="display:flex;align-items:center;gap:8px;color:#fff">'+t('অডিও','Audio')+' <select id="filmLanguage"><option value="bn">বাংলা</option><option value="en">English</option></select></label><select id="filmSelect" aria-label="'+t('ক্লাস বেছে নাও','Choose a class')+'">'+films.map((f,i)=>'<option value="'+i+'" '+(i===which?'selected':'')+'>'+(i+1)+' · '+esc(f.name)+'</option>').join('')+'</select></div><div id="filmScreen"></div><div class="filmcontrols"><input type="range" min="0" id="filmRange" aria-label="'+t('দৃশ্য','Scene')+'"><span id="movieCount"></span><button id="moviePrev" data-film="prev" aria-label="'+t('আগের দৃশ্য','Previous scene')+'">◀</button><button id="moviePlay" class="mainfilm" data-film="play"></button><button id="movieNext" data-film="next" aria-label="'+t('পরের দৃশ্য','Next scene')+'">▶</button>'+btn('again',t('শুরু থেকে','Restart'))+'<select id="movieSpeed" aria-label="'+t('গতি','Speed')+'">'+[.75,1,1.25,1.5,2].map(n=>'<option value="'+n+'" '+(speed===n?'selected':'')+'>'+n+'×</option>').join('')+'</select><button id="movieVoice" data-film="voice"></button></div><div class="filmnote" role="status" id="voiceNote"></div><div id="filmCheck"></div></section>');
 el('visual').closest('.lab-stage').insertAdjacentHTML('beforebegin','<div class="slowbar"><button id="slowPlay" data-film="slow"></button><span>'+t('নিচের ল্যাবে বর্তমান ধাপ থেকে কারণসহ দেখো।','Follow the lab below with reasons, starting at the current step.')+'</span></div>');
 recorded=!!track;
 if(!audioLanguage){
 let value=document.documentElement.lang;
 try{value=localStorage.getItem('tocVoice:'+value)||value}catch{}
 chooseVoice(value);
 }
 el('filmLanguage').value=audioLanguage;
 if(recorded&&track.getAttribute('src')===null)voice=true;
 if(!synth&&!recorded)el('movieVoice').hidden=true;
 position=0;if(recorded)el('voiceNote').textContent=readyNote();
 show();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const k=b.dataset.film;
 if(!k){if(playing||spoken)stop();return}
 if(recorded&&k==='voice'){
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
 if(e.target.id==='movieSpeed'){if(recorded&&playing==='film'){speed=Number(e.target.value);track.playbackRate=speed;return}const last=playing;stop();speed=Number(e.target.value);playing=last;if(last==='lab')slow();else show()}
 if(e.target.closest('#inputPanel'))stop();
});
document.addEventListener('submit',stop,true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
if(typeof MutationObserver!=='undefined')new MutationObserver(setup).observe(el('mainContent'),{childList:true});
})();
