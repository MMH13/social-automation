"""Expressive narration: one take per scene, each with its own emotion setting.
usage: emo.py <seed> <scene,scene,...> [reference.wav]  -> takes/<scene>_<seed>.wav"""
import sys,time,os,torch,soundfile as sf
from chatterbox.tts import ChatterboxTTS
torch.set_num_threads(int(os.environ.get('TH','2')))
# (text, exaggeration, cfg_weight, temperature): more exaggeration = more feeling, lower cfg = slower, looser delivery
L=[("When you two fight... one of you chases, and one goes quiet. Which one are you?",.6,.4,.75),
("It starts small. A text that sounds... a little cold.",.55,.35,.75),
("One of you feels the distance, and reaches for it. Are we okay? Talk to me!",.85,.35,.8),
("The other feels the pressure, and pulls away. I'm fine. I just need space.",.65,.35,.75),
("So the chaser pushes harder!",.85,.4,.8),
("And the quiet one... builds a wall.",.55,.3,.75),
("From one side, it looks like they don't care.",.75,.3,.8),
("From the other side, it feels like nothing is ever enough.",.8,.3,.8),
("But look closer. Both of them... are scared.",.65,.3,.75),
("One is afraid of being left. The other is afraid of failing you.",.8,.3,.8),
("Psychologists call it the demand withdraw pattern. And the pattern is the problem, not the person.",.5,.45,.7),
("So if you chase, ask softer. Say, I miss you. Not, you never talk.",.7,.35,.8),
("If you go quiet, don't just disappear. Say, I need twenty minutes, and I'm coming back.",.65,.4,.75),
("That's how the wall comes down. One brick at a time.",.7,.3,.75),
("So, which one are you? The chaser, or the quiet one?",.65,.4,.75),
# 16+: story scenes added for the 90s+ cut
("And there's one small sentence that can end it. We'll get to it.",.6,.4,.75),
("This is Maya. And this is Sam. They love each other. That was never the problem.",.55,.35,.75),
("By dinner, nobody is eating. She asks what's wrong. He says, nothing. She asks again.",.65,.35,.75),
("That night, she talks to the ceiling. He stares at his phone. Same bed. Two different worlds.",.6,.3,.75),
("One morning, her bag is by the door. And neither of them knows how they got here.",.75,.3,.75),
("So that morning, Sam finally says it. I'm not against you. I'm scared too.",.8,.3,.8),
("And Maya... puts the bag down.",.7,.3,.75),
("They still fight sometimes. But now, it's the two of them against the pattern. Not against each other.",.6,.35,.75)]
if __name__=='__main__':
    m=ChatterboxTTS.from_local('cb','cpu');OUT=os.environ.get('OUT','takes');os.makedirs(OUT,exist_ok=True)
    seeds=map(int,sys.argv[1].split(','))
    if len(sys.argv)>3: m.prepare_conditionals(sys.argv[3])
    for seed,i in ((s,i) for s in seeds for i in map(int,sys.argv[2].split(','))):
        t=time.time();torch.manual_seed(seed*100+i);x=L[i-1]
        w=m.generate(x[0],exaggeration=x[1],cfg_weight=x[2],temperature=x[3]).squeeze().numpy()
        sf.write(f'{OUT}/{i:02d}_{seed}.wav',w,m.sr);print(i,seed,round(len(w)/m.sr,2),'s audio in',round(time.time()-t,1),flush=True)
