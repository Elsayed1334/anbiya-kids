import requests, json, os, re, io, sys, time
from PIL import Image
API='https://commons.wikimedia.org/w/api.php'
UA={'User-Agent':'AnbiyaKidsApp/1.0 (educational kids app; contact: elsayedi870@gmail.com)'}
QUERIES={
 'garden':['garden flowers sunny','botanical garden path'],
 'tree':['large oak tree field','old olive tree'],
 'night':['starry sky desert night','milky way night sky'],
 'earth':['green valley landscape mountains','earth landscape field'],
 'city':['ancient city stone houses','old town street stone'],
 'ship':['wooden dhow boat sea','traditional wooden sailing ship'],
 'animals':['sheep flock pasture','goats grazing'],
 'flood':['flood water village','river flood muddy water'],
 'mountain':['mountain peak rocky','mount sinai mountain'],
 'desert':['sand dunes desert','sahara desert dunes'],
 'palace':['ancient palace courtyard stone','persian palace ruins'],
 'wind':['sandstorm desert wind','dust storm sky'],
 'oasis':['desert oasis palm trees','palm trees water desert'],
 'rock':['large rock boulder desert','stone rock formation'],
 'camel':['camel desert','dromedary camel sand'],
 'thunder':['thunderstorm lightning sky','storm clouds lightning'],
 'stars':['night sky stars','stars night desert sky'],
 'fire':['campfire flames','fire flames close up'],
 'well':['desert water well','old stone well water'],
 'kaaba':['Kaaba Mecca','Kaaba Masjid al-Haram'],
 'dream':['crescent moon night sky','moon night clouds'],
 'prison':['old stone prison cell','dungeon stone wall'],
 'harvest':['wheat harvest field','wheat field golden'],
 'family':['arabian village houses','traditional mud brick village'],
 'river':['Nile river Egypt','river green banks'],
 'sea':['blue sea waves','sea horizon water'],
 'tablets':['ancient stone inscription','stone tablet writing'],
 'valley':['desert valley cliffs','wadi valley rocks'],
 'birds':['flock of birds flying sky','birds flying sunset'],
 'psalm':['olive trees hills','green hills trees'],
 'armor':['medieval armor museum','chain mail armor helmet'],
 'ants':['ant close up macro','ants colony'],
 'temple':['ancient temple ruins columns','greek temple ruins'],
 'whale':['whale in ocean','humpback whale sea'],
 'cradle':['wooden cradle baby','empty wooden cradle'],
 'dove':['white dove flying','dove bird white'],
 'makkah':['Mecca city aerial','Masjid al-Haram Mecca'],
 'cave':['cave entrance rock','cave of Hira'],
 'book':['old arabic manuscript','quran manuscript old'],
 'medina':['Al-Masjid an-Nabawi Medina','Prophet Mosque Medina green dome'],
}
OK_LIC=('public domain','cc0','cc by','cc-by','pd','no restrictions')
def search(q):
    r=requests.get(API,params={'action':'query','format':'json','generator':'search','gsrsearch':'filetype:bitmap '+q,'gsrnamespace':6,'gsrlimit':8,
        'prop':'imageinfo','iiprop':'url|extmetadata|size','iiurlwidth':1400},headers=UA,timeout=30)
    return r.json().get('query',{}).get('pages',{})
def pick(q):
    pages=search(q)
    best=None
    for pid,p in pages.items():
        ii=(p.get('imageinfo') or [{}])[0]
        md=ii.get('extmetadata',{})
        lic=(md.get('LicenseShortName',{}) or {}).get('value','')
        if not any(k in lic.lower() for k in OK_LIC): continue
        w=ii.get('width',0); h=ii.get('height',0)
        if w<800 or h<500: continue
        art=re.sub('<[^>]+>','',(md.get('Artist',{}) or {}).get('value','') or '')
        credit=re.sub('<[^>]+>','',(md.get('Credit',{}) or {}).get('value','') or '')
        best={'title':p['title'],'url':ii.get('thumburl') or ii.get('url'),'desc':ii.get('descriptionurl',''),
              'license':lic,'artist':(art or credit or 'Wikimedia Commons')[:120].strip(),'w':w,'h':h}
        if lic.lower().startswith(('cc0','public domain')): break
    return best
out={}
for k,qs in QUERIES.items():
    got=None
    for q in qs:
        try: got=pick(q)
        except Exception as e: got=None
        if got: break
    out[k]=got
    print(k, '->', (got or {}).get('title','NONE'), (got or {}).get('license',''), flush=True)
json.dump(out,open('.gen/photos.json','w'),ensure_ascii=False,indent=1)
print('missing',[k for k,v in out.items() if not v])
