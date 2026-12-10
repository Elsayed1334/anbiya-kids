import requests,json
UA={'User-Agent':'AnbiyaKidsApp/1.0'}
for k,q in {'ship':'traditional dhow boat sea','prison':'dark dungeon stone corridor','cradle':'empty wooden cradle'}.items():
    r=requests.get('https://api.openverse.org/v1/images/',params={'q':q,'page_size':8,'license_type':'all-cc','mature':'false'},headers=UA,timeout=30)
    for it in r.json().get('results',[]):
        print(k,'|',it.get('license'),'|',(it.get('title') or '')[:60],'|',it.get('width'),'|',it.get('url')[:70])
