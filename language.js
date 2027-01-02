/* The language preference is shared by every page, lesson and lab. */
(function(){
 const allowed = ["bn","en"], url = new URL(location.href);
 let lang=url.searchParams.get("lang");
 if(!allowed.includes(lang)){try{lang=localStorage.getItem("tocLanguage")}catch{}}
 if(!allowed.includes(lang))lang="bn";
 try{localStorage.setItem("tocLanguage",lang)}catch{}
 document.documentElement.lang=lang;
 document.documentElement.classList.toggle("english-mode",lang==="en");
 const en=lang==="en";
 const buttons=[...document.querySelectorAll("[data-language]")];
 buttons.forEach(b=>{b.classList.toggle("selected",b.dataset.language===lang);b.setAttribute("aria-pressed",String(b.dataset.language===lang))});
 if(en){
   englishLessons.forEach((translation,i)=>Object.assign(lessons[i],translation));
   chapters.forEach((chapter,i)=>chapter.bn=englishChapterDescriptions[i]||"");
   renderExamSections=renderExamSectionsEnglish;
   document.title="TOC Classroom | Theory of Computation";
   document.querySelector("#home").setAttribute("aria-label","Course home");
   document.querySelector("#menu").setAttribute("aria-label","Lesson list");
   document.querySelector("#theme").setAttribute("aria-label","Toggle theme");
   document.querySelector("#overviewBtn").textContent="Course map";
   document.querySelector(".progress-top strong").textContent="Your progress";
   document.querySelector("#search").placeholder="Search topics…";
   document.querySelector("#search").setAttribute("aria-label","Search topics");
   document.querySelector("#curriculum").setAttribute("aria-label","Curriculum");
   document.querySelector(".sidebar-footer").textContent="Learn at your pace · Practice often";
 }
 let ready=false;
 buttons.forEach(button=>button.addEventListener("click",()=>{
   const next=button.dataset.language;if(next===lang)return;
   try{
    if(ready&&typeof index!=="undefined"&&index>=0&&!showingOverview){
      sessionStorage.setItem("tocLanguageRestore",JSON.stringify({index,inputValue,choiceValue,step,selectedAnswer,scrollY:window.scrollY}));
    }else sessionStorage.removeItem("tocLanguageRestore");
   }catch{}
   try{localStorage.setItem("tocLanguage",next)}catch{}
   const nextUrl=new URL(location.href);nextUrl.searchParams.set("lang",next);location.replace(nextUrl.href);
 }));
 function load(src){return new Promise((resolve,reject)=>{const s=document.createElement("script");s.src=src;s.onload=resolve;s.onerror=reject;document.body.append(s)})}
 window.initTocAccount().then(()=>load(en?"app-en.js?v=cloud1":"app.js?v=cloud1")).then(()=>load(en?"exam-labs-en.js":"exam-labs.js")).then(()=>{
    installTutor(en); installSpace(en);
    ready=true;
    let state=null;try{state=JSON.parse(sessionStorage.getItem("tocLanguageRestore")||"null");sessionStorage.removeItem("tocLanguageRestore")}catch{}
    if(state&&lessons[state.index]){
      loadLesson(state.index);
      const config=definitions[lessons[index].sim];
      if(config&&typeof state.inputValue==="string"&&config.regex.test(state.inputValue)){
        inputValue=state.inputValue;
        if(config.choices?.some(opt=>opt[0]===state.choiceValue))choiceValue=state.choiceValue;
        makeFrames();renderInputs();
      }
      step=Math.max(0,Math.min(frames.length-1,Number(state.step)||0));renderFrame();
      if(Number.isInteger(state.selectedAnswer)&&state.selectedAnswer>=0&&state.selectedAnswer<3){selectedAnswer=state.selectedAnswer;renderQuiz();}
      requestAnimationFrame(()=>window.scrollTo(0,Number(state.scrollY)||0));
    }
 }).catch(()=>{document.querySelector("#mainContent").textContent=en?"Unable to load course. Please refresh.":"কোর্স লোড হয়নি। রিফ্রেশ করে আবার চেষ্টা করো।";});
})();
