import requests,json,os,io
from PIL import Image, ImageDraw, ImageFont
UA={'User-Agent':'AnbiyaKidsApp/1.0'}
cm=json.load(open('.gen/photos.json')); ov=json.load(open('.gen/ov.json'))
OVK=['garden','earth','city','mountain','palace','wind','thunder','fire','well','kaaba','dream','harvest','river','sea','tablets','valley','birds','psalm','ants','temple','whale','dove','makkah','cave','book']
CMK=['tree','night','animals','flood','desert','oasis','rock','camel','stars','family','armor','medina']
sel={}
for k in OVK:
    if ov.get(k): sel[k]={'url':ov[k]['url'],'title':ov[k]['title'],'license':'CC '+str(ov[k].get('license','')).upper()+' '+str(ov[k].get('license_version') or ''),'artist':ov[k].get('creator') or '','src':ov[k].get('foreign') or ''}
for k in CMK:
    if cm.get(k): sel[k]={'url':cm[k]['url'],'title':cm[k]['title'],'license':cm[k]['license'],'artist':cm[k]['artist'],'src':cm[k]['desc']}
sel['ship']={'url':'https://live.staticflickr.com/4027/4706236327_ac2376539f_b.jpg','title':'Dhow on Dubai Creek','license':'CC BY 2.0','artist':'Flickr user','src':'https://www.flickr.com/'}
p=json.load(open('.gen/fix_prison.json')); sel['prison']={'url':p['url'],'title':p['title'],'license':p['license'],'artist':p['artist'],'src':p['desc']}
c=json.load(open('.gen/fix_cradle.json')); sel['cradle']={'url':c['url'],'title':c['title'],'license':c['license'],'artist':c['artist'],'src':c['desc']}
os.makedirs('img2',exist_ok=True)
ok=0
for k,v in sel.items():
    try:
        r=requests.get(v['url'],headers=UA,timeout=60)
        im=Image.open(io.BytesIO(r.content)).convert('RGB')
        w,h=im.size; tw,th=1200,750
        s=max(tw/w,th/h); im=im.resize((max(tw,int(w*s)),max(th,int(h*s))),Image.LANCZOS)
        w2,h2=im.size; l=(w2-tw)//2; t=(h2-th)//2
        im=im.crop((l,t,l+tw,t+th))
        im.save('img2/%s.jpg'%k,quality=82,optimize=True)
        v['file']='img2/%s.jpg'%k; ok+=1
    except Exception as e:
        print('FAIL',k,e)
print('downloaded',ok,'of',len(sel))
json.dump(sel,open('.gen/sel.json','w'),ensure_ascii=False,indent=1)
# contact sheet
keys=sorted(sel.keys()); cw,ch=240,150; cols=5; rows=(len(keys)+cols-1)//cols
sheet=Image.new('RGB',(cols*cw,rows*(ch+18)),'white'); d=ImageDraw.Draw(sheet)
for i,k in enumerate(keys):
    x=(i%cols)*cw; y=(i//cols)*(ch+18)
    try:
        im=Image.open('img2/%s.jpg'%k).resize((cw,ch))
        sheet.paste(im,(x,y))
    except Exception: pass
    d.text((x+4,y+ch+3),k,fill='black')
sheet.save('/downloads/sheet.jpg',quality=80)
print('sheet rows',rows)
