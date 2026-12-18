#!/usr/bin/env python3
"""Build the standalone handbook and human-readable project/prompt docs.
No third-party dependencies: python3 build.py
"""
from pathlib import Path
import json
from html import escape as E
from base64 import b64encode
from curriculum import WEEKS, PROJECTS, PROMPTS, VERSION
from beginner_lessons import TASK_LESSONS
ROOT=Path(__file__).parent
def h(s): return E(str(s),quote=True)
def write(path,s):
 p=ROOT/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s,encoding='utf-8')
weekindex=[];weeks=[];coversteps=[]
phase_titles=[("01","Visual basics","Chapters 01–03"),("02","Brand stories","Chapters 04–06"),("03","Art direction","Chapters 07–09"),("04","Motion & portfolio","Chapters 10–12")]
picker='<fieldset class="path-choice"><legend>তুমি কোথা থেকে শুরু করছ?</legend><button type="button" data-path="new" aria-pressed="true">একদম নতুন</button><button type="button" data-path="some" aria-pressed="false">আগে design করেছি</button></fieldset>'
for n,(track,title,goal,days,deliver,gate,ids) in enumerate(WEEKS,1):
 wid=f'week-{n:02d}'
 if n%3==1:
  phase=phase_titles[(n-1)//3]
  weekindex.append(f'<article class="phase"><div class="phase-progress"><span></span></div><div class="phase-cap"><div class="label">Phase {phase[0]} · {h(phase[2])}</div><h3>{h(phase[1])}</h3><small class="phase-count">0/18 tasks</small></div><div class="map-nodes">')
 weekindex.append(f'<a class="week-jump" href="#{wid}"><img class="node-art" alt="" src="%%ICON{n:02}%%"><div><span class="week-name">{h(title)}</span><span class="completed" data-week-count="{wid}">0/6 tasks</span><div class="week-mini" aria-hidden="true"><span></span></div></div></a>')
 if n%3==0:weekindex.append('</div></article>')
 if n<=5:
  wave='M0 25Q75 '+('57' if n%2 else '-7')+' 150 25'
  link='<svg class="connector" aria-hidden="true" viewBox="0 0 150 50" preserveAspectRatio="none"><path d="'+wave+'" fill="none" stroke="#9e9c98" stroke-dasharray="3 6" stroke-width="1.65"/></svg>' if n<5 else ''
  coversteps.append(f'<a href="#{wid}" data-cover-week="{wid}"><span class="icon-bg"><img alt="" src="%%ICON{n:02}%%"></span><b>{h(title)}</b><span class="cover-count">Chapter {n:02}</span>{link}</a>')
 tasks=[]
 prompts_link='<a href="#portfolio-studio">Portfolio Studio →</a>' if n==12 else ('<a href="#orientation">Getting started</a> &nbsp; <a href="#try">Try the poster →</a>' if n==1 else ' '.join(f'<a href="#project-{pid}">{pid} · কাজের নির্দেশনা →</a>' for pid in ids))
 extra=["বন্ধু সময় ভুলেছে। ছবি না বদলে শুধু লেখার আকার দিয়ে সমস্যাটা মেটাও।","একই লেখার 2টি poster বানাও। একটিতে শুধুই ফাঁকের মাপ বদলাও।","ছবির একটিমাত্র ছায়া বদলে আলোর তফাত দেখাও।","logo 24 px-এ নামিয়ে দেখে ছোট আকারের বিকল্প বানাও।","ছবি বদলে একই লেখা রাখো। কোনটি কার জন্য মানায় লিখে রাখো।","পুরো screen আর শুধু প্রয়োজনীয় অংশ দেখিয়ে 2টি banner বানাও।","শিরোনাম সরিয়ে ছবিটা কতটা কথা বলে পরীক্ষা করো।","সূচি বদলে দেখো সেবা খুঁজতে কয়টি পাতা উল্টাতে হয়।","চওড়া ও লম্বা মাপে একই জিনিসকে গুরুত্ব দেওয়ার 2টি উপায় দেখাও।","একই দৃশ্য সমান গতি ও শেষে ধীর গতি দিয়ে চালাও।","একই বক্তব্যের 15 ও 25 sec-এর খসড়া তুলনা করো।","একই কাজের 2টি প্রচ্ছদ বানিয়ে কোনটা আগে দেখাবে ঠিক করো।"][n-1]
 for d,(task,desc) in enumerate(days,1):
  tid=f'w{n:02d}-d{d}'
  explain,practice,output,decision=TASK_LESSONS[(n-1)*6+d-1]
  context_ids=ids if n!=10 else (["P09"] if d<4 else ["P10"] if d==4 else ids)
  assignment=" ".join("কাল্পনিক অনুশীলন "+r[0]+" · "+r[2]+"। "+r[4]+" "+r[7]+"। " for r in PROJECTS if r[0] in context_ids)
  if n==1: assignment="বন্ধুদের চায়ের আড্ডার আমন্ত্রণ। মূল উদাহরণ শুক্রবার বিকেল 5টা, আমাদের ছাদে। নিজের সময় বা জায়গা বদলে থাকলে আমার কাছে জেনে নাও।"
  if n==12: assignment="আমার নিজের অনুশীলনের কাজ থেকে সত্য তথ্য নিয়ে লিখতে চাই। প্রয়োজন হলে আগে আমার কাজটির বিবরণ চাও।"
  hint='<a class="do-now" href="#try">এখানেই poster বানাও →</a>' if (n,d) in [(1,1),(10,1)] else '<a class="do-now" href="#orientation">কীভাবে app-এ লেখা বসাব? →</a>' if (n,d)==(1,4) else '<a class="do-now" href="#portfolio-studio">Portfolio Studio →</a>' if n==12 and d in (1,5) else ''
  tasks.append(f'<div class="task" id="lesson-{tid}" data-search="Chapter {n:02d} / Day {d:02d} · {h(task)}"><input type="checkbox" id="{tid}" aria-label="{h(task)} শেষ করেছি"><div class="lesson-content"><label class="lesson-title" for="{tid}"><strong data-title="{h(task)}"><span class="day">DAY {d:02d}</span>{h(task)}</strong></label><div class="lesson-flow"><div class="lesson-explain"><b>Why it matters</b><p>{h(explain)}</p></div><div class="lesson-practice"><b>Try it</b><p>{h(practice)}</p>{hint}</div><div class="lesson-output"><b>Your output</b><p>{h(output)}</p></div><div class="lesson-check"><b>Quick check</b><p>{h(decision)}</p></div></div><details class="mentor"><summary>আটকে গেছ? AI-কে জিজ্ঞেস করো</summary><div class="prompt-box"><pre>আমি design শিখছি। আজকের বিষয় ‘{h(task)}’। {h(assignment)} আমার কাজ হলো {h(practice)} লক্ষ্য {h(output)} {h(decision)} প্রথমে এই কাজটি সহজ বাংলায় একটি উদাহরণ দিয়ে বোঝাও। কোন app ব্যবহার করছি আর কোথায় আটকেছি জেনে একটি করে ধাপ বলো। কাজ না দেখে ফল অনুমান কোরো না।</pre><button type="button" class="btn copy">Copy</button></div></details></div><button type="button" class="btn small-btn study-task" data-task="{tid}" aria-pressed="false">Continue here</button></div>')
 links=' '.join(f'<a class="btn small-btn" href="#project-{pid}">{pid} brief →</a>' for pid in ids)
 prev=f'<a class="btn small-btn" href="#week-{n-1:02d}">← Previous</a>' if n>1 else ''
 nxt=f'<a class="btn small-btn primary" href="#week-{n+1:02d}">Next chapter →</a>' if n<12 else '<a class="btn small-btn primary" href="#career">Portfolio guide →</a>'
 weeks.append(f'<details class="week" id="{wid}" data-search="Chapter {n:02d} · {h(title)}"'+(' open' if n==1 else '')+f'><summary><img class="chapter-art" src="%%ICON{n:02}%%" alt=""><span class="chapter-index">{n:02d}</span><div><small>{h(track)} · <span class="week-status">0/6 tasks</span></small><h3>{h(title)}</h3></div></summary><div class="week-inner"><div class="week-goal">{picker}<p class="new-start"><b>ছোট করে শুরু করি</b> · {h(goal)}</p><p class="some-start"><b>আরেকটু এগিয়ে</b> · {h(extra)}</p><div class="quick-link">{prompts_link}</div></div>{"".join(tasks)}<div class="week-footer"><p><b>অধ্যায় শেষে</b> {h(deliver)}</p><p><b>মিলিয়ে নাও</b> {h(gate)}</p><p><b>সপ্তম দিন</b> বিশ্রাম নাও বা বাকি কাজ শেষ করো।</p>{links}</div><div class="chapter-bottom"><div><label class="notes-label" for="note-{wid}">My notes</label><textarea class="notes" id="note-{wid}" maxlength="20000" placeholder="প্রথমে কী করেছিলাম? কী বদলালাম? কেন?"></textarea><span class="note-status">লিখলেই এই browser-এ থেকে যাবে।</span></div><div class="chapter-tools"><button type="button" class="btn small-btn bookmark" aria-pressed="false">Bookmark chapter</button><div class="chapter-buttons">{prev}{nxt}</div></div></div></div></details>')
projectcards=[];scoreoptions=[];projectidx=['# Portfolio project briefs','All brands and project data are fictional learning exercises. Use your own visual direction and accurate credits.','']
projectlabels=['Client brief','Target audience','Objective','Key copy / message','Deliverables','Skills practiced','AI assistance','Acceptance criteria']
for pid,cat,name,typ,brief,audience,objective,copy,deliver,skills,ai,gate,week in PROJECTS:
 vals=[brief,audience,objective,copy,deliver,skills,ai,gate]
 fields=''.join(f'<dt>{h(k)}</dt><dd>{h(v)}</dd>' for k,v in zip(projectlabels,vals))
 projectcards.append(f'<details id="project-{pid}" class="project" data-category="{typ}" data-search="{pid} · {h(name)} · {h(cat)}"><summary><span class="id">{pid}</span><div><small>{h(cat)} · {week}</small><h3>{h(name)}</h3></div></summary><div class="project-inner"><span class="pill">Fictional client brief</span><dl>{fields}</dl><a class="btn" href="#week-{week[1:]}">Open weekly tasks →</a></div></details>')
 scoreoptions.append(f'<option value="{pid}">{pid} · {h(name)}</option>')
 projectidx.append(f'- [{pid} · {name}]({pid}.md) | {cat} | {week}')
 write(f'projects/{pid}.md',f'# {pid} · {name}\n\n**Category:** {cat} | **Week:** {week}\n\nFictional client brief, not a real commission.\n\n'+'\n\n'.join(f'## {k}\n\n{v}' for k,v in zip(projectlabels,vals))+'\n')
write('projects/README.md','\n'.join(projectidx)+'\n')
promptcards=[];promptidx=['# Reusable AI prompts','Replace bracketed placeholders with your actual context. Review every output manually.','']
for pid,cat,name,use,prompt,review,example in PROMPTS:
 promptcards.append(f'<details class="prompt" id="prompt-{pid}" data-search="{h(name)} · {h(cat)}"><summary><span class="id">{pid}</span><div><small>{h(cat)}</small><h3>{h(name)}</h3></div></summary><div class="prompt-inner"><p>{h(use)}</p><div class="prompt-box"><pre>{h(prompt)}</pre><button type="button" class="btn copy">Copy prompt</button></div><p class="small"><b>Input example:</b> {h(example)}</p><p class="small"><b>Review:</b> {h(review)}</p></div></details>')
 promptidx.append(f'- [{name}]({pid}.md) | {cat}')
 write(f'prompts/{pid}.md',f'# {name}\n\n**Category:** {cat}\n\n{use}\n\n```text\n{prompt}\n```\n\n**Input example:** {example}\n\n**Review:** {review}\n')
write('prompts/README.md','\n'.join(promptidx)+'\n')
criteria=[
('যার জন্য বানিয়েছি',20,'দেখেই কি সে নিজের প্রয়োজনের সঙ্গে মেলাতে পারছে? কার জন্য স্পষ্ট না হলে অল্প নম্বর দাও।'),
('কথা কতটা পরিষ্কার',25,'প্রথমে মূল কথা, তারপর দরকারি তথ্য আর পরের পদক্ষেপ বোঝা গেলে পুরো নম্বর দাও।'),
('নিজের ভাবনা',20,'কেন এই ছবি বা শব্দ বেছেছ? নিজের সিদ্ধান্তের উদাহরণ দেখাতে পারলে বেশি নম্বর দাও।'),
('খুঁটিনাটি',20,'বানান, রং, ফাঁক, ছবির ধার আর মাপ ঠিক আছে? ফোনেও খুলে দেখো।'),
('কাজের গল্প',15,'প্রথম খসড়া, পরিবর্তন, নিজের কাজ আর AI কী করেছে দেখাতে পারলে পুরো নম্বর দাও।')]
scorecriteria=''.join(f'<div class="score-line"><label for="score-{i}"><span>{h(name)}</span><output id="score-{i}-value" for="score-{i}">0/{mx}</output></label><input id="score-{i}" type="range" min="0" max="{mx}" step="1" value="0"><small>{h(desc)}</small></div>' for i,(name,mx,desc) in enumerate(criteria))
checks=["যে কাজটি করার কথা ছিল সেটি পুরো করেছি।","বানান, তথ্য আর দাবি মিলিয়ে দেখেছি।","ছোট পর্দাতেও লেখা ও ছবি ঠিক আছে।","ছবি ও font-এর অনুমতি দেখেছি। AI ব্যবহার করলে তার বিবরণ রেখেছি।","মূল file গুছিয়েছি আর পাঠানোর copy খুলে দেখেছি।","একবার পরীক্ষা করে দরকারি পরিবর্তন করেছি।"]
checklist=''.join(f'<label><input type="checkbox"><span>{h(c)}</span></label>' for c in checks)
resources=[
("Adobe Learn","Photoshop, Illustrator, After Effects ও অন্যান্য Adobe tool-এর official learning hub।","https://www.adobe.com/learn"),
("Adobe Photoshop","Compositing, retouching ও image editing practice।","https://www.adobe.com/learn/photoshop"),
("Adobe Illustrator","Vector workflow ও identity production।","https://www.adobe.com/learn/illustrator"),
("Figma Design for beginners","Known tools refresh: layout, components, responsive design।","https://help.figma.com/hc/en-us/sections/30880632542743-Figma-Design-for-beginners"),
("W3C WCAG 2.2: contrast","Web text readability ও contrast guidance।","https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"),
("Creative Commons licenses","Creative work ব্যবহারের permission options সম্পর্কে official overview।","https://creativecommons.org/share-your-work/cclicenses/"),
("GitHub Pages quickstart","Static handbook কীভাবে publish করতে হয়।","https://docs.github.com/en/pages/quickstart"),
("GitHub repository licensing","Maintainer-এর software/content license decision-এর আগে পড়তে হবে।","https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository")]
resourcecards=''.join(f'<a class="resource-link" href="{h(url)}" target="_blank" rel="noopener"><b>{h(name)} ↗</b><span>{h(desc)}</span></a>' for name,desc,url in resources)
write('resources/README.md','# Reference shelf\n\nOfficial documentation links; tool access and policies can change.\n\n'+'\n'.join(f'- [{name}]({url}) · {desc}' for name,desc,url in resources).replace(' · ',' : ')+'\n')
skills=[
 ("research","Research & brief analysis","W01, W06 · Evidence: research log and message map"),
 ("type","Typography & layout","W02, W08 · Evidence: poster series and profile"),
 ("image","AI visual production & editing","W03 · Evidence: controlled prompt tests and composite"),
 ("brand","Brand identity & systems","W04 · Evidence: editable logo suite and guidelines"),
 ("campaign","Social & campaign design","W05, W09 · Evidence: cohesive adaptations"),
 ("b2b","B2B product communication","W06 · Evidence: accurate product feature campaign"),
 ("concept","Conceptual art direction","W07 · Evidence: concept sketches and tests"),
 ("production","Professional delivery & QA","W08, W09 · Evidence: source files, rights and exports"),
 ("motion","Motion & product explainer","W10, W11 · Evidence: storyboard, final MP4 and QA"),
 ("career","Portfolio & client presentation","W12 · Evidence: selected honest case studies")]
skillhtml=[]
for code,name,evidence in skills:
 skillhtml.append(f'<div class="skill-row"><label for="skill-{code}"><b>{h(name)}</b><small>{h(evidence)}</small></label><select class="skill-select" id="skill-{code}"><option value="0">0 · শুরু করিনি</option><option value="1">1 · চেষ্টা করেছি</option><option value="2">2 · সাহায্য নিয়ে পারি</option><option value="3">3 · নিজে পারি</option></select></div>')
def dataurl(path,typ):return f'data:{typ};base64,'+b64encode((ROOT/path).read_bytes()).decode()
fontdefs=[("Figtree","Figtree","300 900"),("DM Serif","DMSerifDisplay","400"),("Noto Serif Bengali","NotoSerifBengali","700"),("Tiro Bangla","TiroBangla","400")]
fontcss=''.join('@font-face{font-family:"'+family+'";src:url('+dataurl('assets/fonts/'+fn+'.woff2','font/woff2')+') format("woff2");font-style:normal;font-weight:'+weight+';font-display:swap}' for family,fn,weight in fontdefs)
fontcss+='@font-face{font-family:"Shurjo Local";src:local("Shurjo Regular"),local("Shurjo"),local("Shurjo-Regular");font-weight:400;font-style:normal;font-display:swap}'
mapping={'WEEKINDEX':''.join(weekindex),'WEEKS':''.join(weeks),'PROJECTS':''.join(projectcards),'PROMPTS':''.join(promptcards),'SCOREOPTIONS':''.join(scoreoptions),'SCORECRITERIA':scorecriteria,'CHECKLIST':checklist,'RESOURCES':resourcecards,'SKILLS':''.join(skillhtml),'COVERSTEPS':''.join(coversteps),'FONTS':fontcss,'CSS':(ROOT/'style.css').read_text(encoding='utf-8')+'\n'+(ROOT/'editorial.css').read_text(encoding='utf-8'),'JS':(ROOT/'app.js').read_text(encoding='utf-8')+'\n'+(ROOT/'studio.js').read_text(encoding='utf-8'),'STUDIO':(ROOT/'studio.html').read_text(encoding='utf-8'),'FAVICON':dataurl('assets/brand/anik_favicon.svg','image/svg+xml'),'LOGOLIGHT':dataurl('assets/brand/anik_wordmark_primary-light.svg','image/svg+xml'),'LOGODARK':dataurl('assets/brand/anik_wordmark_primary-dark.svg','image/svg+xml')}
mapping.update(OPENING=(ROOT/'opening.html').read_text(encoding='utf-8'),FOUNDATION=(ROOT/'foundation.html').read_text(encoding='utf-8'),AUTHOR=(ROOT/'author.html').read_text(encoding='utf-8'))
mapping['JS']=mapping['JS'].replace('/* INSERT_LAB */',(ROOT/'lab.js').read_text(encoding='utf-8'))
art={n:dataurl(f'assets/illustrations/{n}.svg','image/svg+xml') for n in ('sky','city','steam','cups','stars')}
mapping['JS']=mapping['JS'].replace('/* ART_SOURCES */{}',json.dumps(art,separators=(',',':')))
logo=(ROOT/'assets/brand/anik_wordmark_primary-light.svg').read_text(encoding='utf-8')
mapping['LOGO']='<svg class="wordmark" aria-hidden="true" viewBox="-26 -26 428.95 188" width="156" height="68">'+logo[logo.index('<g '):logo.index('<metadata>')]+'</svg>'
mapping['HEADER']=(ROOT/'header.html').read_text(encoding='utf-8')
mapping['PICK']=picker
mapping.update({f'ICON{n:02}':dataurl(f'assets/illustrations/chapter-{n:02}.svg','image/svg+xml') for n in range(1,13)})
page=(ROOT/'template.html').read_text(encoding='utf-8')
for _ in range(3):
 for key,val in mapping.items():page=page.replace('%%'+key+'%%',val)
# Keep the full OFL notices with the fonts in each standalone copy.
notices="\n\n".join(f.stem+"\n"+f.read_text(encoding="utf-8") for f in sorted((ROOT/"assets/fonts").glob("*-OFL.txt")))
assert '-->' not in notices
page=page.replace("</head>","<!-- Embedded typeface licenses\n"+notices+"\n-->\n</head>",1)
assert '%%' not in page
assert len(WEEKS)==12 and all(len(w[3])==6 for w in WEEKS)
assert len(PROJECTS)==11 and len(PROMPTS)==12
assert '—' not in page
write('index.html',page)
write('portfolio-studio.html',page.replace('<html lang="bn" data-theme="light">','<html lang="bn" data-theme="light" data-initial-view="studio">',1))
print(f'Built {ROOT/"index.html"}: {len(page):,} characters, {len(WEEKS)*6} tasks, {len(PROJECTS)} projects, {len(PROMPTS)} prompts')
