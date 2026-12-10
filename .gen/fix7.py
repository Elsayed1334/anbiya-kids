import requests,json,re,io,time
from PIL import Image
API='https://commons.wikimedia.org/w/api.php'; UA={'User-Agent':'AnbiyaKidsApp/1.0 (kids educational app; elsayedi870@gmail.com)'}
OK=('public domain','cc0','cc by','cc-by','pd','no restrictions')
BAD=('painting','drawing','engraving','lithograph','portrait','map','diagram','logo','satellite','modis')
Q={'ants':'Formica rufa ant','dream':'crescent moon photograph','family':'AlUla old town mud houses',
   'flood':'flooded street water houses','wind':'sandstorm desert camel','animals':'goats herd pasture',
   'stars':'starry night sky mountains','prison':'prison cell bars interior'}
sel=json.load(open('.gen/sel.json'))
def pick(q):
    for a in range(3):
        try:
            r=requests.get(API,params={'action':'query','format':'json','generator':'search','gsrsearch':'filetype:bitmap '+q,'gsrnamespace':6,'gsrlimit':20,
              'prop':'imageinfo','iiprop':'url|extmetadata|size','iiurlwidth':1400},headers=UA,timeout=30)
            js=r.json()
        except Exception as e:
            time.sleep(3); continue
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
    return None
for k,q in Q.items():
    g=pick(q)
    if not g: print('none',k); continue
    try:
        rr=requests.get(g['url'],headers={'User-Agent':'Mozilla/5.0 AnbiyaKidsApp'},timeout=50)
        im=Image.open(io.BytesIO(rr.content)).convert('RGB')
        w,h=im.size; tw,th=1200,750; s=max(tw/w,th/h)
        im=im.resize((int(w*s),int(h*s)),Image.LANCZOS); w2,h2=im.size
        l=(w2-tw)//2; t=(h2-th)//2
        im.crop((l,t,l+tw,t+th)).save('img2/%s.jpg'%k,quality=82,optimize=True)
        sel[k]=g; print('ok',k,g['title'][:45])
    except Exception as e: print('FAIL',k,str(e)[:40])
    time.sleep(1.5)
json.dump(sel,open('.gen/sel.json','w'),ensure_ascii=False,indent=1)
