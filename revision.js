const lessonSketch={},lessonProof={16:0,26:1,38:2,39:3,46:4,47:5};
(()=>{
const definitions={
13:[3,'যোগচিহ্নে বিকল্প পথ, পাশাপাশি লিখলে একটির পর আরেকটি, তারকা দিলে শূন্য বা বেশি বার।'],
21:[3,'মূল হলো শুরুর চলক। বাঁ থেকে ডানে পাতাগুলো পড়লে শব্দটি পাবে। ε কিছু যোগ করে না।'],
23:[1,'শূন্য উৎপাদন। A সরিয়ে তার জায়গায় কিছুই বসাতে হয় না।'],
24:[0,'CNF-এর দুই চলকের নিয়ম। A ভেঙে B ও C হয়।'],
26:[0,'ভাষাটি CFL হলে লেমা এমন একটি ধনাত্মক সীমা দেয়। অন্তত এই দৈর্ঘ্যের শব্দ বাছো।'],
27:[0,'⟨G,w⟩ জোড়ার জন্য প্রশ্ন, G দিয়ে কি w বানানো যায়?','⟨G⟩ থেকে কোনো শব্দই কি তৈরি হয় না? অর্থাৎ L(G)=∅ কি?','⟨G,H⟩ কি একই ভাষা তৈরি করে? অর্থাৎ L(G)=L(H) কি?'],
30:[1,'শুরুতে স্ট্যাকের মাথায় থাকা চলক। এর জায়গায় নিয়মের ডান পাশ বসাও।'],
33:[1,'আগেই জোড়া মেলানো a এবং b। একই অক্ষর দুবার গোনা ঠেকায়।'],
36:[0,'ইনপুটের দৈর্ঘ্য n হলে টেপের ব্যবহার O(n)। যন্ত্রটি সীমানা পেরোয় না।','প্রসঙ্গনির্ভর ভাষার শ্রেণি।'],
39:[1,'গণনাযোগ্য রূপান্তরে A-এর প্রশ্নকে B-এর প্রশ্নে নেওয়া যায়। হ্যাঁ ও না দুই উত্তরই অক্ষুণ্ণ থাকে।'],
40:[3,'যেসব যন্ত্র M-এর ভাষায় P বৈশিষ্ট্য আছে, তাদের বর্ণনার সেট।'],
41:[1,'টাইলের ক্রমিক নম্বরের তালিকা। অন্তত একটি লাগবে, একই টাইল আবার নেওয়া যায়।'],
43:[2,'দৈর্ঘ্য n-এর সব ইনপুটের মধ্যে সর্বাধিক ব্যবহৃত কাজের জায়গা।',null,'প্রথমটি n-এর বর্গ। দ্বিতীয়টিতে n এক বাড়লে মান দ্বিগুণ হয়।'],
44:[0,'নির্ধারিত যন্ত্র বহুপদী সময়ে যেসব ভাষার সদস্যপদ নির্ণয় করে।','হ্যাঁ উত্তরের জন্য বহুপদী দৈর্ঘ্যের সাক্ষ্য আছে যা বহুপদী সময়ে যাচাই করা যায়। সমতুল্যভাবে অনির্ধারিত যন্ত্রে বহুপদী সময়।'],
45:[2,'রূপান্তরের আগে ও পরে সদস্যপদ একই। দুই দিকই প্রমাণ করতে হবে।',null,'কতটি শীর্ষের ক্লিক বা স্বাধীন সেট চাই। রূপান্তরে এই সংখ্যা বদলায় না।'],
46:[0,'সত্য বা মিথ্যা মান নেয় এমন যৌক্তিক সূত্র।'],
47:[0,'লগারিদমিক কাজের জায়গায় সিদ্ধান্ত নেয় যথাক্রমে নির্ধারিত ও অনির্ধারিত যন্ত্র।','বহুপদী জায়গার সীমায় যথাক্রমে নির্ধারিত ও অনির্ধারিত যন্ত্রের সিদ্ধান্তযোগ্য ভাষা।','স্যাভিচের উপপাদ্যে অনির্ধারিত s জায়গার কাজ নির্ধারিত O(s²) জায়গায় হয়। এখানে s≥log n ও স্থানসীমা নির্মাণযোগ্য ধরা হয়েছে।'],
48:[1,'সসীম অটোমাটা, রেগুলার এক্সপ্রেশন বা ডানরৈখিক ব্যাকরণ দিয়ে প্রকাশযোগ্য ভাষা।','প্রসঙ্গমুক্ত ব্যাকরণ বা অনির্ধারিত পুশডাউন অটোমাটা দিয়ে প্রকাশযোগ্য ভাষা।','প্রসঙ্গনির্ভর ব্যাকরণ বা অনির্ধারিত রৈখিক সীমাবদ্ধ যন্ত্র দিয়ে প্রকাশযোগ্য ভাষা।',null,'কোনো টিউরিং যন্ত্র ঠিক সদস্যদেরই গ্রহণ করে। অন্য ইনপুটে অনন্তকাল চলতে পারে।'],
49:[2,'যথাক্রমে অন্তত একটি সত্যকারী মান বিন্যাস আছে অথবা একটিও নেই।'],
50:[4,'সব সসীম শব্দ। প্রথমটিতে ফাঁকা শব্দও আছে, দ্বিতীয়টিতে দৈর্ঘ্য অন্তত এক।'],
52:[1,'P-এর আগে ও পরে যেকোনো শব্দ থাকতে পারে। তাই P যেকোনো জায়গায় মিললেই চলে।'],
54:[0,'জোড় ও বিজোড়। দুই দিয়ে ভাগ করলে ভাগশেষ যথাক্রমে শূন্য ও এক।',null,'দুটি গণনার জোড়-বিজোড় অবস্থা একসঙ্গে মনে রাখার চারটি সম্ভাবনা।','প্রথমটিতে দুই শর্তই সত্য চাই। দ্বিতীয়টিতে অন্তত একটি সত্য হলেই চলে।'],
55:[3,'ঠিক ২৫ টাকা হয়েছে। আর কোনো ইনপুট না এলেই গ্রহণ করো।'],
56:[4,'এখানে যোগচিহ্নে বিকল্প আর তারকায় শূন্য বা বেশি বার পুনরাবৃত্তি বোঝায়।'],
57:[0,'i থেকে বাদ দিতে চাওয়া k-তে ঢোকার তীরের লেখা।','k থেকে নিজের কাছে ফেরার তীরের লেখা। তীর না থাকলে ∅।','শূন্য বা বেশি বার ঘোরা যায়। লুপ না থাকলেও শূন্যবার সম্ভব, তাই ∅*=ε।','k থেকে j-তে বের হওয়ার তীরের লেখা।'],
59:[2,'এখানে থামলেও অন্তত একটি a এবং একটি c থাকে। মাঝের অংশ তৈরি করে B।'],
60:[2,'বিশেষ্যের আগে বসা নির্ধারক। এখানে Det থেকে the হয়।'],
62:[0,'বর্তমান অবস্থা q, বাকি ইনপুট w, স্ট্যাক α। বাঁ দিকটি স্ট্যাকের মাথা।',null,'পরের অক্ষর a। সেটি পড়ার পর w বাকি থাকে।','মাথায় X, তার নিচে বাকি অংশ β।','a পড়ো, X সরিয়ে γ বসাও। β অপরিবর্তিত রেখে নতুন বিবরণ (p,w,γβ)।'],
63:[0,'অন্তত একটি 0 চাই। 0 যতটি, 1 ঠিক তার দ্বিগুণ।','তলার চিহ্নের ওপর দুটি A আছে। আরও দুটি 1 মিলতে হবে।','প্রথম 0 পড়ে দুটি চিহ্ন রাখো। এখন আরও 0 নেওয়া যাবে।','একটি A সরিয়ে তিনটি বসালে মোট দুটি বাড়ে।','প্রথম 1 একটি A সরায়। এখন থেকে শুধু 1 পড়া যাবে।'],
64:[1,'মাঝে নির্দিষ্ট c। দুই পাশে একই শব্দ বিপরীত ক্রমে। 0 ও 1 থেকে c আলাদা।','মাঝে কোনো চিহ্ন নেই। জোড় দৈর্ঘ্যের প্রতিসম শব্দ, ε-ও চলে।','এখানে a দিয়ে পড়া বিট 0 বা 1 বোঝায়। X-এর জায়গায় aX বসিয়ে বিটটি ওপরে রাখো।'],
65:[2,'প্রথম i সংখ্যক b মেলে a-এর সঙ্গে। বাকি j সংখ্যক b মেলে c-এর সঙ্গে।','অমিল a ও বাড়তি b গোনার জন্য দুটি আলাদা চিহ্ন।','চার পর্যায়ে যথাক্রমে A রাখো, A সরাও, B রাখো, B সরাও।'],
66:[0,'ভাষা রেগুলার ধরে নিলে লেমা যে সীমা দেয়। নিজের মতো মান ঠিক করা চলে না।','1-এর সংখ্যা 0-এর তিনগুণ এবং দৈর্ঘ্য 4p≥p। তাই শব্দটি নেওয়া যায়।','প্রথম p ঘরে শুধু 0। তাই y-তে এক বা একাধিক 0 রয়েছে।',null,'শূন্যবার পুনরাবৃত্তি করলে y পুরোটা বাদ যায়।'],
67:[1,'ভাষা প্রসঙ্গমুক্ত ধরে নিলে লেমা এই দৈর্ঘ্যসীমা দেয়।','পরপর দুই দলের সংখ্যার পার্থক্য মাত্র এক। তাই সামান্য পরিবর্তনেই সমতা আসতে পারে।',null,'মাঝে p+1 টি b। সর্বোচ্চ p দৈর্ঘ্যের অংশ একসঙ্গে a ও c ছুঁতে পারে না।'],
68:[0,'দলের সংখ্যা ঋণাত্মক হয় না। শূন্য দল মানে ফাঁকা শব্দ।',null,'ইতিমধ্যে গোনা a ও b-এর পরিবর্তে বসানো চিহ্ন।','একবারে দুটি a আর তিনটি b গোনার সময় কোন ঘরে আছি তা মনে রাখে এই অবস্থাগুলো।'],
69:[0,'অন্তত একটি 0 এবং 0-এর তিনগুণ করে 1 ও 2 লাগবে।','যথাক্রমে গোনা 0, 1 ও 2 চেনায়। এগুলো মূল ইনপুটের অংশ নয়।','প্রতি দফায় একটি 0, তিনটি 1 ও তিনটি 2 চিহ্নিত করো।','পরের অচিহ্নিত 0 খুঁজতে বাঁ দিকে ফিরে যাওয়ার অবস্থা।','ফাঁকা ঘর। ডানে পড়তে পড়তে এখানে এলে ইনপুট শেষ।']
};
for(const [i,[start,...defs]] of Object.entries(definitions))defs.forEach((v,j)=>{if(v)tutorLessons[i].symbols[start+j][1]=v});
for(const [i,j,v] of [
[13,3,'r* আঁকতে নতুন শুরু থেকে সরাসরি শেষে ε দাও, এতে শূন্যবার সম্ভব। শুরু থেকে r-এর শুরুতেও ε দাও। r-এর শেষ থেকে ε দিয়ে আবার r শুরু করো অথবা নতুন শেষে থামো।'],
[19,0,'টাইপ ৩ ব্যাকরণ ডানরৈখিক বা বাঁরৈখিক। এর ভাষা চিনতে সসীম স্মৃতির অটোমাটাই যথেষ্ট।'],
[21,1,'বাঁয়ের চলক আগে নিলে E⇒E+T⇒T+T⇒id+T⇒id+id। ডানেরটি আগে নিলে E⇒E+T⇒E+id⇒T+id⇒id+id।'],
[48,1,'শেষে 01 আছে কি না দেখতে DFA-তে শেষের মিলটুকু রাখো। aⁿbⁿ মেলাতে PDA-তে স্ট্যাক নাও। পাম্পিং লেমা দিয়ে দেখাও কেন DFA যথেষ্ট নয়।'],
[49,1,'বহুপদী সময়ের রূপান্তরে SAT হলো NP-সম্পূর্ণ। এর বিপরীত প্রশ্ন UNSAT হলো coNP-সম্পূর্ণ।'],
[53,1,'q₂-তে 0 এলে q₃, 1 এলে q₀। q₃-তে 0 এলে 0100-এর শেষে 0 মেলে, তাই q₁। 1 এলে 0101-এর শেষে 01 মেলে, তাই q₂।'],
[57,1,'q3 বাদ দিলে ঢুকতে 0, লুপ নেই বলে ε, বেরোতে 0+1। তাই q2-তে ফেরার নতুন পথ 0(0+1)।'],
[66,0,'ভাষা রেগুলার ধরে পাম্পিং দৈর্ঘ্য p নাও। w=0ᵖ1³ᵖ ভাষায় আছে এবং এর দৈর্ঘ্য 4p।'],
[68,2,'r দফা শেষে #X=2r এবং #Y=3r। বাকি অক্ষরের ক্রম একই থাকে। বাঁ দিকে ফিরে চিহ্নিত ঘরগুলো এড়িয়ে চলো।']
])tutorLessons[i].bn.method[j]=v;
const table='→A, F={D} · A: 0→{A,B}, 1→{A} · B: 0,1→{C} · C: 0→{D}, 1→∅ · D: 0,1→{D}';
lessons[51].q=table+' · এই NFA কি 010 গ্রহণ করে?';
englishLessons[51].q=table+' · Does this NFA accept 010?';
masteryRows[11][2]='→q₀, F={f} · q₀: a→f, b→d · f,d: a,b→d · |L| < ∞ ?';
masteryRows[15][2]='Σ={0,1} · A={w | #₁(w) mod 2=0}, B=Σ*1 · A△B : ε, 01, 11, 10?';
masteryRows[30][2]='S→aSb | ε · stack top left · aabb → ?';
masteryRows[51][2]=table+' · δ*(A,10100) ∩ F ≠ ∅ ?';
masteryRows[64][2]='wcwᴿ · 11001c10011?';
masteryRows[64][4]=masteryRows[64][4].replaceAll('a','c');
masteryRows[64][5]=masteryRows[64][5].replace('Here a','Here c').replace('on a without','on c without');
masteryRows[67][2]='i<j<k · w=a³b⁴c⁵ · p=3 · v=b, x=ε, y=cc · uvᵗxyᵗz ∈ L for t=0,2?';
Object.assign(lessonSketch,{4:0,6:1,7:2,20:5,28:3,32:4});
function sketch(ids,...row){for(const i of ids)lessonSketch[i]=drawings.length;drawings.push(row)}
sketch([63],'PDA · 0ⁿ1²ⁿ, n≥1',['s','p','r','f'],[3],[[0,1,'0,Z→AAZ'],[1,1,'0,A→AAA'],[1,2,'1,A→ε'],[2,2,'1,A→ε'],[2,3,'ε,Z→Z']],'প্রতি 0-তে দুটি A যোগ হয়। প্রথম 1 থেকে একবারে একটি সরাও। যেমন 001111-এ ৪টি A ওঠে ও নামে। শুরুতে 0 বাধ্যতামূলক।','Add two A markers per zero. Each one removes one, so 001111 pushes four and pops four. The first zero is mandatory.');
sketch([64],'PDA · wcwᴿ',['p','r','f'],[2],[[0,0,'b,X→bX'],[0,1,'c,X→X'],[1,1,'b,b→ε'],[1,2,'ε,Z→Z']],'b মানে যেকোনো বিট, X যেকোনো মাথা। c পেলে রাখা থামাও। 01c10-তে মাথায় আগে 1, তারপর 0 মেলে।','b is a bit and X any top. Switch on c. For 01c10, pop 1 then 0. The two b labels on a pop must match.');
sketch([51],'NFA · Σ*0(0+1)0Σ*',['A','B','C','D'],[3],[[0,0,'0,1'],[0,1,'0'],[1,2,'0,1'],[2,3,'0'],[3,3,'0,1']],'A-তে 0 পেলে দুটি পথই রাখো। D-তে পৌঁছালে মাঝের প্যাটার্ন মিলেছে, তাই বাকি ইনপুট লুপে পড়ো।','Keep both branches on 0 at A. D remembers a match anywhere, so either bit can loop there.');
sketch([5,8],'DFA · ends in 01',['A','B','C'],[2],[[0,0,'1'],[0,1,'0'],[1,1,'0'],[1,2,'1'],[2,1,'0'],[2,0,'1']],'A-তে মিল নেই, B-তে শেষে 0, C-তে শেষে 01। C থেকে 1 এলে 011-এর শেষে কোনো মিল বাকি নেই।','A means no matching suffix, B ends in 0, C ends in 01. From C another 1 leaves no matching suffix.');
sketch([29],'PDA · balanced ()',['p','r','f'],[2],[[0,1,'ε,Z→Z'],[1,1,'(,X→AX'],[1,1,'),A→ε'],[1,2,'ε,Z→Z']],'X মানে যেকোনো মাথা। খোলা বন্ধনীতে A রাখো, বন্ধ হলে একটি সরাও। শেষে শুধু Z থাকলে গ্রহণ।','X means any top. Push for an opening parenthesis and pop for a closing one. Accept with only Z after all input.');
sketch([65],'PDA · aⁱbⁱ⁺ʲcʲ (i,j≥1)',['0','1','2','3','f'],[4],[[0,0,'a,X→AX'],[0,1,'b,A→ε'],[1,1,'b,A→ε'],[1,2,'b,Z→BZ'],[2,2,'b,B→BB'],[2,3,'c,B→ε'],[3,3,'c,B→ε'],[3,4,'ε,Z→Z']],'X হলো A বা Z। aabbbbcc-তে প্রথম দুই b দিয়ে A শেষ হয়। পরের দুই b-এর B দুটি c মুছে দেয়।','X is A or Z. In aabbbbcc the first two b symbols cancel the A markers. The next two add B markers for the two c symbols.');
function proof(ids,title,rows,...check){for(const i of ids)lessonProof[i]=proofs.length;proofs.push([title,rows]);proofChecks.push(check)}
proof([17],'Myhill–Nerode · aⁿbⁿ',[
['x ≡ y ⇔ ∀z (xz∈L ↔ yz∈L)','দুটি শব্দ একই অবস্থায় শেষ হলে একই বাকিটুকু পড়ে যন্ত্র আলাদা সিদ্ধান্ত দিতে পারে না।','Prefixes reaching one DFA state have identical outcomes on every common suffix.'],
['x=aⁱ, y=aʲ, 1≤i<j','অসীম তালিকা a, aa, aaa, … থেকে যেকোনো দুটি নাও।','Pick any two different positive lengths from the infinite list of a prefixes.'],
['z=bⁱ','প্রথমটির সঙ্গে সমান b জুড়লে সেটি গৃহীত। দ্বিতীয়টিতে j−i টি a বাড়তি। যেমন ab চলে, aab চলে না।','Appending i copies of b balances the first but leaves j−i extra a symbols in the second. Try ab versus aab.'],
['∞ ⇒ no DFA','প্রতিটি জোড়া আলাদা করা যায়। তাই অসীম সংখ্যক অবস্থা লাগত, যা সসীম যন্ত্রে অসম্ভব।','Every pair is distinguishable, so infinitely many states would be needed. The language is not regular.']
],'সব জোড়ার জন্য একই z লাগবে?','Must one z work for all pairs?',0,'প্রতিটি জোড়ার জন্য আলাদা সাক্ষী বাছা যায়।','Choose a suffix separately for each pair.');
proof([67],'CFL · aⁱbʲcᵏ, i<j<k',[
['w=aᵖ bᵖ⁺¹ cᵖ⁺²','CFL ধরে সীমা p নাও। ফারাক এক রাখলে একটি অক্ষর যোগ বা বাদেই সমতা হতে পারে।','Assume CFL with pumping length p. Unit gaps let even one change force equality.'],
['w=uvxyz, |vy|>0, |vxy|≤p','যেকোনো বৈধ ভাগ নাও। মাঝের p+1 টি b পেরিয়ে a আর c একসঙ্গে ছোঁয়া যায় না।','Consider every legal split. A window of length p cannot span the middle block of p+1 b symbols.'],
['vxy ⊆ a*b* ⇒ t=2','v ও y আবার বসাও। b বাড়লে তা c-এর সমান বা বেশি। না বাড়লে a অন্তত b-এর সমান। ক্রম ভাঙলেও শব্দ বাদ।','Repeat v and y. If b increases it reaches or exceeds c. Otherwise a reaches or exceeds b. Broken block order also fails.'],
['vxy ⊆ b*c* ⇒ t=0','v ও y মুছো। b কমলে তা a-এর সমান বা কম। নইলে c কমে b-এর সমান বা কম হয়।','Delete v and y. Losing b makes its count at most a. Otherwise losing c makes its count at most b.'],
['∀ split ∃t : uvᵗxyᵗz ∉ L','শুধু b থাকলেও দুই যুক্তিই চলে। সব ভাগে লেমা ব্যর্থ, তাই ভাষাটি CFL নয়।','A b-only window fits either case. No split survives all exponents, contradicting the lemma.']
],'একটি ভাগ ব্যর্থ হলেই প্রমাণ শেষ?','Does one failed split suffice?',0,'প্রতিপক্ষ অন্য যেকোনো বৈধ ভাগ নিতে পারে।','Rule out every legal split.');
proof([40],"Rice · semantic properties",[
['∅ ∉ P','P ভাষার বৈশিষ্ট্য এবং কিছু ভাষায় সত্য, কিছুতে মিথ্যা। ফাঁকা ভাষায় সত্য হলে বিপরীত বৈশিষ্ট্য নিয়ে কাজ করো।','P is a nontrivial property of recognizable languages. If it holds for the empty language, use its complement and flip the decision.'],
['L(T) ∈ P','এমন একটি স্থির যন্ত্র T নাও যার ভাষায় বৈশিষ্ট্যটি আছে। যেমন অশূন্যতার জন্য শুধু ε গ্রহণ করে এমন যন্ত্র।','Fix a witness T satisfying P. For nonemptiness a machine accepting just ε works.'],
['⟨M,w⟩ ↦ ⟨N⟩','N যেকোনো x পেলে আগে M-কে w-তে চালায়। গ্রহণ করলেই T-কে x-এ চালায়। N-এর কোড লিখতে M-এর থামার অপেক্ষা লাগে না।','On x, N simulates M on w and runs T on x only after acceptance. Writing this program never requires waiting for M to halt.'],
['L(N)=L(T) or ∅','M গ্রহণ করলে T-এর ভাষাই পাওয়া যায়। প্রত্যাখ্যান করলে বা চলতে থাকলে N কিছুই গ্রহণ করে না।','Acceptance gives exactly L(T). Rejection or looping gives the empty language.'],
['A_TM ≤ₘ P-index','P পরীক্ষা করা গেলে গ্রহণ সমস্যা নির্ণয় করা যেত। তা অসম্ভব। তাই এমন সিদ্ধান্তযন্ত্র নেই।','A decider for this index set would decide the undecidable acceptance problem.']
],'যন্ত্রের অবস্থার সংখ্যা কি এমন বৈশিষ্ট্য?','Is the state count semantic?',0,'অপ্রয়োজনীয় অবস্থা বাড়ালেও ভাষা একই থাকে।','Unused states change the count without changing the language.');
proof([45],'CLIQUE ≤ₚ Independent Set',[
['G=(V,E) → (Ḡ,k)','ক্লিকের প্রতিটি জোড়া যুক্ত। স্বাধীন সেটের কোনো জোড়া যুক্ত নয়। তাই একই শীর্ষ রেখে ভিন্ন দুটি শীর্ষের সংযোগ উল্টাও। k অপরিবর্তিত।','Keep all vertices and k. Complement adjacency for distinct vertices because a clique requires every pair and independence forbids every pair.'],
['E={ab,bc} ⇒ Ē={ac}','তিন শীর্ষের উদাহরণে a,b মূল গ্রাফে ক্লিক। নতুন গ্রাফে তাদের মধ্যে তীর নেই।','On three vertices a,b form a clique and become independent after complementation.'],
['S clique in G ⇔ S independent in Ḡ','সামনের দিকে প্রতিটি প্রান্ত বাদ যায়। উল্টো দিকে নতুন গ্রাফে প্রান্ত নেই মানেই মূল গ্রাফে ছিল। একই S দুই দিকের সাক্ষী।','All pairs in a clique lose their edges. Conversely every missing edge inside an independent set in the complement was present originally.'],
['O(|V|²) · NP-hard + NP','সব জোড়া পরীক্ষা বহুপদী। CLIQUE আগে থেকেই NP-সম্পূর্ণ, তাই নতুন সমস্যা NP-কঠিন। দেওয়া k শীর্ষ আলাদা এবং কোনো জোড়া যুক্ত নয় যাচাই করা যায়। তাই NP-সম্পূর্ণ।','Checking all pairs is polynomial. Hardness follows from known NP-completeness of CLIQUE. Verify k distinct vertices and absence of internal edges in polynomial time for NP membership.']
],'শুধু NP-কঠিন হলেই NP-সম্পূর্ণ?','Does hardness alone imply completeness?',0,'NP-তে সদস্যতাও দেখাতে হবে।','Also show NP membership.');
proof([49],'Time hierarchy · P ⊊ EXPTIME',[
['f(n)=2^⌊n/2⌋, g(n)=2ⁿ','দুটি নির্মাণযোগ্য সময়সীমা নাও। বাইনারি কাউন্টারে যথাক্রমে প্রায় n/2 ও n বিট দিয়ে ধাপ গোনা যায়।','Use two time-constructible bounds. Binary counters with about n/2 and n bits can clock the two exponential scales.'],
['f log₂ f / g ≤ n·2^(−n/2) → 0','সিমুলেশনের লগারিদমিক বাড়তি সময় দিলেও ছোট সীমাটি বড়টির তুলনায় নগণ্য।','Even after the logarithmic simulation overhead the smaller bound is negligible relative to the larger.'],
['DTIME(f) ⊊ DTIME(g)','নির্ধারিত সময়ের স্তর উপপাদ্য অনুযায়ী g সময়ে এমন ভাষা আছে যা f সময়ে সম্ভব নয়।','The deterministic time hierarchy theorem supplies a language decidable within g but outside DTIME(f).'],
['P ⊆ DTIME(f) ⊊ DTIME(g) ⊆ EXPTIME','প্রতিটি স্থির k-এর জন্য nᵏ শেষে f-এর ছোট হয়। তাই পাওয়া ভাষাটি সব বহুপদী সীমার বাইরে।','For every fixed k, nᵏ is eventually below f. The witness therefore lies outside every polynomial time bound.']
],'এতে P ≠ NP প্রমাণিত হয়?','Does this separate P from NP?',0,'সাক্ষীটি NP-তে আছে এমন প্রমাণ নেই।','The witness need not be known to belong to NP.');
proof([66],'Regular pumping · 0ⁿ1³ⁿ',[
['p → w=0ᵖ1³ᵖ','রেগুলার হলে লেমা p দেবে। এই শব্দে অনুপাত ঠিক এবং দৈর্ঘ্য 4p।','Assume regularity and take the guaranteed p. This word has the correct ratio and length 4p.'],
['|xy|≤p, |y|≥1 ⇒ y=0ʳ','সব বৈধ ভাগে y প্রথম দলের ভিতরে, তাই 1≤r≤p।','Every permitted y lies entirely in the first block, with 1≤r≤p.'],
['xz=0ᵖ⁻ʳ1³ᵖ','শূন্যবার নিলে 0 কমে কিন্তু 1 একই থাকে। দরকার ছিল 3(p−r) টি 1।','Pumping down removes zeros but leaves 3p ones instead of the required 3(p−r).'],
['3p ≠ 3(p−r)','r ধনাত্মক বলে সব ভাগেই ব্যর্থ। রেগুলার ধরে নেওয়া ভুল।','Since r is positive every split fails, contradicting regularity.']
],'y-তে 1 থাকতে পারে?','Could y contain a one?',0,'প্রথম p ঘরের সবগুলো 0।','The first p positions are all zeros.');
})();
