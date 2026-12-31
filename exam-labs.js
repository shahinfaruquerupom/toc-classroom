"use strict";
/* Additional exam simulators and the coverage dashboard. */
Object.assign(definitions,{
 "exam-nfa":{input:"00111",label:"Binary input (0/1)",regex:/^[01]{0,24}$/},
 "exam-suffix":{input:"101010",label:"Binary input (0/1)",regex:/^[01]{0,24}$/},
 "exam-parity":{input:"10100",label:"Binary input (0/1)",regex:/^[01]{0,24}$/,choices:[["eo","Even 0 AND odd 1"],["oo","Odd 0 AND odd 1"],["or","Even 0 OR odd 1"],["mod","1 count divisible by 3"]],choiceLabel:"শর্ত"},
 "ticket":{input:"5,10,10",label:"Notes: 5,10,25 (comma দিয়ে)",regex:/^(?:(?:5|10|25)(?:,(?:5|10|25)){0,7})?$/},
 "exam-id":{input:"aabb",label:"String (a/b)",regex:/^[ab]{0,16}$/},
 "ratio-pda":{input:"000111111",label:"Binary input (0/1)",regex:/^[01]{0,16}$/},
 "pal-pda":{input:"10011c11001",label:"Binary palindrome (c optional)",regex:/^[01c]{0,18}$/},
 "mixed-pda":{input:"aabbbbcc",label:"String (abc অথবা a,b এবং $)",regex:/^[abc$]{0,16}$/},
 "ratio-pump":{input:"1",label:"y-এর দৈর্ঘ্য k (1–3)",regex:/^[123]$/},
 "ratio-tm":{input:"aaaabbbbbb",label:"Input (a/b)",regex:/^[ab]{0,18}$/},
 "three-tm":{input:"0111222",label:"Input (0,1,2)",regex:/^[012]{0,18}$/}
});
const examTypes=new Set(["exam-nfa","exam-suffix","exam-parity","ticket","exam-id","ratio-pda","pal-pda","mixed-pda","ratio-pump","ratio-tm","three-tm","ambig-tree"]);
const baseMakeFrames=makeFrames,baseRenderFrame=renderFrame;
makeFrames=function(){
 const l=lessons[index],type=l.sim,w=inputValue;
 if(!examTypes.has(type))return baseMakeFrames();
 frames=[];simData={type,w};const f=(label,info={})=>frames.push({label,...info});
 if(type==="exam-nfa"){
  const T={A:{0:["A","B"],1:["A"]},B:{0:["C"],1:["C"]},C:{0:["D"],1:[]},D:{0:["D"],1:["D"]}};simData.table=T;simData.states=Object.keys(T);simData.final=["D"];let active=["A"];
  f("δ*({A}, ε) = {A}",{active:[...active],pos:0});
  for(let i=0;i<w.length;i++){const a=w[i],old=active;active=[...new Set(old.flatMap(q=>T[q][a]))].sort();f("{"+old.join(",")+"} —"+a+"→ {"+active.join(",")+"}",{active:[...active],pos:i+1,read:a});}
  let ok=active.includes("D");f((ok?"Accept":"Reject")+": final D "+(ok?"active set-এ আছে।":"active set-এ নেই।"),{active,pos:w.length,result:ok});
 }else if(type==="exam-suffix"){
  const T={q0:{0:["q1"],1:["q0"]},q1:{0:["q1"],1:["q2"]},q2:{0:["q3"],1:["q0"]},q3:{0:["q1"],1:["q2"]}};simData.table=T;simData.states=Object.keys(T);simData.final=["q3"];let state="q0";
  f("শুরু: q0 (কোনো matching suffix নেই)।",{active:[state],pos:0});for(let i=0;i<w.length;i++){let old=state;state=T[state][w[i]][0];f(old+" —"+w[i]+"→ "+state,{active:[state],pos:i+1,read:w[i]});}f(state==="q3"?"Accept: শেষে 010।":"Reject: শেষে 010 নেই।",{active:[state],pos:w.length,result:state==="q3"});
 }else if(type==="exam-parity"){
  let mod=choiceValue==="mod",states=mod?["0","1","2"]:["EE","EO","OE","OO"],T={};for(let q of states){T[q]=mod?{0:[q],1:[String((Number(q)+1)%3)]}:{0:[(q[0]==="E"?"O":"E")+q[1]],1:[q[0]+(q[1]==="E"?"O":"E")]};}
  let final=mod?["0"]:choiceValue==="oo"?["OO"]:choiceValue==="or"?["EE","EO","OO"]:["EO"];simData.table=T;simData.states=states;simData.final=final;
  let q=states[0];f("শুরু: "+q,{active:[q],pos:0});for(let i=0;i<w.length;i++){let old=q;q=T[q][w[i]][0];f(old+" —"+w[i]+"→ "+q,{active:[q],pos:i+1,read:w[i]})}let ok=final.includes(q);f("শেষ state "+q+" — "+(ok?"Accept":"Reject"),{active:[q],pos:w.length,result:ok});
 }else if(type==="ticket"){
  const notes=w?w.split(",").map(Number):[];simData.notes=notes;let total=0;f("শুরু: 0 টাকা।",{total:0,pos:0});for(let i=0;i<notes.length;i++){let old=total;total=total==="dead"||total+notes[i]>25?"dead":total+notes[i];f(old+" + "+notes[i]+" → "+total,{total,pos:i+1});}f(total===25?"২৫ টাকা সম্পূর্ণ, টিকিট দেওয়া হবে।":"Reject: ঠিক ২৫ টাকা হয়নি।",{total,pos:notes.length,result:total===25});
 }else if(["exam-id","ratio-pda","pal-pda","mixed-pda"].includes(type)){
  let stack=["Z₀"],pos=0,q=type==="ratio-pda"?"q0":type==="pal-pda"?"push":"q0",err=false;const ID=()=> "("+q+", "+(w.slice(pos)||"ε")+", "+[...stack].reverse().join("")+")";
  function frame(label,extra={}){f(label+" · "+ID(),{stack:[...stack],pos,state:q,id:ID(),...extra})}
  function reject(reason){q="reject";frame(reason,{result:false});err=true}
  function accept(){q="f";frame("Accept: input সম্পূর্ণ এবং stack bottom।",{result:true})}
  frame("Initial ID");
  if(type==="exam-id"){
   q="q1";frame("ε move: input unchanged।");
   while(pos<w.length&&!err){const ch=w[pos];if(q==="q1"&&ch==="a"){stack.push("A");pos++;frame("a consume; A push।")}
    else if(ch==="b"&&stack.length>1&&["q1","q2"].includes(q)){q="q2";stack.pop();pos++;frame("b consume; A pop।")}
    else reject("No valid transition; Reject।");}
   if(!err){if(q==="q2"&&stack.length===1){q="q3";frame("ε move q2→q3।");accept()}else reject("Final state পৌঁছানো যায়নি।")}
  }else if(type==="ratio-pda"){
   while(pos<w.length&&!err){let ch=w[pos];if(ch==="0"&&q!=="q2"){q="q1";stack.push("A","A");pos++;frame("0 consume, দুই A push।")}else if(ch==="1"&&stack.length>1){q="q2";stack.pop();pos++;frame("1 consume, একটি A pop।")}else reject("Order/stack mismatch।");}
   if(!err){if(q==="q2"&&stack.length===1)accept();else reject("Ratio ঠিক নয় বা input empty।")}
  }else if(type==="pal-pda"){
   let count=(w.match(/c/g)||[]).length,marked=count>0,mid=marked?w.indexOf("c"):Math.floor(w.length/2);
   if(count>1||(!marked&&w.length%2))reject("একটিমাত্র c অথবা even-length unmarked palindrome প্রয়োজন।");
   while(!err&&pos<mid){stack.push(w[pos]);pos++;frame("প্রথম অংশের symbol push।")}
   if(!err){q="pop";if(marked)pos++;frame(marked?"c consume → pop phase।":"Midpoint-এ ε-guess (একটি candidate path)।");}
   while(!err&&pos<w.length){let ch=w[pos];if(stack.at(-1)===ch&&stack.length>1){stack.pop();pos++;frame("Top matches "+ch+"; pop।")}else reject("Mismatch বা অতিরিক্ত symbol।")}
   if(!err){if(stack.length===1)accept();else reject("Unmatched stack symbol।")}
  }else if(w.includes("$")){
   q="before";while(pos<w.length&&!err){const ch=w[pos];if(ch==="$"&&q==="before"){q="after";pos++;frame("Separator consume; pop mode।")}else if((ch==="a"||ch==="b")&&q==="before"){stack.push("X");pos++;frame("Identifier push।")}else if((ch==="a"||ch==="b")&&q==="after"&&stack.length>1){stack.pop();pos++;frame("Identifier pop।")}else reject("Separator/count/order mismatch।")}
   if(!err){if(q==="after"&&stack.length===1)accept();else reject("দুই পাশে count সমান নয়।");}
  }else{
   while(pos<w.length&&!err){const ch=w[pos];if(q==="q0"&&ch==="a"){stack.push("A");pos++;frame("a push A।")}
    else if((q==="q0"||q==="q1")&&ch==="b"&&stack.at(-1)==="A"){q="q1";stack.pop();pos++;frame("b pop A।")}
    else if(q==="q1"&&ch==="b"&&stack.length===1){q="q2";stack.push("B");pos++;frame("Extra b push B।")}
    else if(q==="q2"&&ch==="b"){stack.push("B");pos++;frame("b push B।")}
    else if(["q2","q3"].includes(q)&&ch==="c"&&stack.at(-1)==="B"){q="q3";stack.pop();pos++;frame("c pop B।")}
    else reject("No valid transition।");}
   if(!err){if(q==="q3"&&stack.length===1)accept();else reject("Unmatched stack/phase।")}
  }
 }else if(type==="ratio-pump"){
  const k=Number(w),x="",y="0".repeat(k),z="0".repeat(3-k)+"1".repeat(9);
  f("p=3; w=000111111111; y-এর দৈর্ঘ্য "+k,{parts:[x||"ε",y,z],labels:["x","y","z"],zeros:3,ones:9});
  f("i=0: y বাদ দিলে "+z,{parts:[x||"ε","ε",z],labels:["x","y⁰","z"],zeros:3-k,ones:9});
  f("9 ≠ 3×"+(3-k)+"; pumped string language-এ নেই।",{parts:[z],labels:["xy⁰z"],zeros:3-k,ones:9,result:false});
 }else if(type==="ratio-tm"||type==="three-tm"){
  let syms=type==="ratio-tm"?["a","b"]:["0","1","2"],ratios=type==="ratio-tm"?[2,3]:[1,3,3],marks=["X","Y","Z"],tape=[...w,"□"],valid=type==="ratio-tm"?/^a*b*$/.test(w):/^0+1+2+$/.test(w);
  const add=(msg,head,state,extra={})=>f(msg,{tape:[...tape],head,state,...extra});
  add("Input tape শুরু।",0,"q_start");
  if(!valid){add("Reject: required block order/length নেই।",0,"q_reject",{result:false});return;}
  let r=0,failed=false;
  while(tape.includes(syms[0])&&!failed){
   r++;
   for(let j=0;j<syms.length&&!failed;j++)for(let k=0;k<ratios[j];k++){let at=tape.indexOf(syms[j]);if(at<0){add("Round "+r+": প্রয়োজনীয় "+syms[j]+" নেই; Reject।",tape.length-1,"q_reject",{result:false});failed=true;break;}tape[at]=marks[j];add("Round "+r+": "+syms[j]+" → "+marks[j]+" ("+(k+1)+"/"+ratios[j]+")",at,"mark_"+syms[j]);}
   if(!failed)add("Head বামে ফিরে পরের round।",0,"q_return");
  }
  if(!failed){let ok=syms.every(a=>!tape.includes(a));add(ok?"সব required groups matched; Accept।":"অতিরিক্ত unmarked symbol; Reject।",Math.max(0,tape.findIndex(a=>syms.includes(a))),ok?"q_accept":"q_reject",{result:ok});}
 }else if(type==="ambig-tree"){l.steps.forEach((s,i)=>f(s,{tree:i<2?"left":"right"}));}
};
function tableView(f){
 const states=simData.states,T=simData.table,final=simData.final;
 return '<div class="state-strip">'+states.map(q=>'<span class="state-chip '+(f.active.includes(q)?"on ":"")+(final.includes(q)?"final":"")+'" title="'+(final.includes(q)?"Final state":"State")+'">'+esc(q)+'</span>').join("")+'</div><table class="transition-table"><thead><tr><th>State</th><th>0</th><th>1</th></tr></thead><tbody>'+states.map(q=>'<tr class="'+(f.active.includes(q)?"active-row":"")+'"><td>'+((q===states[0])?"→ ":"")+(final.includes(q)?"★ ":"")+esc(q)+'</td>'+["0","1"].map(a=>'<td class="'+(f.read===a?"read-col":"")+'">'+esc(T[q][a].length?"{"+T[q][a].join(", ")+"}":"∅")+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
}
renderFrame=function(){
 baseRenderFrame();
 if(showingOverview||index<0||!$("#visual"))return;
 let type=lessons[index].sim;if(!examTypes.has(type))return;
 const f=frames[step],caption='<div class="sim-caption">'+esc(f.label)+'</div>';let html="";
 if(["exam-nfa","exam-suffix","exam-parity"].includes(type)){html='<div class="sim-row"><span class="tiny">ACTIVE STATE / TRANSITION TABLE</span>'+resultBadge(f)+'</div>'+symbolRow(inputValue,f.pos)+tableView(f)+caption;}
 else if(type==="ticket"){html='<div class="sim-row"><span class="tiny">MRT TICKET MACHINE</span>'+resultBadge(f)+'</div><div class="symbols">'+simData.notes.map((n,i)=>'<span class="symbol '+(i<f.pos?"read":i===f.pos?"current":"")+'">৳'+n+'</span>').join("")+'</div><div class="ticket-display">'+(f.total==="dead"?"DEAD":"৳"+f.total+' / ৳25')+'</div><div class="state-strip">'+[0,5,10,15,20,25,"dead"].map(x=>'<span class="state-chip '+(f.total===x?"on ":"")+(x===25?"final":"")+'">'+x+'</span>').join("")+'</div>'+caption;}
 else if(["exam-id","ratio-pda","pal-pda","mixed-pda"].includes(type)){
  html='<div class="sim-row"><span class="tiny">STATE: '+esc(f.state)+'</span>'+resultBadge(f)+'</div>'+symbolRow(inputValue,f.pos)+'<div class="stack-zone"><div><div class="stack-label">STACK (TOP)</div><div class="stack-box">'+f.stack.map((v,i)=>'<div class="stack-item '+(i===0?"bottom":"")+'">'+esc(v)+'</div>').join("")+'</div></div><div class="id-box"><span class="tiny">INSTANTANEOUS DESCRIPTION</span><strong>'+esc(f.id)+'</strong></div></div>'+caption;
 }else if(type==="ratio-pump"){
  html='<div class="sim-row"><span class="tiny">PUMPING LENGTH p = 3</span>'+(f.result===false?'<span class="output reject">NOT IN L</span>':'<span class="output">WITNESS</span>')+'</div><div class="word-parts">'+f.parts.map((p,i)=>'<div><span class="tiny">'+esc(f.labels[i])+'</span><div class="part '+(i===1?"hot":"")+'">'+esc(p)+'</div></div>').join("")+'</div><div class="state-strip"><span class="state-chip">0: '+f.zeros+'</span><span class="state-chip">1: '+f.ones+'</span></div>'+caption;
 }else if(type==="ratio-tm"||type==="three-tm"){html='<div class="sim-row"><span class="tiny">STATE: '+esc(f.state)+'</span>'+resultBadge(f)+'</div><div class="tiny">TAPE · MARK AND SCAN</div><div class="tape">'+f.tape.map((v,i)=>'<span class="cell '+(i===f.head?"head ":"")+(["X","Y","Z"].includes(v)?"marked-cell":"")+'">'+esc(v)+'</span>').join("")+'</div>'+caption;}
 else if(type==="ambig-tree"){
  const node=s=>'<div class="parse-node">'+s+'</div>',leaf=s=>'<div class="parse-branch">'+node("NP")+'<div class="parse-stem"></div><div class="parse-children"><div class="parse-branch">'+node("Det")+'<div class="parse-stem"></div><div class="parse-leaf">the</div></div><div class="parse-branch">'+node("N")+'<div class="parse-stem"></div><div class="parse-leaf">'+s+'</div></div></div></div>';
  const phrase=s=>'<div class="parse-branch">'+node("S")+'<div class="parse-stem"></div>'+leaf(s)+'</div>';
  const couple=(a,b)=>'<div class="parse-branch">'+node("S")+'<div class="parse-stem"></div><div class="parse-children">'+phrase(a)+'<span class="parse-and">and</span>'+phrase(b)+'</div></div>';
  html='<div class="sim-row"><span class="tiny">PARSE TREE '+(f.tree==="left"?"A":"B")+'</span><span class="output">'+(f.tree==="left"?"Left grouping":"Right grouping")+'</span></div><div class="parse-tree-wrap"><div class="parse-branch">'+node("S")+'<div class="parse-stem"></div><div class="parse-children">'+(f.tree==="left"?couple("boys","girls")+'<span class="parse-and">and</span>'+phrase("boys"):phrase("boys")+'<span class="parse-and">and</span>'+couple("girls","boys"))+'</div></div></div>'+caption;
 }
 $("#visual").innerHTML=html;
};
