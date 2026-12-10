import requests,json,io
from PIL import Image
UA={'User-Agent':'AnbiyaKidsApp/1.0'}
Q={'ants':'ant carrying leaf macro','dream':'crescent moon night sky photo','family':'mud brick village houses yemen',
   'flood':'flooded village houses water','stars':'milky way starry sky','wind':'sandstorm dust desert storm','animals':'flock of sheep grazing pasture'}
sel=json.load(open('.gen/sel.json'))
def ov(q):
    r=requests.get('https://api.openverse.org/v1/images/',params={'q':q,'page_size':8,'license_type':'all-cc','mature':'false'},headers=UA,timeout=30)
    for it in r.json().get('results',[]):
        lic=(it.get('license') or '').lower()
        if lic not in ('cc0','pdm','by','by-sa','cc-by','cc-by-sa'): continue
        if (it.get('width') or 0)<1000: continue
        return it
    return None
for k,q in Q.items():
    it=ov(q)
    if not it: print('none',k); continue
    for u in [it.get('url'),it.get('thumbnail')]:
        try:
            r=requests.get(u,headers={'User-Agent':'Mozilla/5.0'},timeout=60)
            im=Image.open(io.BytesIO(r.content)).convert('RGB')
            w,h=im.size; tw,th=1200,750; s=max(tw/w,th/h)
            im=im.resize((int(w*s),int(h*s)),Image.LANCZOS); w2,h2=im.size
            l=(w2-tw)//2; t=(h2-th)//2
            im.crop((l,t,l+tw,t+th)).save('img2/%s.jpg'%k,quality=82,optimize=True)
            sel[k]={'url':it.get('url'),'title':it.get('title'),'license':'CC '+(it.get('license') or '').upper()+' '+str(it.get('license_version') or ''),'artist':it.get('creator') or '','src':it.get('foreign_landing_url') or ''}
            print('ok',k,it.get('title')[:40]); break
        except Exception as e: print('fail',k,str(e)[:40])
json.dump(sel,open('.gen/sel.json','w'),ensure_ascii=False,indent=1)
