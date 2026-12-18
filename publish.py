"""Build the GitHub Pages edition in docs/. Keeps the offline edition independent."""
from pathlib import Path
from html import escape as esc
from urllib.parse import urlsplit
import sys, subprocess, json, shutil, re
from beginner_lessons import ROWS
from curriculum import CHAPTERS
ROOT=Path(__file__).resolve().parent
BASE='https://anikr311.github.io/ai-powered-graphic-designer/'
OUT=ROOT/'docs'
# Cloudflare Web Analytics (public site token, cookieless). Deployed docs/ pages only; the offline edition stays independent.
ANALYTICS='<!-- Cloudflare Web Analytics --><script type=\'module\' src=\'https://static.cloudflareinsights.com/beacon.min.js\' data-cf-beacon=\'{"token": "cd00a1edb157499cb45d24685504dafb"}\'></script><!-- End Cloudflare Web Analytics -->'
OUT.mkdir(exist_ok=True)
def write(name,text):
 f=OUT/name
 f.parent.mkdir(exist_ok=True,parents=True)
 f.write_text(text,encoding='utf8')
subprocess.run([sys.executable,'build.py'],cwd=ROOT,check=True)
subprocess.run([sys.executable,'verify.py'],cwd=ROOT,check=True)
write('.nojekyll','')
for folder in ['brand','fonts','illustrations']:
 shutil.copytree(ROOT/'assets'/folder,OUT/'assets'/folder,dirs_exist_ok=True)
shutil.copyfile(ROOT/'assets/share.png',OUT/'assets/share.png')
home='AI Graphic Design বাংলায় শিখি | Anik Hasan'
studio='Graphic Design Portfolio Studio | AI Briefs বাংলা'
titles=[
'Poster Design ও Visual Hierarchy','Typography ও Layout','AI দিয়ে Product Visual','Logo থেকে Brand Identity','Social Media Design','B2B SaaS Design','Concept Ad ও Art Direction','Company Profile Design','Product Launch Campaign','Motion Design Basics','B2B Explainer Video','Graphic Design Portfolio ও Case Study']
slugs=['poster-design','typography-layout','ai-product-visuals','brand-identity','social-media-design','saas-design','concept-ads','company-profile','product-launch','motion-design','b2b-explainer','portfolio-case-study']
paths=['learn/'+s+'.html' for s in slugs]
urls=['','portfolio-studio.html']+paths
def metadata(path,title,desc):
 url=BASE+path
 img=BASE+'assets/share.png'
 obj={'@context':'https://schema.org','@type':'LearningResource','name':title,'description':desc,'author':{'@type':'Person','name':'Anik Hasan','url':'https://anikarc.com/'},'inLanguage':['bn','en'],'isAccessibleForFree':True,'url':url,'image':img}
 if path:obj['isPartOf']={'@type':'CreativeWork','name':home,'url':BASE}
 else:obj['hasPart']=[{'@type':'LearningResource','name':n,'url':BASE+p} for n,p in zip(titles,paths)]
 tags=['<title>'+esc(title)+'</title>','<link rel="canonical" href="'+url+'">']
 for k,v in {'description':desc,'author':'Anik Hasan','robots':'index,follow,max-image-preview:large','og:site_name':'Anik Learning','og:type':'article' if path in paths else 'website','og:locale':'bn_BD','og:title':title,'og:description':desc,'og:url':url,'og:image':img,'og:image:width':'1200','og:image:height':'630','og:image:alt':'Anik Learning | AI Graphic Design বাংলায় শিখি','twitter:card':'summary_large_image','twitter:title':title,'twitter:description':desc,'twitter:image':img}.items():
  key='property' if k.startswith('og:') else 'name'
  tags.append(f'<meta {key}="{k}" content="{esc(v)}">')
 return '\n'.join(tags)+'\n<script type="application/ld+json">'+json.dumps(obj,ensure_ascii=False)+'</script>'
for ix,name in enumerate(['index.html','portfolio-studio.html']):
 title=[home,studio][ix]
 desc=['বাংলায় AI দিয়ে গ্রাফিক ডিজাইন শিখুন। 12টি chapter আর 72টি task-এ poster, branding, motion ও portfolio বানানোর হাতে-কলমে free guide।','Client ছাড়াই graphic design portfolio বানাতে fictional brand brief, 5টি AI prompt ও case study লেখার অনুশীলন করুন।'][ix]
 s=(ROOT/name).read_text(encoding='utf8')
 s=re.sub('<title>[^<]*</title>','',s,count=1)
 s=re.sub('<meta name="description"[^>]+>',lambda m:metadata(urls[ix],title,desc),s,count=1)
 s=s.replace('(isStudio?"Portfolio Studio":"AI-Powered Graphic Designer")+" | Anik Learning"',f'(isStudio?"{studio}":"{home}")')
 s=s.replace('</body>',"""<nav aria-label="Chapter reading guides" style="width:var(--page);margin:0 auto 2rem;border-top:1px solid var(--line);padding:1.6rem 0"><details><summary style="cursor:pointer;font-weight:700">AI Graphic Design বাংলা · 12টি chapter পড়ো</summary><ol>"""+''.join(f'<li><a href="{p}">{esc(t)}</a></li>' for p,t in zip(paths,titles))+'</ol><a href="'+('index.html' if ix else 'portfolio-studio.html')+'">'+('Learning Book' if ix else 'Portfolio Studio')+'</a></details></nav></body>')
 write(name,s.replace('</body>',ANALYTICS+'</body>',1))
write('read.css','''@font-face{font-family:Tiro;src:url(assets/fonts/TiroBangla.woff2)}@font-face{font-family:Fig;src:url(assets/fonts/Figtree.woff2);font-weight:300 900}@font-face{font-family:Noto;src:url(assets/fonts/NotoSerifBengali.woff2);font-weight:700}body{background:#fbfaf7;color:#141414;margin:auto;width:min(90%,780px);font:19px/1.72 Fig,Shurjo,Tiro,sans-serif;overflow-wrap:anywhere}nav,footer{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:22px 0;font-size:16px}nav,article,header{border-bottom:1px solid #dedbd4}a{color:#ac161d;text-underline-offset:4px;font-weight:700}nav img{display:block;width:114px}header,article{padding:30px 0}header img{float:right;width:75px}h1,h2{font-family:Fig,Noto,serif;line-height:1.35;letter-spacing:-.025em}h1{font-size:clamp(34px,6vw,54px)}h2{font-size:27px;margin:0}small,b{font-weight:750;color:#a91d24}p{margin:12px 0}footer{padding-bottom:60px}''')
for i,(p,t,ch) in enumerate(zip(paths,titles,CHAPTERS)):
 rows=ROWS[i*6:i*6+6]
 meta=metadata(p,t+' | Anik Learning',ch[2]+' '+rows[0][1]+' 6টি practice task ও নিজের কাজ যাচাই করার প্রশ্ন।')
 n=i+1
 page=f'''<!doctype html><html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">{meta}<link rel="stylesheet" href="../read.css"></head><body>
 <nav><a href="../"><img alt="Anik Learning" src="../assets/brand/anik_wordmark_primary-light.svg"></a><a href="../#roadmap">Learning path</a><a href="../portfolio-studio.html">Portfolio Studio</a></nav><main>
 <header><img alt="" src="../assets/illustrations/chapter-{n:02}.svg"><small>Chapter {n:02} / 12 · Anik Hasan</small><h1>{esc(t)}</h1><p>{esc(ch[2])}</p><a href="../#week-{n:02}">AI prompt আর progress tracker সহ chapter খোলো →</a></header>'''
 for j,(title,why,practice,output,check) in enumerate(rows,1):
  page+=f'<article><h2>{j:02} · {esc(title)}</h2><p>{esc(why)}</p><p><b>Try it</b> · {esc(practice)}</p><p><b>Your output</b> · {esc(output)}</p><p><b>Quick check</b> · {esc(check)}</p><a href="../#lesson-w{n:02}-d{j}">Practice task {j} →</a></article>'
 nextlink=f'<a href="{slugs[n]}.html">{esc(titles[n])} →</a>' if n<12 else '<a href="../portfolio-studio.html">Portfolio Studio →</a>'
 write(p,page+'</main><footer><a href="https://anikarc.com/">Anik Hasan</a>'+nextlink+'</footer>'+ANALYTICS+'</body></html>')
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{BASE}{p}</loc></url>\n' for p in urls)+'</urlset>')
for p in urls:
 s=(OUT/(p or 'index.html')).read_text(encoding='utf8')
 assert json.loads(s.split('application/ld+json">')[1].split('</script>')[0])['url']==BASE+p
 assert s.count('rel="canonical"')==1
 assert s.count('<title>')==1
print('Verified 14 page titles, canonicals and JSON-LD records.')
