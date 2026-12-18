// The preview and PNG are drawn from the same local artwork.
const poster=$("#print-art"),ctx=poster.getContext("2d");
const layers={}, fields=["eventTitle","eventDay","when","place"];
let raf=0,inkReady=false,tipTimer;
function animateValue(t,start,duration=.5){
 return 1-Math.pow(1-Math.min(1,Math.max(0,(t-start)/duration)),3);
}
function drawPoster(t=4){
 if(!inkReady)return;
 const c=ctx,a=state.lab,defaults=fresh().lab;
 const [title,day,time,place]=fields.map(k=>k==="eventDay"&&a.legacy&&!a[k]?"":a[k].trim()||defaults[k]);
 const rate=(d,s)=>animateValue(t,d,s);
 c.setTransform(1.8,0,0,1.8,0,0);
 c.fillStyle="#F6F1E6";c.fillRect(0,0,600,600);
 function plane(name,y,opacity){
  c.save();c.globalAlpha=opacity;c.drawImage(layers[name],0,y,600,600);c.restore()
 }
 function words(s,x,y,size,max,alpha,font,alignment="center"){
  const bengali=/[\u0980-\u09ff]/.test(s);
  const fmt=n=>font==="label"?(bengali?'400 '+n+'px "Shurjo Local","Tiro Bangla","DM Serif"':'400 '+n+'px "DM Serif","Tiro Bangla"'):(bengali?'700 '+n+'px "Noto Serif Bengali","Figtree"':'400 '+n+'px "DM Serif","Noto Serif Bengali"');
  c.save();c.globalAlpha=alpha;c.textAlign=alignment;c.fillStyle="#141414";c.font=fmt(size);
  const width=c.measureText(s).width;
  if(width>max)c.font=fmt(size*max/width);
  c.fillText(s,x,y,max);c.restore()
 }
 plane("sky",53*(1-rate(.12,.8)),rate(.12));
 plane("city",19*(1-rate(.25)),rate(.25));
 plane("steam",t<3?15*(1-rate(.9))+Math.sin(t*4)*2:0,rate(1,.72));
 plane("cups",33*(1-rate(.54,.64)),rate(.54,.62));
 plane("stars",0,rate(.07));
 words(a.focus?time:title,300,111,78,427,rate(0),"title");
 words(day||"Tea",96,565,39,139,rate(1.33),"label");
 words(a.focus?title:time,254,565,39,131,rate(1.53),"label");
 words(place,563,565,34,210,rate(1.73),"label","right");
 if(t>=3)poster.setAttribute("aria-label",[title,day,time,place].join(" · "));
}
function restArt(){
 cancelAnimationFrame(raf);raf=0;
 $("#play-art span").textContent="Motion preview";$("#play-art").classList.remove("playing");
 drawPoster();preparePNG()
}
function labHint(){
 return state.lab.focus?"এখন সময়টাই আগে চোখে পড়ে। লেখার size দিয়ে এই ক্রম বদলানোকে বলে visual hierarchy।":"একই design রেখে শুধু লেখার size বদলে দেখো।"
}
function syncLab(){
 clearTimeout(tipTimer);
 $$("[data-path]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.path===state.path)));
 $("#route-tip").textContent=state.path==="some"?"একই design-এর 2টা version বানাও। শুধু একটি জিনিস বদলে দেখো কোনটা সহজে বোঝা যায়।":"প্রথমে একটা ছোট কাজ করো। আজকের lesson শেষ করতে কয়েক দিন লাগলেও সমস্যা নেই।";
 document.body.dataset.path=state.path;
 for(const k of fields)$("#"+k).value=state.lab[k];
 $("#name-first").setAttribute("aria-pressed",String(!state.lab.focus));
 $("#variant").setAttribute("aria-pressed",String(state.lab.focus));
 $("#art-tip").textContent=labHint();
 restArt()
}
$$("[data-path]").forEach(b=>b.addEventListener("click",()=>{state.path=b.dataset.path;save();syncLab()}));
for(const k of fields){
 const el=$("#"+k);
 el.addEventListener("input",()=>{state.lab[k]=el.value.slice(0,30);save();restArt()});
 el.addEventListener("change",()=>{if(!el.value.trim()){el.value=state.lab[k]=fresh().lab[k];save();restArt()}})
}
for(const btn of [$("#name-first"),$("#variant")]){
 btn.addEventListener("click",()=>{state.lab.focus=btn.id==="variant";save();syncLab()});
}
function editor(show){
 $("#art-editor").hidden=!show;$("#edit-art").setAttribute("aria-expanded",String(show));
 if(show)$("#eventTitle").focus();else $("#edit-art").focus({preventScroll:true})
}
$("#edit-art").addEventListener("click",()=>editor($("#art-editor").hidden));
$("#art-editor").addEventListener("submit",e=>{e.preventDefault();editor(false);poster.scrollIntoView({block:"nearest"})});
$("#reset-art").addEventListener("click",()=>{state.lab=fresh().lab;syncLab();save()});
$("#play-art").addEventListener("click",()=>{
 if(raf){restArt();return}
 const begin=performance.now(),reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 $("#play-art span").textContent="Stop preview";$("#play-art").classList.add("playing");
 function tick(now){const t=(now-begin)/1000;if(t>=3.6){restArt();return}
 drawPoster(reduced?(t<1?0.55:t<2?1.26:4):t);raf=requestAnimationFrame(tick)}
 raf=requestAnimationFrame(tick)
});
// Keep a real download link available, including when opened as an offline HTML file.
const savePNG=$("#save-art"),openPNG=$("#open-png");
let activePNG="",renderedKey="",renderId=0;
function preparePNG(){
 if(!inkReady)return;
 const key=JSON.stringify(state.lab);
 if(renderedKey===key)return;
 renderedKey=key;
 const id=++renderId;
 savePNG.setAttribute("aria-disabled","true");
 savePNG.removeAttribute("href");
 $("#image-options").hidden=true;
 const fileName=state.lab.focus?"cha-time.png":"cha-title.png";
 function fail(){
  renderedKey="";
  $("#art-tip").textContent="PNG তৈরি করা যায়নি। HTML file-টি browser-এ খুলে আবার চেষ্টা করো।"
 }
 try{poster.toBlob(blob=>{
   if(id!==renderId)return;
   if(!blob){fail();return}
   const old=activePNG;
   activePNG=URL.createObjectURL(blob);
   openPNG.href=savePNG.href=activePNG;
   savePNG.download=fileName;
   savePNG.removeAttribute("aria-disabled");
   if(old)setTimeout(()=>URL.revokeObjectURL(old),60000)
  },"image/png")}catch{fail()}
}
savePNG.addEventListener("click",e=>{
 if(!savePNG.hasAttribute("href")){e.preventDefault();return}
 restArt();
 $("#image-options").hidden=false;
 $("#art-tip").textContent="1080 × 1080 PNG। Download শুরু না হলে Open PNG থেকে ছবিটা save করো।";
 clearTimeout(tipTimer);tipTimer=setTimeout(()=>$("#art-tip").textContent=labHint(),6000)
});
async function loadPoster(){
 const assets=/* ART_SOURCES */{};
 try{
  await Promise.all(Object.entries(assets).map(async([key,url])=>{
   const layer=new Image();layer.src=url;layers[key]=layer;await layer.decode()
  }));
  if(document.fonts)await Promise.allSettled([document.fonts.load('700 70px "Noto Serif Bengali"','চায়ের আড্ডা'),document.fonts.load('400 34px "Tiro Bangla"','আমাদের ছাদে'),document.fonts.load('400 34px "Shurjo Local"','আমাদের ছাদে'),document.fonts.load('400 39px "DM Serif"','Friday')]);
  inkReady=true;restArt();$("#play-art").disabled=false
 }catch{$("#art-tip").textContent="Preview খুলতে HTML ফাইলটি সরাসরি browser-এ খোলো।"}
}
loadPoster();
