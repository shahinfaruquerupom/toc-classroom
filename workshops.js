// Each board has a bilingual prompt, successive lines of working and an independent check.
const boards=[];
function board(ids,title,level,rows){
 const lines=rows.trim().split('\n').map(x=>x.split('|'));
 boards.push({ids,title,level,intro:lines.shift(),check:lines.pop(),lines});
}
lessons[11].formal='L(M) = ∅ ⇔ Reach(q₀) ∩ F = ∅    ·    L(A) = L(B) ⇔ L(A) △ L(B) = ∅';
classroomCases[67][5]='j ও k সমান হলে j < k আর সত্য নয়। পূর্ণ প্রমাণে |vxy| ≤ p বলে মাঝের p+1টি b পেরিয়ে একই জানালায় a ও c আসতে পারে না। জানালা a,b অংশে হলে দুবার নাও। b বাড়লে b ≥ c, না বাড়লে a ≥ b। জানালা b,c অংশে হলে v,y বাদ দাও। b কমলে b ≤ a, না কমলে c ≤ b। |vy| > 0 বলে কিছু বদলাবেই। ক্রম ভাঙলেও শব্দ বাদ।';
classroomCases[67][6]='Equality breaks j < k. Since |vxy| ≤ p, the window cannot span the p+1 middle letters and touch both outer blocks. In the a,b region double v and y. If b grows then b ≥ c, otherwise a ≥ b. In the b,c region remove v and y. If b falls then b ≤ a, otherwise c ≤ b. Nonempty vy guarantees a change. Broken block order also rejects.';
board([11,4],'DFA · Emptiness',0,`
q₀ থেকে কেবল q₁-এ যাওয়া যায়। q₁ থেকে আর বের হওয়া যায় না। দ্বিবৃত্ত q₂ আছে। ভাষা কি ফাঁকা?|Only q₁ can be reached in one move from q₀. All moves from q₁ return to it. The only final state is q₂. Is the language empty?
→ q₀ ──0,1──▶ q₁ ↺ 0,1     ◎ q₂|প্রথমে শুরুতে তীর দাও। 0 আর 1 একই গন্তব্যে যায় বলে একই তীরে লিখেছি। দ্বিবৃত্ত মানে সেখানে থামলে গ্রহণ।|Draw the start arrow. Both symbols go to the same place, so share an edge. A double circle accepts if the input ends there.
Reach(q₀) = {q₀,q₁}|Reach মানে শুরু থেকে যত জায়গায় যাওয়া যায়। কোনো অক্ষর না পড়েও q₀-তে থাকা যায়। q₁-এর লুপ নতুন কিছু দেয় না।|Reach includes the start via zero moves. Following the loop adds nothing, so the search is complete.
{q₀,q₁} ∩ {q₂} = ∅|F হলো চূড়ান্ত অবস্থার সেট। দুই সেটে সাধারণ সদস্য নেই। তাই কোনো শব্দ গ্রহণ করা যায় না। ∅ আর {ε} আলাদা, দ্বিতীয়টিতে একটিমাত্র শব্দ আছে।|F is the set of final states. The intersection has no member, so no word is accepted. The empty language differs from {ε}, which has one word.
q₀-কেও চূড়ান্ত করলে?|What if q₀ is also final?|শুধু ε গৃহীত হবে। একটি অক্ষর পড়লেই q₁-এ আটকে যাবে।|Only ε is accepted. Any first symbol traps the run in q₁.
`);
board([14,57],"Arden’s theorem",1,`
শেষ অক্ষর 1 এমন সব বাইনারি শব্দের RE বের করো। X দিয়ে q₀ থেকে এবং Y দিয়ে q₁ থেকে গ্রহণে পৌঁছানোর বাকি শব্দ বোঝাই।|Find a regular expression for words ending in 1. X and Y denote the possible remaining words leading to acceptance from q₀ and q₁.
→ q₀ ↺0   ─1→   ◎ q₁ ↺1   ─0→ q₀|শেষে 1 দেখলেই q₁। 0 দেখলে আবার q₀। শুরুতে কিছুই পড়িনি, তাই q₀ চূড়ান্ত নয়।|A 1 sends either state to q₁. A 0 resets to q₀. The empty input has no last 1, so start in nonfinal q₀.
X = 0X + 1Y     Y = ε + 0X + 1Y|তীরের অক্ষর আগে, গন্তব্যের বাকি শব্দ পরে। + মানে বিকল্প। q₁-এ আর কিছু না পড়েও থামা যায় বলে শুধু Y-তে ε।|Write the edge symbol before the destination language. Plus means choice. Only Y includes ε because q₁ alone can stop immediately.
Y = ε + X   ⇒   X = (0+1)X + 1|Y-এর শেষ দুই পদই X। বদলে দিলে 1(ε+X)=1+1X। এবার 0X আর 1X এক করো।|The last two terms of Y equal X. Distribute 1 over ε+X, then combine 0X and 1X.
X = AX+B ⇒ X = A*B ⇒ (0+1)*1|ε যদি A-তে না থাকে, সমাধান একটিই। A যতবার খুশি নিয়ে শেষে B বসে। X=XA+B লিখলে বিপরীত ক্রমে BA* হতো। 101 চলে, 110 চলে না।|When A excludes ε the solution is unique. Repeat A any number of times before B. For X=XA+B the answer would be BA*. Test 101 versus 110.
X = aX+b হলে কী হবে?|Solve X = aX+b.|a*b। b থেকে শুরু করে ab, aab পাওয়া যায়। ba নয়।|a*b generates b, ab and aab but not ba.
`);
board([10],'Mealy ↔ Moore',1,`
সর্বশেষ অক্ষর 1 হলে আউটপুট 1, না হলে 0। এক অবস্থার Mealy থেকে Moore আঁকো।|Output 1 exactly when the last symbol read is 1. Turn a one-state Mealy machine into Moore form.
q ─0/0→ q    q ─1/1→ q|স্ল্যাশের বাঁয়ে ইনপুট, ডানে আউটপুট। একই গন্তব্যে দুটো আলাদা আউটপুট আসছে। q-এর ভেতরে একটিমাত্র মান লিখলে একটি হারাবে।|Read each label as input/output. The same destination receives two different outputs. One output inside q cannot represent both.
q₀/0     q₁/1|গন্তব্যকে পাওয়া আউটপুট অনুসারে ভাগ করো। শুরুর অতিরিক্ত মান 0 ধরে q₀ থেকে শুরু করছি।|Split by incoming output. We choose q₀ as the start with an extra initial output of 0.
q₀ : 0→q₀, 1→q₁    q₁ : 0→q₀, 1→q₁|দুটিই পুরোনো q-এর কপি। তাই উভয় সারির নিয়ম এক। উল্টো রূপান্তরে গন্তব্যের মানটি তীরের ওপর বসাও।|Both copies inherit the old transitions. To go back, label each arrow with its destination’s output.
101 → Mealy 101 · Moore 0101|Moore-এর প্রথম 0 কোনো ইনপুটের উত্তর নয়। সেটি আলাদা করলে প্রতি অক্ষরের উত্তর মিলে যায়।|Moore emits before reading. Remove that initial 0 to compare the responses symbol by symbol.
00 পড়লে আউটপুট কী?|What do we get on 00?|Mealy 00, Moore 000। তিনটি অবস্থান, দুটি চাল।|Mealy 00, Moore 000. Three visits, two moves.
`);
board([12,15],'Star height',0,`
(a*b*)* লিখতে তিনটি তারকা লাগে। তার মানে কি উচ্চতা তিন? এখানে শুধু union, concatenation ও star ব্যবহার করব।|There are three stars in (a*b*)*. Is its height three? We use ordinary expressions with union, concatenation and star.
h(a)=0   h(a*)=1|একটি অক্ষরে পুনরাবৃত্তি নেই। কোনো অংশের চারপাশে তারকা বসালে তার গভীরতা এক বাড়ে।|A letter has depth zero. Wrapping an expression in a star adds one level.
h(a*b*) = max(1,1) = 1|পাশাপাশি থাকা তারকা একটির ভেতরে অন্যটি নয়। পাশাপাশি বা + হলে দুদিকের বড় গভীরতা নাও।|The stars are siblings. Both concatenation and union take the maximum of the two heights.
h((a*b*)*) = 1+1 = 2|বাইরেরটি ভেতরের দুই তারকাকেই ঘিরেছে। একটি অক্ষর থেকে বাইরে হাঁটলে সর্বোচ্চ দুটি তারকা পার হও।|The outer star encloses both inner stars. A path outward from either letter crosses two stars.
(a*b*)* ≡ (a+b)*   ⇒   h(L)=1|প্রতি ব্লকে একা a বা একা b নেওয়া যায়। তাই যেকোনো শব্দ হয়। ভাষার উচ্চতা সমতুল্য সব RE-এর সর্বনিম্ন। তারকা ছাড়া সসীম ভাষা হয়, তাই এখানে শূন্য চলে না।|Each block can supply a single a or b, so all words are possible. Language height is the least over equivalent expressions. Star-free expressions in these restricted operations are finite, so zero cannot suffice.
(a*)* এর expression আর language height কত?|Give both heights for (a*)*.|লেখাটির ২, ভাষার ১। কারণ (a*)* = a*।|Expression 2, language 1 since (a*)* = a*.
`);
board([7,29],'L-graph · Bracket tracks',2,`
এখানে L-graph বলতে ইনপুটের পাশাপাশি আলাদা বন্ধনীর হিসাব রাখা গ্রাফ বোঝাচ্ছি। এক ট্র্যাকে aabb পরীক্ষা করো।|Here an L-graph carries separate bracket records alongside its input. Test aabb on a single track.
→ p ↺ a/(    p ─b/)→ ◎ q    q ↺ b/)|a পড়লে ( লেখো। প্রথম b পড়লে q-তে গিয়ে ) লেখো। q থেকে a-এর তীর নেই। তাই a-গুলো আগে আসবে।|On a record an opening bracket. The first b moves to q and closes one. No a edge leaves q, enforcing block order.
aa → ((   ·   aab → (()|খোলা বন্ধনীর সংখ্যা দুই থেকে এক হলো। বন্ধনী ইনপুটের অংশ নয়, পথটি ঠিক আছে কি না তার আলাদা হিসাব।|Two unmatched opens become one. Brackets are an auxiliary record, not extra input.
aabb → (()) ✓    abb → ()) ✗|শেষে q-তে পৌঁছালেই হবে না। আগে না খুলে বন্ধ করা যাবে না এবং শেষে কোনো জোড়া বাকি থাকতে পারবে না। তাই এখানে aⁿbⁿ, n≥1।|Reaching q alone is insufficient. No prefix may close too many, and nothing may remain open. This gives aⁿbⁿ for n≥1.
track 1 : ()    track 2 : []|দুটি স্বাধীন ট্র্যাক থাকলে প্রতিটি আলাদা পরীক্ষা করতে হয়। বন্ধনীর পরীক্ষা মুছে সাধারণ NFA করলে এই উদাহরণে abb-ও চলে আসবে।|With two independent tracks check each separately. Simply erasing the bracket constraints would incorrectly allow abb here.
aab কোথায় ব্যর্থ?|Why does aab fail?|q-তে পৌঁছালেও একটি ( বাকি।|The path ends at q but one open remains.
`);
board([24,23],'Greibach Normal Form · GNF',2,`
S → AB, A → Aa অথবা b, B → c। প্রতি নিয়মের প্রথমে একটি terminal, তারপর শুধু variable রাখতে হবে।|Convert S → AB, A → Aa or b, B → c. Each right side must begin with a terminal followed only by variables.
A ⇒ Aa ⇒ Aaa ⇒ baa|A নিজেকে বাঁয়ে রাখে। সরাসরি বসাতে থাকলে থামবে না। k বার a যোগ করে b নিলে ঠিক baᵏ পাওয়া যায়।|Direct substitution keeps A at the left forever. After k recursive steps the base rule yields exactly baᵏ.
A → b ∣ bR     R → a ∣ aR|R এক বা তার বেশি a দেয়। একটিও a না থাকলে A → b দরকার। R → ε লিখিনি, তাই নতুন খালি নিয়মও নেই।|R produces a positive run of a. The separate A → b handles zero copies without adding an empty rule.
S → bB ∣ bRB     B → c     R → a ∣ aR|AB-র প্রথম A-র দুই বিকল্প বসাও। A আর কোথাও নেই, তাই সরাও। এখন প্রতিটি ডানপাশ ছোট হাতের অক্ষর দিয়ে শুরু।|Substitute both alternatives into AB. A is now unreachable. Every remaining right side starts with a terminal and has only variables after it.
S ⇒ bRB ⇒ baRB ⇒ baaB ⇒ baac|চার অক্ষরে চার চাল। মূল ব্যাকরণেও একইভাবে শুরুতে b, শেষে c এবং মাঝে যেকোনো সংখ্যক a।|Four letters take four steps. Both grammars produce exactly b, any number of a symbols, then c.
S → baB কি GNF? মেরামত করো।|Is S → baB in GNF? Repair it.|না। দ্বিতীয় terminal ঢাকতে X → a এবং S → bXB নাও।|No. Introduce X → a and write S → bXB.
`);
board([22,27,60],'Operator precedence · Shift & reduce',1,`
id + id * id পার্স করো। id একটি সম্পূর্ণ নামের টোকেন। *-এর অগ্রাধিকার + থেকে বেশি, সমান হলে বাঁ দিক আগে।|Parse id + id * id. Each id is one name token. Multiplication binds tighter than addition. Equal operators associate left.
E → E+E ∣ E*E ∣ id|এটি operator grammar-এর উদাহরণ। খালি নিয়ম নেই, পরপর দুই variable নেই। তবু অস্পষ্ট। নিচে বাইরে থেকে দেওয়া precedence দিয়ে দ্বন্দ্ব মেটাচ্ছি।|This operator grammar has no empty rule or adjacent variables. It remains ambiguous. We resolve conflicts using the stated external precedence rules.
$ E + E    ·    * id $|$ সীমানা। বাঁয়ে স্ট্যাক, ডানে অপঠিত অংশ। id তুলে E বানিয়েছি দুবার। Shift মানে ইনপুট থেকে তোলা, reduce মানে ডানপাশ বদলে বামপাশ বসানো।|The dollar marks a boundary. Stack is left, unread tokens right. We shifted each of the first two ids and reduced each to E.
$ E + E * E    ·    $|স্ট্যাকের শেষ operator +, সামনে বেশি শক্তিশালী *। তাই এখন যোগ না করে * ও id তুলে id-কে E বানাও।|The incoming * outranks the stacked +. Shift * and the last id, then reduce id to E instead of adding early.
$ E + E → $ E    ·    $|আগে E*E-কে E করো, তারপর E+E-কে E। ইনপুট শেষ এবং একটি E আছে, তাই গ্রহণ। ফল id+(id*id)।|Reduce E*E first, then E+E. With one E and no input left we accept. The grouping is id+(id*id).
id+id+id-তে দ্বিতীয় + এলে কী করবে?|What happens at the second + in id+id+id?|সমান অগ্রাধিকার, বাঁ দিক আগে। প্রথম যোগটি reduce করো।|Equal precedence and left associativity mean reduce the first sum.
`);
board([28,30,65],'PDA · Two independent counts',2,`
0ⁿ1ᵐ2ᵐ3ⁿ, m,n≥0। 0012233 আর 00112233 আলাদা করো। স্ট্যাকের মাথা বাঁয়ে।|Recognize 0ⁿ1ᵐ2ᵐ3ⁿ with m,n≥0. Compare 0012233 and 00112233. Stack top is left.
0 → A    1 → B    2 → pop B    3 → pop A|সবচেয়ে শেষে জমা 1-এর হিসাব আগে মেটে। তাই ভেতরের জোড়ায় B, বাইরের জোড়ায় A। অবস্থায় রাখো সর্বশেষ ব্লকের নম্বর। ছোট নম্বরে ফেরা চলবে না।|The inner count must be paid off first. Use B for inner pairs and A for outer pairs. Track the latest block in the state and forbid any decrease.
0011 : Z → AZ → AAZ → BAAZ → BBAAZ|Z তলার চিহ্ন। মাথায় X থাকলে 0 পড়ে AX এবং 1 পড়ে BX বসাও। পুরোনো X সরিয়ে ফেললে আগের হিসাব হারাবে।|Z marks bottom. Replace top X by AX on 0 or BX on 1, preserving the old top under the new marker.
2233 : BBAAZ → BAAZ → AAZ → AZ → Z|প্রতি 2-তে B, প্রতি 3-এ A সরাও। পুরো ইনপুট শেষে Z একা থাকলে গ্রহণ। ε এবং 0033-ও বৈধ কারণ শূন্য দৈর্ঘ্যের ব্লক চলে।|Each 2 removes B and each 3 removes A. Accept at end with Z alone. Empty input and 0033 work because blocks may have length zero.
00122 : BAAZ → AAZ → ✗|প্রথম 2 একমাত্র B সরায়। দ্বিতীয় 2-এর জন্য মাথায় A, তাই এখানেই থামো। পরে 33 এলেও ভুল ঠিক হবে না।|The first 2 uses the only B. The second sees A and fails immediately, regardless of the remaining 33.
0123 আর 0312-এর সংখ্যা এক। দুটোই চলে?|0123 and 0312 have equal counts. Do both work?|শুধু 0123। 3-এর পর 1 এলে ব্লকের ক্রম ভাঙে।|Only 0123. Going from 3 back to 1 breaks block order.
`);
board([4,54],'C · DFA for even ones',0,`
0 ও 1 ছাড়া অন্য ইনপুট বাতিল করো। জোড় সংখ্যক 1 আছে কি না দেখার জন্য চলমান অবস্থাই যথেষ্ট।|Reject symbols outside 0 and 1. To recognize an even number of ones, store only the current parity.
E : 0→E, 1→O     O : 0→O, 1→E|E জোড়, O বিজোড়। E-কে 0 ও O-কে 1 ধরো। শুরুতে 1 নেই, তাই E-তে শুরুর তীর আর দ্বিবৃত্ত দুটোই দাও।|Encode even E as 0 and odd O as 1. Start in accepting E since zero ones is even. Draw both the incoming start arrow and the double circle there.
odd = 1 - odd|শুধু 1 পেলে 0 হয় 1 এবং 1 হয় 0। ইনপুট 0 হলে আগের অবস্থাই রাখো।|Only on a 1, toggle 0 to 1 or 1 to 0. On a zero keep the current state.
10110 : E → O → O → E → O → O|শেষে O, তাই Reject। একবার পুরো শব্দ পড়ি, স্থির কয়েকটি চলক লাগে। সময় O(n), অতিরিক্ত জায়গা O(1)।|End in O and reject. One pass and a fixed number of variables give O(n) time and O(1) extra space.
খালি লাইন, 11 আর 102 দিলে কী দেখাবে?|What about a blank line, 11 and 102?|যথাক্রমে Accept, Accept, Invalid। খালি লাইনে লুপ একবারও চলে না।|Accept, Accept and Invalid. A blank line takes no loop iterations.
`);
const parityC=String.raw`#include <stdio.h>

int main(void) {
    int ch, odd = 0;
    while ((ch = getchar()) != EOF && ch != '\n') {
        if (ch == '1') {
            odd = 1 - odd;
        } else if (ch != '0') {
            puts("Invalid");
            return 0;
        }
    }
    puts(odd ? "Reject" : "Accept");
    return 0;
}`;
board([51,8],'DIU · Fall 2026 · Midterm Q1(b)',1,`
00111 শব্দটি টেবিল দিয়ে পরীক্ষা করো। প্রথমে A, চূড়ান্ত D। প্রতি ধাপে একসঙ্গে সব সম্ভাব্য অবস্থা রাখো।|Trace 00111 in the given table. Start at A, accept at D. Keep all possible states together after each input.
0 : A→{A,B}, B→{C}, C→{D}, D→{D}   ·   1 : A→{A}, B→{C}, C→∅, D→{D}|কলামের মাথায় ইনপুট। ∅ মানে সেই পথ আর এগোয় না। ε হলে ইনপুট ছাড়াই চাল হতো।|Each input selects a column. ∅ kills that path. It differs from an ε move which consumes nothing.
ε → {A}    0 → {A,B}    00 → {A,B,C}|দ্বিতীয় 0-তে A থেকে A,B এবং B থেকে C। সেটের মধ্যে একই নাম একবারই লেখো।|On the second zero combine A,B from A with C from B. Write each state only once.
001 → {A,C}    0011 → {A}|প্রথম 1-এ C থেকে কিছু নেই। A দেয় A, B দেয় C। পরের 1-এ সেই C-ও বাদ।|The first 1 kills the old C branch but B supplies another C. On the second 1 that new C also dies.
00111 → {A}    {A} ∩ {D} = ∅|শেষ 1-এ শুধু A বেঁচেছে। D নেই বলে Reject। খাতায় শেষ সেট ও চূড়ান্ত সেটের ছেদ দেখালেই যুক্তি স্পষ্ট।|Only A survives the final 1. Reject because the final set misses D. Show the intersection in your written answer.
তৃতীয় অক্ষর 0 করলে 00011 কী হয়?|Change the third symbol to 0. What happens to 00011?|000-তে C থেকে D আসে। বাকি দুটি 1-এ D থেকে যায়। Accept।|At 000, C reaches D. D survives both ones, so accept.
`);
board([55,5],'DIU · Spring 2026 · Midterm Q2(b)(i)',1,`
MRT টিকিটে ৫, ১০, ২৫ টাকার নোট চলে। মোট ঠিক ২৫ চাই। অতিরিক্ত টাকা ফেরত দেওয়া হয় না।|An MRT ticket accepts notes of 5, 10 or 25. The total must be exactly 25 with no change.
→ q0   q5   q10   q15   q20   ◎ q25   T|প্রতি বৃত্তে বর্তমান মোট। T মানে ২৫ ছাড়িয়েছে। একমাত্র q25 দ্বিবৃত্ত। এখানে 10 একটি নোট, দুটি বাইনারি অঙ্ক নয়।|Draw one circle per running total, one trap T and a double circle only at q25. A 10 is one token.
5,10,25 →   q0:(q5,q10,q25)   q5:(q10,q15,T)   q10:(q15,q20,T)|সারির বর্তমান মানের সঙ্গে কলামের নোট যোগ করো। যেমন q5 থেকে 25 পেলে 30, তাই T।|Columns are 5,10,25 in order. Add each note to the row total. From q5 a note of 25 overshoots, hence T.
q15:(q20,q25,T)   q20:(q25,T,T)   q25:(T,T,T)   T:(T,T,T)|২৫ হওয়ার পরও নোট এলে বেশি হবে। T থেকে আর ফেরা যায় না কারণ কোনো নোটই ঋণাত্মক নয়।|Any extra note after 25 overshoots. No negative note can bring the trap back.
10,10,5 → q10 → q20 → q25 ✓|শেষ ৫ বাদ দিলে q20-তে শেষ। কম টাকা দিলে প্রত্যাখ্যান, কিন্তু q20 ফাঁদ নয় কারণ পরে ৫ পেলে চলে।|Without the last 5 the run ends at q20 and rejects. It is not a trap because appending 5 can still help.
25,5 কি গ্রহণযোগ্য?|Does 25,5 work?|না। q25 → T। ইনপুট শেষ হওয়ার আগে সিদ্ধান্ত নয়।|No. q25 → T. Decide only at end of input.
`);
board([60,21,22],'DIU · Fall 2026 · Final Q1(a)',2,`
“the boys and the girls and the boys”। S → S and S ∣ NP, NP → N ∣ Det N, Det → the, N → boys ∣ girls। প্রতিটি দলে the আছে বলে Det N নেব।|Parse “the boys and the girls and the boys” using S → S and S ∣ NP, NP → N ∣ Det N, Det → the, N → boys ∣ girls. Each phrase needs Det N.
B = the boys    G = the girls    & = and|পরের লাইনে জায়গা বাঁচাতে B,G দিয়ে সম্পূর্ণ তৈরি শব্দগুচ্ছ বোঝাব। এগুলো নতুন variable নয়। LMD-তে S ⇒ NP ⇒ Det N ⇒ the N ⇒ the boys। girls-এর জন্য শেষ শব্দ বদলাও।|B and G abbreviate finished phrases, not new variables. In LMD expand S ⇒ NP ⇒ Det N ⇒ the N ⇒ the boys. Replace boys with girls for G.
LMD : S ⇒ S & S ⇒ S & S & S ⇒* B & S & S ⇒* B & G & S ⇒* B & G & B|দ্বিতীয় চালটি বাঁয়ের S-এ। ⇒* মানে কয়েক ধাপ একসঙ্গে দেখানো। প্রতি B বা G-র জন্য আগের লাইনের চারটি চাল খাতায় খুলে লেখো।|Expand the left S in the second move. Each ⇒* compresses the four phrase steps above. Expand them on paper for a full derivation.
RMD : S ⇒ S & S ⇒* S & B ⇒ S & S & B ⇒* S & G & B ⇒* B & G & B|এবার ডানের S আগে শেষ করো। প্রতিটি B-তে S ⇒ NP ⇒ Det N ⇒ Det boys ⇒ the boys। এখানে N আগে বদলাতে হয়।|Finish the rightmost S first. For B use S ⇒ NP ⇒ Det N ⇒ Det boys ⇒ the boys. N precedes Det in this expansion.
A : ((B & G) & B)    B : (B & (G & B))|প্রথমটির মূলের বাঁ পাশে জোড়া, দ্বিতীয়টির ডানে। একই শব্দে আলাদা গাছ হওয়াই দ্ব্যর্থতার প্রমাণ। এক গাছের LMD ও RMD পাওয়া একা প্রমাণ নয়।|The pair is the left child of the root in one tree and the right child in the other. Two structures prove ambiguity. LMD and RMD of one tree alone do not.
দুটি গুচ্ছ B & G হলে এই দ্ব্যর্থতা থাকে?|Does B & G alone have the same ambiguity?|না। একটিমাত্র and আছে। মূলের বিভাজন আর দুইভাবে করা যায় না।|No. One and forces the only root split.
`);
board([63,62,28],'DIU · Spring 2025 · Final Q1(a)',1,`
L = {0ⁿ1²ⁿ : n≥1}। 000111111 পরীক্ষা করো। Z তলা, A একটির বিপরীতে একটি 1 লাগবে। মাথা বাঁয়ে।|Test 000111111 for L = {0ⁿ1²ⁿ : n≥1}. Z is bottom. Each A reserves one future 1. Stack top is left.
→ s ─0,Z/AAZ→ p     p ↺ 0,A/AAA|প্রথম 0 বাধ্যতামূলক বলে s আলাদা। X/Y মানে মাথার X সরিয়ে Y বসাও। পুরোনো A সরিয়ে তিনটি বসালে নিট দুইটি বাড়ে।|A separate start requires a first zero. X/Y replaces X by Y. Replacing one A with three adds exactly two.
p ─1,A/ε→ r    r ↺ 1,A/ε    r ─ε,Z/Z→ ◎ f|প্রথম 1 থেকে শুধু তুলবে। r-এ 0-এর রাস্তা নেই। শেষ তীরে ইনপুট খরচ নেই, Z থাকে। f-তে ইনপুটও শেষ হতে হবে।|Pop from the first one onward. No zero transition leaves r. The last edge consumes nothing and keeps Z. All input must be gone for acceptance.
(s,000111111,Z) ⊢ (p,00111111,AAZ) ⊢ (p,0111111,AAAAZ) ⊢ (p,111111,AAAAAAZ)|প্রতি ত্রয়ীতে অবস্থা, অপঠিত অংশ, স্ট্যাক। তিনটি 0 পড়ায় ছয়টি A।|Each triple shows state, unread word and stack. Three zeros create six markers.
(r,11111,AAAAAZ) ⊢ (r,1111,AAAAZ) ⊢ (r,111,AAAZ) ⊢ (r,11,AAZ) ⊢ (r,1,AZ) ⊢ (r,ε,Z) ⊢ (f,ε,Z)|ছয়টি 1 ছয়টি A সরায়। শেষ ε চালে f, তাই গ্রহণ। 1 বেশি হলে Z-তে আর 1 পড়া যায় না।|Six ones remove six markers. The final ε move accepts. An extra one cannot be consumed on Z.
00111-এ কেন থামতে হয়?|Why does 00111 fail?|চার A থেকে তিনটি উঠে একটি বাকি। Z দেখা যায় না, তাই f-তে যাওয়া যায় না।|One of four markers remains. It hides Z and blocks the final move.
`);
board([67,26],'CFL · Pumping proof',2,`
aⁱbʲcᵏ, i<j<k। প্রমাণের জন্য ধরে নিই ভাষাটি CFL। p হলো pumping length। একবারের উদাহরণ দিয়ে সব ভাগের প্রমাণ হয় না।|Assume the language aⁱbʲcᵏ with i<j<k is context-free. Let p be the pumping length. One example cannot settle all decompositions.
w = aᵖ bᵖ⁺¹ cᵖ⁺² = uvxyz    ·    ∣vxy∣ ≤ p    ·    ∣vy∣ > 0|মাঝের b-ই p+1টি। তাই ছোট জানালা একই সঙ্গে a ও c ছুঁতে পারে না। v আর y দুটিকে একই সংখ্যক বার নিতে হবে।|There are p+1 middle symbols. The window cannot touch both outer blocks. Repeat v and y by the same exponent.
a,b : uv²xy²z    ·    (3,4,5) → (3,5,5)|c অপরিবর্তিত। একটি b-ও বাড়লে b অন্তত p+2। না বাড়লে a অন্তত p+1। যথাক্রমে দ্বিতীয় বা প্রথম কঠোর অসমতা ভাঙে।|The c count stays fixed. Any increase in b reaches at least p+2. Otherwise a reaches at least p+1. One strict inequality fails.
b,c : uxz    ·    (3,4,5) → (3,3,4)|a অপরিবর্তিত। b কমলে b সর্বোচ্চ p। নইলে c কমে সর্বোচ্চ p+1। এখানেও সমতা হলেই যথেষ্ট।|The a count stays fixed. Losing any b makes b at most p. Otherwise c falls to at most p+1. Equality already violates strict order.
∀ split ∃ t ≥ 0 : uvᵗxyᵗz ∉ L|এক ব্লকের ভাগও এই দুই ক্ষেত্রের মধ্যে পড়ে। ক্রম ভাঙলে এমনিতেই বাদ। সব ভাগে অন্তত একবার ব্যর্থ হওয়ায় শুরুর ধারণা ভুল।|Single-block windows fit these cases too. Broken order also rejects. Every legal split fails for some exponent, contradicting the assumption.
b ও c দুটোই বদলালে সবসময় দ্বিগুণ করা যায় না কেন?|Why not always double when both b and c change?|একটি b ও দুটি c বাড়ালে (3,4,5) থেকে (3,5,7) হয়, এখনও ঠিক। তাই এই ক্ষেত্রে বাদ দিই।|Adding one b and two c symbols gives (3,5,7), still ordered. Pump down instead.
`);
const originalGuide=learnerGuide, originalPractice=practiceMarkup;
function boardPanel(en,id=-1){
 const list=boards.map((b,k)=>[b,k]).filter(([b])=>id<0||b.ids.includes(id));
 if(!list.length)return '';
 const tr=(b,e)=>en?e:b;
 return '<section class="panel workroom"><h2>'+tr('ধাপে ধাপে সমাধান','Worked solutions')+'</h2>'+list.map(([b,k])=>'<details data-board="'+k+'"><summary><span>'+tr(['সহজ','মাঝারি','কঠিন'][b.level],['Easy','Medium','Hard'][b.level])+'</span>'+esc(b.title)+'</summary><div class="workbody">'+workBody(k,0,en)+'</div></details>').join('')+'</section>';
}
function workBody(k,n,en){
 const b=boards[k],idx=+en,tr=(a,c)=>en?c:a;
 const step=(r,j)=>'<li><code>'+esc(r[0])+'</code>'+(b.ids[0]===60&&j===3?pairTrees():'')+'<p>'+esc(r[1+idx])+'</p></li>';
 return '<p>'+esc(b.intro[idx])+'</p><ol>'+b.lines.slice(0,n+1).map(step).join('')+'</ol><div class="worknav"><button data-move="'+(n-1)+'" '+(n===0?'disabled':'')+'>'+tr('আগের ধাপ','Back')+'</button><strong>'+(n+1)+' / '+b.lines.length+'</strong><button data-move="'+(n+1)+'" '+(n+1===b.lines.length?'disabled':'')+'>'+tr('পরের ধাপ','Next')+'</button>'+(n+1<b.lines.length?'<button data-move="'+(b.lines.length-1)+'">'+tr('সব দেখো','Show all')+'</button>':'')+'</div>'+(b.title.startsWith('C ·')?'<pre>'+esc(parityC)+'</pre>':'')+(n===b.lines.length-1?'<details class="workcheck"><summary>'+tr('নিজে চেষ্টা করো · ','Try it · ')+esc(b.check[idx])+'</summary><p>'+esc(b.check[2+idx])+'</p></details>':'')+'<button class="prereq-link" data-lesson="'+b.ids[0]+'">'+tr('সম্পর্কিত পাঠ ও ল্যাব','Related lesson and lab')+' → '+esc(lessons[b.ids[0]].t)+'</button>';
}
learnerGuide=en=>originalGuide(en)+boardPanel(en);
practiceMarkup=(id,en)=>boardPanel(en,id)+originalPractice(id,en);
document.addEventListener('click',event=>{
 const btn=event.target.closest('[data-move]');
 if(!btn||btn.disabled)return;
 const panel=btn.closest('[data-board]'),body=panel.querySelector('.workbody');
 const n=Number(btn.dataset.move);
 body.innerHTML=workBody(Number(panel.dataset.board),n,document.documentElement.lang==='en');
 const target=body.querySelector('li:last-child');
 target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'center'});
});
board([55,5],'DIU · Fall 2026 · Midterm Q2(b)(iii)',2,`
FACULTY-001 থেকে FACULTY-982 পর্যন্ত ID চেনো। প্রতিটি তীর ঠিক এক অক্ষর পড়ে। এক হাজার বৃত্ত না এঁকে বাকি অঙ্কে কী বাধা আছে তা মনে রাখো।|Recognize IDs FACULTY-001 through FACULTY-982. Each edge consumes one character. Track constraints on remaining digits instead of drawing a thousand states.
→ s ─F→ f ─A→ fa ─C→ fac ─U→ u ─L→ l ─T→ t ─Y→ y ─-→ P|প্রথমে হুবহু FACULTY- চাই। শেষ তীরের ইনপুট হাইফেন। যেকোনো ভুল অক্ষর T ফাঁদে যাবে।|Require the literal prefix, including the hyphen on the last edge. Send every unspecified input to trap T.
P ─0→ A    P ─1…8→ B    P ─9→ C|শতকের ঘর 0 হলে 000 বাদ দিতে হবে। 1 থেকে 8 হলে যেকোনো দুই অঙ্ক চলে। 9 হলে বাকি অংশ 82 ছাড়াতে পারবে না।|Hundreds digit 0 needs a lower-bound check. Digits 1 to 8 allow any two digits. With 9, the remaining pair must be at most 82.
A : 0→D, 1…9→E    B : 0…9→E    C : 0…7→E, 8→H, 9→T|দশকের পর D মানে 00, H মানে 98। E মানে শেষ অঙ্কে কোনো বাধা নেই। C থেকে 9 মানে অন্তত 990, তাই ফাঁদ।|After tens, D remembers 00 and H remembers 98. E allows any final digit. From C a 9 means at least 990, so reject.
D ─1…9→ ◎ Q    E ─0…9→ ◎ Q    H ─0…2→ ◎ Q|শুধু Q চূড়ান্ত। বাকি সব অনুল্লিখিত তীর, Q থেকে যেকোনো বাড়তি অক্ষর এবং T-এর সব তীর T-তে।|Only Q accepts. Every missing transition, any extra character from Q and all transitions from T go to T.
982 : P → C → H → Q ✓    983 : P → C → H → T ✗|একই 98 পড়েও শেষ অঙ্কে সিদ্ধান্ত আলাদা হয়। 00-এর পরে 0-ও নিষিদ্ধ, তাই 000 বাদ।|Both share 98 but the last digit separates them. D also excludes 000 by refusing a final zero.
FACULTY-01 আর FACULTY-010 কি দুটোই চলবে?|Do FACULTY-01 and FACULTY-010 both work?|01 পড়লে E, চূড়ান্ত নয়। 010 পড়লে Q। ঠিক তিন অঙ্ক আবশ্যক।|01 ends at nonfinal E. 010 ends at Q. Exactly three digits are required.
`);
function pairTrees(){
 const leaf=x=>'<div><b>S</b><div>NP</div><div>Det · N</div><small>the '+x+'</small></div>';
 const join=(a,b)=>'<div><b>S</b><div class="branches">'+a+'<span>and</span>'+b+'</div></div>';
 const b=leaf('boys'),g=leaf('girls');
 return '<div class="twoTrees">'+join(join(b,g),b)+join(b,join(g,b))+'</div>';
}
