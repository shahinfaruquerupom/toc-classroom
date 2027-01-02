(()=>{
const keys=['tocDone','tocLastLesson','tocReview2','tocStudio1','tocExam3','tocDesk1','tocMock1'];
const t=(b,e)=>document.documentElement.lang==='en'?e:b;
const local=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const localWrite=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
let active=false,cache={},pending=0,failed=new Set(),writes=new Map(),persist,status;
const clone=v=>JSON.parse(JSON.stringify(v));
function pack(k,v){
 if(k!=='tocDesk1')return {[k]:v};
 const {notes,...other}=v,items={[k]:other};
 for(const [id,note] of Object.entries(notes||{}))if(/^\d{1,3}$/.test(id))items['note'+id]=note;
 return items;
}
function message(){
 status.textContent=failed.size?t('সেভ হয়নি। আবার চেষ্টা করো।','Save failed. Retry.'):pending?t('সেভ হচ্ছে…','Saving…'):t('ক্লাউডে সেভ হয়েছে','Cloud saved');
 status.nextElementSibling.hidden=!failed.size;
}
function send(k,v){
 const token={v};writes.set(k,token);pending++;failed.delete(k);message();
 Promise.resolve().then(()=>persist(k,v)).then(()=>{if(writes.get(k)===token)writes.delete(k)},()=>{if(writes.get(k)===token)failed.add(k)}).finally(()=>{pending--;message()});
}
const api=window.tocAccount={
 score(kind,points,total){
 const data=api.read('tocMock1',{}),at=Date.now();
 data[at]={kind,points,total,at};
 api.write('tocMock1',Object.fromEntries(Object.entries(data).sort((a,b)=>b[1].at-a[1].at).slice(0,100)));
 },
 get signedIn(){return active},
 read(k,f){return active&&keys.includes(k)?clone(cache[k]??f):local(k,f)},
 write(k,v){
 if(!active||!keys.includes(k))return localWrite(k,v);
 const old=pack(k,cache[k]??{});cache[k]=clone(v);
 for(const [id,item] of Object.entries(pack(k,cache[k])))if(JSON.stringify(old[id])!==JSON.stringify(item))send(id,item);
 return true;
 }
};
function merge(k,old,guest){
 if(old==null)return guest;
 if(k==='tocDone')return [...new Set([...old,...guest])];
 if(k==='tocDesk1')return Object.fromEntries(['notes','stars','days'].map(p=>[p,{...guest[p],...old[p]}]));
 if(k==='tocLastLesson')return old;
 return {...guest,...old};
}
function reload(){try{sessionStorage.removeItem('tocLanguageRestore')}catch{}location.reload()}
function accountBar(){
 const el=document.createElement('div');el.className='account-bar';document.getElementById('main').prepend(el);return el;
}
function button(el,label,run){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=run;el.append(b);return b
}
window.initTocAccount=async()=>{
 if(!window.tocFirebaseConfig)return;
 const bar=accountBar();
 bar.textContent=t('অ্যাকাউন্ট লোড হচ্ছে…','Loading account…');
 let auth,A;
 try{
 const base='https://www.gstatic.com/firebasejs/13.5.1/firebase-';
 const [core,authLib,F]=await Promise.all(['app','auth','firestore'].map(name=>import(base+name+'.js')));
 A=authLib;
 const app=core.initializeApp(window.tocFirebaseConfig);
 auth=A.initializeAuth(app,{persistence:A.browserSessionPersistence,popupRedirectResolver:A.browserPopupRedirectResolver});
 await auth.authStateReady();
 const user=auth.currentUser;
 bar.replaceChildren();
 if(!user){
 bar.textContent=t('অতিথি · এই ব্রাউজারে সেভ হচ্ছে','Guest · Saved in this browser');
 const login=button(bar,t('Google দিয়ে লগইন','Sign in with Google'),async()=>{
 login.disabled=true;
 try{
 const provider=new A.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});
 await A.signInWithPopup(auth,provider);reload()
 }catch{login.disabled=false;alert(t('লগইন হয়নি। পপআপ চালু করে আবার চেষ্টা করো।','Sign-in failed. Allow popups and try again.'))}
 });return;
 }
 const db=F.getFirestore(app),records=F.collection(db,'tocStudents',user.uid,'records');
 bar.textContent=t('ক্লাউড থেকে পড়ছি…','Loading cloud records…');
 const snap=await Promise.race([F.getDocsFromServer(records),new Promise((_,reject)=>setTimeout(reject,12000))]),notes={};
 snap.forEach(doc=>{
 const value=JSON.parse(doc.data().json);
 if(/^note\d{1,3}$/.test(doc.id))notes[doc.id.slice(4)]=value;
 else if(keys.includes(doc.id))cache[doc.id]=value;
 });
 cache.tocDesk1={stars:{},days:{},...cache.tocDesk1,notes};
 persist=(k,v)=>F.setDoc(F.doc(records,k),{json:JSON.stringify(v)});
 bar.textContent=user.email||user.displayName||'Google';
 status=document.createElement('span');status.setAttribute('role','status');bar.append(status);
 button(bar,t('আবার চেষ্টা','Retry'),()=>{for(const k of [...failed])send(k,writes.get(k).v)});
 message();
 const safe=()=>{if(!pending&&!failed.size)return true;alert(t('সেভ শেষ হওয়া পর্যন্ত অপেক্ষা করো।','Wait for pending saves or retry failed saves.'));return false};
 button(bar,t('সর্বশেষ তথ্য আনো','Refresh data'),()=>{if(safe())reload()});
 if(keys.some(k=>local(k,null)!=null))button(bar,t('অতিথির ডেটা আনো','Import guest data'),()=>{
 if(!safe()||!confirm(t('এই ব্রাউজারের অতিথির নোট, ফল আর অগ্রগতি কি তোমার? নিশ্চিত হলে কপি করো। একই জায়গায় ক্লাউডের তথ্য রাখা হবে। অতিথির কপি ব্রাউজারে থাকবে।','Copy only your own guest data. Existing account entries take priority. Guest copies stay in this browser.')))return;
 for(const k of keys){const guest=local(k,null);if(guest!=null)api.write(k,merge(k,cache[k],guest))}
 status.textContent+=t(' · সেভ শেষে সর্বশেষ তথ্য আনো।',' · Refresh after saving.');
 });
 button(bar,t('লগআউট','Sign out'),async()=>{if(safe()){await A.signOut(auth);reload()}});
 active=true;
 window.addEventListener('beforeunload',e=>{if(pending||failed.size){e.preventDefault();e.returnValue=''}});
 }catch{
 bar.textContent=t('ক্লাউড সংযোগ হয়নি। এখন অতিথি হিসেবে এই ব্রাউজারে সেভ হবে।','Cloud unavailable. Guest mode saves in this browser.');
 button(bar,t('আবার চেষ্টা','Retry'),reload);
 if(auth?.currentUser)button(bar,t('লগআউট','Sign out'),async()=>{await A.signOut(auth);reload()});
 }
};
})();
