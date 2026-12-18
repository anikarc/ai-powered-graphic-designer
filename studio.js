/* Portfolio Studio: original, local-only fictional brief generator. */
(()=>{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>Array.from(r.querySelectorAll(q));
const key="anik-portfolio-studio-v3";
const CORE=["identity","product","social","b2b"];
const TYPES={
 identity:{title:"Brand identity",deliverables:["Editable primary wordmark or symbol with monochrome version","1-page brand kit: HEX palette, typography, clear space and image style","1 business card application","1 website header or product-label application"],niches:[
  ["a small independent coffee roaster","young professionals who buy coffee for home","recognition in a crowded specialty coffee market","a warm but confident visual identity for an everyday ritual"],
  ["a sustainable concept stationery studio","students and creative workers","a generic-looking stationery market","a memorable, purposeful identity for everyday creative work"],
  ["a boutique architecture studio","small commercial clients and homeowners","clients find studios difficult to distinguish","clarity, thoughtfulness and precision"],
  ["a fictional artisan ceramics label","design-conscious gift shoppers","handmade objects need a cohesive visual system","quiet craft and thoughtful use"],
  ["a small digital learning studio","early-career creatives","learning materials feel inconsistent","practical learning with a welcoming, clear identity"]]},
 product:{title:"Product advertising",deliverables:["1 hero product visual (1080 × 1350) with editable headline","1 square adaptation (1080 × 1080) for awareness","1 alternative composition (1080 × 1350) highlighting a product detail"],niches:[
  ["a fictional reusable bottle","city commuters and students","ordinary product ads look interchangeable","make the bottle useful and desirable for everyday carry"],
  ["a fictional desk lamp","remote workers and students","product function is lost in busy advertising","show practical light and clean desk appeal"],
  ["a fictional notebook collection","creatives and students","the product design is not obvious from generic stock imagery","highlight its material and use in daily notes"],
  ["a fictional audio accessory","commuters and music listeners","features are difficult to understand visually","show a clear physical detail without unsupported claims"],
  ["a fictional everyday backpack","urban workers and day travelers","products look alike in lifestyle ads","show useful organization and portability"]]},
 social:{title:"Social campaign",deliverables:["1 awareness post (1080 × 1350): introduce the brand","1 detail or benefit post (1080 × 1350): one specific feature","1 action post (1080 × 1350): clear CTA","1 four-slide carousel (1080 × 1350 each): hook, problem, practical detail, action"],niches:[
  ["a fictional local bookstore","young readers and university students","people overlook the collection online","build interest in discovering a new book"],
  ["a fictional coffee subscription","busy home coffee drinkers","people are unsure how subscription works","explain the simple choose, schedule and receive process"],
  ["a fictional creative workshop","junior designers","course announcements feel confusing or generic","make the class goal and next step easy to understand"],
  ["a fictional home organization brand","renters and young families","product campaigns feel visually cluttered","show a single useful organizing idea"],
  ["a fictional plant shop","people new to indoor plants","plant choices feel complicated","present beginner-friendly options and next steps"]]},
 b2b:{title:"B2B SaaS design",deliverables:["1 hero banner (1600 × 900) explaining the product's central problem","1 feature post (1080 × 1350) explaining first product action","1 feature post (1080 × 1350) explaining a different product action","1 four-slide product carousel (1080 × 1350 each): problem, workflow, benefit, CTA"],niches:[
  ["a fictional request-management SaaS","small operations teams and support leads","requests lose ownership in manual handoffs","show how a request is assigned, tracked and resolved"],
  ["a fictional travel quotation tool","small travel agencies and consultants","quotation details are scattered across messages","show a structured package quote workflow using sample data"],
  ["a fictional inventory dashboard","small retailers and stock managers","stock updates are difficult to track between sheets","show how items, stock status and actions stay organized"],
  ["a fictional appointment platform","small service businesses","booking requests arrive through multiple channels","show a clear schedule and confirmation workflow"],
  ["a fictional invoice workflow tool","small agency teams","billing information is scattered across documents","show a structured draft, review and send process"]]},
 editorial:{title:"Corporate / editorial",deliverables:["1 six-page A4 landscape fictional company profile: cover, overview, problem, services, workflow, contact placeholder","1 PDF export and editable source with paragraph/grid styles"],niches:[
  ["a fictional design consultancy","small business founders","prospective clients struggle to understand what the company does","present services, process and clear next steps"],
  ["a fictional travel software company","travel agency owners","complex services are hard to compare","explain capabilities with a clear service and workflow hierarchy"],
  ["a fictional logistics technology studio","small fleet managers","business information is scattered across documents","show practical service areas and workflow without fabricated outcomes"],
  ["a fictional interior planning practice","commercial space owners","service process seems unclear","help readers understand the stages and contact process"]]},
 motion:{title:"B2B motion explainer",deliverables:["1 4–6-frame storyboard with time range and simple English VO","3–4 editable style frames as a single storyboard sheet (1920 × 1080 per frame)","1 final 15–25 second 16:9 MP4 with captions and mute-readable storytelling"],niches:[
  ["a fictional request-management application","support team leads","manual request handoffs are unclear","show request, owner, status, resolution"],
  ["a fictional travel agency quotation application","travel consultants","quote details are missing from messages","show steps for collecting trip details and producing a sample quote"],
  ["a fictional task management product","small creative teams","work ownership is unclear","show task assignment, due date and status change"],
  ["a fictional booking workflow product","agency operators","bookings are scattered across systems","show an illustrative search, select and confirm workflow"]]}
};
const DIRECTIONS=[
 "Warm modern editorial: restrained color, generous space, calm and readable composition",
 "Bold Swiss-inspired graphic system: clear grid, decisive typography, geometric composition",
 "Soft contemporary minimalism: light neutrals, tactile materials, one purposeful accent",
 "Clean technical communication: structured hierarchy, precise lines, uncluttered information",
 "Expressive but disciplined visual identity: confident typography, deliberate color contrast, simple memorable shapes",
 "Quiet premium studio direction: intentional crops, refined contrast and no generic effects",
 "Modern human-centered direction: approachable type, natural light, calm hierarchy and clear actions"
];
const PREFIX=["Avero","Novi","Velin","Orv","Miri","Sola","Rivo","Lumo","Tavi","Nexa","Koru","Elen","Auri","Mavi","Tera","Ovi","Bri","Covi","Nali","Faro","Yori","Veya","Serni","Ilo"];
const SUFFIX=["note","field","lin","fold","arc","lane","nest","vale","desk","well","form","way","craft","kind","mark","loop","day","grid","leaf","point"];
const STAGES=["brief","design","review","case"];
const SIMPLE={identity:"এই brand-এর জন্য logo, color ও font বানিয়ে 2 জায়গায় ব্যবহার দেখাবে।",product:"একটি product-এর ছবি ও message দিয়ে 3টি বিজ্ঞাপন বানাবে।",social:"একই brand-এর 3টি আলাদা post ও 4 slide-এর গল্প বানাবে।",b2b:"একটি software কী করে তা hero, 2টি feature ও carousel দিয়ে বোঝাবে।",editorial:"একটি ছোট company-কে 6 পৃষ্ঠায় সহজে পরিচয় করিয়ে দেবে।",motion:"একটি কাজের সমস্যার সমাধান কীভাবে হয়, তা ছোট গল্পের animation-এ দেখাবে।"};
const blank=()=>({version:1,selected:"identity",items:{},archive:[],viewId:"",counter:0,usedBrands:[]});
function normalizeItem(x,slot){
 if(!x||typeof x!=="object"||!(typeof slot==="string"&&Object.hasOwn(TYPES,slot)))return null;
 if(typeof x.id!=="string"||typeof x.brand!=="string"||!x.brand.trim())return null;
 const maxN=TYPES[slot].niches.length;
 const niche=Number(x.niche),direction=Number(x.direction);
 if(!Number.isInteger(niche)||niche<0||niche>=maxN||!Number.isInteger(direction)||direction<0||direction>=DIRECTIONS.length)return null;
 return {notes:[0,1,2,3].map(i=>typeof x.notes?.[i]==="string"?x.notes[i].slice(0,900):""),id:x.id.replace(/[^a-zA-Z0-9_-]/g,"").slice(0,70),slot,brand:x.brand.trim().slice(0,70),niche,direction,created:typeof x.created==="string"?x.created.slice(0,40):"",checks:Object.fromEntries(STAGES.map(s=>[s,!!x.checks?.[s]])),asset:Math.max(0,Math.min(TYPES[slot].deliverables.length-1,Math.round(Number(x.asset)||0)))}
}
function validate(raw){
 const o=blank();if(!raw||typeof raw!=="object")return o;
 o.selected=typeof raw.selected==="string"&&Object.hasOwn(TYPES,raw.selected)?raw.selected:"identity";o.counter=Math.max(0,Math.min(999999,Math.round(Number(raw.counter)||0)));
 for(const s of Object.keys(TYPES)){const item=normalizeItem(raw.items?.[s],s);if(item)o.items[s]=item}
 if(Array.isArray(raw.archive))o.archive=raw.archive.slice(0,20).map(x=>normalizeItem(x,x?.slot)).filter(Boolean);
 if(typeof raw.viewId==="string"&&o.archive.some(x=>x.id===raw.viewId))o.viewId=raw.viewId;
 if(Array.isArray(raw.usedBrands))o.usedBrands=[...new Set(raw.usedBrands.filter(x=>typeof x==="string").map(x=>x.toLowerCase().slice(0,70)))].slice(-5000);
 o.usedBrands=[...new Set([...o.usedBrands,...Object.values(o.items),...o.archive].map(x=>typeof x==="string"?x:x.brand.toLowerCase()))].slice(-5000);
 return o
}
let state=blank(),storageOK=true;try{state=validate(JSON.parse(localStorage.getItem(key)||"{}"))}catch{storageOK=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state));storageOK=true}catch{storageOK=false}}
const pick=a=>a[Math.floor(Math.random()*a.length)];
function make(slot){
 const all=[...Object.values(state.items),...state.archive],used=new Set([...state.usedBrands,...all.map(x=>x.brand.toLowerCase())]);
 let brand,tries=0;do{brand=pick(PREFIX)+pick(SUFFIX);tries++}while(used.has(brand.toLowerCase())&&tries<60);
 state.counter++;if(used.has(brand.toLowerCase()))brand=brand+" "+state.counter;state.usedBrands.push(brand.toLowerCase());state.usedBrands=state.usedBrands.slice(-5000);
 const config=TYPES[slot],prev=state.items[slot];
 let niche=Math.floor(Math.random()*config.niches.length),direction=Math.floor(Math.random()*DIRECTIONS.length);
 if(prev&&config.niches.length>1&&niche===prev.niche)niche=(niche+1)%config.niches.length;
 if(prev&&direction===prev.direction)direction=(direction+1)%DIRECTIONS.length;
 return {notes:["","","",""],id:"AP-"+slot.toUpperCase()+"-"+Date.now().toString(36)+"-"+state.counter.toString(36),slot,brand,niche,direction,created:new Date().toISOString(),checks:{brief:false,design:false,review:false,case:false},asset:0}
}
function archive(item){if(!item)return;state.archive=[item,...state.archive.filter(x=>x.id!==item.id)].slice(0,20)}
function getCurrent(){return state.archive.find(x=>x.id===state.viewId)||state.items[state.selected]}
function ensure(slot){if(!state.items[slot])state.items[slot]=make(slot);return state.items[slot]}
function complete(item){return !!item&&STAGES.every(s=>item.checks[s])}
function brief(item){
 const t=TYPES[item.slot],n=t.niches[item.niche];return {
 title:t.title,brand:item.brand,vertical:n[0],audience:n[1],problem:n[2],message:n[3],direction:DIRECTIONS[item.direction],
 constraints:"Self-initiated fictional concept. Do not claim real client work, awards, testimonials or performance metrics. No copying existing brands; verify asset and font rights. Keep text editable and product/sample UI accurate.",
 deliverables:t.deliverables
 }
}
function context(item){
 const b=brief(item);return "PROJECT ID: "+item.id+"\nPROJECT TYPE: "+b.title+"\nFICTIONAL BRAND NAME: "+b.brand+"\nINDUSTRY: "+b.vertical+"\nAUDIENCE: "+b.audience+"\nCOMMUNICATION PROBLEM: "+b.problem+"\nOBJECTIVE: "+b.message+"\nART DIRECTION: "+b.direction+"\nDELIVERABLES:\n"+b.deliverables.map((d,i)=>(i+1)+". "+d).join("\n")+"\nRESTRICTIONS: "+b.constraints;
}
function prompts(item){
 const b=brief(item),c=context(item),asset=b.deliverables[item.asset]||b.deliverables[0];
 const same="Use this project's approved brand kit and decisions from the same chat. If those are not present, ask me to paste them; do not silently invent a different visual identity.";
 return [
 "Act as a senior art director and an encouraging beginner design mentor. Treat the following as a self-initiated educational client brief. Do not render final visuals yet.\n\n"+c+"\n\nCreate a complete but simple BRAND KIT: 1) one-sentence positioning, 2) 3 brand personality words and audience need, 3) original wordmark/logo concept (not copied), 4) five-color palette with exact HEX roles including readable text/background pairs, 5) two suitable font options and usage rules (do not guess licensing; point out that I must verify it), 6) spacing/image/art direction rules, 7) English tone of voice, 8) one message hierarchy, 9) realistic sample copy, and 10) a delivery checklist with the formats above. Explain each decision in easy Bangla; keep actual public-facing copy in English. Give one coherent direction and two small alternative choices. Clearly label everything as fictional, avoid invented evidence, and ask me to approve the kit before continuing.",
 "Act as a creative director. "+same+"\n\n"+c+"\n\nFor EACH deliverable listed in the brief, provide: purpose, audience takeaway, exact English headline/supporting copy/CTA where needed, visual metaphor or subject, grid and composition, image direction, type sizes or hierarchy, brand color roles, dimensions, and a short manual production checklist. Make 2 distinct concept options overall; recommend one with a clear reason, but ask me to choose. Keep the whole campaign consistent and the copy truthful for a fictional scenario. Explain in simple Bangla. No generic placeholder slogans, fake reviews, invented results, unrelated decoration or copied layouts.",
 "Act as a practical production mentor. "+same+"\n\n"+c+"\n\nNOW WORK ON THIS ONE DELIVERABLE ONLY: "+asset+"\n\nUse the content plan approved earlier. Give a complete design execution brief: canvas size and hierarchy, exact editable on-artwork copy, asset list, layout positions, typography and color roles, and a detailed image-generation prompt when imagery is useful. If your tool can generate or edit an image, produce only the necessary original asset or a clearly labeled draft, not an inaccurate logo or unreadable text. If your tool can only return text, give precise instructions in easy Bangla for my chosen tool, including Canva, Photoshop, Illustrator or Figma. For motion give second-by-second timing, transitions, pauses, a silent fallback and caption instructions. Keep text and final brand logo editable; preserve fictional product or sample UI details. Include the expected export format and 3 simple checks I can perform before moving to the next asset. Do not claim to have made a file unless you actually created it.",
 "Act as a constructive design reviewer and portfolio hiring manager. I will attach the actual artwork I created. "+same+"\n\n"+c+"\n\nReview ONLY the attached work against the brief. If no image/file is attached, ask for it. Explain in easy Bangla: 1) what the design communicates at first glance, 2) audience fit and concept, 3) hierarchy/readability/spacing, 4) visual consistency and factual accuracy, 5) original/authorized assets and AI disclosure, and 6) specific fixes in priority order. Give a PASS / REVISE decision with 3 reasons; don't invent viewer test or business results. Ask me to revise and recheck before marking the case complete.",
 "Act as a portfolio editor. I will attach my actual final files, sketches and review notes. "+same+"\n\n"+c+"\n\nBuild an honest English portfolio case-study outline and concise copy with: opening final visual and title, explicit 'Self-initiated concept project', brief and audience, challenge, brand kit, 2 real creative decisions (use only evidence I provide), process/refinement, final deliverables, actual designer role and AI assistance, and lessons/limitations. Do not invent client names beyond the fictional brand, project outcomes, metrics, awards, testimonials or work I did not show. If anything is missing, list it as missing instead of fabricating it. Give Bengali guidance on what to screenshot or export for each section. Finish with a 5-point publish checklist. The result should be an authentic case, not just a gallery of generated images."
 ]
}
function allPromptText(item){
 const stages=prompts(item),parts=["STEP 01 · Brand kit\n"+stages[0],"STEP 02 · Direction and content\n"+stages[1]];
 brief(item).deliverables.forEach((d,i)=>{parts.push("STEP 03."+String(i+1).padStart(2,"0")+" · "+d+"\n"+prompts({...item,asset:i})[2])});
 parts.push("STEP 04 · Review\n"+stages[3],"STEP 05 · Case study\n"+stages[4]);return parts.join("\n\n==========\n\n")
}
function status(t){$("#studio-feedback").textContent=t+(storageOK?"":" (browser storage unavailable; save the brief before closing.)")}
const starter={
 identity:["নামটা দুইভাবে লেখো। একবার হালকা অক্ষরে, একবার মোটা অক্ষরে। আপাতত সাদা পাতায় কালো লেখাই রাখো।","ছোট করলে কোনটি পড়তে সহজ?"],
 product:["কাগজে পণ্যটির একটা খসড়া আঁকো। তার পাশে 6 শব্দের মধ্যে একটি শিরোনাম দাও।","পণ্যটার কী কাজ তা কি বোঝা যাচ্ছে?"],
 social:["একটি post-এই থামো। ওপরে একটা প্রশ্ন, মাঝে ছবি আর নিচে পরের পদক্ষেপ রাখো।","এক ঝলকে পরের কাজটি খুঁজে পাও?"],
 b2b:["এই software-এর একটি কাজ বেছে নাও। পাশাপাশি 2টি ঘরে কাজের আগে আর পরে দেখাও।","কোন সমস্যাটা মিটল বোঝা যাচ্ছে?"],
 editorial:["একটি প্রচ্ছদ বানাও। নাম আর প্রতিষ্ঠানটি কী করে তা এক লাইনে রাখো।","নাম আর কাজ, কোনটি আগে চোখে পড়ছে?"],
 motion:["কাগজে 3টি ঘরে আঁকো। প্রথমটায় সমস্যা, দ্বিতীয়টায় software-এর কাজ, শেষে ফল।","কথা ছাড়াই ছবিগুলো বোঝা যাচ্ছে?"]
};
function caseText(x){return [x.brand+" · "+TYPES[x.slot].title,"Self-initiated concept project",...x.notes.map((v,i)=>["কার জন্য","কী বদলেছি","যা যাচাই করেছি","নিজের ও AI-এর ভূমিকা"][i]+"\n"+(v.trim()||"লেখা বাকি"))].join("\n\n")}
const fields=$$("[data-case]");
fields.forEach((el,i)=>el.addEventListener("input",()=>{const x=getCurrent();x.notes[i]=el.value.slice(0,900);save();$("#save-notes").disabled=!x.notes.some(t=>t.trim());$("#case-status").textContent=storageOK?"এই browser-এ রাখা হয়েছে।":"note নামিয়ে রাখো। browser-এ রাখা যায়নি।"}));
$("#save-notes").addEventListener("click",()=>{const x=getCurrent(),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([caseText(x)],{type:"text/plain;charset=UTF-8"}));a.download=x.id+"-case.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)});
function render(write=true){
 if(!state.items[state.selected]&&!state.viewId)ensure(state.selected);
 let item=getCurrent();if(!item){state.viewId="";item=ensure(state.selected)}
 const b=brief(item),exercise=starter[item.slot];
 $("#tiny-title").textContent=b.brand+" · আজ শুধু একটা খসড়া";
 $("#tiny-do").textContent=exercise[0];$("#tiny-check").textContent=exercise[1];
 $("#studio-prompt-0").textContent="আজ শুধু নিচের ছোট অনুশীলনটি করব। আগে brand-টি, গ্রাহক আর সমস্যাটি এক লাইনে সহজ বাংলায় বোঝাও। তারপর কোনো পেইড app ছাড়াই কীভাবে শুরু করব তার 3টি ছোট ধাপ, একটি উদাহরণ আর একটি যাচাইয়ের প্রশ্ন দাও। বাকি কাজ পরে করব।\n"+exercise.join(" ")+"\n"+context(item);
 $("#case-name").textContent=b.brand;fields.forEach((f,i)=>{if(f.value!==item.notes[i])f.value=item.notes[i]});$("#save-notes").disabled=!item.notes.some(v=>v.trim());$("#case-status").textContent="";
 $("#studio-new").disabled=!!state.viewId;
 $("#current-brief").textContent=b.brand+" · Open brief →";
 $$(".slot[data-slot]").forEach(btn=>{const s=btn.dataset.slot,x=state.items[s];btn.classList.toggle("selected",s===item.slot&&!state.viewId);btn.setAttribute("aria-pressed",String(s===item.slot&&!state.viewId));$(".slot-brand",btn).textContent=x?x.brand:"Awaiting brief";$(".slot-status",btn).textContent=complete(x)?"Case ready":x?"Continue project":"Start project";btn.classList.toggle("ready",complete(x))});
 const ready=CORE.filter(s=>complete(state.items[s])).length;
 const count=$("#studio-count");count.replaceChildren(document.createTextNode(String(ready)));const span=document.createElement("span");span.textContent="/4";count.appendChild(span);$("#studio-progressbar").style.width=(ready/4*100)+"%";
 $("#studio-project-title").textContent=b.title;$("#studio-id").textContent=item.id+(state.viewId?" · Archived brief":" · Current brief");
 $("#studio-brand").textContent=b.brand;$("#studio-vertical").textContent=b.vertical;$("#studio-beginner").textContent=SIMPLE[item.slot];$("#generate-pack").textContent=CORE.every(s=>!!state.items[s])?"বাকি কাজে ফিরি →":"Create 4 briefs";
 $("#studio-audience").textContent=b.audience;$("#studio-problem").textContent=b.problem;$("#studio-message").textContent=b.message;$("#studio-direction").textContent=b.direction;$("#studio-constraints").textContent=b.constraints;
 const dl=$("#studio-deliverables");dl.replaceChildren();b.deliverables.forEach(t=>{const li=document.createElement("li");li.textContent=t;dl.appendChild(li)});
 $$("#portfolio-studio [data-stage]").forEach(c=>c.checked=!!item.checks[c.dataset.stage]);
 const sel=$("#studio-asset");sel.replaceChildren();b.deliverables.forEach((d,i)=>{const o=document.createElement("option");o.value=String(i);o.textContent=(i+1)+". "+d;sel.appendChild(o)});sel.value=String(item.asset);
 const all=prompts(item);all.forEach((p,i)=>$("#studio-prompt-"+(i+1)).textContent=p);
 const hist=$("#studio-history");hist.replaceChildren();const def=document.createElement("option");def.value="";def.textContent="Your saved briefs";hist.appendChild(def);state.archive.forEach(x=>{const o=document.createElement("option");o.value=x.id;o.textContent=x.brand+" · "+TYPES[x.slot].title;hist.appendChild(o)});hist.value=state.viewId;
 if(write)save();if(!storageOK)$("#case-status").textContent="note নামিয়ে রাখো। browser-এ রাখা যায়নি।"
}
$$(".slot[data-slot]").forEach(btn=>btn.addEventListener("click",()=>{state.selected=btn.dataset.slot;state.viewId="";ensure(state.selected);render();$("#studio-workbench").scrollIntoView({block:"start"})}));
$("#generate-pack").addEventListener("click",()=>{CORE.forEach(ensure);state.selected=CORE.find(s=>!complete(state.items[s]))||CORE[0];state.viewId="";render();status("Your four distinct fictional briefs are ready.");$("#studio-workbench").scrollIntoView({block:"start"})});
$("#studio-new").addEventListener("click",()=>{const current=getCurrent();const slot=current?.slot||state.selected;archive(state.items[slot]);state.items[slot]=make(slot);state.selected=slot;state.viewId="";render();status("New fictional brand created. Previous brief is in the archive.")});
$("#studio-history").addEventListener("change",e=>{state.viewId=e.target.value;const a=state.archive.find(x=>x.id===state.viewId);if(a)state.selected=a.slot;else ensure(state.selected);render();status(state.viewId?"Archived brief opened.":"Current brief opened.")});
$$("#portfolio-studio [data-stage]").forEach(c=>c.addEventListener("change",()=>{const current=getCurrent();current.checks[c.dataset.stage]=c.checked;render();status(complete(current)?"Case marked ready. Make a final honest portfolio review before publishing.":"Case progress saved locally.")}));
$("#studio-asset").addEventListener("change",e=>{const current=getCurrent();current.asset=Number(e.target.value);save();$("#studio-prompt-3").textContent=prompts(current)[2]});
async function copy(t,b){let ok=false;try{if(navigator.clipboard){await navigator.clipboard.writeText(t);ok=true}}catch{}if(!ok){const x=document.createElement("textarea");x.value=t;x.style.position="fixed";x.style.opacity="0";document.body.appendChild(x);x.select();try{ok=document.execCommand("copy")}catch{}x.remove()}const label=b.textContent;b.textContent=ok?"copy হয়েছে":"Select and copy manually";status(ok?"Prompt copied. Paste into your AI chat.":"Clipboard unavailable; select the prompt and copy it manually.");setTimeout(()=>b.textContent=label,1700)}
$$(".studio-copy").forEach(b=>b.addEventListener("click",()=>copy($("#studio-prompt-"+b.dataset.copy).textContent,b)));
$("#studio-copy-all").addEventListener("click",()=>{const x=getCurrent();copy(allPromptText(x),$("#studio-copy-all"))});
$("#studio-download").addEventListener("click",()=>{const x=getCurrent(),text=context(x)+"\n\n"+allPromptText(x);const url=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download=x.id+"-"+x.brand.replace(/[^a-zA-Z0-9]/g,"-")+".txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status("AI-ready brief downloaded.")});
window.addEventListener("storage",e=>{if(e.key===key&&e.newValue){try{state=validate(JSON.parse(e.newValue));render(false)}catch{}}});
window.AnikPortfolioStudio={
 exportData:()=>JSON.parse(JSON.stringify(state)),
 restoreData:raw=>{state=validate(raw);render()},
 reset:()=>{state=blank();render()}
};
render();
})();
