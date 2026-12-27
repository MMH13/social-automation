import numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
K=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin');o=[]
for t,s in [("I waited for you, you know. I really did.",.92),("And I kept telling myself it was fine... but it wasn't fine.",.88),("Why didn't you just talk to me?",.95),("Okay. Okay, let's start again. I'm here, and I'm listening.",.9)]:
    a,_=K.create(t,voice='af_heart',speed=s,lang='en-us');o+=[a,np.zeros(5000)]
a=np.concatenate(o);sf.write('ref_f.wav',a,24000);print(len(a)/24000)
