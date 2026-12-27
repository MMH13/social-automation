"""Snap estimated phrase starts to the nearest real speech onset in voice.wav."""
import json,numpy as np,soundfile as sf
a,sr=sf.read('voice.wav');h=240;q=np.sqrt(np.array([np.mean(a[i:i+h]**2) for i in range(0,len(a)-h,h)]))<.012
on=[];run=0
for i,x in enumerate(q):
    if not x and run>=7: on.append(i*.01)
    run=run+1 if x else 0
d=json.load(open('timing.json'))
for s in d['scenes']:
    cs=s['cards']
    for i,c in enumerate(cs):
        t=c[0][1];g=min(on,key=lambda o:abs(o-t))
        if -.06<g-t<.35:
            for ws,anchor in ((c,c[-1][2]),)+(((cs[i-1],cs[i-1][0][1]),) if i else ()):
                if ws is c: f=lambda v,A=t,B=anchor:g+(v-A)*(B-g)/(B-A)
                else:
                    if ws[-1][2]<t-.1: continue   # sentence break: previous phrase already ends on its own
                    f=lambda v,A=anchor,B=t:A+(v-A)*(g-A)/(B-A)
                for w in ws: w[1],w[2]=round(f(w[1]),3),round(f(w[2]),3)
d['scenes'][0]['cards'][0][0][1]=0
json.dump(d,open('timing.json','w'))
