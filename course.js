const chapters = [
{title:"Foundations",bn:"ভিত্তি তৈরি",level:"Basic",icon:"∑",color:"#5974ef"},
{title:"Finite Automata",bn:"সসীম অটোমাটা",level:"Basic → Intermediate",icon:"◉",color:"#0e9b86"},
{title:"Regular Languages",bn:"রেগুলার ভাষা",level:"Intermediate",icon:"R",color:"#c68423"},
{title:"Grammar & Context-Free Languages",bn:"ব্যাকরণ ও CFL",level:"Intermediate",icon:"G",color:"#885bd5"},
{title:"Pushdown Automata",bn:"পুশডাউন অটোমাটা",level:"Intermediate",icon:"≡",color:"#1685be"},
{title:"Turing Machines",bn:"টিউরিং মেশিন",level:"Advanced",icon:"T",color:"#e46a52"},
{title:"Computability",bn:"গণনাযোগ্যতা",level:"Advanced",icon:"∀",color:"#546dc6"},
{title:"Computational Complexity",bn:"কমপ্লেক্সিটি",level:"Advanced",icon:"O",color:"#a44c8c"}
];
const L=(c,t,b,lead,formal,notes,ex,steps,use,tip,q,answers,correct,why,sim="steps")=>({c,t,b,lead,formal,notes,ex,steps,use,tip,q,answers,correct,why,sim});
const lessons=[
L(0,"What is Theory of Computation?","Theory of Computation কী?","কম্পিউটার কী কী সমস্যা সমাধান করতে পারে, কীভাবে পারে এবং কোন সমস্যা সমাধান করা অসম্ভব—এই তিনটি প্রশ্ন নিয়েই TOC।","Input → Computational model → Accept / Reject",[
"ধরো একটি মেশিনের কাছে 10110 পাঠালে জানতে চাও সংখ্যাটিতে 1-এর সংখ্যা জোড় কি না। মেশিনটি প্রতিটি অক্ষর পড়ে এবং নিজের অবস্থা বদলায়। শেষে সিদ্ধান্ত দেয়।",
"TOC-তে আমরা বাস্তব CPU নয়, গণনার গাণিতিক মডেল ব্যবহার করি। Finite Automaton-এর সীমিত মেমরি, PDA-এর stack এবং Turing Machine-এর tape আছে।",
"Automata Theory শেখায় কীভাবে ভাষা চেনা যায়। Computability শেখায় কোনো algorithm আদৌ সম্ভব কি না। Complexity শেখায় সম্ভব হলে কত সময় ও মেমরি লাগে।",
"ভাষা চেনার অর্থ সাধারণত কোনো নির্দিষ্ট শর্ত পূরণ করা string-কে Accept করা; না হলে Reject করা।"
],"ইনপুট 10110 — 1-এর সংখ্যা জোড় কি না দেখো।",["শুরু: Even অবস্থায় আছি, এখনো 1 নেই।","1 পড়ি → Odd (১টি 1)।","0 পড়ি → Odd অপরিবর্তিত।","1 পড়ি → Even।","1 পড়ি → Odd।","0 পড়ি → Odd; শেষে Reject।"],"Compiler, lexical analysis, pattern matching, software verification এবং algorithm-এর সীমা বোঝায়।","Automata, computability ও complexity—তিনটির প্রশ্ন আলাদা করে মনে রাখো।","TOC মূলত কোন প্রশ্নগুলো নিয়ে কাজ করে?",["কেবল কম্পিউটার হার্ডওয়্যার","কী গণনা সম্ভব এবং কত resource লাগে","কেবল C programming"],1,"TOC গণনার মডেল, গণনাযোগ্যতা এবং resource বিশ্লেষণ করে।","dfa"),
L(0,"Set, Logic & Functions","সেট, লজিক ও ফাংশন","TOC-এর গণিতের বর্ণমালা। Set দিয়ে states ও symbols, function দিয়ে transitions লিখব।","A ∪ B, A ∩ B, A \\ B; f: A → B",[
"Set হলো ভিন্ন ভিন্ন উপাদানের সংগ্রহ। ∅ হলো empty set; {ε} সেটে একটি উপাদান আছে। দুটো এক নয়।",
"Union: অন্তত একটি সেটে আছে। Intersection: দুই সেটেই আছে। Difference A \\ B: A-তে আছে কিন্তু B-তে নেই। Cartesian product A×B-তে ordered pairs থাকে।",
"Function প্রতিটি domain-এর উপাদানকে ঠিক একটি output-এ ম্যাপ করে। Relation-এ একাধিক সম্পর্ক থাকতে পারে।",
"∀ মানে সকলের জন্য, ∃ মানে অন্তত একটি। Implication p→q মিথ্যা শুধু p সত্য ও q মিথ্যা হলে।"
],"A={0,1,2}, B={1,2,3}",["A ∪ B = {0,1,2,3}","A ∩ B = {1,2}","A \\ B = {0}","A×B-তে ৩×৩=৯টি ordered pair।"],"Transition function ও language operations পড়ার জন্য প্রয়োজন।","∅, ε এবং {ε} তিনটি আলাদা জিনিস।","A={a,b}, B={b,c}; A∩B কত?",["{a,c}","{a,b,c}","{b}"],2,"শুধু b দুই সেটেই আছে।"),
L(0,"Alphabet, String & Language","Alphabet, String ও Language","ভাষা বলতে TOC-এ string-এর একটি সেট বোঝায়; বাংলা বা ইংরেজি ভাষা হতেই হবে না।","Σ={0,1}; Σ*={ε,0,1,00,01,10,11,…}; L ⊆ Σ*",[
"Alphabet (Σ) হলো সসীম, সাধারণত nonempty symbol set। String হলো alphabet-এর symbols-এর সসীম ক্রম। |w| হলো string-এর দৈর্ঘ্য; |ε|=0।",
"Σ⁰={ε}; Σⁿ হলো দৈর্ঘ্য n-এর সব string। Σ*=∪ₙ≥₀ Σⁿ, আর Σ⁺=Σ* \\ {ε}।",
"Concatenation: x=01, y=10 হলে xy=0110। Reverse xᴿ=10। x²=0101।",
"Language-এর উদাহরণ L={w∈{0,1}* : w-এর শেষে 01 আছে}। এটি অসীম হলেও শর্ত দিয়ে সংজ্ঞায়িত।"
],"Σ={a,b}; দৈর্ঘ্য 0,1,2-এর strings তৈরি করি।",["দৈর্ঘ্য 0: ε","দৈর্ঘ্য 1: a, b","দৈর্ঘ্য 2: aa, ab, ba, bb","Σ* এ সব দৈর্ঘ্যের strings থাকে; মোট অসীম।"],"Input validation ও pattern specification করতে ভাষা সংজ্ঞায়িত করা হয়।","Σ* নিজে একটি language; alphabet হলো symbols-এর set।","Σ={0,1}; |Σ³| কত?",["3","6","8"],2,"প্রতিটি অবস্থানে ২টি সম্ভাবনা, তাই 2³=8।","strings"),
L(0,"Proof Techniques","প্রমাণের পদ্ধতি","TOC-তে শুধু কয়েকটি উদাহরণ মিললে theorem প্রমাণ হয় না। সব input-এর জন্য যুক্তি দিতে হয়।","Base case + Inductive hypothesis + Inductive step",[
"Direct proof: ধারণাগুলো থেকে সরাসরি ফলাফল বের করি। Contrapositive: P→Q প্রমাণ করতে ¬Q→¬P প্রমাণ করা যায়।",
"Contradiction: যে ফল প্রমাণ করতে চাই তার বিপরীত ধরে অসংগতি বের করি। Counterexample একটি universal claim ভুল প্রমাণে যথেষ্ট।",
"Induction: প্রথম মানে সত্য দেখাও, n=k-এ সত্য ধরে n=k+1-এ সত্য দেখাও।",
"Invariant: computation চলার প্রতিটি ধাপে বজায় থাকা সত্য। DFA correctness-এর জন্য খুব গুরুত্বপূর্ণ।"
],"Induction দিয়ে প্রমাণ: 1+2+…+n=n(n+1)/2।",["Base n=1: 1=1×2/2।","Hypothesis: n=k হলে sum=k(k+1)/2।","পরের term যোগ: k(k+1)/2 + (k+1)।","Simplify: (k+1)(k+2)/2। তাই সব n≥1-এর জন্য সত্য।"],"Automata correctness, pumping lemma ও undecidability proof বুঝতে।","Induction-এর hypothesis কখনো k+1-এর জন্য ধরে নেওয়া যাবে না।","কোন পদ্ধতিতে বিপরীতটি ধরে অসংগতি বের করা হয়?",["Contradiction","Enumeration","Union"],0,"Contradiction-এ বিপরীত অনুমান থেকে অসম্ভব ফল পাই।"),
L(1,"DFA — Deterministic Finite Automaton","DFA — নির্ধারিত সসীম অটোমাটা","DFA প্রতি symbol পড়ার পর ঠিক একটি next state-এ যায়। কোনো দ্বিধা নেই।","M=(Q, Σ, δ, q₀, F); δ: Q×Σ → Q",[
"Q=সসীম state set, Σ=input alphabet, δ=transition function, q₀=start state, F=accepting state set। State diagram-এ double circle final state নির্দেশ করে।",
"Machine শুরুতে q₀-তে থাকে। প্রতিটি input symbol একবার পড়বে। পুরো string শেষ হওয়ার পর current state ∈ F হলে Accept, নাহলে Reject।",
"Even 1 recognizer: Q={E,O}; q₀=E, F={E}; 0-তে একই state, 1-তে E↔O। Invariant: E মানে যত 1 পড়েছি তাদের সংখ্যা জোড়।",
"Transition অবশ্যই total: প্রতিটি state-এর জন্য alphabet-এর প্রতিটি symbol-এর next state নির্ধারিত থাকবে। প্রয়োজন হলে dead state যোগ করো।"
],"1011 input চালিয়ে দেখো; নিজের binary input-ও লিখতে পারো।",["E দিয়ে শুরু।","1 → O।","0 → O।","1 → E।","1 → O; Reject (শেষ state final নয়)।"],"Token detection, protocol state machine, sequence recognizer।","Diagram আঁকার আগে প্রতিটি state কী মনে রাখে তা এক বাক্যে বলো।","DFA-তে δ(q,a) কটি state দেয়?",["ঠিক একটি","যেকোনো সংখ্যক","শুধু final state"],0,"Deterministic machine-এ একটি current state ও symbol-এর জন্য একটি next state।","dfa"),
L(1,"DFA Construction","শর্ত থেকে DFA তৈরি","DFA বানানোর কৌশল হলো string-এর যতটুকু তথ্য ভবিষ্যৎ decision-এর জন্য দরকার ঠিক ততটুকু state-এ রাখা।","L={w∈{0,1}*: w ends with 01}",[
"প্রথমে language-এর শর্ত নির্ধারণ করো। এখানে পুরো string-এর শেষ দুইটি symbol 01 কি না মনে রাখা দরকার।",
"q₀: প্রয়োজনীয় suffix নেই; q₁: শেষ symbol 0; q₂: শেষে 01 আছে। q₂ final।",
"প্রতিটি state থেকে 0 এবং 1-এর transition লেখো। q₀: 0→q₁,1→q₀; q₁:0→q₁,1→q₂; q₂:0→q₁,1→q₀।",
"Prefix পড়ার পর সবচেয়ে বড় suffix যা target prefix-ও বটে সেটি state নির্দেশ করে—তাই এই construction সঠিক।"
],"Input 11001; শেষে 01 থাকলে Accept।",["q₀ —1→ q₀","q₀ —1→ q₀","q₀ —0→ q₁","q₁ —0→ q₁","q₁ —1→ q₂; Accept।"],"Keyword বা fixed pattern-এর শেষে মিল খোঁজা।","Starts with, ends with, contains শর্তগুলো এক নয়। Test ε, ছোট input, overlap দিয়ে।","শেষে 01 DFA-র final state কোনটি?",["কোনো suffix নেই","শেষে 0","শেষে 01"],2,"পড়া অংশের শেষ দুই symbol 01 হলে পুরো string তখন language-এ পড়ে।","suffix"),
L(1,"NFA — Nondeterministic Finite Automaton","NFA — অনির্ধারিত অটোমাটা","একই symbol-এর জন্য NFA-তে একাধিক বা শূন্য next state থাকতে পারে; অন্তত একটি accepting path থাকাই যথেষ্ট।","δ: Q×Σ → 2^Q",[
"NFA-তে input পড়ার সময় একটি state set অনুসরণ করি। বাস্তবে সব সম্ভাব্য path একসাথে ভাবা হয়; lucky guess-এর মতো।",
"L={w: w ends with 01}: q₀-তে 0,1 loop; 0-তে q₀ থেকে q₁-ও যাওয়া যায়, q₁ থেকে 1-এ q₂ final।",
"প্রথম 0-কে শেষের 01-এর শুরু ভাবতে পারে; ভুল অনুমান করা path মরে যায়। অন্য path চলতে থাকে।",
"শেষে active state set-এর অন্তত একটি F-এ থাকলে Accept। NFA আর DFA সমান ভাষা চিনতে পারে।"
],"10101 নিয়ে active set track করি।",["{q₀} শুরু।","1 → {q₀}","0 → {q₀,q₁}","1 → {q₀,q₂}","0 → {q₀,q₁}","1 → {q₀,q₂}; q₂ আছে, Accept।"],"Regex থেকে automata তৈরিতে NFA সহজ ও compact।","সব path accept করতে হয় না—একটি accepting path যথেষ্ট।","NFA-তে final active state-এর সংখ্যা ১, অন্য path reject—ফল?",["Accept","Reject","Undefined"],0,"অন্তত একটি সফল path থাকলেই NFA accept করে।","nfa"),
L(1,"ε-NFA & Epsilon Closure","ε-NFA এবং ε-closure","ε-transition input symbol না পড়েই state পরিবর্তনের সুযোগ দেয়।","ε-closure(S) = states reachable from S using zero or more ε edges",[
"Zero moves-ও valid, তাই state নিজেও তার ε-closure-এ থাকে। সব ε-chain অনুসরণ করতে হয়।",
"ধরো q₀ —ε→ q₁ —ε→ q₂ এবং q₂ —a→ q₃ (final)। ε-closure(q₀)={q₀,q₁,q₂}।",
"Input a পড়ার ঠিক আগে closure নিই; তারপর a-transition নিই; এরপর নতুন set-এর closure নিই।",
"Empty string accepted যদি start closure-এ final state থাকে। ε কোনো input alphabet symbol নয়।"
],"Input a-তে q₃-তে পৌঁছানো।",["শুরু {q₀}।","ε-edge → q₁ যোগ।","ε-edge → q₂ যোগ; closure={q₀,q₁,q₂}।","a পড়লে {q₃}।","q₃ final, Accept।"],"Thompson construction-এ regex alternatives ও repetition সংযোগ করতে।","ε-closure মানে শুধু একটি edge নয়, reachable সব state।","q₀→ε q₁→ε q₂ হলে closure(q₀) কী?",["{q₁}","{q₀,q₁,q₂}","{q₂}"],1,"নিজ state এবং সব ε-তে reachable state থাকে।"),
L(1,"NFA to DFA — Subset Construction","NFA থেকে DFA","DFA-এর একটি state দিয়ে NFA-এর সম্ভাব্য active state-এর পুরো set প্রতিনিধিত্ব করা হয়।","δᴰ(S,a)= ⋃ₚ∈S δᴺ(p,a)",[
"Start state হলো {q₀}; ε-NFA হলে ε-closure({q₀})। নতুন subset পাওয়ার সঙ্গে সঙ্গে আলাদা DFA state বানাও।",
"প্রতিটি subset S ও input a-এর জন্য NFA transitions union করো (ε থাকলে শেষে closure নাও)।",
"যে subset-এর মধ্যে NFA-এর কোনো final state আছে, সেটি DFA final। Empty set থাকলে dead state।",
"n states-এর NFA থেকে সর্বোচ্চ 2ⁿ subset হতে পারে, কিন্তু reachable subset-ই আঁকতে হবে।"
],"শেষে 01 NFA-র reachable subset: A={q₀}, B={q₀,q₁}, C={q₀,q₂}।",["A: 0→B, 1→A।","B: 0→B, 1→C।","C: 0→B, 1→A।","C-তে q₂ final থাকায় C final। DFA সম্পন্ন।"],"NFA-based pattern কে deterministic matcher-এ রূপান্তর।","সব 2ⁿ combination আঁকার দরকার নেই; শুধু reachable।","4 state NFA থেকে DFA-তে সর্বোচ্চ কত subset states?",["4","8","16"],2,"প্রতিটি state subset-এ থাকতে বা না থাকতে পারে: 2⁴।"),
L(1,"DFA Minimization","DFA মিনিমাইজেশন","একই ভবিষ্যৎ আচরণ করে এমন states একত্র করে সবচেয়ে ছোট equivalent DFA বানানো হয়।","p ≡ q ⇔ ∀w: δ*(p,w)∈F ↔ δ*(q,w)∈F",[
"আগে unreachable states সরাও। Initial partition: F ও Q\\F। Final এবং nonfinal কখনো equivalent নয়।",
"প্রতিটি partition-এর states-এর transition destinations কোন partition-এ তা দেখো। আলাদা signature হলে split করো।",
"আর split না হলে প্রতিটি block একটি minimized state। Start block-এ পুরোনো start, final block-এ পুরোনো final।",
"Table filling পদ্ধতিতেও final/nonfinal জোড়া mark করে, marked pair-এ পৌঁছানো pair iteratively mark করা হয়।"
],"A,C nonfinal; B final। 0-তে A,C→C; 1-তে A,C→B; B-তে 0→C,1→B।",["Initial: {A,C} | {B}।","A ও C-এর 0 transition একই block, 1 transition final block।","আর split নেই → {A,C} merge।","দুই state-এর equivalent DFA: X={A,C}, Y={B}।"],"সর্বনিম্ন memory-র lexical analyzer, pattern scanner।","Unreachable state সরানো ও distinguishable states split করা দুইটি ধাপ।","একটি final ও nonfinal state কি merge করা যায়?",["হ্যাঁ","না","শুধু 0 alphabet হলে"],1,"ε input দিয়েই তাদের আলাদা করা যায়।"),
L(1,"Moore & Mealy Machines","Moore ও Mealy মেশিন","Acceptor শুধু Accept/Reject দেয়; finite-state transducer input থেকে output sequence তৈরি করে।","Moore: λ:Q→Δ; Mealy: λ:Q×Σ→Δ",[
"Moore machine-এ output state-এর সাথে যুক্ত। State পরিবর্তন হলে output বদলাতে পারে। Initial state-এর output-ও পাওয়া যায়।",
"Mealy machine-এ output transition-এর সাথে যুক্ত—current state ও input-এর ওপর নির্ভর করে।",
"উদাহরণ: binary sequence 1 পড়লে parity output করতে চাই। Moore-তে E output 0, O output 1। Mealy-তে প্রতিটি transition-এর output হলো next parity।",
"Moore→Mealy রূপান্তরে transition-এ destination output বসানো যায় (initial output আলাদাভাবে বিবেচনা করতে হয়)।"
],"Input 101, parity detector।",["Moore শুরু E, output 0।","1 → O, output 1।","0 → O, output 1।","1 → E, output 0; Moore output 0110, Mealy output 110।"],"Digital circuits, traffic signals, sequential controllers।","Mealy diagram-এ edge label input/output; Moore-তে state/output।","Mealy output কিসের ওপর নির্ভর করে?",["শুধু state","state ও input","শুধু final state"],1,"Mealy-এর λ(current state,input) output দেয়।"),
L(2,"Regular Expressions","রেগুলার এক্সপ্রেশন","Regular expression হলো regular language-এর সংক্ষিপ্ত বর্ণনা।","r ::= ∅ | ε | a | (r+s) | rs | r* ",[
"Union (+ বা |): r অথবা s; concatenation rs: আগে r পরে s; Kleene star r*: ০ বা তার বেশি repetition।",
"Operator precedence: star আগে, concatenation পরে, union শেষে। Parentheses দিয়ে grouping। r⁺=rr*।",
"(0+1)*01 মানে বাইনারি যেকোনো prefix, শেষে 01। 0*1* মানে আগে কিছু 0, পরে কিছু 1।",
"TOC-এর classical regex ও programming regex এক নয়; backreference-এর মতো extended features nonregular language-ও চিনতে পারে।"
],"নিজে input দাও; (0+1)*01, 0*1* অথবা (01)* পরীক্ষা করো।",["01 = ঠিক 0 এরপর 1।","(0+1) = একটি 0 অথবা 1।","(0+1)* = যেকোনো binary string এমনকি ε।","Concatenate 01 → শেষ 01 থাকা সব binary strings।"],"Text search, tokenizing, identifier ও simple input validation।","ε∈L(r*) সর্বদা, এমনকি r=∅।","(ab)* কোনটি গ্রহণ করে?",["aba","abab","aabb"],1,"ab block দুবার concatenate হয়েছে।","regex"),
L(2,"Regex to NFA — Thompson","Regex থেকে NFA","ছোট regex-এর automata বানিয়ে union, concatenation এবং star-এর construction দিয়ে বড় regex বানানো যায়।","L(N(r)) = L(r)",[
"প্রতিটি symbol a-এর fragment: start —a→ final। ε ও ∅-এর fragment-এ যথাক্রমে ε edge ও কোনো connecting edge নেই।",
"Union r+s: নতুন start থেকে ε-তে দুই fragment start, তাদের final থেকে ε-তে নতুন final।",
"Concatenation rs: r-এর final থেকে s-এর start-এ ε link।",
"Star r*: নতুন start ও final; empty path, r-এ প্রবেশ, r শেষে পুনরায় শুরু এবং exit—সব ε edges দিয়ে।"
],"Regex (a+b)* নিয়ে construction-এর ধারণা।",["a ও b-এর পৃথক দুই state fragment বানাও।","Union-এর নতুন start ও final; ε দিয়ে alternatives জোড়া দাও।","নতুন star start থেকে union start এবং star final-এ ε।","Union final থেকে union start ও star final-এ ε; repetition ও empty string দুটোই সম্ভব।"],"Compiler lexical matcher বা regex engine নির্মাণ।","Thompson construction-এ ε edges মুছে ফেলার দরকার নেই; পরে subset construction।","r* fragment-এ empty path কেন?",["Zero repetitions গ্রহণ করতে","সব state final করতে","NFA কে infinite করতে"],0,"Kleene star ০ বার r নিলেও ε গ্রহণ করে।"),
L(2,"DFA to Regex — State Elimination & Arden","DFA থেকে Regex","Automaton-এর state বাদ দিয়ে বা language equation সমাধান করে equivalent regex পাওয়া যায়।","rᵢⱼ ← rᵢⱼ + rᵢₖ(rₖₖ)*rₖⱼ",[
"GNFA-তে edges regex label পায়। একটি নতুন start ও final বানিয়ে ε দিয়ে সংযুক্ত করো; parallel labels union করো।",
"State k বাদ দিলে i→k→j-এর path এবং k-এর loop-এর repetition direct i→j regex-এ যোগ হয়।",
"শুধু নতুন start/final থাকলে edge label-ই সম্পূর্ণ regex।",
"Arden's theorem: X=AX+B হলে X=A*B একটি solution; ε∉L(A) হলে unique। Equation X=XA+B হলে solution BA*।"
],"q₀-তে 0 loop, 1 দিয়ে q₁ final, q₁-তে 1 loop। অন্য transitions reject/dead।",["q₀ থেকে বের হতে আগে 0 যতবার: 0*।","q₀→q₁: 1।","q₁-এর loop: 1*।","একত্রে regex 0*11* = 0*1⁺।"],"State diagram থেকে textual pattern বের করতে।","Arden-এর equation-এ coefficient কোন পাশে আছে খেয়াল করো।","X=aX+b solution কোনটি?",["ba*","a*b","(ab)*"],1,"বাম পাশে a prefix বারবার বসে, শেষে b।"),
L(2,"Closure Properties of Regular Languages","Regular language-এর closure","একটি operation প্রয়োগের পরও language একই class-এ থাকলে class ওই operation-এর জন্য closed।","Regular: ∪, ∩, complement, difference, concat, *, reverse",[
"Union/intersection-এর DFA product states (p,q)। একই input-এ উভয় machine এক ধাপ চলে। Union-এর final হলো p final OR q final; intersection-এ AND।",
"Complement: complete DFA-এর final/nonfinal উল্টাও। Difference A\\B=A∩complement(B)।",
"Concatenation ও star-এর জন্য ε-NFA construction। Reversal-এ edges reverse, final states থেকে নতুন ε-start; original start final।",
"Closure দিয়ে nonregular প্রমাণও করা যায়: regular language-এর সঙ্গে intersection করে known nonregular ভাষা পেলে contradiction।"
],"L₁: even 1 count; L₂: ends in 1; intersection চাই।",["L₁-এ parity: E/O; L₂-তে শেষ symbol 1 নয়/হ্যাঁ।","Product-এ 2×2=4 possible states।","Final condition E AND last=1।","101 → দুইটি 1 ও শেষে 1 → Accept।"],"একাধিক validation condition combine করতে।","Complement করার আগে DFA complete কিনা নিশ্চিত হও।","Intersection-এর product final condition কোনটি?",["OR","AND","XOR"],1,"দুই language-এই string থাকতে হবে।"),
L(2,"Pumping Lemma for Regular Languages","Regular pumping lemma","Regular language-এর দীর্ঘ string-এর একটি nonempty অংশ বারবার repeat বা বাদ দিলেও language-এ থাকতে হবে।","∃p ∀w∈L, |w|≥p: ∃x,y,z, w=xyz, |xy|≤p, |y|>0, ∀i≥0, xyⁱz∈L",[
"p হলো pumping length। DFA-তে p বা কম states থাকলে প্রথম p symbols পড়তে গিয়ে state repeat হবে—সেই loop হলো y।",
"Nonregular প্রমাণে ধরে নাও L regular, lemma থেকে p পাও। এমন w বেছে নাও যাতে যেকোনো legal decomposition ব্যর্থ হয়।",
"L={0ⁿ1ⁿ:n≥0}: w=0ᵖ1ᵖ। |xy|≤p এবং |y|>0 হওয়ায় y শুধু 0-র nonempty string।",
"i=0 নিলে কিছু 0 কমে যায় কিন্তু 1 একই; resulting string L-এ নেই। Contradiction। Pumping property regularity-এর যথেষ্ট শর্ত নয়।"
],"p=4 হলে 00001111; y length 2 ধরে live pumping।",["w = 00001111।","x=0, y=00, z=01111 (legal split)।","i=0 → 001111: 0 কম, 1 চারটি।","i=2 → 0000001111: 0 বেশি।","সব legal split-এ i=0 0 কমাবে; তাই L nonregular।"],"Finite memory দিয়ে অবারিত counting সম্ভব নয়, তা formal proof করতে।","নিজে সুবিধামতো y নির্বাচন করলেই proof হয় না; সকল valid split-এ contradiction দেখাতে হবে।","Regular pumping lemma-তে y-এর length?",["0 হতে পারে","অবশ্যই >0","অবশ্যই p"],1,"Loop অন্তত একটি symbol consume করে।","pump"),
L(2,"Myhill–Nerode Theorem","Myhill–Nerode theorem","কোন দুটি string ভবিষ্যতের কোন suffix-এ একই acceptance দেবে—এই equivalence থেকে DFA states-এর প্রকৃত সংখ্যা জানা যায়।","x ≡ᴸ y ⇔ ∀z∈Σ*, xz∈L ↔ yz∈L",[
"Equivalent prefixes-এর ভবিষ্যৎ আচরণ একই, তাই এক state-এ রাখা যায়। Distinguishable হলে একটি suffix z আছে যা একটিকে accept অন্যটিকে reject করায়।",
"Theorem: L regular iff ≡ᴸ-এর equivalence class সংখ্যা finite। সংখ্যা minimal DFA-এর states-এর সমান।",
"Even 1 language-এ prefixes দুই class: even count ও odd count। z=ε তাদের আলাদা করে।",
"L=0ⁿ1ⁿ-এ 0ⁱ এবং 0ʲ (i≠j) আলাদা: suffix=1ⁱ নিলে 0ⁱ1ⁱ∈L কিন্তু 0ʲ1ⁱ∉L। অসীম class, nonregular।"
],"Prefixes 00 ও 000 compare করি L=0ⁿ1ⁿ-এ।",["x=00, y=000।","z=11 বেছে নাও।","xz=0011 ∈ L।","yz=00011 ∉ L; distinguishable।"],"Minimal DFA-এর state lower bound ও nonregular proof।","Distinguishing suffix একই হতে হবে দুই prefix-এর জন্য।","Myhill–Nerode-এ finite equivalence classes বোঝায়?",["Regular","শুধু CFL","Undecidable"],0,"Finite class-এর প্রতিটি একটি DFA state হতে পারে।"),
L(3,"Grammar & Chomsky Hierarchy","গ্রামার এবং Chomsky hierarchy","Grammar নিয়ম দিয়ে string বানায়; automaton string input হিসেবে নিয়ে চেনে।","G=(V, Σ, P, S)",[
"V=variables/nonterminals, Σ=terminals, P=production rules, S=start symbol। Derivation হলো rule প্রয়োগ করে S থেকে terminal string বানানো।",
"Type 3 Regular grammar ↔ FA; Type 2 Context-free grammar ↔ PDA; Type 1 Context-sensitive grammar ↔ linear bounded automata; Type 0 unrestricted grammar ↔ recognizable languages / TM।",
"Classes-এর containment: Regular ⊊ CFL ⊊ CSL ⊊ Recognizable (standard definitions, ε convention)। Decidable হলো অতিরিক্ত language class; Chomsky grammar-এর আলাদা type নয়।",
"একই language-এর একাধিক grammar থাকতে পারে। Grammar generate করে, machine recognize করে।"
],"S→aS | b নিয়ম দিয়ে aab বানাই।",["S","aS (S→aS)","aaS (আবার S→aS)","aab (S→b); সব terminal।"],"Programming language syntax, parsers, language classification।","Terminal ও nonterminal আলাদা; ε terminal নয়।","Type 2 grammar কোন machine-এর সমতুল্য?",["FA","PDA","Linear bounded automaton"],1,"Context-free languages ঠিক nondeterministic PDA দিয়ে চেনা যায়।","hierarchy"),
L(3,"Context-Free Grammar (CFG)","Context-Free Grammar","CFG-তে production-এর বাম পাশে ঠিক একটি nonterminal থাকে, ডান পাশে যেকোনো terminal/nonterminal string।","A → α, A∈V, α∈(V∪Σ)*",[
"S→aSb | ε grammar প্রতিবার একটি a সামনে, একটি b পেছনে যোগ করে। তাই L={aⁿbⁿ:n≥0}।",
"Derivation ⇒ একটি rule প্রয়োগ, ⇒* শূন্য বা বেশি rule প্রয়োগ। সব nonterminal শেষ হলে terminal string।",
"Leftmost derivation-এ সবচেয়ে বাম nonterminal আগে বদলাই; rightmost-এ ডানটি।",
"CFG nested patterns প্রকাশ করতে পারে, যা FA সাধারণভাবে পারে না। তবে সব CFG language regular নয়।"
],"aaabbb-এর derivation দেখো।",["S","aSb","aaSbb","aaaSbbb","aaabbb (S→ε)"],"Arithmetic expressions, nested parentheses, programming language grammars।","aⁿbⁿ-এ a ও b সমান হলেও order a তারপর b হতে হবে।","S→aSb|ε কোন string বানাতে পারে?",["abab","aabb","aaabb"],1,"প্রতিটি recursive rule জোড়ায় a,b যোগ করে।","grammar"),
L(3,"Derivation & Parse Tree","Derivation ও parse tree","Derivation-এ production প্রয়োগের order দেখি; parse tree grammar structure দেখায়।","E → E + T | T; T → id",[
"Root হলো start symbol; internal nodes nonterminal; children production-এর RHS। Leaf বাম থেকে ডানে পড়লে generated string।",
"Leftmost ও rightmost derivation-এর প্রয়োগ order আলাদা হতে পারে, কিন্তু একই parse tree দিতে পারে।",
"Arithmetic example: E⇒E+T⇒T+T⇒id+T⇒id+id।",
"Compiler parse tree থেকে abstract syntax tree (AST) বানাতে পারে; AST-তে প্রয়োজনীয় operation ও operands থাকে।"
],"id+id-এর parse tree expand করো।",["E root।","E→E+T: তিন children E,+,T।","বাম E→T।","দুই T→id।","Leaves: id + id।"],"Compiler parser ও interpreter expressions বুঝতে।","Parse tree-এর leaves-এর order string-এর order।","Leftmost derivation-এ কোন variable আগে expand?",["ডানদিকের","বামদিকের","শেষ terminal"],1,"Leftmost nonterminal প্রতিবার rewrite হয়।","tree"),
L(3,"Ambiguous Grammar","Ambiguous grammar","কোনো একটি terminal string-এর জন্য দুই বা তার বেশি distinct parse tree থাকলে grammar ambiguous।","E → E+E | E*E | id",[
"String id+id*id-কে (id+id)*id বা id+(id*id) হিসেবে parse করা যায়। এতে অর্থ বদলে যায়।",
"একটি grammar ambiguous প্রমাণে একটি string ও দুই distinct parse tree / leftmost derivations দেখালেই যথেষ্ট।",
"Precedence enforce করতে E→E+T|T; T→T*F|F; F→(E)|id দিয়ে স্তর আলাদা করা যায়।",
"Inherently ambiguous language-এর প্রতিটি CFG ambiguous। সব ambiguous grammar সহজে unambiguous করা যায় না।"
],"2+3*4 দুই parse-এর ফল।",["Parse A: (2+3)*4।","5*4=20।","Parse B: 2+(3*4)।","2+12=14।","Precedence-ভিত্তিক grammar দ্বিতীয় parse বেছে নেয়।"],"Programming language parser-এ precedence এবং associativity ঠিক রাখতে।","Ambiguity হলো parse tree-এর ভিন্নতা; শুধুমাত্র derivation order ভিন্ন হলে যথেষ্ট নয়।","একটি ambiguous grammar প্রমাণ করতে কী যথেষ্ট?",["এক string-এর দুই parse tree","দুই আলাদা string","দুই terminal"],0,"একই string-এর দুটি structure থাকাই ambiguity।"),
L(3,"CFG Simplification","CFG simplification","অপ্রয়োজনীয় productions সরিয়ে equivalent grammar-কে normal form-এর জন্য প্রস্তুত করি।","Useless, ε-production, unit production elimination",[
"Generating variables terminal string উৎপন্ন করতে পারে; reachable variables start থেকে পাওয়া যায়। দুটো property না থাকলে useless।",
"Nullable A মানে A⇒*ε। A থাকা RHS-এ nullable occurrence বাদ দেওয়ার সব বৈধ combination যোগ করে ε-rules সরাই; প্রয়োজনে নতুন start থেকে ε রাখি।",
"Unit production A→B হলে unit-chain reachable B-এর non-unit rules A-তে কপি করি, তারপর unit rules সরাই।",
"Normal form করার আগে new start symbol, ε elimination, unit elimination ও useless elimination করা প্রচলিত।"
],"S→AB | C, A→a|ε, B→b, C→b।",["A nullable। S→AB থেকে S→B যোগ করি।","A→ε বাদ, রাখি A→a।","S→B ও S→C unit; উভয়ের non-unit b যোগ।","S→AB | b, A→a, B→b। C অপ্রয়োজনীয়।"],"Parser grammar ছোট ও standardized করতে।","ε language-এ থাকলে start ε সংরক্ষণ করতে হবে।","A→B কোন production?",["Unit","Terminal","CNF binary"],0,"এক nonterminal থেকে এক nonterminal।"),
L(3,"Chomsky Normal Form (CNF) & GNF","CNF ও GNF","Normalized grammar parsing algorithm ও theorem প্রমাণে সুবিধাজনক।","CNF: A→BC | a (optionally S₀→ε); GNF: A→aα",[
"CNF-তে এক rule-এ হয় দুই variable, নয় একটি terminal। Start ε exception থাকলে start RHS-এ থাকবে না।",
"প্রথমে ε, unit, useless rules পরিষ্কার। RHS-এর mixed terminals-এর জন্য নতুন variable (Aₐ→a) বানাও।",
"দৈর্ঘ্য >2-এর variable RHS binary chain-এ ভাঙো।",
"GNF (Greibach normal form)-এ প্রতিটি non-ε production terminal দিয়ে শুরু হয়, পরে zero বা বেশি nonterminals। GNF-এ প্রতি step একটি terminal উৎপন্ন হয়।"
],"S→aBC কে CNF করো।",["T→a বানাও।","S→TBC (এখন সব variable)।","X→BC বানাও।","S→TX; T→a; X→BC (B,C-এর rules-ও CNF হওয়া চাই)।"],"CYK parsing, CFL proof ও grammar normalization।","CNF বলতে Chomsky Normal Form; conjunctive normal form নয়।","CNF-এ কোন production সাধারণত বৈধ?",["A→aB","A→BC","A→BCD"],1,"দুই nonterminal CNF-র অনুমোদিত RHS।"),
L(3,"CYK Algorithm","CYK membership algorithm","CNF grammar দিয়ে কোনো string তৈরি করা যায় কি না dynamic programming-এ বের করা যায়।","V[i,j] = variables deriving substring wᵢ…wⱼ",[
"Length 1 cell-এ terminal উৎপন্ন করে এমন variables রাখো। Length 2 থেকে n পর্যন্ত সব interval পূরণ করো।",
"প্রতিটি split k-তে বাম cell-এ B, ডান cell-এ C থাকলে A→BC থেকে A যোগ করো।",
"শেষ full-string cell-এ S থাকলে Accept; না থাকলে Reject। Empty input আলাদাভাবে পরীক্ষা করো।",
"Fixed grammar-এর জন্য standard CYK time O(n³), space O(n²)।"
],"Grammar S→AB; A→a; B→b। Input ab।",["Cell [1,1] ‘a’ → {A}।","Cell [2,2] ‘b’ → {B}।","Split [1,2] = [1,1] + [2,2]।","S→AB আছে, তাই [1,2]={S}; Accept।"],"General CFG membership এবং parsing।","Grammar আগে CNF-এ আনতে হয়।","CYK final cell-এ S নেই মানে?",["Accept","Reject","Always ambiguous"],1,"পুরো string S থেকে derive করা যায় না।"),
L(3,"CFL Closure & Pumping Lemma","CFL closure ও pumping lemma","Context-free language union, concatenation, star-এ closed; arbitrary intersection ও complement-এ closed নয়।","∃p≥1, ∀w∈L with |w|≥p, ∃u,v,x,y,z: w=uvxyz; |vxy|≤p, |vy|>0; ∀i≥0 uvⁱxyⁱz∈L",[
"CFL ∩ regular সবসময় CFL; PDA ও DFA product দিয়ে প্রমাণ করা যায়। CFL ∩ CFL সাধারণত CFL নয়।",
"Intersection counterexample: {aⁱbⁱcʲ} এবং {aʲbⁱcⁱ} CFL, intersection {aⁿbⁿcⁿ} CFL নয়। Complement-এ closure থাকলে union ও De Morgan দিয়ে intersection closure হতো।",
"Pumping lemma: L CFL হলে দীর্ঘ word-এ দুটি অংশ v,y একসাথে pump করা যায়; parse tree-তে variable repeat হওয়ার ফল।",
"L={aⁿbⁿcⁿ}: w=aᵖbᵖcᵖ। |vxy|≤p হওয়ায় v,y একসাথে সর্বোচ্চ দুই adjacent block ছুঁতে পারে। i=0 করলে অন্তত একটি count কমে, অন্য একটি অপরিবর্তিত; L থেকে বের হয়।"
],"p=3, aaabbbccc; pump window একটি বা দুই block জুড়ে।",["w=aaabbbccc।","|vxy|≤3, তাই a ও c উভয় block ছোঁয়া অসম্ভব।","|vy|>0 → অন্তত একটি symbol বাদ যাবে।","i=0 → অন্তত একটি count কম, অন্য block-এর count 3।","Equal count ভেঙে যায়; language CFL নয়।"],"CFG/PDA দিয়ে কোন language চেনা সম্ভব নয় তা প্রমাণ।","Regular pumping lemma-তে একটি অংশ y; CFL-এ v ও y দুটি অংশ pump হয়।","CFL কোন operation-এ অবশ্যই closed?",["Intersection with regular","Arbitrary intersection","Complement"],0,"PDA-এর stack এবং DFA state একসাথে track করা যায়।"),
L(4,"Stack & Pushdown Automaton (PDA)","Stack এবং PDA","PDA হলো finite automaton-এর সাথে LIFO stack; nested ও matching pattern ধরতে পারে।","M=(Q,Σ,Γ,δ,q₀,Z₀,F); δ:Q×(Σ∪{ε})×Γ→finite subsets of Q×Γ*",[
"Γ stack alphabet; Z₀ initial stack symbol। Stack top-ই সরাসরি দেখা যায়। Push যোগ করে, pop top সরায়।",
"Transition input symbol অথবা ε, current state, stack top দেখে next state ও stack replacement নির্ধারণ করে।",
"aⁿbⁿ-এর জন্য a phase-এ প্রতি a-তে A push, b phase-এ প্রতি b-তে A pop। b শুরু হলে আর a চলবে না।",
"Acceptance final state (input শেষ) বা empty stack—NPDA-তে দুটো acceptance mode সমতুল্য।"
],"Input aaabbb; তিনটি a push, তিনটি b pop।",["Start: stack Z₀।","a → AZ₀।","a → AAZ₀।","a → AAAZ₀।","b → AAZ₀; b→AZ₀; b→Z₀।","Input শেষ ও stack bottom; Accept।"],"Balanced brackets, nested syntax, recursion model।","PDA-তে input consume না করেও ε transition সম্ভব।","Stack-এর নীতি কী?",["FIFO","LIFO","Random access"],1,"শেষে push করা item আগে pop হয়।","pda"),
L(4,"PDA Construction & Acceptance","PDA ডিজাইন ও acceptance","Stack কী প্রয়োজনীয় তথ্য মনে রাখে, কোন phase-এ push/pop হবে—এগুলো নির্ধারণ করেই PDA তৈরি করো।","L={w∈{(,)}*: w is balanced}",[
"Balanced parentheses-এর জন্য '(' এ stack-এ ( push; ')' এ top ( হলে pop; না থাকলে reject।",
"Input শেষ হলে সব opening-এর matching closing থাকতে হবে; stack bottom এলে final state।",
"একাধিক bracket type-এর জন্য top-এর একই type pop করতে হবে। ভুল nesting যেমন ([)] reject।",
"DPDA-তে প্রতিটি configuration-এ সর্বাধিক একটি enabled move; একই state/top-এ consuming move থাকলে conflicting ε move নয়। NPDA বেশি শক্তিশালী।"
],"Input (()()) পরীক্ষা করো।",["( → push (।","( → push (; stack depth 2।",") → pop; depth 1।","( → push; depth 2।",") → pop, ) → pop; depth 0।","সব input consumed; Accept।"],"Source code bracket validation, XML-like nested structure।","Stack empty হলেও input অবশিষ্ট থাকলে এখনই accept নয়।","Input ())-তে কী হবে?",["Accept","Reject","ε"],1,"তৃতীয় symbol )-এর matching opening নেই।","brackets"),
L(4,"CFG ↔ PDA Equivalence","CFG ও PDA রূপান্তর","প্রতিটি CFG-এর জন্য equivalent NPDA এবং প্রতিটি NPDA-এর জন্য equivalent CFG আছে।","L(CFG)=L(NPDA)",[
"CFG→PDA: Stack-এ start symbol S রাখি। Top nonterminal A হলে ε transition-এ grammar-এর কোনো RHS দিয়ে A replace করি।",
"Top terminal a হলে next input a match করে consume এবং pop করি। Input ও stack empty হলে accept।",
"PDA→CFG: variable [pAq] এমন strings denote করে যেগুলো state p-তে top A দিয়ে শুরু করে q-তে ওই A সরিয়ে দেয় (নিচের stack অক্ষত)। Transition অনুযায়ী productions বানানো হয়।",
"NPDA alternatives ব্যবহার করে derivation guess করে; DPDA দিয়ে সব CFL চেনা যায় না।"
],"S→aSb|ε-এর জন্য input aabb।",["Stack S → aSb।","Input a match, stack Sb।","S expand → aSbb; a match।","S→ε; stack bb।","দুই b match এবং pop; input/stack empty। Accept।"],"Grammar specification থেকে recognizer তৈরির ভিত্তি।","CFG expansion-এ nonterminal top হলে input না পড়েই rule প্রয়োগ হয়।","CFG→PDA-তে variable top হলে কী করা হয়?",["সবসময় pop ও reject","ε-move এ RHS দিয়ে replace","Input reverse"],1,"Grammar rule-এর RHS stack-এ বসিয়ে derivation simulate করে।","grammar"),
L(4,"DPDA vs NPDA & DCFL","DPDA vs NPDA","Finite automata-তে nondeterminism শক্তি বাড়ায় না; PDA-তে বাড়ায়।","Regular ⊊ DCFL ⊊ CFL",[
"DPDA input ও stack top দেখে deterministic move করে। NPDA-তে সম্ভাব্য বহু move থাকে।",
"aⁿbⁿ deterministic: প্রথম b পড়লেই push phase থেকে pop phase-এ যেতে পারি।",
"Marked palindrome wcwᴿ deterministic: c midpoint marker। Unmarked even palindrome wwᴿ অন্তত দুটি symbol-এর alphabet-এ midpoint অনুমানের প্রয়োজন; এটি CFL হলেও DCFL নয়।",
"DCFL complement-এ closed (standard endmarker/halting conventions), কিন্তু arbitrary union/intersection-এ নয়।"
],"w=ab হলে marked palindrome abcba।",["a push।","b push।","c → midpoint; pop mode।","b matches top b → pop।","a matches a → pop; Accept।"],"Deterministic parsers ও predictable language syntax।","NPDA ও DPDA-র equivalence দাবি করো না।","NPDA কি DPDA-এর চেয়ে strictly powerful?",["হ্যাঁ","না","শুধু ε input-এর জন্য"],0,"কিছু CFL deterministic PDA দিয়ে চেনা যায় না।"),
L(5,"Turing Machine (TM)","Turing Machine","TM একটি tape-এ পড়তে, লিখতে এবং বাম/ডানে যেতে পারে; এটি general algorithm-এর mathematical model।","M=(Q,Σ,Γ,δ,q₀,q_accept,q_reject); δ: (Q\\halt)×Γ→Q×Γ×{L,R}",[
"Tape alphabet Γ-তে input alphabet Σ ও blank B থাকে। Tape unbounded; শুরুতে input থাকে, বাকি blank।",
"Head যে cell-এ আছে তা পড়ে, transition অনুযায়ী নতুন symbol লেখে, L/R move করে এবং state বদলায়।",
"q_accept বা q_reject-এ থামলে ফল জানা যায়; অন্যথায় machine অনন্তকাল চলতে পারে।",
"Configuration-এ current state, tape contents ও head position থাকে। Recognizer accept করতে থামবে; nonmember reject বা loop করতে পারে।"
],"Unary increment: tape 111 → 1111।",["q_scan-এ head প্রথম 1-এ।","1 পেলে 1 রাখো, R move।","সব 1 অতিক্রম করে blank B-তে পৌঁছাও।","B-তে 1 লেখো, R move, q_accept।","Tape 1111; halt।"],"Algorithms, program semantics, computation-এর universal model।","DFA tape modify করতে পারে না; TM read-write ও দ্বিমুখী move করতে পারে।","TM-এর head কী করতে পারে?",["শুধু ডানে","লেখা এবং L/R move","শুধু stack pop"],1,"TM read, write এবং দুই দিকে চলতে পারে।","tm"),
L(5,"TM Construction — aⁿbⁿ","TM দিয়ে aⁿbⁿ চিনতে","Tape marking দিয়ে input-এর matching symbols একে একে খুঁজে verify করতে পারি।","L={aⁿbⁿ:n≥0}",[
"প্রথম unmarked a-কে X করো; ডানে গিয়ে প্রথম unmarked b-কে Y করো; না পেলে reject।",
"বামে শুরুতে ফেরো। আবার unmarked a খুঁজে একই কাজ করো।",
"যখন আর a বাকি নেই, শুধু Y আছে কিনা ও অন্য কোনো unmarked b নেই কিনা চেক করো। ভুল order-ও reject করতে হবে (আগে a* b* verify করা যায়)।",
"প্রতিটি round অন্তত একটি a mark করে; finite input-এ algorithm শেষ হবে। তাই এটি decider।"
],"Input aabb।",["aabb → Xabb (প্রথম a mark)।","Xabb → XaYb (প্রথম unmarked b mark)।","বামে ফিরে XaYb → XXYb।","পরের b mark → XXYY।","সব matched; Accept।"],"Tape দিয়ে language recognition এবং ইনপুট mutate করে computation।","Decider design-এ ভুল input-এর জন্যও halting যুক্তি দিতে হয়।","aabbb input-এ শেষ পর্যন্ত কী সমস্যা?",["একটি b unmatched","একটি a unmatched","সব matched"],0,"b-এর সংখ্যা a-এর চেয়ে বেশি।","mark"),
L(5,"TM Variants & Church–Turing Thesis","TM Variants ও Church–Turing thesis","Multiple tapes, nondeterministic TM, enumerator—সব general computability-তে standard TM-এর সমতুল্য।","Multi-tape TM ≡ single-tape TM (computability)",[
"Multi-tape TM প্রতিটি tape-এ আলাদা head রাখে; single tape-এ tracks ও head markers encode করে simulate করা যায়।",
"NTM-এর branching computation tree থাকে। Recognizer-এর ক্ষেত্রে fair breadth-first simulation কোনো finite accepting branch থাকলে খুঁজে পাবে।",
"Enumerator কোনো language-এর strings print করে; language Turing-recognizable iff কিছু enumerator তা enumerate করে।",
"Church–Turing thesis: effectively computable procedure-গুলো TM দিয়ে computable। এটি mathematical theorem নয়, intuitive effective computation-এর সাথে model-এর যুক্তি।"
],"Two-tape copy: tape1=101, tape2=blank।",["Tape1 প্রথম 1 পড়ো, tape2-তে 1 লেখো।","0 copy করো।","শেষ 1 copy করো।","Blank পেলে stop; tape2=101।"],"Complex algorithms-এর machine specification সহজ করতে।","Computability equivalence মানে সব model-এর running time সমান নয়।","Multi-tape TM কি standard TM-এর চেয়ে বেশি ভাষা decide করে?",["হ্যাঁ","না","শুধু binary input"],1,"Single-tape TM multi-tape computation simulate করতে পারে।"),
L(5,"Universal TM & Encodings","Universal Turing Machine","Universal TM অন্য একটি TM-এর encoded description এবং input নিয়ে তার computation simulate করে।","U(⟨M,w⟩) simulates M(w)",[
"Machine-এর states, alphabet, transition rules binary string-এ encode করা যায়। Encoding effective ও unambiguous হতে হবে।",
"U encoding পড়ে M-এর tape, head, state representation রাখে এবং transition খুঁজে step-by-step simulate করে।",
"Simulated M accept/reject করলে U একই ফল দেয়; M loop করলে U-ও loop করে।",
"Stored-program computer idea: program ও data উভয়ই representation হতে পারে। Universal simulation diagonal arguments-এর ভিত্তি।"
],"Description: unary increment TM; input 11।",["⟨M,11⟩ decode।","M-এর q_scan, tape=11, head=0 initialize।","1,1 অতিক্রম; blank পেলে 1 লেখে।","Simulated M accept; U simulation থামে, result 111।"],"Interpreters, virtual machines এবং general-purpose computation।","Universal recognizer সব computation execute করতে পারে, সবসময় halt করাতে পারে না।","M loop করলে universal simulator কী করে?",["সবসময় reject","loop করতে পারে/সঠিক simulation-এ loop করে","বাধ্যতামূলক accept"],1,"U M-এর behavior simulate করে।"),
L(6,"Decidable vs Recognizable","Decidable বনাম Recognizable","Decidable language-এর decider সব input-এ থামে। Recognizable language-এর recognizer member-কে accept করে, nonmember-এ loop করতে পারে।","Decidable ⊊ Turing-recognizable (RE)",[
"Decider: w∈L হলে accept, w∉L হলে reject; উভয় ক্ষেত্রে finite time।",
"Recognizer: w∈L হলে finite time accept; w∉L হলে reject বা infinite loop।",
"Co-recognizable মানে complement recognizable। L decidable iff L এবং complement L উভয়ই recognizable—দুই recognizer interleave করে চালিয়ে যেটি accept করে তার ফল নাও।",
"Regular ও CFL প্রত্যেকটি decidable, কারণ membership algorithms আছে।"
],"ধরো L এবং complement-এর দুই recognizer M₁,M₂ আছে।",["এক step M₁ চালাও।","এক step M₂ চালাও।","Alternating steps চালিয়ে যাও।","Input হয় L নয় complement-এ; একটি অবশ্যই accept করবে।","M₁ accept → accept; M₂ accept → reject।"],"Algorithm নিশ্চিতভাবে শেষ হয় কি না বিশ্লেষণে।","Recognizer nonmember-এ অবশ্যই loop করে এমন নয়; reject করতেও পারে।","Decider-এর আবশ্যক property কোনটি?",["সব input accept","সব input-এ halt","শুধু binary tape"],1,"সঠিক accept/reject দিয়ে প্রতিটি input-এ থামতে হয়।"),
L(6,"Diagonalization & Halting Problem","Diagonalization ও Halting Problem","একটি universal algorithm সব program-input pair-এর halting নির্ধারণ করতে পারে না।","HALT_TM={⟨M,w⟩: M halts on w}",[
"HALT recognizable: M(w) simulate করো; halt করলে accept। না halt করলে simulation-ও চলবে।",
"ধরে নাও H(M,w) always halts এবং বলে M(w) halt করে কিনা। D(P) বানাও: H(P,P)=yes হলে forever loop, no হলে halt।",
"এখন D(D) চালাও। H(D,D)=yes বললে D(D) loop করে; H=no বললে D(D) halt করে। দুই ক্ষেত্রেই H ভুল।",
"Contradiction → H decider অসম্ভব, HALT undecidable। এটি বাস্তব stop detection-এর সাধারণ limits, কিছু নির্দিষ্ট program-এর halting অবশ্যই প্রমাণযোগ্য।"
],"Hypothetical H-এর সিদ্ধান্ত উল্টে দেওয়া।",["Case 1: H(D,D)=halts।","D নিয়ম অনুযায়ী loop করে। H ভুল।","Case 2: H(D,D)=does not halt।","D নিয়ম অনুযায়ী halt করে। H আবার ভুল।"],"Program analysis, automatic bug detection-এর তাত্ত্বিক সীমা।","Undecidable মানে সব individual instance কঠিন নয়; সব instance-এ কাজ করা decider নেই।","HALT_TM কোনটি?",["Decidable","Recognizable but undecidable","Not recognizable"],1,"Simulation halting witness পায়; total halting checker নেই।","halt"),
L(6,"A_TM & Mapping Reduction","Acceptance problem ও reduction","Known undecidable problem-কে target problem-এ computable transform করে target undecidable প্রমাণ করি।","A ≤ₘ B iff ∃total computable f: x∈A ⇔ f(x)∈B",[
"A_TM={⟨M,w⟩: M accepts w} recognizable but undecidable। HALT_TM-এর মতো acceptance problem-এ reject-halt আর accept-halt আলাদা।",
"Reduction direction গুরুত্বপূর্ণ: A undecidable এবং A≤ₘB হলে B undecidable। B decidable ধরে f এরপর B-decider চালালে A decide হয়ে যাবে।",
"A_TM≤ₘHALT_TM: M,w থেকে N বানাই, N input ignore করে M(w) simulate করে। M accept করলে N halt, M reject করলে loop।",
"Mapping reduction-এর f নিজে halt করে; input-এর উত্তর আগে থেকেই জানতে হয় না। এটি নতুন instance তৈরি করে।"
],"A_TM instance ⟨M,w⟩ → HALT instance ⟨N,ε⟩।",["M,w-এর description নিয়ে N-এর code বানাও।","N: M(w) simulate; accept হলে halt; reject হলে loop।","M accepts w ⇔ N halts on ε।","HALT decider থাকলে A_TM decider পাওয়া যেত; contradiction।"],"Undecidability ও complexity proof-এর সবচেয়ে কার্যকর tool।","Target undecidable প্রমাণে direction known-hard → target।","A undecidable ও A≤ₘB হলে B?",["Decidable","Undecidable","Must be regular"],1,"B decider থেকে A decider বানানো গেলে contradiction।"),
L(6,"Rice's Theorem","Rice's theorem","TM-recognized language-এর যেকোনো nontrivial semantic property undecidable।","P nontrivial property of L(M) ⇒ {⟨M⟩ : L(M) has P} undecidable",[
"Semantic property machine-এর স্বীকৃত language-এর উপর নির্ভর করে; implementation কীভাবে লেখা হলো তার উপর নয়।",
"Nontrivial মানে কিছু recognizable language property satisfy করে, কিছু করে না।",
"যেমন L(M)=∅?, L(M) finite?, L(M) regular?, 101∈L(M)?—সব nontrivial language properties, তাই undecidable।",
"কেবল machine description-এর syntactic property (যেমন states সংখ্যা 5 কি না) Rice-এর আওতাভুক্ত নয় এবং অনেক সময় decidable।"
],"Property: L(M)=∅ কি না।",["কিছু TM সব input reject করে → language ∅।","কিছু TM অন্তত ε accept করে → language nonempty।","Property nontrivial।","এটি recognized language-এর ওপর নির্ভর করে।","Rice's theorem → undecidable।"],"General-purpose static analyzers সব semantic প্রশ্ন solve করতে পারে না।","Rice theorem runtime বা syntactic property-তে সরাসরি প্রযোজ্য নয়।","TM-এর states সংখ্যা 5 কি না—Rice theorem প্রযোজ্য?",["হ্যাঁ","না","শুধু ε থাকলে"],1,"এটি syntax/description-এর property, language-এর নয়।"),
L(6,"Post Correspondence Problem (PCP)","Post Correspondence Problem","Domino-তে দুটি string থাকে। একই sequence ব্যবহার করে উপরের concatenation ও নিচের concatenation সমান করা যায় কিনা—PCP।","∃nonempty i₁…iₖ: uᵢ₁…uᵢₖ=vᵢ₁…vᵢₖ",[
"একটি tile পুনরায় ব্যবহার করা যায়। একই indices এবং একই order দুই পাশে ব্যবহার করতে হবে।",
"PCP general case undecidable; কোনো universal decider নেই। তবে candidate index sequence যাচাই সহজ।",
"Recognizable: length 1,2,3,… অনুসারে সব index sequences enumerate করে equality পেলে accept।",
"Modified PCP-তে প্রথম tile নির্দিষ্ট। এটি TM computation encodings ও undecidability reduction শেখাতে ব্যবহৃত হয়।"
],"Tile 1=(a,ab), Tile 2=(ba,a)। Sequence 1,2।",["Tile 1: top=a; bottom=ab।","Tile 2 concatenate: top=aba; bottom=aba।","উভয় string সমান।","তাই এই PCP instance-এর solution আছে।"],"String rewriting ও grammar decision problem undecidability proof।","PCP-তে sequence nonempty; empty sequence দিলে সব instance trivial হতো।","PCP tile sequence-এ একই tile পুনরায় নেওয়া যায়?",["হ্যাঁ","না","শুধু এক tile থাকলে"],0,"প্রতিটি tile arbitrarily repeat করা যায়।"),
L(7,"Time & Space Complexity","Time ও Space Complexity","Algorithm সম্ভব জানা গেল; এখন input size n বাড়লে time এবং memory কীভাবে বাড়ে তা বিশ্লেষণ করি।","T(n)=max steps on length-n inputs; S(n)=max space",[
"Time complexity হলো computation steps-এর বৃদ্ধি; space হলো ব্যবহৃত work memory/tape cells। Worst case-এ ওই length-এর সব input-এর maximum নেওয়া হয়।",
"Big-O asymptotic upper bound, Ω lower bound, Θ tight bound। Constants এবং ছোট-order terms ignore করা হয়।",
"3n²+2n+5 = Θ(n²)। Linear scan O(n); nested n×n loop O(n²); সব subset 2ⁿ।",
"Polynomial time n^k (fixed k)-কে theoretical efficient class বলা হয়; exponential দ্রুত বৃদ্ধি পায়।"
],"n বাড়িয়ে n, n², 2ⁿ growth compare করো।",["n=4: n=4, n²=16, 2ⁿ=16।","n=8: n=8, n²=64, 2ⁿ=256।","n=16: n=16, n²=256, 2ⁿ=65536।","Exponential growth polynomial-এর চেয়ে অনেক দ্রুত।"],"Scalable algorithm design ও resource budgeting।","O(n²) upper bound মানে সব input-এ ঠিক n² steps নয়।","3n²+2n+5-এর tight order?",["Θ(n)","Θ(n²)","Θ(2ⁿ)"],1,"n² term asymptotically dominant।","growth"),
L(7,"P, NP, and NP-hard","P, NP ও NP-hard","P হলো efficiently decidable decision problems; NP হলো polynomial-size certificate polynomial time-এ verify করা যায় এমন problems।","P ⊆ NP; P ?= NP (open)",[
"P: deterministic TM polynomial time-এ decide করে। NP: nondeterministic TM polynomial time-এ decide করে, সমতুল্য polynomial-time verifier with polynomial-size certificate।",
"NP মানে non-polynomial নয়। P⊆NP, কারণ solve করতে পারলে certificate ছাড়াই answer verify করা যায়।",
"NP-hard: NP-এর প্রতিটি problem polynomial-time many-one reduction দিয়ে এতে যায়; এটি NP-তে থাকতেই হবে না।",
"NP-complete: NP-hard এবং NP-তে আছে। P=NP হলে NP-complete problem-ও polynomial time-এ solvable; P বনাম NP এখনও open।"
],"Hamiltonian cycle decision: graph-এর সব vertex একবার ঘুরে ফিরে আসা cycle আছে কি?",["Certificate: vertex sequence।","Check সব vertex exactly once আছে।","Check consecutive pair ও last→first edge আছে।","Polynomial time verification → problem NP-তে।"],"Optimization, scheduling, constraint solving-এর difficulty বুঝতে।","NP-hard ও NP-complete এক নয়; completeness-এ NP membership প্রয়োজন।","NP-তে certificate verify করতে কী সময় লাগে?",["Polynomial","Always exponential","Unbounded"],0,"NP-র verifier polynomial time-এ চলে।","classes"),
L(7,"Polynomial Reductions & NP-Completeness","Polynomial reduction ও NP-complete প্রমাণ","Known NP-complete problem থেকে target-এ polynomial-time reduction দিয়ে hardness প্রমাণ করি।","A ≤ₚ B ⇔ f polynomial-time computable, x∈A ↔ f(x)∈B",[
"NP-complete প্রমাণে দুটি ধাপ: B∈NP এবং একটি known NP-complete A থেকে A≤ₚB।",
"Reduction instance transform করে; A-এর উত্তর নিজে solve করে না। Yes-instance ও no-instance দুটোই preserve।",
"SAT NP-complete (Cook–Levin theorem)। আরও standard problems: 3-SAT, CLIQUE, VERTEX-COVER, Hamiltonian Cycle, Subset Sum।",
"উদাহরণ CLIQUE ≤ₚ INDEPENDENT-SET: graph G-এর complement graph Ḡ বানিয়ে k একই রাখি। G-তে clique iff Ḡ-তে independent set।"
],"G vertices A,B,C, edges AB,BC; k=2।",["G-তে A,B adjacent, তাই size-2 clique আছে।","Complement Ḡ-তে AB,BC নেই; AC আছে।","A,B এখন nonadjacent, তাই independent set size 2।","General construction সব pair-এর edge flip করে; polynomial।"],"Algorithm problem classification, solver choice, reductions।","Known problem → target; reverse direction hardness প্রমাণ করে না।","B NP-complete প্রমাণে শুধু B∈NP দেখানো যথেষ্ট?",["হ্যাঁ","না","শুধু k=2"],1,"NP-hardness-ও দেখাতে হবে।"),
L(7,"SAT, 3-SAT & CLIQUE","SAT, 3-SAT এবং CLIQUE","SAT Boolean formula satisfiable কিনা জিজ্ঞেস করে; 3-SAT-এর clauses-এ তিন literals থাকে।","φ=(x∨¬y∨z) ∧ (¬x∨y∨z)",[
"Literal হলো variable অথবা তার negation। Clause হলো OR; CNF formula হলো clauses-এর AND।",
"SAT-তে এমন assignment চাই যা পুরো formula true করে। 3-SAT এর NP-complete restriction (standard at-most/exactly-three convention অনুযায়ী padding করা যায়)।",
"3-SAT→CLIQUE: প্রতিটি clause-এর literal occurrence একটি vertex। ভিন্ন clause-এর consistent literals-এর মধ্যে edge; একই clause বা contradictory literals-এ edge নয়।",
"m clauses হলে size-m clique iff প্রতিটি clause থেকে mutually consistent true literal বাছা যায়। এটি satisfying assignment-এর সমতুল্য।"
],"φ=(x∨y)∧(¬x∨z)-এ assignment x=true,y=false,z=true।",["Clause 1: true∨false=true।","Clause 2: false∨true=true।","AND=true; assignment certificate।","CLIQUE construction-এ x ও z vertices consistent এবং ভিন্ন clauses-এ, তাই edge।"],"SAT solvers, circuit verification, planning ও constraints।","3-SAT-এর ‘3’ clause-এর literal count, variable count নয়।","Clause x∨¬x কবে true?",["কখনো না","সব assignment-এ","শুধু x=false"],1,"x অথবা তার negation যেকোনো assignment-এ একটি true।","sat"),
L(7,"Space Classes & Savitch's Theorem","L, NL, PSPACE ও Savitch theorem","Time ছাড়াও work space সীমিত করে problem classes সংজ্ঞায়িত করা যায়।","L ⊆ NL ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXPTIME",[
"L deterministic logarithmic work space। NL nondeterministic logarithmic space। Directed reachability NL-complete।",
"PSPACE deterministic polynomial space। Polynomial space machine exponential steps নিতে পারে। TQBF PSPACE-complete।",
"Savitch theorem: s(n)≥log n এবং s(n) space-constructible হলে NSPACE(s(n))⊆DSPACE(s(n)²); তাই NPSPACE=PSPACE।",
"Known containments-এর সবই strict প্রমাণিত নয়। P বনাম PSPACE-ও open; time hierarchy theorem থেকে P⊊EXPTIME।"
],"Graph reachability-তে nondeterministic পথ guess করি।",["বর্তমান vertex index রাখতে O(log n) bits।","পরের vertex nondeterministically guess ও edge check।","Path length counter O(log n); n−1 ধাপের মধ্যে simple path থাকলে পৌঁছানো সম্ভব।","Target পৌঁছালে accept; log-space nondeterministic algorithm।"],"Memory-constrained computations এবং verification।","NP ও PSPACE-এর মাঝে strict containment প্রমাণিত বলা যাবে না।","Savitch theorem-এর consequence কোনটি?",["NPSPACE=PSPACE","P=NP","NL=NP"],0,"Polynomial-এর square-ও polynomial।","classes"),
L(7,"Advanced Review — hierarchy & open problems","Advanced রিভিশন ও problem-solving","Language class, machine power, decidability ও complexity আলাদা axis। এখন সবগুলো একসাথে যুক্ত করি।","Regular ⊊ CFL ⊊ CSL ⊊ Decidable ⊊ Recognizable",[
"Regular language finite memory; CFL stack; CSL linear-bounded tape; decidable total-halting TM; recognizable TM may loop। Standard hierarchy-তে সব containment strict।",
"FA, PDA ও TM construction-এর প্রথম প্রশ্ন: কত memory প্রয়োজন? String matching হলে FA, nested dependency হলে PDA, general computation হলে TM।",
"Decision problems: membership, emptiness, equivalence for DFA decidable; CFG membership/emptiness decidable, CFG equivalence undecidable; TM acceptance undecidable।",
"Complexity: P, NP, NP-hard, NP-complete ও PSPACE resource classes। P vs NP, L vs NL, P vs PSPACE open।"
],"কোন model নিচের language চিনতে পারে?",["Σ*01 → DFA (regular)।","aⁿbⁿ → PDA (CFL, nonregular)।","aⁿbⁿcⁿ → TM/linear-bounded automaton (not CFL)।","HALT_TM → recognizer আছে, decider নেই।"],"পরীক্ষায় model selection, theorem ও reduction মিলিয়ে problem solve।","Class hierarchy দেখে মনে রেখো: recognizable মানেই decidable নয়।","aⁿbⁿcⁿ কোন class-এ আছে?",["Regular","CFL","Context-sensitive, decidable"],2,"একটি stack পর্যাপ্ত নয়; bounded tape দিয়ে তিন block মিলানো যায়।","hierarchy")
];
const addToChapter=(c,lesson)=>{let at=lessons.findIndex(l=>l.c>c);lessons.splice(at<0?lessons.length:at,0,lesson)};
addToChapter(1,L(1,"DFA Decision Problems","DFA decision problems","একটি DFA-এর language empty, finite অথবা অন্য DFA-এর language-এর সমান কি না—সবগুলো algorithm দিয়ে নির্ধারণ করা যায়।","Emptiness: reachable(q₀,F); Equivalence: L(A) △ L(B)=∅",[
"Membership: input-এর symbols অনুসারে δ চালিয়ে final state পরীক্ষা। সময় input length-এর সাথে linear।",
"Emptiness: state graph-এ start থেকে DFS/BFS চালাও; কোনো accepting state reachable হলে language nonempty।",
"Finiteness: start থেকে reachable এবং final-এ পৌঁছাতে পারে এমন অংশে directed cycle থাকলে অসীম strings; না হলে finite।",
"Equivalence: complete দুই DFA-এর symmetric difference product বানাও; p ও q-এর acceptance আলাদা হলে product final। এর language empty iff দুই DFA equivalent।"
],"A ends with 01, B ends with 1 — সমতুল্য কি?",["Binary input 1 বিবেচনা করো।","A: ends with 01 নয় → reject।","B: ends with 1 → accept।","Symmetric difference nonempty; equivalent নয়।"],"Automata verification, optimizer ও matcher-এর correctness পরীক্ষা।","সমতুল্য নয় দেখাতে একটি counterexample যথেষ্ট; সমতুল্য দেখাতে product emptiness দরকার।","DFA language empty কি না বের করতে কী পরীক্ষা করো?",["Start থেকে কোনো final reachable কি না","সব state final কি না","শুধু alphabet size"],0,"Final reachable হলে অন্তত একটি accepted string আছে।"));
addToChapter(2,L(2,"Regular Grammar ↔ Finite Automata","Regular grammar ও FA রূপান্তর","Right-linear grammar-এর productions দিয়ে NFA বানানো যায় এবং NFA থেকেও regular grammar পাওয়া যায়।","A→aB | a | ε",[
"প্রতিটি nonterminal একটি state, start nonterminal initial state। A→aB হলো A —a→ B edge।",
"A→a production-এর জন্য a edge একটি নতুন final state-এ। A→ε থাকলে A final।",
"FA→grammar: প্রতিটি transition p —a→ q থেকে P→aQ, প্রতিটি final state F থেকে F→ε।",
"Right-linear এবং left-linear grammar আলাদাভাবে regular language generate করে; মিশিয়ে দিলে grammar nonregular হতে পারে।"
],"S→0S | 1A; A→1A | ε।",["States S,A।","S-তে 0 loop, 1→A।","A-তে 1 loop; A final।","Language 0*1⁺।"],"Regular grammars থেকে lexical recognizer বানাতে।","একই production-এ variable কোথায় আছে দেখে right/left-linear চেনো।","A→ε rule থাকলে equivalent NFA-তে A কী?",["Final state","Dead state","Alphabet symbol"],0,"A থেকে কোনো symbol না পড়েই derivation সমাপ্ত করা যায়।"));
addToChapter(3,L(3,"CFG Decision Problems & Parser Basics","CFG সিদ্ধান্ত সমস্যা ও parser","Grammar-এর membership, emptiness, finiteness decidable হলেও সব CFG property decidable নয়।","A_CFG, E_CFG decidable; EQ_CFG undecidable",[
"Membership: CNF করে CYK অথবা অন্যান্য parser algorithm চালাও।",
"Emptiness: generating variables mark করো। A→α যেখানে α-র সব variables generating এবং terminals allowed, সেখানে A generating; fixed point-এ S generating না হলে empty।",
"Finiteness: grammar simplify ও CNF করে useful recursion বিশ্লেষণ করা যায়; CNF-এর reachable productive cycle unbounded terminal strings উৎপন্ন করে।",
"CFG equivalence ও universality undecidable। LL parser top-down prediction করে; LR parser bottom-up shift/reduce করে। Left recursion top-down parser-এ সমস্যা করতে পারে।"
],"S→AB, A→a, B→b: empty কি?",["A generating mark (a terminal)।","B generating mark (b terminal)।","S→AB-এর উভয় variable generating → S mark।","S generating; ab ∈ L, তাই nonempty।"],"Compiler parser build ও grammar static analysis।","CFG equivalence আর DFA equivalence-এর decidability আলাদা।","দুই arbitrary CFG equivalent কিনা সবসময় decide করা যায়?",["হ্যাঁ","না","শুধু alphabet a হলে"],1,"General CFG equivalence undecidable।"));
addToChapter(5,L(5,"Linear Bounded Automaton & CSL","LBA ও Context-Sensitive Language","LBA হলো tape space input length-এর linear bound-এর মধ্যে সীমাবদ্ধ একটি TM model।","Context-sensitive languages = languages accepted by nondeterministic LBA",[
"Context-sensitive grammar-এর production সাধারণভাবে noncontracting, অর্থাৎ RHS length ≥ LHS length (empty-string start exception থাকতে পারে)।",
"LBA input-এর চারপাশে boundary marker দিয়ে tape-এর সীমা enforce করে। এই সীমায় configurations-এর সংখ্যা finite।",
"aⁿbⁿcⁿ-এর জন্য এক round-এ একটি a→X, একটি b→Y, একটি c→Z mark; শেষে সব matched কিনা পরীক্ষা।",
"সব CSL decidable: finite configuration graph-এ accepting configuration reachable কি না exhaustive search করা যায়।"
],"aabbcc-তে bounded tape marking।",["aabbcc → Xabbcc","Xabbcc → XaYbcc","XaYbcc → XaYbZc","দ্বিতীয় round → XXYYZZ","সব matched, Accept।"],"Finite space computations ও Chomsky hierarchy বোঝাতে।","LBA-তে tape bound linear; standard unrestricted TM-এ bound নেই।","aⁿbⁿcⁿ চিনতে কোন model যথেষ্ট?",["FA","PDA","LBA"],2,"তিন block match করতে bounded read-write tape যথেষ্ট।"));
addToChapter(6,L(6,"Non-recognizable Languages & Countability","Non-recognizable language ও countability","কিছু language-এর জন্য কোনো recognizer-ও নেই; সব subsets of strings machine দিয়ে প্রকাশ করা যায় না।","TMs countable; P(Σ*) uncountable (nonempty Σ)",[
"প্রতিটি TM-এর finite description আছে, তাই TMs countable। প্রতিটি TM একটি recognizable language নির্ধারণ করে।",
"Σ* countably infinite, কিন্তু তার power set uncountable (Cantor diagonalization)। অতএব uncountably many languages non-recognizable।",
"A_TM recognizable কিন্তু complement A_TM recognizable নয়; উভয় recognizer থাকলে dovetailing দিয়ে A_TM decide হয়ে যেত।",
"Recognizable এবং co-recognizable classes-এর intersection ঠিক decidable languages।"
],"ধরে নাও A_TM-এর complement-এর recognizer আছে।",["A_TM-এর recognizer আগে থেকেই আছে।","দুই recognizer পর্যায়ক্রমে চালাও।","ঠিক একটি accept করবে, তাই সব input-এ সিদ্ধান্ত।","A_TM undecidable-এর সঙ্গে contradiction। তাই complement non-recognizable।"],"Computation-এর মৌলিক expressive limits বুঝতে।","Non-recognizable হলো undecidable-এর চেয়ে stronger restriction।","Recognizer এবং complement recognizer দুটোই থাকলে language কী?",["Decidable","Non-recognizable","Must be finite"],0,"Dovetailing দিয়ে total decision algorithm করা যায়।"));
addToChapter(7,L(7,"Time Hierarchy, coNP & Reductions Review","Time hierarchy, coNP ও রিভিশন","Resource class-এর containment ও reductions নিয়ে advanced প্রশ্ন সমাধান করতে formal definitions আলাদা রাখা জরুরি।","coNP = {L: complement(L)∈NP}; P ⊆ NP∩coNP",[
"coNP হলো complement of NP languages; যেমন UNSAT coNP-complete, SAT-এর complement। P⊆NP∩coNP কারণ P complement-closed।",
"NP=coNP কি না open। P=NP হলে NP=coNP; বিপরীত implication জানা নেই।",
"Time hierarchy theorem (time-constructible bounds): যথেষ্ট বেশি time দিলে এমন language decide করা যায় যা ছোট bound-এর machine পারে না। ফলে P⊊EXPTIME।",
"Many-one reduction এক instance অন্য instance-এ পাঠায়; Turing reduction target oracle-কে একাধিকবার query করতে পারে। Complexity proof-এ কোন reduction ব্যবহৃত হচ্ছে উল্লেখ করো।"
],"SAT বনাম UNSAT যাচাই করি।",["SAT: satisfying assignment certificate দিয়ে polynomial verify।","UNSAT: কোনো satisfying assignment নেই।","UNSAT ∈ coNP; এটি SAT-এর complement।","UNSAT ∈ NP কি না সাধারণভাবে জানা নেই (NP বনাম coNP)।"],"Advanced class relationships ও hardness proof।","NP মানে non-polynomial নয়, আর coNP মানে ‘NP নয়’ নয়।","UNSAT কোন class-এর complete problem?",["P","coNP","Regular"],1,"UNSAT হলো NP-complete SAT-এর complement।"));
lessons.find(l=>l.t==="CFG ↔ PDA Equivalence").sim="steps";
