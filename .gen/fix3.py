import requests,json,re
API='https://commons.wikimedia.org/w/api.php'; UA={'User-Agent':'AnbiyaKidsApp/1.0'}
BAD=('painting','drawing','engraving','lithograph','illustration','portrait','stamp','poster')
OK=('public domain','cc0','cc by','cc-by','pd','no restrictions')
def pick(q):
    r=requests.get(API,params={'action':'query','format':'json','generator':'search','gsrsearch':'filetype:bitmap '+q,'gsrnamespace':6,'gsrlimit':12,
      'prop':'imageinfo','iiprop':'url|extmetadata|size','iiurlwidth':1400},headers=UA,timeout=30)
    for pid,p in r.json().get('query',{}).get('pages',{}).items():
        t=p['title'].lower()
        if any(b in t for b in BAD): continue
        ii=(p.get('imageinfo') or [{}])[0]; md=ii.get('extmetadata',{})
        lic=(md.get('LicenseShortName',{}) or {}).get('value','')
        if not any(k in lic.lower() for k in OK): continue
        if ii.get('width',0)<900 or ii.get('height',0)<600: continue
        art=re.sub('<[^>]+>','',(md.get('Artist',{}) or {}).get('value','') or '')
        cr=re.sub('<[^>]+>','',(md.get('Credit',{}) or {}).get('value','') or '')
        return {'title':p['title'],'url':ii.get('thumburl') or ii.get('url'),'desc':ii.get('descriptionurl',''),
                'license':lic,'artist':(art or cr or 'Wikimedia Commons')[:120].strip(),'w':ii.get('width'),'h':ii.get('height')}
for k,q in {'prison':'dungeon interior stone','cradle':'woven basket palm','ship':''}.items():
    if not q: continue
    g=pick(q); print(k,'->',(g or {}).get('title'),(g or {}).get('license'))
    if g: json.dump(g,open('.gen/fix_%s.json'%k,'w'),ensure_ascii=False)
