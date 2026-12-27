"""Expressive narration: one take per scene, each with its own emotion setting.
usage: emo.py <seed> <scene,scene,...> [reference.wav]  -> takes/<scene>_<seed>.wav"""
import sys,time,os,torch,soundfile as sf
from chatterbox.tts import ChatterboxTTS
torch.set_num_threads(int(os.environ.get('TH','2')))
# (text, exaggeration, cfg_weight, temperature): more exaggeration = more feeling, lower cfg = slower, looser delivery
from story import L
if __name__=='__main__':
    m=ChatterboxTTS.from_local('cb','cpu');OUT=os.environ.get('OUT','takes');os.makedirs(OUT,exist_ok=True)
    seeds=map(int,sys.argv[1].split(','))
    if len(sys.argv)>3: m.prepare_conditionals(sys.argv[3])
    for seed,i in ((s,i) for s in seeds for i in map(int,sys.argv[2].split(','))):
        t=time.time();torch.manual_seed(seed*100+i);x=L[i-1]
        w=m.generate(x[0],exaggeration=x[1],cfg_weight=x[2],temperature=x[3]).squeeze().numpy()
        sf.write(f'{OUT}/{i:02d}_{seed}.wav',w,m.sr);print(i,seed,round(len(w)/m.sr,2),'s audio in',round(time.time()-t,1),flush=True)
