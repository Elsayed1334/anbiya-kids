import json,os,sys,asyncio
import edge_tts
BASE='/downloads/anbiya-kids'
pages=json.load(open(BASE+'/.gen/pages.json'))
VOICE=os.environ.get('VOICE','ar-EG-ShakirNeural')
RATE=os.environ.get('RATE','-8%')
def clean(t):
    return (t.replace('\uFDFA',' صلى الله عليه وسلم ')
             .replace('\uFDFB',' جل جلاله ')
             .replace('\u061C',' ').replace('\u200f',' '))
todo=[]
for s in pages:
    for p in s['pages']:
        f=BASE+'/audio/%s-%d.mp3'%(s['id'],p['i'])
        if not os.path.exists(f) or os.path.getsize(f)<2000:
            todo.append((f,clean(p['t'])))
print('todo',len(todo),flush=True)
async def one(f,txt):
    c=edge_tts.Communicate(txt,VOICE,rate=RATE)
    await c.save(f)
async def main():
    for f,txt in todo:
        for attempt in range(3):
            try:
                await one(f,txt); break
            except Exception as e:
                print('retry',f,type(e).__name__,flush=True); await asyncio.sleep(2)
        print('ok',os.path.basename(f),os.path.getsize(f) if os.path.exists(f) else 0,flush=True)
asyncio.run(main())
