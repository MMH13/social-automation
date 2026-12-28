"""Pick the best take per scene, add pauses, write voice.wav + timing.json. One narrator per video: VOICE=M|F."""
import os,glob,sys
HERE=os.path.dirname(os.path.abspath(__file__));D=os.path.join(HERE,sys.argv[1]);os.chdir(HERE);sys.path.insert(0,D);sys.argv=sys.argv[:1]
sys.path.insert(0,os.environ.get('TOOLS','../work'))
import story;sys.modules['emo']=story;sys.modules['cards']=story
src=open(os.path.join(os.environ.get('TOOLS','../work'),'pick.py')).read();exec(src[:src.index('clock=.1;out=[]')])
nz0=nz;nz=lambda w:{'10':'ten','2':'two','7':'seven','1':'one','3':'three','4':'four','9':'nine','favour':'favor','grey':'gray','ok':'okay'}.get(nz0(w),nz0(w))
V=os.environ.get('VOICE','M');os.chdir(D);PACE,c0=(2.95,148) if V=='M' else (3.3,200)
BEAT={}
for i,sc in enumerate(S,1):   # a breath after each sentence, a shorter one after "..."
    ws=' '.join(sc).split()
    for k in range(1,len(ws)): 
        if ws[k-1][-1] in '.?!': BEAT[(i,k)]=.3
BEAT.update(getattr(story,'BEATS',{}));GAP=getattr(story,'GAP',{})
clock=.1;out=[];scenes=[]
for i,sc in enumerate(S,1):
    words=' '.join(sc).split();R=[]
    for f in sorted(glob.glob(f"{D}/takes/{i:02d}_*.wav")):
        r=look(f,words);q=min(r['st'],6.5)-max(0,abs(12*np.log2(r['hz']/c0))-1.5)-4*(len(r['miss'])+r['extra']);R.append((q,f,r))
        print(f"{q:5.1f} {f} {r['D']:.1f}s {r['hz']:.0f}Hz",r['miss'],r['txt'] if r['miss'] or r['extra'] else '')
    r=max(R,key=lambda x:x[0])[2]
    if r['miss'] or r['extra']: print('  !! no clean take for scene',i)
    a,t=pace(r['a'],r['t'],words,i);a=a*(.09/np.sqrt(np.mean(a[np.abs(a)>.01]**2)));a[-1200:]*=np.linspace(1,0,1200)
    out.append((clock,a));it=iter(t);start=clock;cards=[[[w,*(round(clock+x,3) for x in next(it))] for w in c.split()] for c in sc]
    clock+=len(a)/SR+GAP.get(i,.24);scenes.append(dict(id=i,start=round(start,3),end=round(clock,3),cards=cards))
total=clock+1.9;scenes[0]['start']=0;scenes[-1]['end']=total;buf=np.zeros(int((total+1)*SR))
for t,a in out: k=int(t*SR);buf[k:k+len(a)]+=a
sf.write(D+'/voice.wav',np.clip(buf[:int(total*SR)],-1,1),SR);json.dump(dict(total=total,scenes=scenes),open(D+'/timing.json','w'));print('total',round(total,1))
assert total>=90,'under the 90s minimum'
