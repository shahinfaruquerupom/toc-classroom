/* DIU CSE228 exam-oriented practice, based on the supplied readable papers. */
const coreChapterCount=chapters.length;
chapters.push({title:"DIU CSE228 Midterm Topics",bn:"মিডটার্ম পরীক্ষার টপিক",level:"Midterm",icon:"M",color:"#188d83"}, {title:"DIU CSE228 Final Topics",bn:"ফাইনাল পরীক্ষার টপিক",level:"Final",icon:"F",color:"#885bd5"});
const originalLessonCount=lessons.length;
const E=(...args)=>lessons.push(L(coreChapterCount+(lessons.length-originalLessonCount>=8?1:0),...args));
E("Exam 01 — Alphabet Powers, Σ* & Σ⁺","Alphabet, string, language ও power","Midterm-এর প্রথম প্রশ্নের প্রস্তুতি। প্রতিটি symbol-এর জায়গায় alphabet-এর যেকোনো একটি member বসাতে হয়।","|Σⁿ|=|Σ|ⁿ; Σ*=Σ⁰∪Σ¹∪…; Σ⁺=Σ¹∪Σ²∪…",[
"Σ={a,b,c} হলে Σ²={aa,ab,ac,ba,bb,bc,ca,cb,cc}; মোট 3²=9। Σ={x,y} হলে |Σ⁴|=16 এবং |Σ⁵|=32।",
"Σ* সব finite strings, ε সহ; Σ⁺ সব nonempty finite strings। Σ⁰={ε}। Alphabet symbols-এর finite set; language strings-এর set (finite বা infinite)।",
"Language L={a,bc} হলে L²={aa,abc,bca,bcbc}; L*=ε, a, bc, aa, abc, bca, bcbc,…—এখানে প্রতিটি repetition একটি সম্পূর্ণ word a অথবা bc।",
"পরীক্ষার প্রশ্নে সব string চাইলে lexicographical order-এ লিখো, শুধু সংখ্যা চাইলে exponent ব্যবহার করো। ∅ কোনো string নয়; ε empty string।"
],"Fall 2025 ধরনের প্রশ্ন: Σ={a,b,c}, Σ² বের করো।",["প্রথম symbol a হলে aa, ab, ac।","প্রথম symbol b হলে ba, bb, bc।","প্রথম symbol c হলে ca, cb, cc।","সব 9টি লিখে |Σ²|=9; Σ*=ε সহ, Σ⁺=ε ছাড়া।"],"Midterm Q1: Fall 2024, Spring/Fall 2025, Spring/Fall 2026।","Σ* এবং L* আলাদা: L-এ একটি member একাধিক symbol-এর string হতে পারে।","Σ={x,y} থেকে দৈর্ঘ্য 5-এর string কত?",["10","32","25"],1,"প্রতি পাঁচটি position-এ ২টি করে choice: 2⁵=32।");
E("Exam 02 — Extended Transition Function δ*","Extended Transition Function δ*","দেওয়া DFA/NFA transition table থেকে string-এর প্রতিটি symbol পড়ে final state বা active set বের করা।","DFA: δ*(q,ε)=q; δ*(q,xa)=δ(δ*(q,x),a). NFA (without ε): δ*(q,ε)={q}; δ*(q,xa)=⋃_{r∈δ*(q,x)} δ(r,a)",[
"Initial state (বা NFA-তে set) লিখে শুরু করো। δ* এক ধাপে পুরা string নয়; প্রতিটি character-এর জন্য δ প্রয়োগ করে আগের result পরের input-এর start হিসেবে নাও।",
"NFA-তে প্রতিটি active state-এর transition union করতে হবে। Active set খালি হয়ে গেলে আর কোনো path নেই। শেষে final state থাকলেই accepted।",
"Fall 2026 Midterm-এর table: A (start): 0→{A,B}, 1→{A}; B: 0→{C}, 1→{C}; C: 0→{D}, 1→∅; D (final): 0,1→{D}। ভাষা: substring 0 followed by any symbol followed by 0 আছে (0Σ0), D-তে গেলে যেকোনো suffix।",
"Spring 2025 DFA table q0:0→q0,1→q1; q1:0→q2,1→q1; q2(final):0→q0,1→q1। δ*(q0,00110)=q2; ভাষা শেষ 10।"
],"Fall 2026 Midterm-এর 00111 input; table থেকে δ* হিসাব করো।",["δ*({A},ε)={A}।","0: {A,B}।","0: {A,B,C}।","1: {A,C} (A→A, B→C, C→∅)।","1: {A}।","1: {A}; D নেই → Reject।"],"প্রতিটি supplied Midterm-এর Q1(b)-এর জন্য সরাসরি প্রয়োগ।","NFA-তে δ*(q,w) set; NFA transition table দেখে একটি path বেছে নেওয়া যাবে না।","উপরের NFA input 010 গ্রহণ করে?",["হ্যাঁ","না","Undefined"],0,"A→B (0), B→C (1), C→D (0), final পাওয়া যায়।","exam-nfa");
E("Exam 03 — NFA Design Patterns","NFA ডিজাইন: word set, substring ও suffix","একাধিক fixed word বা pattern চিনতে NFA-এর branch ব্যবহার করা সুবিধাজনক।","Contains P: Σ*PΣ*; ends P: Σ*P; finite set: w₁+w₂+…",[
"Finite word set যেমন {0101,101,011}: start থেকে প্রতিটি word-এর জন্য symbol chain; একই prefix থাকলে common path share; word-এর শেষ state final। ভুল symbol-এ edge না থাকলে ওই path মরে যায়।",
"Substring aba: start-এ a,b loop; অতিরিক্ত a-edge দিয়ে chain a→b→a; final-এ a,b loop। Ends with bba বা bbb: start-এ loop, suffix chain-এর শেষে final, final-এ loop নয়।",
"Ends with ba, bb, baa: branch b→a(final)→a(final) অথবা b→b(final)। Start loop দিয়ে যেকোনো prefix consume করা যায়।",
"At least one 0 and at most two 1: state (seen0,k) যেখানে k=0,1,2; 0-তে seen0=true, 1-তে k+1; k=2 থেকে 1-edge নেই। final seen0=true। At most four b: q0…q4, অন্য symbols self-loop, b-তে next, q4 থেকে b নেই—সব q0…q4 final।"
],"Strings {0101,101,011} স্বীকৃত করার trie NFA।",["q₀ থেকে 0 → q₁; q₁ থেকে 1 → q₂।","q₂: 1→final (011); 0→q₃; q₃:1→final (0101)।","q₀:1→r₁; r₁:0→r₂; r₂:1→final (101)।","Final states-এ outgoing edge প্রয়োজন নেই; ঠিক এই তিন word accepted।"],"Midterm Q2(a): literal student/course words, ends with, contains, bounded count।","Contains প্রশ্নে final loop, ends-with প্রশ্নে guessed শেষ হওয়ার পর input আর যেন consume না হয়।","শুধু 'ba' দিয়ে শেষ হওয়া string চিনতে guessed suffix-এর final state-এ loop দরকার?",["হ্যাঁ","না","শুধু a loop"],1,"Final-এ আর symbol পড়লে suffix আর শেষে থাকবে না।");
E("Exam 04 — DFA Suffix, Substring & Forbidden Pattern","DFA ডিজাইন: suffix, substring ও forbidden pattern","State-এ রাখো target pattern-এর সবচেয়ে বড় prefix, যা এখন পর্যন্ত পড়া word-এর suffix-ও বটে।","Q: q₀='', q₁='0', q₂='01', q₃='010' (for ends with 010)",[
"Ends with 010: δ table (0,1) — q₀:(q₁,q₀), q₁:(q₁,q₂), q₂:(q₃,q₀), q₃:(q₁,q₂)। শুধু q₃ final। q₃ —1→ q₂ কারণ 0101-এর suffix 01।",
"Contains 010: একই প্রথম তিন state; q₃ পেলে সফলতা চিরস্থায়ী, তাই q₃-এর 0 ও 1 self-loop। Ends এবং contains-এর প্রধান পার্থক্য final state-এর আচরণ।",
"No 00: A(start,final) মানে last symbol 0 নয়, B(final) last symbol 0, D(dead)। A:0→B,1→A; B:0→D,1→A; D:0,1→D। Empty string valid।",
"Contains aba OR bab: দুই matcher-এর product বা suffix states '',a,b,ab,ba,found ব্যবহার করো। Found absorbing final; aba/bab পাওয়া মাত্র final।"
],"Ends-with-010 DFA-তে input 101010 চালাও।",["q₀ —1→ q₀ —0→ q₁।","q₁ —1→ q₂ —0→ q₃।","q₃ —1→ q₂ (overlap)।","q₂ —0→ q₃; Accept।"],"Fall 2024/2025: ends 010; Spring 2025: ends 101; Fall 2026: no 00; Spring 2026: contains aba/bab।","Prefix-suffix method ব্যবহার করো। সব state থেকে alphabet-এর প্রতিটি symbol-এর transition পূরণ করো।","Ending 010 DFA-র q₃ থেকে 1 পড়লে কোন state?",["q₀","q₁","q₂"],2,"0101-এর longest suffix matching prefix হলো 01।","exam-suffix");
E("Exam 05 — Parity, Modulo & Counting DFA","Parity ও modulo DFA","দুইটি শর্ত একসাথে track করতে product state। State-এ প্রয়োজনীয় count-এর remainder রাখি।","Q={(E,E),(E,O),(O,E),(O,O)}; δ toggles the relevant parity",[
"বাইনারি even/odd 0 ও 1 count: (parity0,parity1)। 0 পড়লে প্রথম component toggle, 1 পড়লে দ্বিতীয় toggle। start=(E,E)।",
"Odd number of 1 AND even number of 0: শুধু (E,O) final; odd number of both: শুধু (O,O) final। Even a OR odd b: (E,E),(E,O),(O,O) final।",
"Number of 1 divisible by 3: q₀,q₁,q₂ (remainder); 1-তে q₀→q₁→q₂→q₀, 0-তে self-loop। q₀ final।",
"Exactly k occurrences: q0…qk plus dead; count-symbol এ increment; qk থেকে count-symbol dead; অন্য symbols loop। At most k: q0…qk final; at least k: qk absorbing final।"
],"Odd 1 AND even 0: input 10100।",["(E,E) —1→ (E,O)।","0 → (O,O)।","1 → (O,E)।","0 → (E,E), 0 → (O,E)।","Final condition (E,O) নয়; Reject।"],"Fall 2024/2025, Fall 2026 Midterm-এর parity design ও RE modulo প্রশ্ন।","AND-এর জন্য উভয় শর্ত, OR-এর জন্য অন্তত একটি পূরণ হলেই final।","Odd 0 ও odd 1-এর final state কোনটি?",["(E,O)","(O,O)","(E,E)"],1,"দুটি component-ই O।","exam-parity");
E("Exam 06 — DFA for Ticket Machine & ID Range","বাস্তব DFA: MRT টিকিট ও ID validation","Real-world question-এ state-এ transaction amount বা prefix/digit-range constraints track করো।","MRT states {0,5,10,15,20,25,dead}; Σ={5,10,25}",[
"Spring 2026 MRT: start total 0; input symbol একটি note (5,10,25)। Total+note ≤25 হলে corresponding state; >25 হলে dead। শুধুমাত্র 25 final; আরও note পড়লে dead।",
"PRD-2XX, XX=01…99: P→R→D→-→2 fixed chain; প্রথম X=0 হলে দ্বিতীয় 1…9, প্রথম X=1…9 হলে দ্বিতীয় 0…9। শেষে final; অন্য symbol বা extra length dead।",
"CSE IDs 232-15-001…232-15-981: fixed prefix 232-15- পড়ে 3-digit suffix। যদি প্রথম digit 0…8 হয়, পরের দুই digit unrestricted কিন্তু 000 বাদ। প্রথম digit 9 হলে দ্বিতীয় 0…7 (শেষ যেকোনো); দ্বিতীয় 8 হলে শেষ 0…1।",
"FACULTY-001…FACULTY-982 একই কৌশল: fixed prefix, exactly 3 digits, 000 reject; 001…899 এবং 900…979; 980…982 accepted। Transition label digit group দিয়ে diagram ছোট করা যায়।"
],"MRT note sequence 5,10,10 দিয়ে দেখো।",["q0 —5→ q5।","q5 —10→ q15।","q15 —10→ q25 final।","Input শেষ → ticket issued; 5,10,25 হলে dead।"],"Spring 2025 ID; Fall 2025 PRD; Spring 2026 MRT; Fall 2026 employee ID।","5/10/25 হলো একেকটি alphabet symbol (note), digits '5','1','0' হিসেবে নয়।","PRD-200 কি valid?",["হ্যাঁ","না","শুধু 2 valid"],1,"XX=00 নিষিদ্ধ।","ticket");
E("Exam 07 — Regex Design for Exam Conditions","পরীক্ষার Regular Expression ডিজাইন","প্রথমে condition ভাঙো: arbitrary prefix/suffix, fixed position, repetitions, exact count, parity ও overlap।","Let R=(0+1), A=(a+b)",[
"Contains 110: R*110R*; ends 101: R*101; ends 101 OR 010: R*(101+010); starts with 0 and ends 01: 01 + 0R*01 (overlap-এ shortest 01 ভুলে যেও না)।",
"1 at second or third position: R1R* + RR1R*। Third symbol from left b: AAbA*। Starts 10 and contains 011: 1011R* + 10R*011R* (prefix ও substring overlap হতে পারে)।",
"Exactly two adjacent 1s and no other 1: 0*110* (যদি প্রশ্নে অন্য 1 allowed থাকে, interpretation লিখে নাও)। Total 1 divisible by three: 0*(10*10*10*)*। Exactly two b: a*ba*ba*।",
"Even length and exactly two b: U=(aa)*, V=a(aa)*; UbUbU + VbVbU + VbUbV + UbVbV। কারণ মোট a count even। Contains both aba and bab: A*(abaA*bab + babA*aba + abab + baba)A*; overlap-ও covered।",
"Ends 00 OR 11: R*(00+11)। Contains 1011: R*1011R*। RE ‘a+b’ union, ‘ab’ concatenation, a* zero or more, a⁺ one or more।"
],"Fall 2026: সব even-length strings যাতে exactly দুই b আছে।",["দুই b স্থির, তাই মোট a count জোড়।","তিন a-run-এর parity হতে পারে EEE, OOE, OEO, EOO।","U=(aa)*, V=a(aa)*।","RE = UbUbU + VbVbU + VbUbV + UbVbV।"],"প্রায় সব Midterm Q3(a); exact/adjoining, অবস্থান, substring, modulo।","একটি example দিয়ে test করার পাশাপাশি ε, shortest string, overlap আর boundary conditions যাচাই করো।","Σ={a,b}, তৃতীয় symbol b এমন RE কোনটি?",["(a+b)(a+b)b(a+b)*","(a+b)*b(a+b)*","b(a+b)*"],0,"ঠিক দুই symbol আগে, এরপর b, তারপর arbitrary suffix।");
E("Exam 08 — Thompson & State Elimination Worked","RE ↔ ε-NFA ও State Elimination","Midterm-এর শেষ দুই conversion প্রশ্নের জন্য নির্ভরযোগ্য construction।","Eliminate k: rᵢⱼ ← rᵢⱼ + rᵢₖ(rₖₖ)*rₖⱼ",[
"Thompson: symbol-এর জন্য edge; concatenation-এ ε link; union-এ নতুন start/final দিয়ে alternatives; star-এর জন্য ε skip, entry, exit, loopback। Full expression parse tree অনুসারে fragment গঠন করো।",
"উদাহরণ (a+b)*bab* : প্রথম union (a+b), star wrapper, তারপর b edge, a edge, b* fragment; সব fragment concatenation ε দিয়ে। Start থেকে final পর্যন্ত সব accepted paths ঠিক expression-এর ভাষা।",
"Fall 2026 Midterm-এর DFA: q1 start 0-loop; 1→q2(final); q2 1-loop, 0→q3; q3→q2 on 0,1। q3 eliminate করলে q2 self-loop becomes 1+0(0+1)।",
"GNFA-তে নতুন start/final; parallel edges union, loops star। q1 eliminate-এ prefix 0*1। q2 eliminate-এ 0*1(1+0(0+1))*। Dead state final-এ যেতে না পারলে language-এ কোনো প্রভাব নেই।"
],"Fall 2026 Midterm-এর state elimination diagram (q1,q2,q3)।",["q3-তে loop নেই (∅* = ε)।","q2→q3→q2-এর regex 0(0+1)।","q2 old loop 1-এর সাথে union: 1+0(0+1)।","q1 0-loop ও 1 edge: 0*1।","Final RE: 0*1(1+0(0+1))*।"],"Fall 2024–2026-এর Midterm RE→NFA with ε এবং DFA/NFA→RE।","GNFA-তে state remove করার আগে প্রতিটি in/out pair update করো; edge না থাকলে ∅।","q2→q3 label 0, q3→q2 label 0+1; q3 বাদে যোগ হয়?",["0+1","0(0+1)","(0+1)0"],1,"Path concatenation: আগে 0, পরে 0 অথবা 1।");
E("Exam 09 — Regular Expression to CFG","Regular Expression থেকে CFG","Final-এর পুনরাবৃত্ত প্রশ্ন। RE→ε-NFA→right-linear grammar সর্বজনীন পদ্ধতি; সহজ RE-তে সরাসরি pattern grammar বানানো যায়।","NFA state p ↔ variable P; p —a→ q ⇒ P→aQ; final p ⇒ P→ε",[
"ε-NFA-এর ε edge p→q হলে P→Q unit rule; চাইলে epsilon closure বা simplification দিয়ে পরে মুছবে। Start variable হলো initial state।",
"Spring 2025: (a+b)*bab* এর grammar S→aS|bS|bA; A→aB; B→bB|ε। S arbitrary prefix; bA বাধ্যতামূলক b; A থেকে a; B suffix b*।",
"abbabb: S⇒aS⇒abS⇒abbA⇒abbaB⇒abbabB⇒abbabbB⇒abbabb। babbb: S⇒bA⇒baB⇒babB⇒babbB⇒babbbB⇒babbb। দুটোই accepted।",
"Fall 2025: 0*101(0+1)* হলে S→0S|1A, A→0B, B→1C, C→0C|1C|ε। Fall 2026: (0+1)10(0+1)* হলে প্রথমে 0/1 বাধ্যতামূলক, তারপর 10, শেষে arbitrary suffix।",
"Fall 2024 ধরনের 0*10(0+1)*: S→0S|1A, A→0B, B→0B|1B|ε। কোনো string accepted কি না নির্ভর করে S থেকে terminal string derive করা যায় কি না।"
],"RE (a+b)*bab* থেকে abbabb-এর derivation।",["S→aS|bS|bA, A→aB, B→bB|ε।","S⇒aS⇒abS।","abS⇒abbA⇒abbaB।","abbaB⇒abbabB⇒abbabbB⇒abbabb।","সব terminal; accepted।"],"Fall 2024, Spring 2025, Fall 2025, Spring/Fall 2026 Final-এর RE→CFG।","RE কে literal ধরে শুধু S→RE লিখলে grammar নয়; rules দিয়ে language generate করো।","Regular grammar-এ final state q হলে rule?",["Q→ε","Q→Q","Q→Σ"],0,"Final state-এ derivation থামতে পারে।");
E("Exam 10 — CFG Construction from Language","Language থেকে CFG বানানো","Matching count, nested logs এবং equal numbers-এর grammar তৈরি ও derivation।","aᵐbⁿcᵐ: S→aSc | aBc; B→bB | b",[
"Fall 2026: L={aᵐbⁿcᵐ:m,n≥1} grammar S→aSc|aBc, B→bB|b। a ও c জোড়ায় যোগ; b স্বাধীন positive count। Example aabbbcc: S⇒aSc⇒aaBcc⇒aabBcc⇒aabbBcc⇒aabbbcc।",
"Fall 2025: alphabet {a,b}, #a=#b (any order) grammar S→aSbS|bSaS|ε। প্রতিটি production equal count preserve করে। যেকোনো equal-count nonempty string-এ prefix imbalance প্রথমবার zero হলে string-টি a x b y বা b x a y ভাঙে, x,y equal-count।",
"Spring 2026 login/logout: প্রতিটি L matching O; errors E শুধু active session-এর ভেতরে, nested login allowed ধরে S→LTOS|ε; T→ET|LTOT|ε। LLEEOO: S⇒LTOS⇒LLTOTOS⇒LLETOTOS⇒LLEETOTOS⇒LLEEOTOS⇒LLEEOOS⇒LLEEOO।",
"যদি nesting allowed না থাকে, single/multiple nonnested sessions: S→LXOS|ε, X→EX|ε। প্রশ্নে LLEEOO থাকায় nested grammar উপযুক্ত।"
],"L={aᵐbⁿcᵐ:m,n≥1}: aabbbcc।",["S⇒aSc।","⇒aaBcc (base S→aBc)।","⇒aabBcc ⇒aabbBcc।","⇒aabbbcc (B→b)।"],"Fall 2025 equal count; Spring 2026 log grammar; Fall 2026 aᵐbⁿcᵐ construction।","m,n≥1 হলে ε base ব্যবহার করে unintended zero-count generate করো না।","aᵐbⁿcᵐ-এ কোন দুটি count সমান?",["a ও b","a ও c","b ও c"],1,"m parameter a এবং c উভয়ের।");
E("Exam 11 — LMD, RMD, Parse Tree & Ambiguity","LMD, RMD, parse tree ও Ambiguity প্রমাণ","দুই derivation order নয়, একই string-এর distinct parse tree দেখিয়ে ambiguity প্রমাণ করতে হয়।","S→S and S | NP; NP→N | Det N; Det→the; N→boys | girls",[
"Fall 2026-এর input ‘the boys and the girls and the boys’ এর grouping দুইভাবে হয়: (the boys and the girls) and the boys; অথবা the boys and (the girls and the boys)।",
"Tree A (left grouping): S→S and S; left child আবার S and S, right child S→NP। তিন phrase-এ S→NP→Det N। N যথাক্রমে boys,girls,boys। Tree B: left child S→NP, right child S→S and S। Leaves একই, shape ভিন্ন।",
"LMD A: S⇒S and S⇒S and S and S⇒NP and S and S⇒Det N and S and S⇒the N and S and S⇒the boys and S and S⇒the boys and NP and S⇒the boys and Det N and S⇒the boys and the N and S⇒the boys and the girls and S⇒the boys and the girls and NP⇒the boys and the girls and Det N⇒the boys and the girls and the N⇒the boys and the girls and the boys।",
"RMD A: S⇒S and S⇒S and NP⇒S and Det N⇒S and Det boys⇒S and the boys⇒S and S and the boys⇒S and NP and the boys⇒S and Det N and the boys⇒S and Det girls and the boys⇒S and the girls and the boys⇒NP and the girls and the boys⇒Det N and the girls and the boys⇒Det boys and the girls and the boys⇒the boys and the girls and the boys।",
"Arithmetic grammar E→E+E|E*E|id: id+id*id দুই grouping। Prefix grammar S→O S C? অনুমান না করে actual production scan করো; prefix/postfix grammar যদি fixed arity operators ও terminals দিয়ে uniquely parse হয়, string-এর tree একটিই।"
],"দুই tree-এর grouping দেখো (একই terminal string)।",["Tree A: S → S and S, left S→S and S; grouping ((boys and girls) and boys)।","Tree A leaves: the boys and the girls and the boys।","Tree B: S→S and S, right S→S and S; grouping (boys and (girls and boys))।","Tree B leaves একই, কিন্তু internal grouping ভিন্ন → ambiguous grammar।"],"প্রায় প্রতিটি Final Q1/Q2(a): LMD, RMD, parse tree, ambiguity।","দুই আলাদা derivation শুধু leftmost/rightmost হলে ambiguity নয়—দুটি আলাদা parse structure চাই।","একটি string-এর দুই distinct parse tree থাকলে?",["Grammar ambiguous","Grammar unambiguous","Grammar regular"],0,"এটাই ambiguity-এর definition।","ambig-tree");
E("Exam 12 — Complete CFG to CNF (10 Marks)","১০ নম্বরের CFG simplification + CNF","Fall 2026 Final-এর readable grammar নিয়ে সম্পূর্ণ সমাধান, প্রত্যেক intermediate grammar আলাদা।","S→aAa | bBb | ε; A→C | a; B→C | b; C→CD | ε; D→A | B | ab",[
"Step 0: নতুন S₀→S (S nullable, ε রাখতে হবে)। Nullable fixed point: C,S সরাসরি; A,B→C; D→A/B; ফলে S,A,B,C,D সব nullable।",
"ε removal: S₀→S|ε; S→aAa|aa|bBb|bb; A→C|a; B→C|b; C→CD|C|D; D→A|B|ab। C→CD-তে C/D drop এর সব nonempty alternatives।",
"Unit removal: A,B,C,D একে অন্যের কাছে unit-chain দিয়ে reachable (A→C→D→B→C ইত্যাদি)। প্রত্যেকের non-unit rules: A,B,C,D→a|b|ab|CD। S₀→aAa|aa|bBb|bb|ε; S একই non-ε rules কিন্তু আর reachable নয়।",
"Useless removal: S সরাও। A,B directly reachable; C,D তাদের CD থেকে reachable; a,b terminal rules থাকায় সবাই productive।",
"CNF terminal helpers Xₐ→a, Xᵦ→b; binary split U→A Xₐ, V→B Xᵦ। S₀→XₐU|XₐXₐ|XᵦV|XᵦXᵦ|ε। A,B,C,D→a|b|XₐXᵦ|CD। U,V,Xₐ,Xᵦ-এর rules উপরে। সব RHS দুই variables, একটি terminal, অথবা start ε।",
"Check: S₀ কখনো RHS-এ নেই। ε retained; no unit; all symbols reachable/generating; ভাষা unchanged।"
],"Fall 2026 Final Q2: 10 marks।",["Nullable = {S,A,B,C,D}; new start S₀।","ε-free: S₀→S|ε; S→aAa|aa|bBb|bb; A→C|a; B→C|b; C→CD|C|D; D→A|B|ab।","Unit-free: S₀→aAa|aa|bBb|bb|ε; A,B,C,D→a|b|ab|CD; S একই nonempty rules।","Useless: S unreachable, delete।","CNF: S₀→XₐU|XₐXₐ|XᵦV|XᵦXᵦ|ε; U→AXₐ; V→BXᵦ; Xₐ→a, Xᵦ→b।","A,B,C,D→a|b|XₐXᵦ|CD। সব rules CNF।"],"প্রতিটি supplied Final-এ ১০ নম্বরের grammar simplification/CNF এসেছে।","প্রশ্ন যে order চায় তা অনুসরণ করো। Unit/nullable removal-এর পরে নতুন useless বা unreachable variable পরীক্ষা করো।","C→CD এবং C,D উভয় nullable হলে ε বাদ দিয়ে কী কী nonempty RHS?",["শুধু CD","CD|C|D","শুধু C|D"],1,"কোনোটা বাদ না দেওয়া বা একটি occurrence বাদ দেওয়া, কিন্তু empty RHS বাদ।");
E("Exam 13 — PDA Instantaneous Description (ID)","PDA-এর ID trace: (state, unread input, stack)","Final-এ transition table দেওয়া থাকলে stack একেবারে লিখে প্রতিটি move দেখাতে হয়।","(q, aw, Xβ) ⊢ (p,w,γβ) if δ(q,a,X) contains (p,γ)",[
"ID-এর stack top বামে ধরছি। Input symbol a consume হলে unread input-এর প্রথম a বাদ। ε-transition-এ input unchanged। X→γ replacement: pop X, γ বসাও; γ=ε হলে pop মাত্র।",
"Fall 2026 Q4(b)-এর relevant transitions: q0,ε,Z0→q1,Z0; q1,a,Z0→q1,AZ0; q1,a,A→q1,AA; q1,b,A→q2,ε; q2,b,A→q2,ε; q2,ε,Z0→q3,Z0; q3,ε,Z0→f,Z0। Unmatched/missing transition reject (dead state)।",
"aabb: (q0,aabb,Z0)⊢(q1,aabb,Z0)⊢(q1,abb,AZ0)⊢(q1,bb,AAZ0)⊢(q2,b,AZ0)⊢(q2,ε,Z0)⊢(q3,ε,Z0)⊢(f,ε,Z0)। Accept।",
"aaabb: (q0,aaabb,Z0)⊢(q1,aaabb,Z0)⊢(q1,aabb,AZ0)⊢(q1,abb,AAZ0)⊢(q1,bb,AAAZ0)⊢(q2,b,AAZ0)⊢(q2,ε,AZ0); stack A রয়ে গেছে, accepting ε-transition নেই → Reject।"
],"নিজের input লিখে stack ও ID sequence চালাও।",["(q0,aabb,Z0) → (q1,aabb,Z0) ε-move।","(q1,abb,AZ0) → (q1,bb,AAZ0)।","(q2,b,AZ0) → (q2,ε,Z0)।","(q3,ε,Z0) → (f,ε,Z0); Accept।"],"Spring/Fall 2025 ও Spring/Fall 2026 Final PDA trace, 4–5 marks।","ID-এ unread input, current state ও full stack লিখো। ε transition-এ input consume হয় না।","(q,ab,A Z₀) থেকে a-তে A pop করলে ID-এর input/stack কী?",["b, Z₀","ab, Z₀","b, AA Z₀"],0,"a consumed এবং top A removed।","exam-id");
E("Exam 14 — Ratio-based PDA: 0ⁿ1²ⁿ","অনুপাতভিত্তিক PDA ডিজাইন","একটি 0-এর সাথে দুইটি 1 match করতে প্রতিটি 0-তে দুই A push করো।","L={0ⁿ1²ⁿ:n≥1}; δ(q₀,0,Z₀)=(q₁,AAZ₀)",[
"q0 start: প্রথম 0-তে AAZ0 push → q1; q1,0,A→q1,AAA (পুরোনো A replace করে আরও দুই A যোগ)।",
"প্রথম 1-এ q1,1,A→q2,ε; q2,1,A→q2,ε। q2,ε,Z0→qf,Z0। b/1 phase শুরু হলে আর a/0 permitted নয়।",
"প্রতিটি 0 stack height 2 বাড়ায়, প্রতিটি 1 height 1 কমায়; input শেষ ও stack bottom iff #1=2#0। empty input reject (n≥1)।",
"General L={a^{kn}b^{ℓn}}: a phase-এ modulo k counter রাখো; প্রতিটি k a-এর block-এ ℓ markers push; b phase শুরু করার সময় remainder zero এবং n≥1 হওয়া চাই; প্রতিটি b-তে marker pop।"
],"Spring 2025 Final: input 000111111।",["তিনটি 0 → stack-এ 6টি A, bottom Z₀।","প্রথম 1-এ q2; A pop।","পরের পাঁচটি 1-এ পাঁচ marker pop।","Input শেষ, stack Z₀ → qf/Accept।"],"Spring 2025 এবং Fall 2025 Final-এর ratio PDA।","A→AAA মানে net +2, net +3 নয়। n≥1 থাকলে start accept করবে না।","0ⁿ1²ⁿ-এ 00111 accepted?",["হ্যাঁ","না","n=0"],1,"দুই 0-এর জন্য চার 1 প্রয়োজন।","ratio-pda");
E("Exam 15 — Palindrome PDA (w c wᴿ / w wᴿ)","Palindrome চিনতে PDA","Marked palindrome-এ c separator midpoint বলে দেয়; unmarked palindrome-এ nondeterministic ε-guess করতে হয়।","L₁={wcwᴿ:w∈{0,1}*}; L₂={wwᴿ:w∈{0,1}*}",[
"Marked version: q_push-এ 0,1 stack-এ push; c consume করে q_pop। q_pop-এ input এবং stack top একই হলে pop, নইলে reject। Input end ও bottom হলে accept।",
"Unmarked wwᴿ: q_push থেকে ε-move দিয়ে যেকোনো position-এ midpoint guess; q_pop-এ reverse match। ভুল guess path fail করতে পারে; একটি সফল guess যথেষ্ট। Even-length palindrome, odd নয়।",
"Fall 2024 input 10011c11001: bামের 10011 push; c-তে phase change; 11001 বিপরীত order-এ pop হয়; Accept।",
"Fall 2026 input 1100110011: midpoint পরে প্রথম পাঁচ 11001-এর reverse 10011। Input 11001·10011 → matches, accept।"
],"Marked ও unmarked palindrome-এর live stack।",["10011 push: top→ 11001Z₀।","c separator: pop mode।","1,1,0,0,1 প্রতিটি top match করে pop।","Stack bottom ও input শেষ → Accept।"],"Fall 2024 ও Fall 2026 Final-এর palindrome PDA।","wwᴿ-এর জন্য midpoint input-এ চিহ্নিত নয়, তাই formal PDA-তে ε nondeterministic guess লিখো।","unmarked wwᴿ চিনতে midpoint কীভাবে নির্ধারণ করে?",["শুধু q0-তে থাকে","ε-move দিয়ে nondeterministic guess","সবসময় প্রথম symbol"],1,"একটি সফল split থাকলেই NPDA accept করে।","pal-pda");
E("Exam 16 — Separator PDA & Mixed Phases","Separator syntax ও aⁱbⁱ⁺ʲcʲ PDA","Input-এর দুই পাশের count match এবং given PDA থেকে language বের করা।","L={u$v: |u|=|v|, u,v∈{a,b}*}; M={aⁱbⁱ⁺ʲcʲ:i,j≥1}",[
"Spring 2026 syntax checker: identifier একটি token, a/b। $-এর আগে প্রতিটি identifier-এর জন্য X push; একবার $ পেলে phase change; পরে প্রতিটি identifier-এর জন্য X pop। শুধু এক $ এবং input end + stack bottom হলে Accept। Input-এ identifier token এক symbol ধরে দেখানো হয়েছে।",
"Spring 2026 Q3(b) transitions: q0-তে a দিয়ে A push; প্রথম b-তে q1 এবং A pop; q1-তে b দিয়ে A pop। Stack Z0 হলে পরের b-তে B push করে q2; আরও b-তে B push। প্রথম c-তে B pop→q3; পরের c-তে B pop; ε,Z0→qf।",
"Language: প্রথম iটি b, iটি a match করে; অবশিষ্ট jটি b, jটি c match করে। তাই b count=i+j; i,j≥1। Order a*b*c* বাধ্যতামূলক।",
"ID trace aabbbbcc: a,a → AAZ0; b,b→Z0(q1); b,b→BBZ0(q2); c,c→Z0(q3); ε→qf। aaabbbcccc: 3 a ও 3 b-এর পরে q1,Z0, কিন্তু c transition নেই → Reject।"
],"Input aabbbbcc চালিয়ে push/pop-এর চার phase দেখো।",["q0: a,a push A; AAZ₀।","q1: b,b pop A; Z₀।","q2: b,b push B; BBZ₀।","q3: c,c pop B; Z₀।","qf: ε move; Accept।"],"Spring 2026 Final: syntax checker এবং given PDA থেকে language/ID।","Transitions দেখে phase এবং stack invariant বের করো। শুধু input সংখ্যা মিললেই হবে না, order-ও মানতে হবে।","aabbbbcc-এ i,j কত?",["i=2,j=2","i=4,j=2","i=2,j=4"],0,"a=2,c=2 তাই b=4।","mixed-pda");
E("Exam 17 — Pumping Lemma: Regular Proofs","Pumping Lemma দিয়ে nonregular প্রমাণ","Final-এর ৫ নম্বরের প্রশ্নে quantifier ঠিক রেখে contradiction দেখানো জরুরি।","Assume regular ⇒ pumping length p ⇒ choose w∈L with |w|≥p ⇒ all legal splits fail",[
"Fall 2026 L={0ⁿ1³ⁿ:n≥1}: w=0ᵖ1³ᵖ। যেকোনো split xyz with |xy|≤p, |y|>0 হলে y=0ᵏ, 1≤k≤p। Pump i=0: 0ᵖ⁻ᵏ1³ᵖ; 1-এর সংখ্যা 3(p−k) হওয়ার কথা কিন্তু 3p, contradiction।",
"Spring 2025 L={0²ⁿ1⁴ⁿ:n≥1}: w=0²ᵖ1⁴ᵖ। প্রথম p symbols সব 0; y=0ᵏ। i=0-তে 0 count 2p−k, 1 count unchanged 4p। Ratio #1=2#0 ভাঙে (parity ভাঙলেও reject)।",
"General L={a^{kn}b^{ℓn}}: w=a^{kp}b^{ℓp} নাও; প্রথম p symbols সব a; y-তে ≥1 a; pump-down ratio ভাঙে।",
"Separated repeated counts aⁱbʲaⁱ হলে w=aᵖbaᵖ; y প্রথম a-block-এ; i=0-তে দুই a-block unequal। Proof-এ witness w নির্বাচন করো যাতে central b delimiter থাকে।"
],"p=3 ধরে 0ⁿ1³ⁿ-এর witness 000111111111।",["w=0³1⁹।","সকল legal y=0ᵏ, k≥1।","i=0: 0^{3−k}1⁹।","9 ≠ 3(3−k); তাই w'∉L।","Assumption false → L nonregular।"],"Fall 2024–2026 Final regular pumping lemma।","p concrete সংখ্যা নয় proof-এ; p arbitrary pumping length। Live example কেবল intuition।","Nonregular proof-এ y কে বেছে নেয়?",["আমরা নির্দিষ্ট সুবিধাজনক y","সব legal y-এর জন্য contradiction দেখাতে হয়","সবসময় y=ε"],1,"Lemma existential split দেয়; proof-এ কোনো legal split কাজ করে না দেখাতে হবে।","ratio-pump");
E("Exam 18 — CFL Pumping Lemma: i<j<k","CFL Pumping Lemma: aⁱbʲcᵏ, i<j<k","Spring 2026 Final-এর কঠিন inequality proof। Pumping window সর্বোচ্চ দুই adjacent block ছুঁতে পারে।","L={aⁱbʲcᵏ:i<j<k}; w=aᵖbᵖ⁺¹cᵖ⁺²; w=uvxyz",[
"ধরে নাও L context-free; pumping length p। w=aᵖb^{p+1}c^{p+2} language-এ। |vxy|≤p, |vy|>0। b block length p+1, তাই vxy একই সাথে a ও c ছোঁতে পারে না।",
"Case 1: v,y only a,b (c count unchanged)। β=#b in vy >0 হলে pump i=2 করে b count≥p+2=c count, violates j<k। β=0 হলে α>0 → pump i=2 a count≥p+1=b, violates i<j।",
"Case 2: v,y only b,c (a count unchanged)। β>0 হলে pump i=0 করে b count≤p=a, violates i<j। β=0 (γ>0) হলে i=0 c count≤p+1=b, violates j<k। Single-block cases এই case-গুলোতেই covered।",
"যদি pumping-এর পরে a*b*c* order ভেঙে যায়, সেটিও L-এর বাইরে। প্রতিটি legal decomposition-এর জন্য অন্তত একটি pumping exponent fail। Contradiction → not CFL।"
],"p=3: aaabbbbccccc; vy-তে b থাকলে window কোন দিকে দেখে pump নির্ধারণ করো।",["Original counts (3,4,5), strict inequalities।","Window a,b হলে β>0: pump up; b≥5, violates b<c।","Window a,b, β=0: pump up a≥4, violates a<b।","Window b,c, β>0: pump down b≤3, violates a<b।","Window b,c, β=0: pump down c≤4, violates b<c।"],"Spring 2026 Final Q4(a) 5 marks; অন্য CFL nonmembership proof-এরও template।","Regular lemma-তে y; CFL lemma-তে v ও y একই exponent দিয়ে pump। Inequality proof-এ শুধু pump down সব case-এ যথেষ্ট নয়।","a,b window এবং vy-তে কমপক্ষে একটি b থাকলে কোন exponent?",["0","1","2"],2,"i=2 b count বাড়িয়ে c-এর সমান বা বেশি করে।");
E("Exam 19 — Turing Machine: a²ᵖb³ᵖ & ratios","Turing Machine: ratio matching","Multiple symbols একসাথে mark করে exact proportional count যাচাই।","L={a²ᵖb³ᵖ:p≥0} (2 a ↔ 3 b per round)",[
"প্রথমে input form a*b* verify করো। qA-তে বামে scan করে 2 unmarked a-কে X mark করো; একটি মাত্র a বাকি থাকলে reject।",
"qB1,qB2,qB3-তে ডানে গিয়ে 3 unmarked b-কে Y করো। কোনো b না পেলে reject। আগে marked X,Y skip।",
"Head বামে ফেরাও (blank/start marker পর্যন্ত)। নতুন round। আর unmarked a না থাকলে unmarked b আছে কি না দেখো; থাকলে reject, শুধু X,Y হলে accept।",
"p≥0 হলে ε accept; p≥1 হলে শুরুতেই empty reject। প্রতি round-এ 2 a mark হওয়ায় finite rounds; ভুল input-ও halt করে। Soundness: প্রতিটি successful round 2a,3b mark; completeness: valid ratio হলে প্রত্যেক round-এর প্রয়োজনীয় symbols আছে।"
],"Input aaaabbbbbb (p=2) test করো।",["aaaabbbbbb → XXaabbbbbb (2 a marked)।","XXaabbbbbb → XXaaYYYbbb (3 b marked)।","বামে ফিরে → XXXXYYYbbb।","পরের 3 b mark → XXXXYYYYYY।","আর unmatched symbol নেই; Accept।"],"Fall 2026 Final Q3(b), অন্যান্য proportional TM।","TM transitions দিয়ে states নাম দাও; just count equality বললে construction অসম্পূর্ণ।","L=a²ᵖb³ᵖ-এ aabbbb accepted?",["হ্যাঁ","না","p=2"],1,"দুই a-এর জন্য exactly তিন b প্রয়োজন।","ratio-tm");
E("Exam 20 — Three-block Turing Machine","TM: aⁿbⁿcⁿ ও 0ⁿ1³ⁿ2³ⁿ","Finite tape input-এ তিন block-এর ratio match করা; PDA-এর চেয়ে tape বেশি flexible।","L={0ⁿ1³ⁿ2³ⁿ:n≥1}",[
"প্রথম input verify 0+1+2+ (প্রতিটি block nonempty, order strict)। q0 থেকে প্রথম unmarked 0-কে X। q1-1,q1-2,q1-3-এ তিন unmarked 1-কে Y mark।",
"এরপর ডানে q2-1,q2-2,q2-3-এ তিন unmarked 2-কে Z mark। প্রয়োজনীয় symbol না পেলে reject। তারপর বামে start পর্যন্ত ফিরে পরের unmarked 0 খোঁজো।",
"যখন 0 আর নেই, tape-এ কোনো 1 বা 2 unmarked থাকলে reject; সব X,Y,Z হলে accept। একটি round 1:3:3 mark করে; finite number of 0 থেকে halting নিশ্চিত।",
"General aⁿbⁿcⁿ: প্রতি round 1a,1b,1c; aⁿb²ⁿcⁿ: 1a,2b,1c। Question-এ exponent দেখে marker per round ঠিক করো।",
"Transition table লেখার সময় scan states marked symbols skip করে R, target symbol পেলে mark করে next state, blank/missing target-এ reject; return state nonblank-এ L, start blank-এ R ও q0।"
],"Spring 2026 ধরনের input 0111222 (n=1) simulate।",["0→X (X111222)।","তিন 1→Y: XYYY222।","তিন 2→Z: XYYYZZZ।","বামে ফিরি; আর 0 নেই, কোনো unmarked 1/2 নেই।","Accept।"],"Spring 2025 aⁿbⁿcⁿ; Spring 2026 0ⁿ1³ⁿ2³ⁿ; অন্যান্য তিন-block TM।","Ratio অনুযায়ী scan/mark states রাখো; end check-এ সব block-এর leftover পরীক্ষা করো।","011122222 language-এ আছে?",["হ্যাঁ","না","n=2"],1,"এক 0-এর জন্য তিন 2 দরকার; এখানে পাঁচ 2।","three-tm");
/* Extra exam traces supplement existing coverage without changing lesson indices. */
lessons.find(l=>l.t.startsWith("Exam 02")).notes.push("Subset construction (same Fall 2026 NFA): A→0 AB,1 A; AB→0 ABC,1 AC; ABC→0 ABCD,1 AC; AC→0 ABD,1 A; ABCD→0 ABCD,1 ACD; ABD→0 ABCD,1 ACD; ACD→0 ABD,1 AD; AD→0 ABD,1 AD। Start A; D-যুক্ত subset সব final। প্রতিটি subset-এর symbols-এ transitions union করে table বানাও।");
lessons.find(l=>l.t.startsWith("Exam 13")).notes.push("Spring 2025 Q1(b), given PDA: abb: (q0,abb,Z0)⊢(q1,bb,AAZ0)⊢(q1,b,AZ0)⊢(q1,ε,Z0)⊢(q0,ε,Z0)⊢(f,ε,ε)। bab-এর accepting branch: (q0,bab,Z0)⊢(q2,ab,BZ0)⊢(q3,b,Z0)⊢(q1,b,AZ0)⊢(q1,ε,Z0)⊢(q0,ε,Z0)⊢(f,ε,ε)। q3→q1 হলো ε-move, তাই remaining b unchanged।");
lessons.find(l=>l.t.startsWith("Exam 11")).notes.push("Postfix grammar S→SSO|T, O→+|−|*|/, T→x|y|z: sample xy+z* uniquely parses as (x+y)*z। Stack parsing: x push, y push, + pop two operands and push formed subtree, z push, * combine। LMD: S⇒SSO⇒SSOSO⇒TSOSO⇒xSOSO⇒xTOSO⇒xyOSO⇒xy+SO⇒xy+TO⇒xy+zO⇒xy+z*। RMD: S⇒SSO⇒SS*⇒ST*⇒Sz*⇒SSOz*⇒SS+z*⇒ST+z*⇒Sy+z*⇒Ty+z*⇒xy+z*।");

/* Distinct exam-topic lists at the end of the course overview. */
function renderExamSections(){
 const examLink=n=>originalLessonCount+n-1;
 const mid=[
  ["Alphabet, String & Language","Σⁿ, Σ*, Σ⁺, L*",examLink(1)],
  ["Extended Transition Function (δ*)","DFA/NFA transition table trace",examLink(2)],
  ["NFA Design","Word sets, substring, suffix, bounded counts",examLink(3)],
  ["NFA to DFA Conversion","Subset construction ও ε-closure",lessons.findIndex(l=>l.t.startsWith("NFA to DFA"))],
  ["DFA Design","Suffix, substring ও forbidden pattern",examLink(4)],
  ["Parity & Counting DFA","Even/odd, modulo, exact counts",examLink(5)],
  ["Practical DFA Design","ID range, PRD, MRT ticket machine",examLink(6)],
  ["Regular Expression Design","Position, count, substring ও overlap",examLink(7)],
  ["RE ↔ ε-NFA এবং DFA/NFA → RE","Thompson construction ও state elimination",examLink(8)]
 ];
 const finals=[
  ["Regular Expression থেকে CFG","Grammar তৈরি ও derivation",examLink(9)],
  ["CFG Construction","Language-এর শর্ত থেকে production rules",examLink(10)],
  ["LMD, RMD, Parse Tree & Ambiguity","একই string-এর derivation ও distinct trees",examLink(11)],
  ["CFG Simplification & CNF","Nullable, unit, useless removal; ১০ নম্বর",examLink(12)],
  ["PDA Instantaneous Description","Given transition থেকে (state, input, stack) trace",examLink(13)],
  ["Ratio-based PDA","অনুপাত অনুযায়ী push/pop",examLink(14)],
  ["Palindrome PDA","Marked ও unmarked palindrome",examLink(15)],
  ["Separator ও Mixed-phase PDA","Input phase এবং stack matching",examLink(16)],
  ["Pumping Lemma — Regular","Nonregular প্রমাণ",examLink(17)],
  ["Pumping Lemma — CFL","Non-CFL প্রমাণ ও inequality",examLink(18)],
  ["Turing Machine — Ratio Matching","a²ᵖb³ᵖ ধরনের language",examLink(19)],
  ["Turing Machine — Three Blocks","aⁿbⁿcⁿ এবং 0ⁿ1³ⁿ2³ⁿ",examLink(20)]
 ];
 function panel(title,marks,items,kind){
  return '<section class="panel coverage-panel exam-topic-panel '+kind+'"><div class="exam-topic-heading"><h2>'+title+'</h2><span>'+bn(marks)+' নম্বর · '+bn(items.length)+' টপিক</span></div>'+items.map(([t,summary,i])=>'<button class="coverage-row" data-lesson="'+i+'"><span><strong>'+esc(t)+'</strong><small>'+esc(summary)+'</small></span>'+(done.has(i)?'<span class="covered">✓ সম্পন্ন</span>':'')+'</button>').join("")+'</section>';
 }
 return '<section class="exam-topics-section" aria-label="DIU CSE228 পরীক্ষার টপিক"><h2 class="section-heading">DIU CSE228 — পরীক্ষার টপিক</h2><p class="exam-topic-intro">তোমার দেওয়া প্রশ্নপত্র অনুযায়ী Midterm ও Final-এর বিষয়গুলো আলাদাভাবে সাজানো। যেকোনো টপিকে ক্লিক করে নোট, উদাহরণ ও অনুশীলন পড়ো।</p><div class="exam-coverage-grid">'+panel("Midterm Topics",25,mid,"midterm")+panel("Final Topics",40,finals,"final")+'</div><p class="tiny exam-topic-footnote">পাঠযোগ্য প্রশ্নগুলোর বিষয়ভিত্তিক তালিকা; পৃথক প্রশ্নের official answer key নয়।</p></section>';
}
