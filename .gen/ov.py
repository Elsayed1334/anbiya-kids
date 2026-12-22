import requests, json, io, os
from PIL import Image
UA={'User-Agent':'AnbiyaKidsApp/1.0'}
Q={
 'garden':'flower garden sunny','tree':'big tree field','night':'starry night sky desert','earth':'green hills landscape',
 'city':'old stone town street','ship':'wooden sailing ship sea','animals':'sheep flock field','flood':'flood water street',
 'mountain':'mount sinai mountain','desert':'sand dunes desert','palace':'ancient palace courtyard','wind':'dust storm desert',
 'oasis':'palm trees oasis desert','rock':'big rock desert','camel':'camel desert','thunder':'lightning storm sky',
 'stars':'night sky stars','fire':'campfire flames','well':'stone well water','kaaba':'kaaba mecca',
 'dream':'crescent moon night','prison':'dungeon stone cell','harvest':'wheat field harvest','family':'mud brick village houses',
 'river':'nile river','sea':'sea waves','tablets':'ancient stone inscription','valley':'desert valley wadi',
 'birds':'flock birds sky','psalm':'olive trees grove','armor':'medieval armor','ants':'ant macro',
 'temple':'ancient temple ruins','whale':'humpback whale','cradle':'wooden cradle','dove':'white dove',
 'makkah':'mecca masjid al haram','cave':'cave entrance','book':'old arabic manuscript','medina':'masjid nabawi medina',
}
LIC={'cc0','pdm','by','by-sa'}
def search(q,n=6):
    r=requests.get('https://api.openverse.org/v1/images/',params={'q':q,'page_size':n,'license_type':'all-cc','mature':'false'},headers=UA,timeout=30)
    if r.status_code!=200: return []
    return r.json().get('results',[])
res={}
for k,q in Q.items():
    items=search(q)
    ok=None
    for it in items:
        lic=(it.get('license') or '').lower(); lic=lic.replace('cc-','')
        if lic not in LIC and (it.get('license') or '').lower() not in ('cc0','pdm','by','by-sa','cc-by','cc-by-sa'): continue
        if (it.get('width') or 0)<900: continue
        ok={'title':it.get('title'),'url':it.get('url'),'thumb':it.get('thumbnail'),'license':it.get('license'),
            'license_version':it.get('license_version'),'creator':it.get('creator'),'foreign':it.get('foreign_landing_url'),
            'source':it.get('source'),'w':it.get('width'),'h':it.get('height')}
        break
    res[k]=ok
    print(k,'->',(ok or {}).get('license'),(ok or {}).get('title','NONE')[:50],flush=True)
json.dump(res,open('.gen/ov.json','w'),ensure_ascii=False,indent=1)
