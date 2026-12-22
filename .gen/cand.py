import requests,json,re,io
from PIL import Image,ImageDraw
API='https://commons.wikimedia.org/w/api.php'; UA={'User-Agent':'AnbiyaKidsApp/1.0'}
OK=('public domain','cc0','cc by','cc-by','pd','no restrictions')
BAD=('painting','drawing','engraving','lithograph','portrait','map','diagram','logo')
Q={'ants':['Formica ant','ant insect macro'],'dream':['crescent moon sky','moon crescent night'],
   'family':['Al-Ula old town','stone village houses Saudi'],'flood':['flooded street water','flood road cars water'],
   'wind':['haboob dust storm','sandstorm desert town'],'animals':['goats herd desert','sheep grazing field'],
   'stars':['night sky stars desert','starry sky landscape'],'prison':['prison cell interior','dungeon cell bars']}
def cands(q,n=3):
    out=[]
    r=requests.get(API,params={'action':'query','format':'json','generator':'search','gsrsearch':'filetype:bitmap '+q,'gsrnamespace':6,'gsrlimit':20,
      'prop':'imageinfo','iiprop':'url|extmetadata|size','iiurlwidth':1200},headers=UA,timeout=30)
    for pid,p in r.json().get('query',{}).get('pages',{}).items():
        t=p['title'].lower()
        if any(b in t for b in BAD): continue
        ii=(p.get('imageinfo') or [{}])[0]; md=ii.get('extmetadata',{})
        lic=(md.get('LicenseShortName',{}) or {}).get('value','')
        if not any(k in lic.lower() for k in OK): continue
        if ii.get('width',0)<900 or ii.get('height',0)<600: continue
        art=re.sub('<[^>]+>','',(md.get('Artist',{}) or {}).get('value','') or '')
        out.append({'url':ii.get('thumburl') or ii.get('url'),'title':p['title'],'license':lic,'artist':art[:100].strip(),'src':ii.get('descriptionurl','')})
        if len(out)>=n: break
    return out
res={}
for k,qs in Q.items():
    c=[]
    for q in qs:
        c+=cands(q)
        if len(c)>=3: break
    res[k]=c[:3]; print(k,len(res[k]),flush=True)
json.dump(res,open('.gen/cands.json','w'),ensure_ascii=False,indent=1)
cw,ch=200,125; sh=Image.new('RGB',(3*cw,8*(ch+14)),'white'); d=ImageDraw.Draw(sh)
for r,(k,cs) in enumerate(res.items()):
    for c,it in enumerate(cs):
        try:
            rr=requests.get(it['url'],headers={'User-Agent':'Mozilla/5.0 AnbiyaKidsApp'},timeout=40)
            im=Image.open(io.BytesIO(rr.content)).convert('RGB').resize((cw,ch))
            sh.paste(im,(c*cw,r*(ch+14)))
        except Exception: pass
        d.text((c*cw+3,r*(ch+14)+ch+1),'%s-%d'%(k,c),fill='black')
sh.save('/downloads/cands.jpg',quality=80); print('sheet saved')
