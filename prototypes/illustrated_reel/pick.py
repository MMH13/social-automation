"""Check every take (right words? how much pitch movement?), pick the best per scene,
then build voice.wav + timing.json with real word timings.  usage: pick.py [scene=seed ...] to override"""
import subprocess,sys,re,glob,json,difflib,numpy as np,soundfile as sf,librosa
from faster_whisper import WhisperModel
from emo import L
from cards import S
SR=24000;W=WhisperModel('wsp',device='cpu',compute_type='int8',cpu_threads=4)
nz=lambda w:{'20':'twenty','5':'five'}.get(re.sub(r"[^a-z0-9']",'',w.lower()),re.sub(r"[^a-z0-9']",'',w.lower()))
CENTER=float(__import__('os').environ.get('CENTER','148'))  # target median pitch: ~148 male, ~200 female
PACE=float(__import__('os').environ.get('PACE','2.95'))  # words per second of actual speech
force=dict(map(int,a.split('=')) for a in sys.argv[1:])
def look(f,words):
    a,_=sf.read(f);i=np.where(np.abs(a)>.012)[0];a=a[max(0,i[0]-700):i[-1]+2500]
    seg,_=W.transcribe(librosa.resample(a.astype('float32'),orig_sr=SR,target_sr=16000),word_timestamps=True,language='en',beam_size=5,condition_on_previous_text=False)
    h=[(nz(w.word),w.start,w.end) for s in seg for w in s.words if nz(w.word)]
    e=[nz(w) for w in words];m=difflib.SequenceMatcher(None,e,[x[0] for x in h],autojunk=False);t=[None]*len(e)
    for b in m.get_matching_blocks():
        for k in range(b.size): t[b.a+k]=[h[b.b+k][1],h[b.b+k][2]]
    miss=[words[i] for i,x in enumerate(t) if x is None];extra=max(0,len(h)-len(e))
    D=len(a)/SR
    for i in range(len(t)):
        if t[i] is None:
            p=t[i-1][1] if i else 0;j=next((k for k in range(i,len(t)) if t[k]),None);q=t[j][0] if j is not None else D;n=(j if j is not None else len(t))-i;t[i]=[p,p+max(.08,(q-p)/n)]
    f0=librosa.yin(a.astype('float32'),fmin=65,fmax=400,sr=SR);r=librosa.feature.rms(y=a.astype('float32'),frame_length=2048,hop_length=512)[0][:len(f0)];v=f0[:len(r)][r>.03]
    return dict(a=a,t=t,miss=miss,extra=extra,D=D,hz=float(np.median(v)),st=float(np.std(12*np.log2(v/np.median(v)))),txt=' '.join(x[0] for x in h))
# extra breath after a sentence, and longer dramatic beats: (scene, index of the word that comes after the beat)
BEAT={(1,4):.22,(1,12):.4,(2,3):.35,(2,7):.22,(3,10):.35,(3,13):.3,(4,8):.3,(4,10):.42,(6,4):.25,(7,6):.2,(8,4):.15,(9,3):.4,(9,6):.35,(10,6):.45,(11,8):.35,(11,14):.2,(12,4):.15,(12,6):.35,(12,10):.35,(13,4):.15,(13,7):.35,(13,11):.2,(14,6):.35,(15,5):.35,(15,7):.2}
def pace(a,t,words,sc):
    talk=sum(max(.05,y-x) for x,y in t);k=float(np.clip(len(words)/talk and (PACE/(len(words)/talk)),.82,1.0))
    sf.write('_a.wav',a,SR);subprocess.run(['ffmpeg','-v','error','-y','-i','_a.wav','-af',f'rubberband=tempo={k}:formant=preserved:pitchq=quality' if RB else f'atempo={k}','-ar',str(SR),'-ac','1','_b.wav'],check=True)
    a,_=sf.read('_b.wav');t=[[x/k,y/k] for x,y in t]
    e=np.sqrt(np.convolve(a**2,np.ones(480)/480,'same'));o=[];last=0;add=0;T=[]
    for i,(x,y) in enumerate(t):
        b=BEAT.get((sc,i),0)
        if b:
            lo=int(max(0,(t[i-1][1]-.12))*SR);hi=max(lo+10,int((x+.12)*SR));c=lo+int(np.argmin(e[lo:hi]));seg=a[last:c].copy();f=min(240,len(seg));seg[-f:]*=np.linspace(1,0,f);o+=[seg,np.zeros(int(b*SR))];last=c;add+=b
        T.append([x+add,y+add])
    tail=a[last:].copy();tail[:240]*=np.linspace(0,1,240);return np.concatenate(o+[tail]),T
RB='rubberband' in subprocess.run(['ffmpeg','-hide_banner','-filters'],capture_output=True,text=True).stdout
clock=.1;out=[];scenes=[];allok=True
for i,sc in enumerate(S,1):
    words=[w for c in sc for w in c.split()];best=None
    for f in sorted(glob.glob(f'takes/{i:02d}_*.wav')):
        seed=int(f[-5]);r=look(f,words);rate=len(words)/r['D'];score=min(r['st'],6.5)-1.0*max(0,abs(12*np.log2(r['hz']/CENTER))-1.5)-4*len(r['miss'])-4*r['extra']-max(0,rate-3.4)*2-max(0,1.5-rate)*3
        print(i,seed,f"{r['D']:.1f}s {rate:.1f}w/s pitch {r['hz']:.0f}Hz move {r['st']:.1f}st",'MISS '+str(r['miss']) if r['miss'] else '','EXTRA '+r['txt'] if r['extra'] else '')
        if i in force: score=99 if seed==force[i] else -99
        if best is None or score>best[0]: best=(score,seed,r)
    if best is None: print(i,'no take');allok=False;continue
    r=best[2];print('   ->',best[1]);start=clock;a=r['a']*(.09/np.sqrt(np.mean(r['a'][np.abs(r['a'])>.01]**2)))
    a,r['t']=pace(a,r['t'],words,i);r['D']=len(a)/SR
    out.append((clock,a));it=iter(r['t']);cards=[[[w,*(round(clock+x,3) for x in next(it))] for w in c.split()] for c in sc]
    clock+=r['D']+(.42 if i in(8,10) else .22);scenes.append(dict(start=round(start,3),end=round(clock,3),cards=cards))
if allok:
    total=clock+1.9;scenes[0]['start']=0;scenes[-1]['end']=total;buf=np.zeros(int((total+1)*SR))
    for t,a in out:
        k=int(t*SR);n=len(a);a=a.copy();a[-1200:]*=np.linspace(1,0,1200);buf[k:k+n]+=a
    sf.write('voice.wav',np.clip(buf[:int(total*SR)],-1,1),SR);json.dump(dict(total=total,scenes=scenes),open('timing.json','w'));print('total',total)
