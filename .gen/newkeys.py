import requests,json,re,io,time
from PIL import Image
API='https://commons.wikimedia.org/w/api.php'; UA={'User-Agent':'AnbiyaKidsApp/1.0 (kids app)'}
OK=('public domain','cc0','cc by','cc-by','pd','no restrictions')
BAD=('painting','drawing','engraving','lithograph','portrait','map','diagram','logo','satellite','modis','stamp')
Q={'scale':'old balance scale market','hoopoe':'Upupa epops bird','rain':'rain clouds sky','idol':'ancient stone statue museum','caravan':'camel caravan desert','bees':'beehive bees','wheat':'wheat ears close','sea_storm':'stormy sea waves'}
def pick(q):
    for a in range(3):
        try:
            r=requests.get(API,params={'action':'query','format':'json','generator':'search','gsrsearch':'filetype:bitmap '+q,'gsrnamespace':6,'gsrlimit':20,
              'prop':'imageinfo','iiprop':'url|extmetadata|size','iiurlwidth':1400},headers=UA,timeout=30); js=r.json()
        except Exception: time.sleep(2); continue
        for pid,p in js.get('query',{}).get('pages',{}).items():
            t=p['title'].lower()
            if any(b in t for b in BAD): continue
            ii=(p.get('imageinfo') or [{}])[0]; md=ii.get('extmetadata',{})
            lic=(md.get('LicenseShortName',{}) or {}).get('value','')
            if not any(k in lic.lower() for k in OK): continue
            if ii.get('width',0)<900 or ii.get('height',0)<600: continue
            art=re.sub('<[^>]+>','',(md.get('Artist',{}) or {}).get('value','') or '')
            return {'url':ii.get('thumburl') or ii.get('url'),'title':p['title'],'license':lic,'artist':art[:100].strip(),'src':ii.get('descriptionurl','')}
        return None
sel=json.load(open('.gen/sel.json'))
for k,q in Q.items():
    g=pick(q)
    if not g: print('none',k); continue
    try:
        rr=requests.get(g['url'],headers={'User-Agent':'Mozilla/5.0 AnbiyaKidsApp'},timeout=50)
        im=Image.open(io.BytesIO(rr.content)).convert('RGB')
        w,h=im.size; tw,th=1200,750; s=max(tw/w,th/h)
        im=im.resize((int(w*s),int(h*s)),Image.LANCZOS); w2,h2=im.size
        l=(w2-tw)//2; t=(h2-th)//2
        im.crop((l,t,l+tw,t+th)).save('img/%s.jpg'%k,quality=82,optimize=True)
        sel[k]=g; print('ok',k,g['title'][:45],g['license'])
    except Exception as e: print('FAIL',k,str(e)[:40])
    time.sleep(1)
json.dump(sel,open('.gen/sel.json','w'),ensure_ascii=False,indent=1)
# small sheet of new keys
ks=[k for k in Q if k in sel]
from PIL import ImageDraw
cw,ch=240,150; sh=Image.new('RGB',(4*cw,2*(ch+14)),'white'); d=ImageDraw.Draw(sh)
for i,k in enumerate(ks):
    x=(i%4)*cw; y=(i//4)*(ch+14)
    try: sh.paste(Image.open('img/%s.jpg'%k).resize((cw,ch)),(x,y))
    except Exception: pass
    d.text((x+3,y+ch+1),k,fill='black')
sh.save('/downloads/sheet3.jpg',quality=80); print('sheet3')
