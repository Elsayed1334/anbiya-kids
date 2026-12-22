import json,os,asyncio
import edge_tts
BASE='/downloads/anbiya-kids'
pages=json.load(open(BASE+'/.gen/pages.json'))
VOICE='ar-EG-ShakirNeural'; RATE='-8%'
def clean(t):
    return (t.replace('\uFDFA',' صلى الله عليه وسلم ').replace('\uFDFB',' جل جلاله ').replace('\u061C',' ').replace('\u200f',' '))
todo=[]
for s in pages:
    for p in s['pages']:
        f=BASE+'/audio/%s-%d.mp3'%(s['id'],p['i'])
        if not os.path.exists(f) or os.path.getsize(f)<2000:
            todo.append((f,clean(p['t'])))
print('todo',len(todo),flush=True)
sem=asyncio.Semaphore(8)
async def one(f,txt):
    async with sem:
        for a in range(4):
            try:
                await edge_tts.Communicate(txt,VOICE,rate=RATE).save(f); return True
            except Exception as e:
                await asyncio.sleep(1.5)
        print('FAIL',f,flush=True); return False
async def main():
    r=await asyncio.gather(*[one(f,t) for f,t in todo])
    print('done ok',sum(r),'fail',len(r)-sum(r),flush=True)
asyncio.run(main())
