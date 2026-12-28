import json,sys,os
D=sys.argv[1];sys.path.insert(0,D)
from story import S
t=.1;sc=[]
for i,s in enumerate(S,1):
    st=t;C=[]
    for c in s:
        w=[]
        for x in c.split(): w.append([x,round(t,2),round(t+.3,2)]);t+=.34
        C.append(w);t+=.25
    t+=.2;sc.append(dict(id=i,start=st,end=t,cards=C))
sc[0]['start']=0;t+=1.9;sc[-1]['end']=t;json.dump(dict(total=t,scenes=sc),open(D+'/timing.json','w'))
T=[c[-1][2]+.12 for s in sc for c in s['cards']]+[t-.3];print(','.join(f'{x:.2f}' for x in T))
