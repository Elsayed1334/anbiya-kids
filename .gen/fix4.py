import requests,json,re,io
from PIL import Image
API='https://commons.wikimedia.org/w/api.php'; UA={'User-Agent':'AnbiyaKidsApp/1.0'}
OK=('public domain','cc0','cc by','cc-by','pd','no restrictions')
BAD=('painting','drawing','1910','1860','engraving','lithograph','portrait','old','vintage')
def pick(q):
    r=requests.get(API,params={'action':'query','format':'json','generator':'search','gsrsearch':'filetype:bitmap '+q,'gsrnamespace':6,'gsrlimit':15,
      'prop':'imageinfo','iiprop':'url|extmetadata|size','iiurlwidth':1600},headers=UA,timeout=30)
    for pid,p in r.json().get('query',{}).get('pages',{}).items():
        t=p['title'].lower()
        if any(b in t for b in BAD): continue
        ii=(p.get('imageinfo') or [{}])[0]; md=ii.get('extmetadata',{})
        lic=(md.get('LicenseShortName',{}) or {}).get('value','')
        if not any(k in lic.lower() for k in OK): continue
        if ii.get('width',0)<1000: continue
        art=re.sub('<[^>]+>','',(md.get('Artist',{}) or {}).get('value','') or '')
        return {'url':ii.get('thumburl') or ii.get('url'),'title':p['title'],'license':lic,'artist':art[:120].strip(),'src':ii.get('descriptionurl','')}
sel=json.load(open('.gen/sel.json')); cm=json.load(open('.gen/photos.json'))
for k,q in {'kaaba':'Kaaba Masjid al-Haram panorama','makkah':'Masjid al-Haram Mecca aerial'}.items():
    g=pick(q)
    if g:
        sel[k]={'url':g['url'],'title':g['title'],'license':g['license'],'artist':g['artist'],'src':g['src']}
        print('found',k,g['title'],g['license'])
for k in ['harvest','tablets','cave']:
    c=cm[k]; sel[k]={'url':c['url'],'title':c['title'],'license':c['license'],'artist':c['artist'],'src':c['desc']}
for k in ['kaaba','makkah','harvest','tablets','cave']:
    try:
        r=requests.get(sel[k]['url'],headers={'User-Agent':'Mozilla/5.0 AnbiyaKidsApp'},timeout=60)
        im=Image.open(io.BytesIO(r.content)).convert('RGB')
        w,h=im.size; tw,th=1200,750; s=max(tw/w,th/h)
        im=im.resize((int(w*s),int(h*s)),Image.LANCZOS); w2,h2=im.size
        l=(w2-tw)//2; t=(h2-th)//2; im.crop((l,t,l+tw,t+th)).save('img2/%s.jpg'%k,quality=82,optimize=True)
        print('ok',k)
    except Exception as e: print('FAIL',k,str(e)[:70])
json.dump(sel,open('.gen/sel.json','w'),ensure_ascii=False,indent=1)
