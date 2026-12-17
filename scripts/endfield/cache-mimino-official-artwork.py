#!/usr/bin/env python3
"""Refresh only Mimino from the same public GRYPHLINE source as existing icons."""
import asyncio, hashlib, importlib.util, json, re
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from playwright.async_api import async_playwright

spec=importlib.util.spec_from_file_location("artwork",Path(__file__).with_name("import-official-operator-artworks.py"))
art=importlib.util.module_from_spec(spec);spec.loader.exec_module(art)
async def main():
 async with async_playwright() as pw:
  browser=await pw.chromium.launch(headless=True)
  page=await browser.new_page(viewport={"width":1440,"height":900})
  await page.goto(art.PAGE,wait_until="domcontentloaded",timeout=90000)
  await page.wait_for_selector('[class*="OperatorItem_operatorItem__"]',timeout=30000)
  cards=await page.evaluate("""()=>[...document.querySelectorAll('[class*="OperatorItem_operatorItem__"]')].map((card,i)=>{
    const im=card.querySelector('[class*="OperatorItem_image__"]');
    return {i,label:(card.innerText||'').replace(/\\s+/g,' ').trim(),key:im?.getAttribute('data-key'),portrait:im?.style.backgroundImage};
  })""")
  matches=[x for x in cards if x["label"].startswith("Mimino // Mimino")]
  if len(matches)!=1:raise ValueError("Mimino card not uniquely matched: "+str(cards[:3]))
  card=matches[0];portrait=art.url_in_css(card["portrait"]);key=card["key"]
  if not portrait or not key:raise ValueError("Mimino portrait identity missing")
  stem=urlsplit(portrait).path.split("/")[-1].split(".")[0]
  print("MIMINO_CARD",card)
  await page.evaluate("""i=>document.querySelectorAll('[class*="OperatorItem_operatorItem__"]')[i].click()""",card["i"])
  icon=None
  for _ in range(20):
   await page.wait_for_timeout(200)
   css=await page.evaluate("""()=>{const el=document.querySelector('[class*="__02-Operator_image__"]');return el?getComputedStyle(el).backgroundImage:"";}""")
   candidate=art.url_in_css(css)
   if candidate and candidate!=portrait and urlsplit(candidate).path.split("/")[-1].split(".")[0] in (stem,key):
    data,size,out=art.download(candidate,"official-icon")
    if 0.88<=size[0]/size[1]<=1.13 and max(size)<=512:
     icon=(candidate,data,size,out);break
  if not icon:
   media=set()
   urls=await page.evaluate("""()=>[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e=>e.src||e.href)""")
   for url in urls:
    if not url.startswith(art.ASSET_PREFIX.split("media/")[0]) or not url.split("?")[0].endswith((".js",".css")):continue
    try:
     with urlopen(Request(url,headers={"User-Agent":"Mozilla/5.0"}),timeout=15) as res: raw=res.read(8000001)
     if len(raw)<=8000000:media.update(x.decode("ascii") for x in re.findall(rb'([A-Za-z][A-Za-z0-9_-]{1,35}\.[0-9a-f]{8}\.(?:png|webp))',raw))
    except Exception as e:print("CHUNK_UNAVAILABLE",type(e).__name__)
   found=[]
   for name in sorted(media):
    if name.split(".")[0] not in (stem,key) or art.ASSET_PREFIX+name==portrait:continue
    try:
     data,size,out=art.download(art.ASSET_PREFIX+name,"official-icon")
     if 0.88<=size[0]/size[1]<=1.13 and max(size)<=512:found.append((art.ASSET_PREFIX+name,data,size,out))
    except Exception as e: print("CANDIDATE_UNAVAILABLE",name,type(e).__name__)
   print("MIMINO_ICON_CANDIDATES",[(x[0],x[2]) for x in found])
   if len(found)==1:icon=found[0]
   elif len(found)>1:
    found.sort(key=lambda x:x[2][0]*x[2][1])
    if found[0][2][0]*found[0][2][1]<0.6*found[1][2][0]*found[1][2][1]:icon=found[0]
  await browser.close()
 if not icon:raise ValueError("No unambiguous official Mimino square icon")
 manifest=json.loads(art.MANIFEST.read_text())
 row=next(x for x in manifest["items"] if x["slug"]=="mimino")
 row.update(siteKey=key,sourcePage=art.PAGE)
 roster_path=Path("src/data/endfield/endfieldle-roster.json")
 roster=json.loads(roster_path.read_text())
 operator=next(x for x in roster["operators"] if x["id"]=="mimino")
 for variant,record in [("official-icon",icon),("official-portrait",(portrait,*art.download(portrait,"official-portrait")))]:
  url,data,size,out=record
  path=art.ROOT/"mimino"/(variant+".webp")
  path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(data)
  public="/"+str(path).removeprefix("public/")
  row["assets"][variant]={"path":public,"source":url,"status":"cached","size":out,"sourceSize":size,"sha256":hashlib.sha256(data).hexdigest(),"bytes":len(data)}
  operator["assets"]["icon" if variant=="official-icon" else "portrait"]=public
  print("MIMINO_ASSET",variant,row["assets"][variant])
 art.MANIFEST.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
 roster_path.write_text(json.dumps(roster,ensure_ascii=False,indent=2)+"\n")
try:
 asyncio.run(main())
except Exception as exc:
 print("MIMINO_OFFICIAL_ART_UNAVAILABLE", str(exc)[:300])
# Match the same named horizontal wiki artwork used by other guides.
spec2=importlib.util.spec_from_file_location("banner",Path(__file__).with_name("import-operator-artworks.py"))
banner=importlib.util.module_from_spec(spec2);spec2.loader.exec_module(banner)
import io
from PIL import Image
url=banner.url_for("Mimino")
try:
 raw,status=banner.fetch_image(url)
 if not raw: raise ValueError(status)
 im=Image.open(io.BytesIO(raw)); im.load()
 w,h=im.size
 if w<400 or h<250 or w/h<2 or w*h>18000000: raise ValueError("Unexpected banner dimensions")
 im=im.convert("RGBA");im.thumbnail((900,352),Image.Resampling.LANCZOS)
 dest=Path("public/images/endfield/operators/mimino/banner.webp")
 im.save(dest,"WEBP",quality=82,method=5)
 data=dest.read_bytes()
 if len(data)>550000: dest.unlink();raise ValueError("Banner exceeds cap")
 manifest=json.loads(banner.MANIFEST.read_text())
 path="/"+str(dest).removeprefix("public/")
 manifest["items"]=[x for x in manifest["items"] if x.get("slug")!="mimino"]
 manifest["items"].append({"operator":"Mimino","slug":"mimino","variant":"wiki-infobox-header","path":path,"source":url,"status":"cached","size":list(im.size),"sourceSize":[w,h],"bytes":len(data),"sha256":hashlib.sha256(data).hexdigest()})
 banner.MANIFEST.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
 roster_path=Path("src/data/endfield/endfieldle-roster.json")
 roster=json.loads(roster_path.read_text())
 next(x for x in roster["operators"] if x["id"]=="mimino")["assets"]["banner"]=path
 roster_path.write_text(json.dumps(roster,ensure_ascii=False,indent=2)+"\n")
 print("MIMINO_BANNER_CACHED",path,len(data))
except Exception as exc:
 print("MIMINO_BANNER_UNAVAILABLE",str(exc)[:300])
