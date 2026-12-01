#!/usr/bin/env python3
"""Cache only requested public v1.7 gear icons and matching operator banners.
Chat uploads cannot be passed as bytes to the GitHub connector; banner candidates
are checked against the dimensions and a perceptual fingerprint of those uploads.
No recipe or official ID is inferred from artwork.
"""
import hashlib, io, json
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import quote, urljoin
from html.parser import HTMLParser
from PIL import Image
REG=Path("src/data/endfield/catalog/v17-provisional-gear.json")
MAN=Path("src/data/endfield/catalog/operator-artwork-sources.json")
ROSTER=Path("src/data/endfield/endfieldle-roster.json")
hashes={
 "kay":("Kay","1111000111111111111100011111011111100000111101111110100101111111111000000111000111100011001100011110000110011001111000010001100111100001100000011110000110000001111000011000000111100001000000011111000000000011111100000000011111110000011011111111000000001111","763dcc5e3d3a6382930077923f486e905c63addecb0acf9b8ce26c37418cf4c6"),
 "argent-flow":("Argent Flow","1000111000111111110000001110111111100001010011111000000001101111110010000111111111111100110011111111101001001111101001100001111110000000010011111100000001011111110010001111111110001000011101110000100000000111100010000001111110001000000101111000000000011111","d99661a2350a3b7101cb9f02cd9daefaf64da315db7da05b5c88b11b99bdb750")}
def fetch(name):
    filename=name.replace(" ","_")+".png"
    md5=hashlib.md5(filename.encode()).hexdigest()
    urls=["https://endfield.wiki.gg/wiki/Special:Redirect/file/"+quote(filename),
          "https://endfield.wiki.gg/images/"+md5[0]+"/"+md5[:2]+"/"+quote(filename)]
    for url in urls:
        try:
            req=Request(url,headers={"User-Agent":"Mozilla/5.0 (compatible; Ag0n1stGuidePortal/1.0)"})
            with urlopen(req,timeout=18) as res:
                if not res.headers.get("content-type","").startswith("image/"): continue
                raw=res.read(7_000_001)
                if not 100<len(raw)<=7_000_000: continue
                im=Image.open(io.BytesIO(raw))
                if im.width*im.height>18_000_000: continue
                im.load()
                return im.convert("RGBA"),url
        except Exception as e: print("FETCH_FAILED",name,str(e)[:120])
    return None,None
class GearImages(HTMLParser):
    def __init__(self,name):
        super().__init__();self.name=name.lower();self.urls=[]
    def handle_starttag(self,tag,attrs):
        if tag!="img":return
        a=dict(attrs);label=(a.get("alt") or "").lower()
        if self.name not in label:return
        for k in ("src","data-src","srcset","data-srcset"):
            for value in (a.get(k) or "").split(","):
                url=value.strip().split(" ")[0]
                if url and not url.startswith("data:"):self.urls.append(url)
def fallback_icon(name):
    for page in ("https://www.prydwen.gg/arknights-endfield/characters/kay","https://www.prydwen.gg/arknights-endfield/gear","https://mobalytics.gg/arknights-endfield/characters/kay-build-guide"):
        try:
            with urlopen(Request(page,headers={"User-Agent":"Mozilla/5.0"}),timeout=20) as response:
                html=response.read(8_000_000).decode("utf8","replace")
            parser=GearImages(name);parser.feed(html)
            for candidate in parser.urls:
                url=urljoin(page,candidate)
                if not url.startswith("https://"):continue
                try:
                    with urlopen(Request(url,headers={"User-Agent":"Mozilla/5.0","Referer":page}),timeout=15) as response:
                        if not response.headers.get("content-type","").startswith("image/"):continue
                        raw=response.read(5_000_001)
                    if not 100<len(raw)<=5_000_000:continue
                    im=Image.open(io.BytesIO(raw))
                    if im.width*im.height>4_000_000 or not .65<im.width/im.height<1.5:continue
                    im.load();return im.convert("RGBA"),url
                except Exception as e:print("FALLBACK_IMAGE",str(e)[:100])
        except Exception as e: print("FALLBACK_PAGE",page,str(e)[:100])
    return None,None
def save(im,path,limit,quality):
    im.thumbnail(limit,Image.Resampling.LANCZOS)
    buf=io.BytesIO(); im.save(buf,format="WEBP",quality=quality,method=5)
    raw=buf.getvalue()
    if len(raw)>750_000: raise ValueError("asset too large")
    path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(raw)
    return raw
def fingerprint(im):
    bg=Image.new("RGBA",im.size,"white");bg.alpha_composite(im)
    vals=list(bg.convert("L").resize((16,16),Image.Resampling.LANCZOS).getdata())
    avg=sum(vals)/len(vals);return "".join("1" if v>=avg else "0" for v in vals)
def write(path,data):path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n")
data=json.loads(REG.read_text()); report=[]
for row in data["items"]:
    if row.get("iconPath") and Path("public"+row["iconPath"]).exists():
        report.append({"id":row["id"],"status":"cached","bytes":Path("public"+row["iconPath"]).stat().st_size});continue
    im,url=fetch(row["name"])
    if im is None:im,url=fallback_icon(row["name"])
    if im is None: report.append({"id":row["id"],"status":"unavailable"});continue
    path=Path("public/images/endfield/gear/releases/v17")/(row["id"]+".webp")
    raw=save(im,path,(240,240),80)
    if len(raw)>95_000: path.unlink();continue
    row.update(iconPath="/"+str(path).removeprefix("public/"),cacheStatus="community-icon-cached",iconSource=url,iconSha256=hashlib.sha256(raw).hexdigest())
    report.append({"id":row["id"],"status":"cached","bytes":len(raw)})
write(REG,data)
manifest=json.loads(MAN.read_text());roster=json.loads(ROSTER.read_text())
for slug,(name,expected,upload_sha) in hashes.items():
    existing=next((x for x in manifest["items"] if x.get("slug")==slug and x.get("perceptualDistance") is not None),None)
    if existing and Path("public"+existing["path"]).exists():
        report.append({"id":slug,"status":"banner cached","distance":existing["perceptualDistance"],"bytes":existing["bytes"]});continue
    im,url=fetch(name+" Banner")
    if im is None:report.append({"id":slug,"status":"banner unavailable"});continue
    diff=sum(a!=b for a,b in zip(fingerprint(im),expected))
    if im.size!=(900,352) or diff>12:
        report.append({"id":slug,"status":"banner rejected: upload fingerprint or dimensions differ","size":list(im.size),"distance":diff});continue
    path=Path("public/images/endfield/operators")/slug/"banner.webp"
    raw=save(im,path,(900,352),86)
    record={"operator":name,"slug":slug,"variant":"wiki-infobox-header","path":"/"+str(path).removeprefix("public/"),"source":url,"status":"cached","size":[900,352],"bytes":len(raw),"sha256":hashlib.sha256(raw).hexdigest(),"userUploadSha256":upload_sha,"perceptualDistance":diff,"note":"Public copy visually matched against supplied reference; not a byte-identical upload."}
    manifest["items"]=[x for x in manifest["items"] if x.get("slug")!=slug]+[record]
    next(x for x in roster["operators"] if x["id"]==slug)["assets"]["banner"]=record["path"]
    report.append({"id":slug,"status":"banner cached","distance":diff,"bytes":len(raw)})
write(MAN,manifest);write(ROSTER,roster)
write(Path("src/data/endfield/catalog/v17-guide-asset-report.json"),{"snapshot":"2026-11-29","assets":report})
print(json.dumps(report))
