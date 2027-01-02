// A separate applied task for each lesson, with integer answers and a worked rule.
function challenge(i,n,en){
 const choose=(b,e)=>en?e:b;
 const task=(b,e,v,math,why,reason)=>[choose(b,e).replaceAll('#',n),null,v,choose(why,reason).replaceAll('#',n)+'   '+math.replaceAll('#',n)+' = '+v];
 const p=2**n,tri=n*(n+1)/2;
 if([0,4,54].includes(i))return task('ঠিক # বিটের কতটি শব্দে 1-এর সংখ্যা '+(i===54?'বিজোড়':'জোড়')+'?','How many # bit words contain an '+(i===54?'odd':'even')+' number of ones?',p/2,'2^(#−1)','প্রথম দিকের সব ঘর স্বাধীন। শেষ বিটটি একভাবেই বেছে নেওয়া যায় যাতে চাওয়া জোড় বা বিজোড় হয়।','Choose the first n−1 bits freely. Exactly one last bit gives the required parity.');
 if(i===1)return task('#টি সদস্য থেকে দুই সদস্যের সেটে কতটি onto ফাংশন?','How many onto functions map # elements to a two-element set?',p-2,'2^# − 2','দুটি মানই ব্যবহার করতে হবে। সব ইনপুটে একই মান দেয় এমন দুটি ফাংশন বাদ দাও।','Both outputs must occur. Remove the two constant functions.');
 if([2,50].includes(i))return task('ε সহ সর্বোচ্চ # দৈর্ঘ্যের বাইনারি শব্দ কয়টি?','Count binary words of length at most # including ε.',2*p-1,'1 + 2 + … + 2^# = 2^(#+1) − 1','দৈর্ঘ্য শূন্য থেকে শুরু। প্রতি ধাপে আগের শব্দে 0 বা 1 জুড়ে দ্বিগুণ করো।','Start with one empty word. Each next length doubles the count. Sum all lengths.');
 if([3,25,27,43].includes(i))return task('দৈর্ঘ্য # হলে অতিরিক্ত খরচ #। T(0)=0, T(k)=T(k−1)+k। T(#) কত?','A table costs k new cells at stage k. T(0)=0 and T(k)=T(k−1)+k. Find T(#).',tri,'#×(#+1)/2','খরচ 1 থেকে # পর্যন্ত যোগ করো। সামনের ও পেছনের যোগফল জোড়া করলে প্রতিবার একই যোগফল।','Sum the costs from 1 through #. Pair the sum with its reversal, then divide by two.');
 if([5,12,52,53,56,58].includes(i)){
 const word=({5:'01',12:'10',52:'ba',53:'010',56:'11',58:'01'})[i],k=word.length;
 return task('দুই চিহ্নের alphabet-এ # থেকে #+1 দৈর্ঘ্যের কত শব্দের শেষে '+word+' আছে?','Over a binary alphabet, how many words of length # or #+1 end in '+word+'?',3*2**(n-k),'2^(#−'+k+') + 2^(#+1−'+k+')','শেষ '+k+' ঘর স্থির। দুই দৈর্ঘ্যের ফাঁকা ঘর আলাদা গুনে যোগ করো।','Fix the last '+k+' slots. Count the independent prefixes for each length and add the disjoint cases.')
 }
 if([6,7,8,51].includes(i))return task('# state-এর মধ্যে ঠিক দুটি final। পৌঁছানো বিবেচনা না করে কত subset অন্তত একটি final রাখে?','Among # states exactly two are final. Ignoring reachability, how many subsets include at least one final?',p-p/4,'2^# − 2^(#−2)','সব subset থেকে কোনো final নেই এমনগুলো বাদ দাও। দুটি final একসঙ্গে থাকলে একবার গুনবে।','Subtract subsets containing neither final. This counts sets with both finals just once.');
 if([9,11,15,17,45].includes(i))return task('#টি ভিন্ন state বা vertex থেকে দুটি ভিন্নটি বেছে ক্রম না দেখে কত জোড়া পরীক্ষা করবে?','How many unordered pairs of distinct states or vertices must you compare among # items?',tri-n,'#×(#−1)/2','প্রথমটি বেছে সেটি বাদ দিয়ে দ্বিতীয়টি নাও। উল্টো ক্রম একই জোড়া, তাই দুই দিয়ে ভাগ।','Pick the first and a different second. Divide by two since reversing the order duplicates a pair.');
 if([10,13,14,18,57].includes(i))return task('দুটি ধারাবাহিক ধাপ। প্রথমে #টি পৃথক তীর, তারপর প্রত্যেকটির জন্য #+1টি পৃথক তীর। মোট দুই তীরের পথ কত?','There are # first edges. Each leads to #+1 possible second edges. Count distinct two-edge paths.',n*(n+1),'#×(#+1)','প্রতিটি প্রথম পছন্দের অধীনে সব দ্বিতীয় পছন্দ আছে। গন্তব্য এক হলেও তীরের ক্রম আলাদা।','For each first choice count all continuations. Equal endpoints can still have different paths.');
 if([19,20,21,30,59,61].includes(i))return task('S→aSb অথবা ε। # জোড়া তৈরির পুরো derivation-এ শুরু ও শেষসহ কয়টি লাইন?','For S→aSb or ε, count all lines in a derivation of # pairs including start and end.',n+2,'1 + # + 1','S দিয়ে প্রথম লাইন। প্রতি জোড়ায় একটি নতুন লাইন। S মুছতে শেষ লাইনটি লাগে।','Start with S, add a line for each pair and a final line to erase S.');
 if([22,60].includes(i)){
 let c=[1];for(let k=1;k<n;k++)c[k]=Array.from({length:k},(_,j)=>c[j]*c[k-j-1]).reduce((a,b)=>a+b,0);
 return task('E→E+E অথবা id। #টি id যোগ করতে কয়টি ভিন্ন parse tree হয়?','For E→E+E or id, how many parse trees join # identifiers with plus?',c[n-1],Array.from({length:n-1},(_,j)=>c[j]+'×'+c[n-2-j]).join(' + '),'একটি id-তে এক গাছ। প্রতিটি + কে মূল ধরে বাম ও ডানের গাছসংখ্যা গুণ করে যোগ করো। ছোট থেকে বড় মানগুলো '+c.join(', '),'One id gives one tree. Try every root split, multiply left and right counts, then sum. Counts from one leaf upward are '+c.join(', '))
 }
 if([23,24].includes(i))return task('#টি ভিন্ন nullable variable-এর ক্রম থেকে অন্তত দুইটি রেখে কত ভিন্ন ডানপক্ষ হয়?','From # distinct nullable variables in sequence, how many right sides retain at least two?',p-1-n,'2^# − 1 − #','সকল পছন্দ থেকে খালি ও এক অক্ষরের সব পছন্দ সরাও।','Remove the empty choice and all singleton choices from the power set.');
 if([16,26,66,67].includes(i)){
 const cf=i===26||i===67;
 return task(cf?'মূল শব্দে 3×# অক্ষর। v ও y মিলে দুই অক্ষর। i=# হলে মোট দৈর্ঘ্য?':'মূল শব্দে 2×# অক্ষর। y দুই অক্ষরের। i=# হলে মোট দৈর্ঘ্য?',cf?'A word has 3×# symbols. The two pumped pieces total two symbols. Find its length at i=#.':'A word has 2×# symbols and y has length two. Find its length at i=#.',(cf?3:2)*n+2*(n-1),(cf?'3':'2')+'×# + 2×(#−1)','একটি কপি আগে থেকেই আছে। বাড়তি কপি দিয়ে শুধু দৈর্ঘ্য মাপছি, এটি একা প্রমাণ নয়।','One copy was already present. This length calculation alone is not a pumping proof.')
 }
 if([28,29,31,62,63,64,65].includes(i)){
 const a=i===63?2:1;
 return task('Z দিয়ে শুরু। # বার '+a+'টি করে চিহ্ন রাখো। দুটি pop করো। সবশেষে Z সহ উচ্চতা?','Start with Z. Push '+a+' marker(s) per round for # rounds, then pop twice. Height including Z?',1+a*n-2,'1 + '+a+'×# − 2','তলার Z গুনতে হবে। প্রতিবার pop শুধু শীর্ষের একটি চিহ্ন সরায়।','Include the bottom Z. Each pop removes just one top symbol.')
 }
 if([32,33,34,36,68,69].includes(i))return task('টেপে #টি ব্যবহারযোগ্য ঘর, দুটি সম্ভাব্য চিহ্ন ও তিনটি state। head-এর অবস্থানসহ সম্ভাব্য configuration কত, পৌঁছানো বাদ দিয়ে?','Count possible configurations with # usable tape cells, two symbols and three states. Include head position, ignore reachability.',3*n*p,'3×#×2^#','প্রতি ঘরে দুটি উপায়। প্রতিটি লেখা টেপের সঙ্গে #টি head অবস্থান ও তিনটি state মেলে।','Choose tape contents, a head location and a state independently.');
 if([35,37,38,39,40,42].includes(i))return task('প্রথম রাউন্ডে M₁, দ্বিতীয়তে M₁ ও M₂, এভাবে k-তম রাউন্ডে প্রথম k যন্ত্রকে একটি করে ধাপ দাও। কেউ না থামলে # রাউন্ডে মোট ধাপ কত?','Round k simulates one step of each of the first k machines. If none halt, how many simulation steps after # rounds?',tri,'#×(#+1)/2','প্রতিবার আগের চেয়ে একটি যন্ত্র বেশি। কোনো একটিকে শেষ করার অপেক্ষা না করে সবার পালা আসে।','Sum one through #. Each machine eventually gets repeated turns without waiting for another to finish.');
 if([41,44,46].includes(i))return task('দুটি বিকল্প প্রতি ঘরে। 1 থেকে # দৈর্ঘ্যের সব অখালি প্রার্থী পরীক্ষা করলে কয়টি চেষ্টা লাগবে?','Two choices per position. How many nonempty candidates across lengths 1 through #?',2*p-2,'2^(#+1) − 2','দৈর্ঘ্য একে দুটি পছন্দ। পরের প্রতিটি দৈর্ঘ্যে দ্বিগুণ। খালি ক্রমটি নিও না।','Start at two candidates, double per length and sum. Exclude the empty sequence.');
 if(i===55)return task('প্রতি ২৫ টাকার যাত্রায় একটি ১০ টাকার নোট আর বাকিটা ৫ টাকায় দাও। # যাত্রায় কতটি ৫ টাকার নোট?','Pay for each 25-taka ride with one 10 and the rest in fives. How many fives for # rides?',3*n,'(25−10)/5 × #','প্রতি যাত্রা আলাদা লেনদেন। বাকি ১৫ টাকা মানে তিনটি নোট।','Each transaction restarts. Fifteen remaining taka needs three fives.');
 return task('ইনপুট দৈর্ঘ্য 2^#। log₂ n বিটের #টি আলাদা রেকর্ডে মোট বিট কত?','Input length n=2^#. Each of # records takes log₂ n bits. Total bits?',n*n,'# × log₂(2^#)','দুই ভিত্তির লগ ঘাতটি ফেরায়। একটির আকারকে রেকর্ডসংখ্যা দিয়ে গুণ করো।','The base-two logarithm recovers the exponent. Multiply by the record count.');
}
const proofStarts=[
 ['p=3   000111   →   0111','উদাহরণে মাঝের 00 সরালাম। তিনটি 1 থাকল, কিন্তু 0 মাত্র একটি। এই একটি ভাগ দেখে সিদ্ধান্ত নিলে চলবে না। এবার যেকোনো p আর যেকোনো বৈধ ভাগ নিয়ে একই যুক্তি দেখাও।','Delete two zeros from the example. One zero remains against three ones. A single bad split is not enough. Now cover every allowed split for an arbitrary pumping length.'],
 ['p=2   aabbcc   →   abcc','একটি a ও পাশের b মুছলে c দুটি রয়ে যায়। এই ছোট উদাহরণে কেন তৃতীয় দলটি বদলায়নি, সেটা পরের ধাপে সাধারণভাবে দেখব।','Remove the neighboring a and b at their boundary. Two c symbols remain. Next we prove why at least one block always stays unchanged.'],
 ['return 0   /   while(true) {}','প্রথমটি সঙ্গে সঙ্গে থামে। দ্বিতীয়টি ঘোরে। এবার ভাবো, সব প্রোগ্রামের জন্য এমন উত্তর দেওয়ার প্রোগ্রাম থাকলে তার উত্তর উল্টে দিলে কী ঘটত?','The first program stops immediately. The second loops. Suppose a predictor could classify every program. What if a program deliberately reversed that prediction?'],
 ['accept → halt    reject → loop    loop → loop','ধরো M শব্দটি প্রত্যাখ্যান করে থামে। শুধু থামা পরীক্ষা করলে ভুল করে হ্যাঁ বলতে। তাই নতুন যন্ত্রটি প্রত্যাখ্যান পেলেই ঘুরবে।','Suppose M rejects and stops. A simple halting test would incorrectly say yes. This is why the wrapper loops on rejection.'],
 ['(x∨y∨z) ∧ (¬x∨y∨z)    k=2','y সত্য ধরো। দুই বন্ধনী থেকেই y বেছে নাও। লেখা একই হলেও অবস্থান ভিন্ন, তাই দুটি শীর্ষ। তারা পরস্পরবিরোধী নয়, তাই একটি রেখা তাদের জোড়ে।','Set y true. Pick y once in each clause. The two occurrences are separate vertices and compatible, so they form a clique of size two.']
];
const savitch=['Savitch · Reachability',[
 ['A → B → C → D → E','A থেকে E-তে চার ধাপে যেতে মাঝের C দিয়ে দুই ধাপের দুটি পথ দেখানো যায়। কিন্তু C আগে জানা না থাকলে প্রতিটি শীর্ষকে একবার করে মাঝখান ধরে দেখো।','A four-step path through C splits into two paths of length two. If C is unknown, try each vertex as the midpoint.'],
 ['R(u,v,0) ⇔ u=v ∨ (u,v)∈E','R(u,v,k) মানে সর্বোচ্চ 2ᵏ তীরে পৌঁছানো। k=0 হলে একটি তীর বা একই বিন্দুতেই থাকা চলে। এই ছোট পথেই পুনরাবৃত্তি থামে।','R means reachable in at most two to the power k steps. At zero, equality or one edge suffices. This terminates the recursion.'],
 ['R(u,v,k) ⇔ ∃m [R(u,m,k−1) ∧ R(m,v,k−1)]','পথ থাকলে অর্ধেক সীমায় মাঝের বিন্দু নাও। পথ ছোট হলে গন্তব্যকেই মাঝখান ধরো। উল্টো দিকে দুই পথ জুড়লে মোট সীমা 2ᵏ ছাড়ায় না।','Split a path at half the bound, using the endpoint if shorter. Conversely, concatenate two paths bounded by half. Their total stays within the bound.'],
 ['N ≤ 2ᴼ⁽ˢ⁾   →   k = O(s)','s অন্তত log n এবং প্রচলিত space-constructible সীমা ধরো। s জায়গার যন্ত্রের একটি পূর্ণ মুহূর্ত লিখতে O(s) বিট লাগে। তাই সম্ভাব্য মুহূর্তের সংখ্যা সূচকীয়। গ্রহণের পথে একই মুহূর্ত ফিরলে চক্রটি বাদ দাও।','Assume a space constructible bound at least log n. A configuration takes order s bits, giving at most exponentially many configurations. Remove cycles from an accepting path. Its length is bounded by the number of configurations.'],
 ['O(s) × O(s) = O(s²)','প্রতি স্তরে দুই প্রান্ত, একটি মাঝের প্রার্থী আর গুনতি রাখো। দুই অর্ধ একের পর এক যাচাই করায় একই জায়গা পুনর্ব্যবহার হয়। স্তর O(s), প্রতি স্তরে O(s) বিট। এটি জায়গার হিসাব, সময়ের নয়।','Store endpoints, one midpoint candidate and counters. Check the halves sequentially and reuse memory. Order s levels times order s bits per level give quadratic space. This bounds space, not running time.']
]];
const readingRules=[
 ['∈','সদস্য। যেমন 0 ∈ {0,1} কারণ তালিকায় 0 আছে।','Membership. Zero belongs to the set containing zero and one.'],
 ['⊆','বাঁয়ের প্রতিটি সদস্য ডানেও আছে। সমানও হতে পারে।','Every member on the left also occurs on the right. Equality is allowed.'],
 ['⊊','বাঁয়ের সব সদস্য ডানে আছে, ডানে আরও অন্তত একটি আছে।','The right side contains all left members and at least one more.'],
 ['∪','দুই সেটের যেকোনো একটিতে থাকলেই নাও। পুনরাবৃত্তি বাদ দাও।','Take elements from either set without duplicates.'],
 ['∩','দুই সেটেই থাকতে হবে। {1,2} আর {2,3} থেকে শুধু 2।','Keep only common elements. The sets one, two and two, three share just two.'],
 ['×','সেটের মাঝে হলে জোড়া বানাও। যেমন Q×Σ-তে একটি অবস্থা আর একটি চিহ্ন।','Between sets, form ordered pairs. Pair a state with an input symbol.'],
 ['ε','কোনো অক্ষর নেই। ε তীর নিলে ইনপুটের পরের ঘরটি বদলায় না।','The empty word. An epsilon edge consumes no input.'],
 ['∅','কোনো সদস্য নেই। {ε}-তে কিন্তু একটি শব্দ আছে।','No elements. In contrast the set containing the empty word has one element.'],
 ['δ','এখন কোথায় আছ, কী পড়লে, তারপর কোথায় যাবে তা জানায়। δ* একসঙ্গে পুরো শব্দের ফল দেয়।','Delta gives the next move. Extended delta describes reading a whole word.'],
 ['Γ','যন্ত্রের কাজে লাগা চিহ্নগুলোর সেট। যেমন টেপে ইনপুট ছাড়াও ফাঁকা ঘরের চিহ্ন দরকার।','The working alphabet. A tape may need a blank beyond the input alphabet.'],
 ['∀','প্রতিটি ক্ষেত্রেই সত্য হতে হবে। একটি ব্যতিক্রম পেলেই দাবিটি মিথ্যা।','For every choice. A single counterexample defeats the claim.'],
 ['∃','অন্তত একটি দেখালেই চলে। আগে কাকে বাছা হয়েছে খেয়াল করো।','There exists at least one choice. Check what has already been fixed.'],
 ['⇔','দুই দিক প্রমাণ করো। প্রথমটি সত্য হলে দ্বিতীয়টি, দ্বিতীয়টি সত্য হলে প্রথমটি।','Prove both implications, forward and backward.'],
 ['↔','দুই পাশের উত্তর একই। হ্যাঁ ও না দুই ক্ষেত্রেই মিল চাই।','Both sides have the same truth value. Check both yes and no.'],
 ['≤ₘ','বাঁয়ের সমস্যা বদলে ডানের প্রশ্ন বানাও। রূপান্তরটি সব ইনপুটে থামবে।','Transform the left problem into the right with a total computable map.'],
 ['≤ₚ','রূপান্তরের সময় ইনপুট দৈর্ঘ্যের একটি নির্দিষ্ট বহুপদীর মধ্যে থাকতে হবে।','The transformation must run in polynomial time in the input length.'],
 ['⊢','একটি বৈধ চাল। আগে ও পরে অবস্থা, বাকি ইনপুট আর স্ট্যাক মিলিয়ে দেখো।','One legal move. Compare state, unread input and stack before and after.']
];
function formulaRows(i){
 const t=tutorLessons[i],l=lessons[i];
 return [[l.formal,l.lead,englishLessons[i].lead],...t.symbols,...readingRules.filter(r=>l.formal.includes(r[0])&&!t.symbols.some(s=>s[0]===r[0])),[l.formal,t.bn.method[0],t.en.method[0]]]
}
function englishSpeech(text){
 return text.replace(/⇔|↔/g,' if and only if ').replace(/∃/g,' there exists ').replace(/∀/g,' for every ').replace(/∈/g,' belongs to ').replace(/⊆/g,' is a subset of ').replace(/⊊/g,' is a proper subset of ').replace(/∅/g,' the empty set ').replace(/ε/g,' epsilon ').replace(/δ/g,' delta ').replace(/Σ/g,' sigma ').replace(/Γ/g,' gamma ').replace(/∪/g,' union ').replace(/∩/g,' intersection ').replace(/≥/g,' at least ').replace(/≤/g,' at most ').replace(/⇒|→/g,' goes to ').replace(/²/g,' squared ').replace(/³/g,' cubed ').replace(/ⁿ/g,' to the power n ').replace(/[₀₁₂₃₄₅₆₇₈₉]/g,s=>' '+'₀₁₂₃₄₅₆₇₈₉'.indexOf(s)+' ').replace(/\b(DFA|NFA|CFG|PDA|CNF|NPDA|TM|LBA|CFL|NP)\b/g,m=>m.split('').join(' '));
}
