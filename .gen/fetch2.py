import requests, json, re
API='https://commons.wikimedia.org/w/api.php'
UA={'User-Agent':'AnbiyaKidsApp/1.0 (educational kids app)'}
RETRY={
 'ship':['wooden dhow sailing sea photo','traditional sailing ship at sea'],
 'well':['stone water well village','water well bucket desert'],
 'prison':['dungeon interior stone walls','old prison interior cell'],
 'makkah':['Masjid al-Haram aerial view Mecca','Great Mosque of Mecca aerial'],
 'kaaba':['Kaaba Masjid al-Haram 2019','Kaaba Mecca photo'],
 'psalm':['olive grove trees photo','olive trees hillside'],
 'whale':['humpback whale breaching ocean','whale tail ocean'],
 'cradle':['wooden cradle empty room','cradle wood antique'],
 'dove':['white dove bird photo','dove standing ground'],
 'mountain':['Mount Sinai Egypt mountain photo','rocky mountain landscape'],
 'ants':['ants macro photograph','ant on ground macro'],
 'earth':['green hills landscape photo','countryside field landscape'],
}
BAD=('painting','drawing','engraving','lithograph','illustration','portrait','sculpture','manuscript page','poster','stamp')
OK=('public domain','cc0','cc by','cc-by','pd','no restrictions')
def pick(q):
    r=requests.get(API,params={'action':'query','format':'json','generator':'search','gsrsearch':'filetype:bitmap '+q,'gsrnamespace':6,'gsrlimit':10,
        'prop':'imageinfo','iiprop':'url|extmetadata|size','iiurlwidth':1400},headers=UA,timeout=30)
    pages=r.json().get('query',{}).get('pages',{})
    for pid,p in pages.items():
        t=p['title'].lower()
        if any(b in t for b in BAD): continue
        ii=(p.get('imageinfo') or [{}])[0]; md=ii.get('extmetadata',{})
        lic=(md.get('LicenseShortName',{}) or {}).get('value','')
        if not any(k in lic.lower() for k in OK): continue
        if ii.get('width',0)<800 or ii.get('height',0)<500: continue
        art=re.sub('<[^>]+>','',(md.get('Artist',{}) or {}).get('value','') or '')
        cr=re.sub('<[^>]+>','',(md.get('Credit',{}) or {}).get('value','') or '')
        return {'title':p['title'],'url':ii.get('thumburl') or ii.get('url'),'desc':ii.get('descriptionurl',''),
                'license':lic,'artist':(art or cr or 'Wikimedia Commons')[:120].strip(),'w':ii.get('width'),'h':ii.get('height')}
    return None
d=json.load(open('.gen/photos.json'))
for k,qs in RETRY.items():
    for q in qs:
        g=None
        try: g=pick(q)
        except Exception: g=None
        if g: break
    if g:
        d[k]=g; print(k,'->',g['title'],g['license'],flush=True)
    else:
        print(k,'-> NONE',flush=True)
json.dump(d,open('.gen/photos.json','w'),ensure_ascii=False,indent=1)
