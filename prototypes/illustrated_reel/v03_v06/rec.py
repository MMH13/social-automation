"""rec.py <seeds> <video:ref|-> ... [scenes=1,2]  records every line; F videos use the female reference."""
import sys,time,os,torch,importlib.util,soundfile as sf
torch.set_num_threads(int(os.environ.get('TH','2')))
from chatterbox.tts import ChatterboxTTS
only=[a for a in sys.argv if a.startswith('scenes=')];only=set(map(int,only[0][7:].split(','))) if only else None
m=ChatterboxTTS.from_local('cb','cpu')
if os.environ['VOICE']=='F': m.prepare_conditionals('ref_f.wav')
for seed in map(int,sys.argv[1].split(',')):
    for v in sys.argv[2].split(','):
        sp=importlib.util.spec_from_file_location(v,f'{v}/story.py');M=importlib.util.module_from_spec(sp);sp.loader.exec_module(M);os.makedirs(f'{v}/takes',exist_ok=True)
        for i,(t,e,c,k) in enumerate(M.L,1):
            if only and i not in only: continue
            z=time.time();torch.manual_seed(seed*100+i);w=m.generate(t,exaggeration=e,cfg_weight=c,temperature=k).squeeze().numpy()
            sf.write(f'{v}/takes/{i:02d}_{seed}.wav',w,m.sr);print(v,i,seed,round(len(w)/m.sr,1),round(time.time()-z),flush=True)
