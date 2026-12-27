import json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
K=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin'); SR=24000
# scene -> spoken phrases; each phrase is one caption card
S=[["When you two fight,","one of you chases,","and one goes quiet.","Which one are you?"],
["It starts small.","A text that sounds","a little cold."],
["One of you feels the distance,","and reaches for it.","Are we okay?","Talk to me."],
["The other feels the pressure,","and pulls away.","I'm fine.","I just need space."],
["So the chaser","pushes harder."],
["And the quiet one","builds a wall."],
["From one side, it looks like","they don't care."],
["From the other side,","it feels like","nothing is ever enough."],
["But look closer.","Both of them","are scared."],
["One is afraid","of being left.","The other is afraid","of failing you."],
["Psychologists call it","the demand withdraw pattern.","And the pattern is the problem,","not the person."],
["So if you chase,","ask softer.","Say, I miss you.","Not, you never talk."],
["If you go quiet,","don't just disappear.","Say, I need twenty minutes,","and I'm coming back."],
["That's how the wall comes down.","One brick","at a time."],
["So, which one are you?","The chaser,","or the quiet one?"]]
def trim(a):
    i=np.where(np.abs(a)>0.012)[0]; return a[max(0,i[0]-600):i[-1]+1400]
# speak sentence by sentence so intonation is natural; captions align by phoneme weight
out=[];clock=.12;scenes=[]
def ph(w): return max(2,len(re.sub(r'[ˈˌ\s.,?!]','',K.tokenizer.phonemize(w,'en-us'))))
for sc in S:
    start=clock;cards=[];sents=[];cur=[]
    for p in sc:
        cur.append(p)
        if p[-1] in '.?!': sents.append(cur);cur=[]
    if cur: sents.append(cur)
    for s in sents:
        a,_=K.create(' '.join(s),voice='am_adam',speed=.82,lang='en-us'); a=trim(a); d=len(a)/SR
        out.append((clock,a))
        items=[(ci,w,ph(w)+(3.5 if w[-1]==',' else 0)) for ci,c in enumerate(s) for w in c.split()]
        # internal pause weight for commas; last word has a tail
        tot=sum(i[2] for i in items);t=clock
        base=len(cards);cards+=[[] for _ in s]
        for ci,w,k in items:
            dd=(d-.05)*k/tot; cards[base+ci].append([w,round(t,3),round(t+dd,3)]);t+=dd
        clock+=d+.2
    clock+=.12
    scenes.append(dict(start=round(start,3),end=round(clock,3),cards=cards))
total=clock+1.6; scenes[0]['start']=0; scenes[-1]['end']=total
buf=np.zeros(int(total*SR)+SR)
for t,a in out: i=int(t*SR);buf[i:i+len(a)]+=a
sf.write('voice.wav',buf[:int(total*SR)],SR)
json.dump(dict(total=total,scenes=scenes),open('timing.json','w'))
print(total);[print(i+1,s['start'],s['end']) for i,s in enumerate(scenes)]
