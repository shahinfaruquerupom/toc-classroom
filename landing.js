(()=>{
const main=document.getElementById('mainContent'),en=()=>document.documentElement.lang==='en',t=(b,e)=>en()?e:b;
const fmt=n=>Number(n).toLocaleString(en()?'en':'bn'),key='tocDesk1';
const desk=()=>readStore(key,{notes:{},stars:{},days:{}});
function store(data){
 return save(key,data)
}
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000);
const tool=(id,label)=>'<button type="button" data-desk="'+id+'">'+label+'</button>';
const dialog=document.createElement('dialog');dialog.id='deskDialog';dialog.setAttribute('aria-labelledby','deskTitle');document.body.append(dialog);
let clock,animation;
dialog.addEventListener('close',()=>clearInterval(clock));
function sheet(title,html){
 dialog.innerHTML='<header><h2 id="deskTitle">'+title+'</h2>'+tool('close','×')+'</header><div class="desk-inner">'+html+'</div>';
 dialog.querySelector('button').ariaLabel=t('বন্ধ করো','Close');
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function header(){
 const d=desk(),score=done.size*10+Object.values(d.days).filter(Boolean).length*5;
 return '<div class="desk-score">'+fmt(score)+' XP &nbsp; · &nbsp; '+t('লেভেল ','Level ')+fmt(1+Math.floor(score/100))+'</div>'+
 tool('daily',t('আজকের প্রশ্ন','Daily challenge')+(today() in d.days?' ✓':''))+tool('mock',t('মক টেস্ট','Mock exam'))+tool('saved',t('বুকমার্ক ও নোট','Bookmarks & notes'))+tool('xp',t('অর্জন','Achievements'));
}
function welcome(){
 const last=readStore('tocLastLesson',-1),next=lessons.findIndex((_,i)=>!done.has(i)),resume=lessons[last]&&!done.has(last)?last:Math.max(0,next);
 return `<section class="launch">
 <div class="launch-copy"><div class="launch-tag">THEORY OF COMPUTATION</div>
 <h1>${t('একদম শুরু থেকে<br><em>TOC শিখি</em>','Learn TOC<br><em>from scratch</em>')}</h1>
 <p>${t('নিজে ইনপুট দাও, মেশিন কীভাবে সিদ্ধান্ত নেয় দেখো। তারপর ধাপে ধাপে শিখো অটোমাটা, ব্যাকরণ আর কঠিন প্রমাণ।','Change the input and watch a machine decide. Work through automata, grammars and proofs one step at a time.')}</p>
 <button class="begin" data-lesson="${resume}">${done.size===lessons.length?t('আবার পড়ি','Review course'):lessons[last]||done.size?t('শেখা চালিয়ে যাও','Continue learning'):t('প্রথম পাঠ শুরু করো','Start learning')} &nbsp; →</button>
 <div class="launch-meta">${fmt(lessons.length)} ${t('পাঠ','lessons')} &nbsp; · &nbsp; ${fmt(lessons.length*10)} ${t('অনুশীলন','exercises')} &nbsp; · &nbsp; ${t('বিনামূল্যে','Free')}</div></div>
 <section class="mini-dfa"><div class="mini-head"><span>● &nbsp; LIVE DFA</span><button data-lesson="4">${t('পাঠ দেখো','Explore DFA')} ↗</button></div>
 <strong>${t('১-এর সংখ্যা জোড় কি?','Is the number of ones even?')}</strong>
 <svg viewBox="0 0 332 154" role="img" aria-label="${t('০ এলে একই অবস্থা, ১ এলে জোড় ও বিজোড় বদলায়','Zero stays, one switches between even and odd')}">
 <defs><marker id="dfa-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path fill="#b8c9f8" d="M0 0L10 5 0 10Z"/></marker></defs>
 <g fill="none" stroke="#b8c9f8" stroke-width="2" marker-end="url(#dfa-tip)"><path d="M7 90H44"/><path d="M65 60 C22 8 140 8 97 60"/><path d="M235 60 C192 8 310 8 267 60"/><path d="M114 80 Q166 42 218 80"/><path d="M218 101 Q166 139 114 101"/></g>
 <g text-anchor="middle" fill="white" font-size="14"><text x="81" y="16">0</text><text x="251" y="16">0</text><text x="166" y="51">1</text><text x="166" y="141">1</text>
 <g data-parity="0" class="lit"><circle cx="81" cy="90" r="34"/><circle cx="81" cy="90" r="29" style="fill:none"/><text x="81" y="95">${t('জোড়','Even')}</text></g>
 <g data-parity="1"><circle cx="251" cy="90" r="34"/><text x="251" y="95">${t('বিজোড়','Odd')}</text></g></g></svg>
 <form id="demoForm"><input aria-label="${t('শুধু 0 ও 1','Binary string')}" value="101" maxlength="24" placeholder="ε" inputmode="numeric" autocomplete="off"><button>▶ &nbsp;${t('চালাও','Run')}</button></form>
 <div class="demo-result" role="status">${t('০ এলে থাকো। ১ এলে পাশ বদলাও।','Stay on 0. Switch sides on 1.')}</div></section></section>
 <nav class="desk-tools">${header()}</nav>`;
}
function demo(form,preview=false){
 clearInterval(animation);
 const field=form.querySelector('input'),bits=field.value.replaceAll('০','0').replaceAll('১','1'),msg=form.nextElementSibling;
 const states=form.parentElement.querySelectorAll('[data-parity]');
 let ones=0,i=0;
 function paint(){
 states.forEach((s,k)=>s.classList.toggle('lit',k===ones%2));
 msg.textContent=(i<bits.length?t('পড়েছি ','Read ')+bits.slice(0,i):ones%2?t('✗ প্রত্যাখ্যাত','✗ Rejected'):t('✓ গৃহীত','✓ Accepted'))+' · '+t('১ গুনেছি ','Ones counted ')+fmt(ones);
 }
 states.forEach((s,k)=>s.classList.toggle('lit',!k));
 if(/[^01]/.test(bits)){msg.textContent=t('শুধু ০ ও ১ লিখো।','Enter only zeros and ones.');return}
 const step=()=>{if(!form.isConnected){clearInterval(animation);return}ones+=Number(bits[i++]);paint();if(i===bits.length)clearInterval(animation)};
 if(!bits.length||matchMedia('(prefers-reduced-motion: reduce)').matches){i=bits.length;ones=bits.split('1').length-1;paint();return}
 if(!preview)step();
 if(i<bits.length)animation=setInterval(step,Math.min(820,7500/bits.length));
}
main.addEventListener('submit',e=>{if(e.target.id==='demoForm'){e.preventDefault();demo(e.target)}});
main.addEventListener('input',e=>{if(e.target.closest('#demoForm')){clearInterval(animation);e.target.form.nextElementSibling.textContent=t('ফল দেখতে চালাও চাপো।','Press Run to test your input.')}});
new MutationObserver(()=>{
 window.showReadingBoard(main.querySelector('#studio'));
 if(main.querySelector(".launch"))return;
 clearInterval(animation);
 const hero=main.querySelector('.overview-hero');
 if(hero){
 hero.outerHTML=welcome();
 main.querySelector('.overview-stats')?.remove();
 const grid=main.querySelector('.chapter-grid');
 if(grid){

 grid.querySelectorAll('.chapter-icon').forEach((s,i)=>s.textContent=fmt(i+1).padStart(2,en()?'0':'০'));
 }
 demo(main.querySelector('#demoForm'),true);
 }else{
 const hero=main.querySelector('.lesson-hero');
 if(hero&&!hero.querySelector('.desk-note'))hero.insertAdjacentHTML('beforeend','<div class="desk-note">'+tool('edit',t('বুকমার্ক ও নিজের নোট','Bookmark & take notes'))+'</div>');
 }
}).observe(main,{childList:true});
function question(i,n){
 const l=lessons[i];
 return '<fieldset><legend>'+fmt(n+1)+'. '+esc(l.q)+'</legend>'+l.answers.map((a,j)=>'<label><input type="radio" name="q'+n+'" value="'+j+'"> '+esc(a)+'</label>').join('')+'</fieldset>';
}
function test(ids,day,kind){
 const daily=day!==undefined,end=Date.now()+600000;
 sheet(daily?t('আজকের প্রশ্ন','Daily challenge'):t('মক টেস্ট','Mock exam'),'<form id="desk-test">'+(daily?'':'<b id="remaining">10:00</b>')+ids.map(question).join('')+'<button class="submit">'+t('উত্তর যাচাই','Check answers')+'</button></form>');
 const form=dialog.querySelector('form');
 function finish(){
 clearInterval(clock);
 const data=new FormData(form);let points=0;
 const review=ids.map((i,n)=>{
 const l=lessons[i],a=data.get('q'+n),ok=a!==null&&Number(a)===l.correct;
 if(ok)points++;
 return '<article><b>'+(ok?'✓ ':'✗ ')+esc(l.q)+'</b><p>'+t('তোমার উত্তর — ','Your answer — ')+esc(l.answers[a]??'—')+'</p><strong>'+t('সঠিক উত্তর — ','Correct answer — ')+esc(l.answers[l.correct])+'</strong><p>'+esc(l.why)+'</p>'+tool('read-'+i,esc(l.t)+' →')+'</article>'
 }).join('');
 let note='';
 if(daily){
 const d=desk();
 if(!(day in d.days)){d.days[day]=!!points;if(!store(d))note=t('সংরক্ষণ হয়নি।','Could not save.');else if(points)note='+5 XP'}
 main.querySelector('.desk-tools').innerHTML=header();
 }
 if(!daily)window.tocAccount.score(kind,points,ids.length);
 sheet(fmt(points)+' / '+fmt(ids.length)+' '+note,review);
 }
 form.onsubmit=e=>{e.preventDefault();if(daily&&!form.querySelector(':checked')){form.querySelector('input').required=true;form.reportValidity();return}finish()};
 if(!daily)clock=setInterval(()=>{const s=Math.ceil((end-Date.now())/1000);if(s<=0)finish();else dialog.querySelector('#remaining').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},300);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-desk]');if(!b)return;
 const [action,id]=b.dataset.desk.split('-'),d=desk();
 if(action==='close'){clearInterval(clock);dialog.close()}
 if(action==='read'){dialog.close();loadLesson(+id)}
 if(action==='daily')test([today()%lessons.length],today());
 if(action==='mock')sheet(t('মক টেস্ট','Mock exam'),'<p>'+t('১০টি বহুনির্বাচনী প্রশ্ন। সময় ১০ মিনিট। সময় শেষ হলে ফল দেখাবে। বন্ধ করলে পরীক্ষা বাতিল হবে।','Ten multiple-choice questions in ten minutes. Results appear at timeout. Closing cancels the attempt.')+'</p>'+tool('mid','Midterm')+tool('final','Final')+'<h3>'+t('সাম্প্রতিক ফল','Recent scores')+'</h3>'+Object.values(readStore('tocMock1',{})).sort((a,b)=>b.at-a.at).slice(0,10).map(x=>'<p>'+esc(x.kind==='mid'?'Midterm':x.kind==='final'?'Final':t('অধ্যায়','Chapter'))+' · '+fmt(x.points)+' / '+fmt(x.total)+' · '+esc(new Date(x.at).toLocaleDateString(en()?'en':'bn'))+'</p>').join(''));
 if(action==='mid'||action==='final'){
 const pool=action==='mid'?[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,18,50,51,52,53,54,55,56,57]:[16,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,58,59,60,61,62,63,64,65,66,67,68,69];
 test(Array.from({length:10},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]),undefined,action);
 }
 if(action==='xp')sheet(t('অর্জন','Achievements'),'<p>'+t('সম্পন্ন পাঠে ১০ XP। প্রতিদিনের প্রশ্নে প্রথম চেষ্টায় সঠিক উত্তরে ৫ XP। প্রতি ১০০ XP-তে নতুন লেভেল।','Earn 10 XP per completed lesson and 5 XP for a correct first daily attempt. Level up every 100 XP.')+'</p>'+[1,10,35,70].map(n=>'<article>'+(done.size>=n?'✓ ':'○ ')+fmt(n)+t(' পাঠ সম্পন্ন',' lessons completed')+'</article>').join(''));
 if(action==='saved'){
 const ids=lessons.map((_,i)=>i).filter(i=>d.stars[i]||d.notes[i]);
 sheet(t('বুকমার্ক ও নোট','Bookmarks & notes'),ids.map(i=>'<article>'+tool('read-'+i,(d.stars[i]?'★ ':'')+esc(lessons[i].t))+'<p>'+esc(d.notes[i]||'')+'</p></article>').join('')||t('কোনো পাঠ খুলে শিরোনামের নিচে বুকমার্ক ও নিজের নোট বেছে নাও।','Open a lesson and choose Bookmark & take notes below its title.'));
 }
 if(action==='edit'){
 const i=index;
 sheet(t('আমার নোট','My notes'),'<b>'+esc(lessons[i].t)+'</b><label><input type="checkbox" '+(d.stars[i]?'checked':'')+'> '+t('বুকমার্ক রাখো','Bookmark this lesson')+'</label><textarea aria-label="Notes" rows="6" maxlength="8000">'+esc(d.notes[i]||'')+'</textarea><p role="status">'+(window.tocAccount.signedIn?t('নিজের অ্যাকাউন্টে সেভ হবে।','Saves to your account.'):t('শুধু এই ব্রাউজারে সেভ হবে।','Saved in this browser only.'))+'</p>'+tool('save',t('সেভ করো','Save')));
 dialog.querySelector('[data-desk=save]').onclick=()=>{d.notes[i]=dialog.querySelector('textarea').value.trim();d.stars[i]=dialog.querySelector('input').checked;if(store(d))dialog.close();else dialog.querySelector('p').textContent=t('সেভ হয়নি। ব্রাউজারের স্টোরেজ দেখো।','Could not save. Check browser storage.')};
 }
});
})();
