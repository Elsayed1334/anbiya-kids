import requests,json,re,io
from PIL import Image
API='https://commons.wikimedia.org/w/api.php'; UA={'User-Agent':'AnbiyaKidsApp/1.0'}
OK=('public domain','cc0','cc by','cc-by','pd','no restrictions')
BAD=('painting','drawing','engraving','lithograph','portrait','satellite','map')
def pick(q):
    r=requests.get(API,params={'action':'query','format':'json','generator':'search','gsrsearch':'filetype:bitmap '+q,'gsrnamespace':6,'gsrlimit':15,
      'prop':'imageinfo','iiprop':'url|extmetadata|size','iiurlwidth':1600},headers=UA,timeout=30)
    for pid,p in r.json().get('query',{}).get('pages',{}).items():
        t=p['title'].lower()
        if any(b in t for b in BAD): continue
        ii=(p.get('imageinfo') or [{}])[0]; md=ii.get('extmetadata',{})
        lic=(md.get('LicenseShortName',{}) or {}).get('value','')
        if not any(k in lic.lower() for k in OK): continue
        if ii.get('width',0)<1000 or ii.get('height',0)<600: continue
        art=re.sub('<[^>]+>','',(md.get('Artist',{}) or {}).get('value','') or '')
        return {'url':ii.get('thumburl') or ii.get('url'),'title':p['title'],'license':lic,'artist':art[:120].strip(),'src':ii.get('descriptionurl','')}
sel=json.load(open('.gen/sel.json'))
Q={'family':'old village houses Asir Saudi Arabia','flood':'flood houses village water disaster','wind':'sandstorm desert sand storm','animals':'sheep flock pasture green field'}
for k,q in Q.items():
    g=pick(q)
    if not g: print('none',k); continue
    try:
        r=requests.get(g['url'],headers={'User-Agent':'Mozilla/5.0 AnbiyaKidsApp'},timeout=60)
        im=Image.open(io.BytesIO(r.content)).convert('RGB')
        w,h=im.size; tw,th=1200,750; s=max(tw/w,th/h)
        im=im.resize((int(w*s),int(h*s)),Image.LANCZOS); w2,h2=im.size
        l=(w2-tw)//2; t=(h2-th)//2
        im.crop((l,t,l+tw,t+th)).save('img2/%s.jpg'%k,quality=82,optimize=True)
        sel[k]=g; print('ok',k,g['title'][:50],g['license'])
    except Exception as e: print('FAIL',k,str(e)[:50])
json.dump(sel,open('.gen/sel.json','w'),ensure_ascii=False,indent=1)
