(()=>{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>Array.from(r.querySelectorAll(q));
const key="apgd-handbook-v3",v2Key="apgd-handbook-v2",oldKey="apgd-handbook-v1";
const taskInputs=$$(".task input[type=checkbox]"),weeks=$$(".week"),projects=$$(".project"),scoreSliders=$$(".score-line input"),skillInputs=$$(".skill-select");
const taskIds=new Set(taskInputs.map(t=>t.id)),weekIds=new Set(weeks.map(w=>w.id)),projectIds=new Set($$("#score-project option").map(opt=>opt.value)),skillIds=new Set(skillInputs.map(s=>s.id));
const fresh=()=>({schema:5,path:"new",lab:{eventTitle:"চায়ের আড্ডা",eventDay:"Friday",when:"5 PM",place:"আমাদের ছাদে",focus:false},checks:{},scoreChoice:"invite",theme:"light",name:"",tasks:{},scores:{},bookmarks:{},notes:{},skills:{},last:"w01-d1",updated:null});
function sanitize(raw){
 const o=fresh();if(!raw||typeof raw!=="object")return o;
 o.path=raw.path==="some"?"some":"new";
 for(const k of ["eventTitle","eventDay","when","place"])if(typeof raw.lab?.[k]==="string")o.lab[k]=raw.lab[k].slice(0,30);
 if(!raw.lab?.eventDay && raw.lab?.when){
  if(o.lab.when==="শুক্রবার বিকেল \u09ebটা")o.lab.when="5 PM";
  else {o.lab.eventDay="";o.lab.legacy=true}
 }
 if(raw.lab?.legacy&&o.lab.eventDay==="")o.lab.legacy=true;
 o.lab.focus=raw.lab?.focus===true;
 if(projectIds.has(raw.scoreChoice))o.scoreChoice=raw.scoreChoice;
 for(const id of projectIds)if(Array.isArray(raw.checks?.[id]))o.checks[id]=raw.checks[id].slice(0,6).map(x=>x===true);
 o.theme="light";o.name=typeof raw.name==="string"?raw.name.trim().slice(0,60):"";
 for(const id of taskIds)if(raw.tasks?.[id]===true)o.tasks[id]=true;
 for(const id of weekIds){if(raw.bookmarks?.[id]===true)o.bookmarks[id]=true;if(typeof raw.notes?.[id]==="string")o.notes[id]=raw.notes[id].slice(0,20000)}
 for(const id of projectIds){const vals=raw.scores?.[id];if(Array.isArray(vals))o.scores[id]=scoreSliders.map((s,i)=>Math.max(0,Math.min(Number(s.max),Math.round(Number(vals[i])||0))))}
 for(const id of skillIds){const n=Number(raw.skills?.[id]);if(Number.isInteger(n)&&n>=0&&n<=3)o.skills[id]=n}
 if(typeof raw.last==="string"&&taskIds.has(raw.last))o.last=raw.last;else{o.last=taskInputs.find(t=>!o.tasks[t.id])?.id||taskInputs.at(-1).id}
 if(typeof raw.updated==="string")o.updated=raw.updated.slice(0,40);return o
}
let state=fresh(),storageAvailable=true;
try{const raw=localStorage.getItem(key)||localStorage.getItem(v2Key)||localStorage.getItem(oldKey);if(raw)state=sanitize(JSON.parse(raw))}catch{storageAvailable=false}
let activeWeek="week-"+state.last.slice(1,3),focused=true;
let statusTimer;
function status(msg){const e=$("#study-status");e.textContent=msg;clearTimeout(statusTimer);statusTimer=setTimeout(()=>{e.textContent=""},4500)}
function save(){state.updated=new Date().toISOString();try{localStorage.setItem(key,JSON.stringify(state));storageAvailable=true}catch{storageAvailable=false}renderStorage()}
function renderStorage(){$("#storage-warning").hidden=storageAvailable;$("#storage-state").textContent=storageAvailable?"এই browser-এ রাখা হয়েছে। অন্য ডিভাইসের জন্য backup নাও।":"browser-এ রাখা যাচ্ছে না। বন্ধ করার আগে Export backup।"}
function setTheme(){state.theme="light";document.documentElement.dataset.theme="light"}
function weekForTask(t){return "week-"+t.slice(1,3)}
function taskLabel(id){const node=document.getElementById(id);if(!node)return "";const label=$("strong",node.parentElement);return label?.dataset.title||label?.textContent||id}
function nextIncomplete(id){const idx=taskInputs.findIndex(t=>t.id===id);return taskInputs.slice(idx+1).find(t=>!state.tasks[t.id])?.id||taskInputs.find(t=>!state.tasks[t.id])?.id||id}
function getResume(){return taskIds.has(state.last)?state.last:taskInputs.find(t=>!state.tasks[t.id])?.id||taskInputs[0].id}
function renderResume(){
 const id=getResume(),done=taskInputs.every(t=>!!state.tasks[t.id]);
 const text=done?"সব কাজ শেষ। এবার প্রথম কাজটি আবার দেখো।":"Chapter "+id.slice(1,3)+" · "+taskLabel(id);
 $("#resume-title").textContent=text;
 $("#resume-greeting").textContent=state.name?state.name+" · পরের পাঠ":"পরের পাঠ";
 const any=taskInputs.some(t=>state.tasks[t.id])||state.last!=="w01-d1";
 $("#return-strip").hidden=!any;
 $$(".resume-link").forEach(a=>{a.href="#lesson-"+id;if(a.textContent.includes("Start")||a.dataset.hero==="true"){a.dataset.hero="true";a.textContent=done?"Review →":any?"Resume →":"Start learning →"}});
 $$(".task").forEach(t=>{t.classList.toggle("current",t.id==="lesson-"+id);const b=$(".study-task",t);if(b){const current=t.id==="lesson-"+id;b.textContent=current?"Current task":"Resume here";b.setAttribute("aria-pressed",String(current))}})
}
function renderProgress(){
 const n=taskInputs.filter(t=>!!state.tasks[t.id]).length,p=Math.round(n/taskInputs.length*100);let doneWeeks=0;
 $(".progress-dial").style.setProperty("--done",p+"%");$("#top-progress").setAttribute("aria-label","My progress · "+p+"%");$("#percent").textContent=p+"%";$("#study-percent").textContent=p+"%";$("#bar").style.width=p+"%";$("#study-bar").style.width=p+"%";$("#bar").parentElement.setAttribute("aria-valuenow",String(p));$("#progress-text").textContent=n+" / 72 tasks";$("#tasks-done").textContent=n+"/72";
 weeks.forEach(w=>{const items=$$(".task input",w),done=items.filter(t=>state.tasks[t.id]).length;if(done===6)doneWeeks++;
 const jump=$("[data-week-count='"+w.id+"']");if(jump)jump.textContent=done+"/6 tasks"+(done===6?" ✓":"");
 const node=$(".week-jump[href='#"+w.id+"']");if(node){node.classList.toggle("done",done===6);node.classList.toggle("active",w.id===activeWeek);$(".week-mini span",node).style.width=(done/6*100)+"%";}
 const cover=$("[data-cover-week='"+w.id+"']");if(cover){cover.classList.toggle("done",done===6);cover.classList.toggle("current",w.id===weekForTask(getResume()));$(".cover-count",cover).textContent=done===6?"Completed":w.id===weekForTask(getResume())?(done?"Resume · "+done+"/6":"Current"):done?done+"/6 tasks":"Chapter "+w.id.slice(-2)}
 const wstatus=$(".week-status",w);wstatus.textContent=done+"/6 tasks";
 });
 $$(".phase").forEach(phase=>{const ids=$$(".week-jump",phase).map(a=>a.hash.slice(1));let total=0;ids.forEach(id=>{$$(".task input",document.getElementById(id)).forEach(t=>{if(state.tasks[t.id])total++})});$(".phase-count",phase).textContent=total+"/"+(ids.length*6)+" tasks";$(".phase-progress span",phase).style.width=(total/(ids.length*6)*100)+"%"});
 $("#weeks-done").textContent=doneWeeks+"/12";$("#map-summary").textContent=doneWeeks+" / 12 chapters completed";if($("#cover-completed"))$("#cover-completed").textContent=doneWeeks+" completed";renderResume();renderStorage()
}
function renderLists(){
 const saved=weeks.filter(w=>state.bookmarks[w.id]),notes=weeks.filter(w=>(state.notes[w.id]||"").trim());$("#bookmarks-done").textContent=saved.length;$("#bookmark-list").replaceChildren();$("#notes-list").replaceChildren();
 function fill(list,rows,empty){if(!rows.length){const p=document.createElement("p");p.textContent=empty;list.appendChild(p);return}rows.forEach(w=>{const a=document.createElement("a");a.href="#"+w.id;a.textContent=w.dataset.search+" →";list.appendChild(a)})}
 fill($("#bookmark-list"),saved,"অধ্যায়ের শেষে ‘Bookmark’ চাপলে এখানে পাবে।");fill($("#notes-list"),notes,"অধ্যায়ের শেষে note লিখলে এখানে পাবে।");
 weeks.forEach(w=>{const b=$(".bookmark",w);b.textContent=state.bookmarks[w.id]?"রাখা হয়েছে ✓":"Bookmark";b.setAttribute("aria-pressed",String(!!state.bookmarks[w.id]))})
}
function chooseWeek(id,remember=false){
 if(!weekIds.has(id))return;activeWeek=id;
 weeks.forEach(w=>{w.hidden=focused&&w.id!==id;if(w.id===id)w.open=true;else if(focused)w.open=false});
 $("#reader-title").textContent=document.getElementById(id).dataset.search;
 if(remember){const current=getResume();if(weekForTask(current)!==id){const chapter=document.getElementById(id);state.last=$$(".task input",chapter).find(t=>!state.tasks[t.id])?.id||$$(".task input",chapter)[0].id;save()}}
 renderProgress()
}
function replaceLesson(id){try{history.replaceState(null,"","#lesson-"+id)}catch{}}
function openAtTask(id){if(!taskIds.has(id))return;state.last=id;focused=true;chooseWeek(weekForTask(id));save();renderResume();requestAnimationFrame(()=>document.getElementById("lesson-"+id).scrollIntoView({block:"start"}))}
/* INSERT_LAB */
function refresh(){
 syncLab();scoreProject.value=state.scoreChoice;
 taskInputs.forEach(t=>{t.checked=!!state.tasks[t.id]});
 weeks.forEach(w=>{const note=$(".notes",w);note.value=state.notes[w.id]||""});
 skillInputs.forEach(s=>s.value=String(state.skills[s.id]||0));$("#learner-name").value=state.name;
 $("#student-heading").textContent=state.name?state.name+" · My progress":"My progress";
 setTheme(state.theme);chooseWeek(weekForTask(getResume()));renderLists();loadScore();renderStorage()
}
taskInputs.forEach(t=>t.addEventListener("change",()=>{state.tasks[t.id]=t.checked;if(t.checked&&state.last===t.id)state.last=nextIncomplete(t.id);else if(!t.checked)state.last=t.id;
 if(location.hash.startsWith("#lesson-"))replaceLesson(state.last);
 save();renderProgress()}));
$$(".study-task").forEach(b=>b.addEventListener("click",()=>{replaceLesson(b.dataset.task);openAtTask(b.dataset.task);status("এই পাঠ থেকে আবার শুরু করতে পারবে।")}));
weeks.forEach(w=>{
 const b=$(".bookmark",w);b.addEventListener("click",()=>{state.bookmarks[w.id]=!state.bookmarks[w.id];save();renderLists()});
 const n=$(".notes",w);n.addEventListener("input",()=>{state.notes[w.id]=n.value.slice(0,20000);save();$(".note-status",w).textContent=storageAvailable?"এই browser-এ রাখা হয়েছে":"Storage unavailable. Export backup.";renderLists()});
});
$("#openweeks").addEventListener("click",()=>{focused=false;weeks.forEach(w=>{w.hidden=false;w.open=true})});
$("#closeweeks").addEventListener("click",()=>{focused=true;chooseWeek(activeWeek)});
$("#profile-form").addEventListener("submit",e=>{e.preventDefault();state.name=$("#learner-name").value.trim().slice(0,60);save();$("#student-heading").textContent=state.name?state.name+" · My progress":"My progress";renderResume();status(storageAvailable?"নাম রাখা হয়েছে।":"ছাড়ার আগে backup নাও।")});
skillInputs.forEach(s=>s.addEventListener("change",()=>{state.skills[s.id]=Number(s.value);save();status("মূল্যায়ন রাখা হয়েছে।")}));

$("#reset").addEventListener("click",()=>{if(!confirm("এই browser-এর poster, অগ্রগতি, note, নম্বর আর Studio-র সব brief মুছে যাবে। দরকার হলে আগে backup নাও। মুছবে?"))return;const theme=state.theme,name=state.name;state=fresh();state.theme=theme;state.name=name;focused=true;save();refresh();window.AnikPortfolioStudio?.reset();status("অগ্রগতি মুছে গেছে।")});
$("#export-progress").addEventListener("click",()=>{const data=JSON.stringify({...state,portfolioStudio:window.AnikPortfolioStudio?.exportData(),exportedAt:new Date().toISOString()},null,2);const a=document.createElement("a");const url=URL.createObjectURL(new Blob([data],{type:"application/json"}));a.href=url;a.download="anik-learning-progress.json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status("backup তৈরি হয়েছে।")});
$("#import-trigger").addEventListener("click",()=>$("#import-file").click());
$("#import-file").addEventListener("change",async e=>{const f=e.target.files?.[0];if(!f)return;try{if(f.size>2000000)throw Error();const raw=JSON.parse(await f.text());if(!raw||typeof raw!=="object"||!raw.tasks||typeof raw.tasks!=="object"||Array.isArray(raw.tasks)||Object.entries(raw.tasks).some(([id,v])=>!taskIds.has(id)||typeof v!=="boolean"))throw Error();if(!confirm("বর্তমান অগ্রগতির জায়গায় এই backup খুলবে?"))return;state=sanitize(raw);focused=true;save();refresh();if(raw.portfolioStudio)window.AnikPortfolioStudio?.restoreData(raw.portfolioStudio);status("backup থেকে অগ্রগতি ফিরেছে।")}catch{status("file-টি খোলা যায়নি। এই বইয়ের JSON backup বেছে নাও।")}finally{e.target.value=""}});
const searchBtn=$("#show-search"),searchBox=$("#desktop-search");
function toggleSearch(show){searchBox.hidden=!show;searchBtn.setAttribute("aria-expanded",String(show));if(show){closeMenu();$("#search").focus()}else $("#results").hidden=true}
searchBtn.addEventListener("click",()=>toggleSearch(searchBox.hidden));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!searchBox.hidden){toggleSearch(false);searchBtn.focus()}});
document.addEventListener("click",e=>{if(!e.target.closest("#desktop-search,#show-search"))toggleSearch(false)});
const menu=$("#menu"),sidebar=$("#sidebar");function closeMenu(){sidebar.classList.remove("is-open");menu.setAttribute("aria-expanded","false")}
menu.addEventListener("click",()=>{const open=sidebar.classList.toggle("is-open");menu.setAttribute("aria-expanded",String(open))});
$$(".nav a").forEach(a=>a.addEventListener("click",closeMenu));
const filter=$("#projectfilter");function applyFilter(){let n=0;projects.forEach(p=>{p.hidden=filter.value!=="all"&&p.dataset.category!==filter.value;if(!p.hidden)n++});$("#projectcount").textContent=n+" project"+(n!==1?"s":"")}
filter.addEventListener("change",applyFilter);
const scoreProject=$("#score-project");function showScore(){const sum=scoreSliders.reduce((a,s)=>a+Number(s.value),0);$("#score").textContent=sum+"/100";$("#score-status").textContent=sum===0?"নিজে দেখে নম্বর দাও":sum>=80?($$(".qualitycheck input").every(c=>c.checked)?"দেখানোর জন্য বাছতে পারো":"নিচের 6টি পরীক্ষা শেষ করো"):sum>=65?"একটি দুর্বল দিক ঠিক করো":"মূল কথাটা আরেকবার মিলিয়ে দেখো";scoreSliders.forEach(s=>$("#"+s.id+"-value").textContent=s.value+"/"+s.max)}
function loadScore(){$$(".qualitycheck input").forEach((c,i)=>c.checked=!!state.checks[scoreProject.value]?.[i]);const values=state.scores[scoreProject.value]||[];scoreSliders.forEach((s,i)=>s.value=values[i]||0);showScore()}
scoreProject.addEventListener("change",()=>{state.scoreChoice=scoreProject.value;loadScore();save()});
$$(".qualitycheck input").forEach(c=>c.addEventListener("change",()=>{state.checks[scoreProject.value]=$$(".qualitycheck input").map(x=>x.checked);showScore();save()}));scoreSliders.forEach(s=>s.addEventListener("input",()=>{state.scores[scoreProject.value]=scoreSliders.map(x=>Number(x.value));save();showScore()}));
$$(".copy").forEach(b=>b.addEventListener("click",async()=>{const original=b.textContent,text=$("pre",b.parentElement).textContent;let ok=false;try{if(navigator.clipboard){await navigator.clipboard.writeText(text);ok=true}}catch{}if(!ok){const x=document.createElement("textarea");x.value=text;x.style.position="fixed";x.style.opacity="0";document.body.appendChild(x);x.select();try{ok=document.execCommand("copy")}catch{}x.remove()}b.textContent=ok?"Copied":"Select and copy manually";$("#copy-status").textContent=b.textContent;setTimeout(()=>b.textContent=original,1800)}));
function routeView(id){const isStudio=id==="portfolio-studio"||id==="studio-workbench";document.title=(isStudio?"Portfolio Studio":"AI-Powered Graphic Designer")+" | Anik Learning";const isHome=id==="start"||id==="main"||id==="try";
 $("#front").hidden=!isHome;$("#inside").hidden=isHome;
 $(".go-book").toggleAttribute("aria-current",!isStudio);$(".go-studio").toggleAttribute("aria-current",isStudio);
 $(isStudio?".go-studio":".go-book").setAttribute("aria-current","page");
 document.body.dataset.part=isStudio?"studio":isHome?"front":"reader";
 if(!isHome)restArt();
 $("#book-view").hidden=isStudio;$("#portfolio-studio").hidden=!isStudio;document.body.dataset.view=isStudio?"studio":"book";$$(".nav a").forEach(a=>{if(isStudio&&a.hash==="#portfolio-studio"){a.classList.add("active");a.setAttribute("aria-current","page")}else if(isStudio){a.classList.remove("active");a.removeAttribute("aria-current")}})}
function revealHash(){
 if(!location.hash){routeView(document.documentElement.dataset.initialView==="studio"?"portfolio-studio":"start");window.scrollTo(0,0);return}let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}const el=document.getElementById(id);if(!el){routeView(document.documentElement.dataset.initialView==="studio"?"portfolio-studio":"start");return}routeView(el.closest("#portfolio-studio")?"portfolio-studio":id);closeMenu();
 if(id.startsWith("lesson-")){openAtTask(id.slice(7));return}
 if(weekIds.has(id)){focused=true;chooseWeek(id,true)}
 if(el.classList.contains("project")&&el.hidden){filter.value="all";applyFilter()}
 if(el.tagName==="DETAILS")el.open=true;
 requestAnimationFrame(()=>{if(id==="start"||id==="portfolio-studio"||id==="main")window.scrollTo(0,0);else el.scrollIntoView({block:"start"})})
}
window.addEventListener("hashchange",revealHash);document.addEventListener("click",e=>{const a=e.target.closest("a[href^='#']");if(a&&a.hash===location.hash)setTimeout(revealHash,0)});
const index=$$("[data-search]").map(e=>({id:e.id,name:e.dataset.search,body:e.textContent.toLowerCase(),type:e.classList.contains("week")?"Chapter":e.classList.contains("project")?"Project":e.classList.contains("prompt")?"Prompt":"Section"})).filter(x=>x.id);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&sidebar.classList.contains("is-open")){closeMenu();menu.focus()}});
document.addEventListener("click",e=>{if(sidebar.classList.contains("is-open")&&!e.target.closest("#sidebar,#menu"))closeMenu()});
function bindSearch(input,results){
 function searchNow(){const q=input.value.trim().toLowerCase();results.replaceChildren();results.hidden=!q;if(!q)return;const words=q.split(/\s+/),matched=index.filter(v=>words.every(w=>(v.name.toLowerCase()+" "+v.body).includes(w))).sort((a,b)=>Number(b.name.toLowerCase().includes(q))-Number(a.name.toLowerCase().includes(q)));
 if(!matched.length){const p=document.createElement("p");p.textContent="No matches. Try SaaS, typography, motion or research.";results.appendChild(p);return}
 matched.slice(0,16).forEach(x=>{const a=document.createElement("a");a.href="#"+x.id;a.textContent=x.name;const s=document.createElement("span");s.textContent=x.type;a.appendChild(s);a.addEventListener("click",()=>{results.hidden=true;input.value="";toggleSearch(false);closeMenu()});results.appendChild(a)})
 }
 input.addEventListener("input",searchNow);input.addEventListener("focus",searchNow);input.addEventListener("keydown",e=>{if(e.key==="Escape")results.hidden=true;if(e.key==="Enter"){const a=$("a",results);if(a)a.click()}});document.addEventListener("click",e=>{if(!e.target.closest(".search"))results.hidden=true})
}
bindSearch($("#search"),$("#results"));
if("IntersectionObserver" in window){const nav=$$(".nav a");const obs=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){nav.forEach(a=>{const active=a.hash==="#"+e.target.id;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})}},{rootMargin:"-12% 0px -72% 0px"});nav.forEach(a=>{const t=document.getElementById(a.hash.slice(1));if(t)obs.observe(t)})}
let opened=[],hidden=[];window.addEventListener("beforeprint",()=>{opened=$$("details").filter(x=>x.open);hidden=$$("details").filter(x=>x.hidden);$$("details").forEach(x=>{x.hidden=false;x.open=true})});window.addEventListener("afterprint",()=>{$$("details").forEach(x=>{x.open=opened.includes(x);x.hidden=hidden.includes(x)})});
window.addEventListener("storage",e=>{if(e.key===key&&e.newValue){try{state=sanitize(JSON.parse(e.newValue));refresh()}catch{}}});
$("#copy-feedback").addEventListener("click",async()=>{
 const el=$("#feedback-note"),out=$("#feedback-status");
 if(!el.value.trim()){el.focus();out.textContent="আগে ছোট করে তোমার মতামত লেখো।";return}
 let ok=false;
 try{await navigator.clipboard.writeText(el.value);ok=true}catch{el.select();try{ok=document.execCommand("copy")}catch{}}
 out.textContent=ok?"Copied. এখন Facebook Page খুলে message-এ paste করো।":"লেখাটি select করা আছে। Copy করে Facebook Page-এ পাঠাও।";
});
refresh();if(location.hash){revealHash()}else if(document.documentElement.dataset.initialView==="studio"){routeView("portfolio-studio")}else routeView("start");
})();
