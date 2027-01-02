function drawPractice(host,en){
 const t=(a,b)=>en?b:a;
 const goals=[
 [t('জোড় সংখ্যক 1','Even number of ones'),[[0,1],[1,0]],[0]],
 [t('শেষে 01','Ends in 01'),[[1,0],[1,2],[1,0]],[2]],
 [t('চলতি শব্দে 00 নেই','Avoid 00'),[[1,0],[2,0],[2,2]],[0,1]],
 [t('1-এর সংখ্যা ৩ দিয়ে বিভাজ্য','Ones divisible by three'),[[0,1],[1,2],[2,0]],[0]],
 [t('কোথাও 01 আছে','Contains 01'),[[1,0],[1,2],[2,2]],[2]]
 ];
 host.innerHTML='<label>'+t('লক্ষ্য ','Goal ')+'<select>'+goals.map((g,i)=>'<option value="'+i+'">'+g[0]+'</option>').join('')+'</select></label><p>'+t('শুরু q0। আগে 0 বা 1 বেছে নাও। তারপর যেখান থেকে তীর যাবে ও যেখানে শেষ হবে সেই বৃত্ত দুটো চাপো। লুপের জন্য একই বৃত্ত দুবার চাপো। গ্রহণকারী বৃত্তগুলো নিচে চিহ্নিত করো।','Start at q0. Choose a symbol, click the source and then its destination. Click twice on one state for a loop. Mark final states below.')+'</p><div class="draft"></div>';
 const area=host.querySelector('.draft'),menu=host.querySelector('select');
 let edges,finals,from,symbol;
 function reset(){edges=goals[menu.value][1].map(()=>[-1,-1]);finals=new Set();from=-1;symbol=0;update()}
 function update(){
 const xs=edges.length===2?[124,336]:[70,230,390];
 let svg='<svg viewBox="0 0 460 300" aria-label="DFA"><defs><marker id="endQ" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#73f2ce"/></marker></defs>';
 function arc(d,x,y,s){svg+='<path d="'+d+'" fill="none" stroke="#73f2ce" stroke-width="2" marker-end="url(#endQ)"/><text x="'+x+'" y="'+y+'">'+s+'</text>'}
 arc('M5 154H'+(xs[0]-27),0,0,'');
 edges.forEach((row,i)=>xs.forEach((x,j)=>{
 const chars=[0,1].filter(c=>row[c]===j);if(!chars.length)return;
 const y=xs[i],dir=j>i?1:-1,far=Math.abs(i-j)>1;
 if(i===j)arc('M'+(x-16)+' 134 c-66 -85 98 -85 32 0',x,56,chars.join(','));
 else {
 const h=far?(dir===1?-116:412):154-dir*64;
 arc('M'+(y+24*dir)+' '+(154-dir*12)+' Q'+(y+x)/2+' '+h+' '+(x-24*dir)+' '+(154-dir*12),(y+x)/2,(154+h)/2-dir*13+5,chars.join(','))
 }
 }));
 svg+=xs.map((x,i)=>'<g tabindex="0" role="button" aria-label="q'+i+'" data-node="'+i+'" transform="translate('+x+' 154)"><circle r="26" stroke="#73f2ce" fill="'+(from===i?'#a05316':'#174460')+'"/>'+(finals.has(i)?'<circle r="22" stroke="white" fill="none"/>':'')+'<text y="6">q'+i+'</text></g>').join('')+'</svg>';
 const b=(x,s,on=false)=>'<button data-draw="'+x+'" class="'+(on?'ss-main':'')+'">'+s+'</button>';
 area.innerHTML=b('0','0',!symbol)+b('1','1',!!symbol)+' '+(from<0?t('শুরুর বৃত্ত বাছো','Select source'):'q'+from+' —'+symbol+'→ ?')+svg+
 xs.map((_,j)=>b('f'+j,(finals.has(j)?'✓ ':'')+'q'+j+' ∈ F',finals.has(j))).join('')+'<p>'+edges.map((r,i)=>'q'+i+'   '+r.map((v,a)=>a+' → '+(v<0?'?':'q'+v)).join('  ·  ')).join('<br>')+'</p>'+b('verify',t('সব শব্দের জন্য যাচাই','Verify all words'),true)+b('clear',t('মুছি','Clear'))+'<p role="status"></p>';
 }
 function verify(){
 const [,target,accept]=goals[menu.value];
 for(let i=0;i<edges.length;i++)for(let a=0;a<2;a++)if(edges[i][a]<0)return t('এই তীরটি বাকি','Missing edge')+'   q'+i+' —'+a+'→ ?';
 const todo=[[0,0,'','q0']],seen=new Set;
 for(const [u,v,w,path] of todo){
 const key=u+','+v;if(seen.has(key))continue;seen.add(key);
 if(finals.has(u)!==accept.includes(v))return t('সবচেয়ে ছোট অমিল ','Shortest mismatch ')+(w||'ε')+'   ·   '+path+'   ·   '+(finals.has(u)?t('তোমারটি গ্রহণ করেছে, বাতিল হওয়ার কথা।','Your diagram accepts but should reject.'):t('তোমারটি বাতিল করেছে, গ্রহণ করার কথা।','Your diagram rejects but should accept.'));
 for(let a=0;a<2;a++)todo.push([edges[u][a],target[v][a],w+a,path+' —'+a+'→ q'+edges[u][a]])
 }
 return t('✓ সঠিক। দুই যন্ত্রের যত জোড়ায় পৌঁছানো যায়, সব জোড়ায় সিদ্ধান্ত একই।','✓ Equivalent. All reachable pairs of states agree on acceptance.')
 }
 menu.onchange=reset;
 area.onkeydown=e=>{if(e.target.hasAttribute('data-node')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
 area.onclick=e=>{
 const node=e.target.closest('[data-node]'),action=e.target.dataset.draw;
 if(node){const v=+node.dataset.node;if(from===-1)from=v;else{edges[from][symbol]=v;from=-1}update();area.querySelector('[data-node="'+v+'"]').focus({preventScroll:true});return}
 if(!action)return;
 if(action==='clear')return reset();
 if(action==='verify'){area.querySelector('[role=status]').textContent=verify();return}
 if(action[0]==='f'){const k=+action.slice(1);if(finals.has(k))finals.delete(k);else finals.add(k)}
 else symbol=+action;
 update()
 };
 reset()
}
function attachPad(host,en){
 const t=(a,b)=>en?b:a;
 host.innerHTML='<summary>'+t('খসড়া বোর্ডে নিজে লেখো','Open scratch whiteboard')+'</summary><p>'+t('আঙুল বা মাউস দিয়ে লেখো। পাঠ ছাড়লে খসড়া মুছে যাবে।','Draw with a pointer or finger. Sketches last until you leave this lesson.')+'</p><canvas width="1100" height="510"></canvas><button>'+t('শেষ দাগ ফেরাও','Undo stroke')+'</button><button>'+t('বোর্ড মুছি','Clear board')+'</button>';
 const c=host.querySelector('canvas'),g=c.getContext('2d'),lines=[];let stroke;
 function draw(){g.clearRect(0,0,c.width,c.height);g.lineWidth=4;g.strokeStyle='#12396a';g.lineCap='round';g.lineJoin='round';for(const l of lines){g.beginPath();for(const p of l)g.lineTo(...p);g.stroke()}}
 function point(e){const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);stroke=[point(e)];lines.push(stroke)};
 c.onpointermove=e=>{if(stroke){stroke.push(point(e));draw()}};
 c.onlostpointercapture=()=>stroke=null;
 const [undo,clear]=host.querySelectorAll('button');undo.onclick=()=>{lines.pop();draw()};clear.onclick=()=>{lines.length=0;draw()}
}
