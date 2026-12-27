"""One narrator per video: VOICE=F or VOICE=M python duet.py (Mamun runs male vs female as a test).
Without VOICE it mixes both voices line by line using SPLIT.
Needs takes/ and takes_male/ with ONE chosen take per scene. Writes voice.wav + timing.json."""
import glob
SPLIT={1:'FFMF',2:'FFF',3:'FFFF',4:'MMMM',5:'FF',6:'MM',7:'FF',8:'MMM',9:'FMM',10:'FFMM',11:'FFMM',12:'FFFF',13:'MMMM',14:'FMM',15:'FMM',
 16:'FFF',17:'MMMM',18:'FFFF',19:'MMMMM',20:'FFFF',21:'MMMM',22:'FF',23:'MMMM'}
ORDER=[1,16,17,2,3,4,18,5,6,19,7,8,20,9,10,11,12,13,21,22,14,23,15]  # story order; 90s minimum per Mamun  # one letter per caption card
import os
if os.environ.get('VOICE'): SPLIT={k:os.environ['VOICE']*len(v) for k,v in SPLIT.items()}
src=open('pick.py').read();exec(src[:src.index('clock=.1;out=[]')])
import os;os.makedirs('seg',exist_ok=True)
BEAT.update({(16,9):.35,(17,3):.25,(17,7):.3,(17,11):.25,(18,5):.3,(18,9):.2,(18,12):.4,(19,2):.1,(19,7):.3,(19,12):.45,(19,14):.35,(20,2):.2,(20,8):.35,(21,3):.2,(21,7):.45,(21,11):.45,(22,2):.05,(23,4):.35,(23,14):.35})
clock=.1;out=[];scenes=[];secs={'F':0,'M':0}
for i in ORDER:
    sc=S[i-1]
    words=[w for c in sc for w in c.split()];V={}
    for v,d,p in (('F','takes',3.3),('M','takes_male',2.95)):
        if v not in SPLIT[i]: continue
        PACE=p;c0=200 if v=='F' else 148;R=[]
        for f in sorted(glob.glob(f'{d}/{i:02d}_*.wav')):   # several takes: keep the accurate, on-pitch, expressive one
            r=look(f,words);sc_=min(r['st'],6.5)-max(0,abs(12*np.log2(r['hz']/c0))-1.5)-4*(len(r['miss'])+r['extra']);R.append((sc_,f,r))
            if i>15: print(f,f"{r['D']:.1f}s {r['hz']:.0f}Hz {r['st']:.1f}st",r['miss'],r['txt'] if r['extra'] else '')
        q=max(R,key=lambda x:x[0]);r=q[2];assert not r['miss'] and not r['extra'],(i,v,r['txt'])
        V[v]=pace(r['a'],r['t'],words,i)
    start=clock;cards=[];k=0;n=[len(c.split()) for c in sc];at=np.cumsum([0]+n)
    while k<len(sc):
        e=k
        while e+1<len(sc) and SPLIT[i][e+1]==SPLIT[i][k]: e+=1
        v=SPLIT[i][k];a,t=V[v];en=np.sqrt(np.convolve(a**2,np.ones(360)/360,'same'))
        def cut(w):  # quietest point in the gap before word w
            lo=int(max(0,t[w-1][1]-.1)*SR);hi=max(lo+10,int((t[w][0]+.1)*SR));q=en[lo:hi];z=np.where(q<=q.min()+.002)[0];return lo+int(z[len(z)//2])
        x=0 if k==0 else cut(at[k]);y=len(a) if e==len(sc)-1 else cut(at[e+1])
        g=a[x:y].copy();on=np.where(np.abs(g)>.01)[0];x+=max(0,on[0]-500);g=a[x:min(y,x-max(0,on[0]-500)+on[-1]+1800)].copy()
        g*=.09/np.sqrt(np.mean(g[np.abs(g)>.01]**2));f=min(240,len(g)//4);g[:f]*=np.linspace(0,1,f);g[-f:]*=np.linspace(1,0,f)
        sf.write(f'seg/{i:02d}_{k}{v}.wav',g,SR);out.append((clock,g));secs[v]+=len(g)/SR
        for c in range(k,e+1): cards.append([[w,round(clock+max(0,t[at[c]+j][0]-x/SR),3),round(clock+t[at[c]+j][1]-x/SR,3)] for j,w in enumerate(sc[c].split())])
        clock+=len(g)/SR
        if e+1<len(sc): clock+=.3 if sc[e][-1] in '.?!' else .1
        k=e+1
    clock+=.4 if i in(8,10,20,21) else .22;scenes.append(dict(id=i,start=round(start,3),end=round(clock,3),cards=cards))
total=clock+1.9;assert total>=90,f'{total:.0f}s is under the 90s minimum';scenes[0]['start']=0;scenes[-1]['end']=total;buf=np.zeros(int((total+1)*SR))
for t,a in out: k=int(t*SR);buf[k:k+len(a)]+=a
sf.write('voice.wav',np.clip(buf[:int(total*SR)],-1,1),SR);json.dump(dict(total=total,scenes=scenes),open('timing.json','w'))
print('total',round(total,1),{k:f'{v:.1f}s = {100*v/sum(secs.values()):.0f}%' for k,v in secs.items()})
