const GRN='#3f9c7a',PUR='#8d5bb5';
const SC=[
// 1 hook
(u,d,c)=>{const k=sm(u-c[2],.35);bg('#ffcb52','#f2b134');if(k>0){G(()=>{X.globalAlpha=k;bg('#2b3560','#1f2748')});rain(26,.55*k)}
 ben({x:540,s:1.32,y:1480,front:1,mood:k>.5?'sad':'happy',a1:k>.5?[-8,-4]:[-30,-150],a2:[10,6],lk:k>.5?[0,7]:[0,0],tilt:k*7});
 bub("I'm fine.",860,655,{a:pop(u-c[1]),tail:[695,790],size:70,fill:k>.5?'#cfd6ea':CREAM})},
// 2 teaser
(u,d,c)=>{bg('#e6d8f0','#c9b3db');lily({x:250,y:1500,s:.98,mood:'worry',lk:[5,-9],tilt:-9});ben({x:830,y:1500,s:.98,dir:-1,mood:'worry',lk:[5,-9],tilt:-9});
 SECRET(pop(u-.05),null,{dy:Math.sin(u*2)*6});if(u>c[2])G(()=>{const p=pop(u-c[2]);X.translate(540,1000);X.scale(p,p);txt('?',0,0,190,PUR)})},
// 3 this is Ben
(u,d,c)=>{if(u<c[2]-.05){bg('#bfe3d3','#93c9b1');const b=sm(u-c[1],.4);pack(mix(540,330,b),1450,1.25,1,1);ben({x:mix(540,330,b),s:1.25,y:1450,front:b<.5,mood:'happy',a1:[-16,b<.5?-150+Math.sin(u*10)*14:-8],a2:b>.5?[74,96]:[14,8]});
  if(b<.6)TAG('ADAM',540,GRN,pop(u-c[0]-.1));
  const p=pop(u-c[1]);if(p)G(()=>{X.translate(760,960);X.scale(p,p);R(-220,-250,440,500,{fill:CREAM});R(-220,-250,440,96,{fill:COR});txt('birthdays',0,-202,58,'#fff');for(let i=0;i<16;i++){const x=-160+i%4*107,y=-104+Math.floor(i/4)*92;if([1,4,7,10,14].includes(i)&&u-c[1]>.25+i*.07)heart(x,y,23,{fill:COR,w:5});else O(x,y,8,8,{fill:'#d8cdbb',stroke:null})}})}
 else{night();O(860,640,60,60,{fill:'#ffe9b0'});R(120,640,280,210,{fill:CREAM});txt('2:00',260,745,120,COR);const v=u-c[2];pack(560,1470,1.3,1,1);ben({x:560,s:1.3,y:1470,mood:'worry',mouth:v>.5?'talk':'flat',a1:[8,14],a2:[70,176],lean:3});
  G(()=>{X.translate(722,900);X.rotate(-.12);R(-24,-54,48,108,{fill:INK,w:6})});for(let i=0;i<3;i++)G(()=>{X.globalAlpha=.25+.75*Math.abs(Math.sin(u*4-i*.7));const r=60+i*34;LN([[760+i*30,905-r*.7],[785+i*36,905],[760+i*30,905+r*.7]],9,'#ffcb52')})}},
// 4 boxes / food
(u,d,c)=>{if(u<c[2]-.05){bg('#ffd5bd','#f3b394');const x=mix(180,620,u/c[2]);for(let i=0;i<4;i++)LN([[x-240-i%2*60,1080+i*90],[x-160-i%2*60,1080+i*90]],8);pack(x,1450,1.2,1,2);ben({x,s:1.2,mood:'happy',run:u*8,lean:5,a1:[58,94],a2:[52,92],y:1450});
   [[0,190,120,'moving'],[1,170,110,'books'],[2,140,96,'']].forEach(([i,w,h,s])=>{const bx=x+225,y=1230-i*112-Math.abs(Math.sin(u*8))*12;R(bx-w/2,y-h,w,h,{fill:['#d9a066','#e6b57e','#d9a066'][i]});R(bx-13,y-h,26,h,{fill:'#f4dcb4',w:4});})}
 else{bg('#c7dfe8','#9fc3d1');const a=u-c[3],k=sm(a,.5);lily({x:300,y:1480,sit:1,s:1.15,mood:a>.8?'up':'sad',tears:a>.8?.0:1,lk:[3,a>0?-3:7],tilt:a>.5?-4:9,a1:[50,75],a2:[45,75]});pack(mix(1250,800,k),1480,1.2,-1,2);ben({x:mix(1250,800,k),dir:-1,y:1480,s:1.2,mood:'happy',a1:[60,92],a2:[54,90]});
   const px=mix(1250,800,k)-215;P([[px-105,1090],[px-80,960],[px+80,960],[px+105,1090],[px+90,1200],[px-90,1200]],{fill:'#f6e2bd',smooth:false});txt('food',px,1085,58,COR);for(let i=0;i<3;i++)G(()=>{X.globalAlpha=.8;LN([[px-40+i*40,930],[px-30+i*40,900+Math.sin(u*4+i)*8],[px-46+i*40,868]],7,CREAM)})}},
// 5 how are you
(u,d,c)=>{bg('#ffcb52','#f2b134');lily({x:255,s:1.15,mood:'happy',mouth:u>c[1]&&u<c[2]?'talk':null,a1:[18,60],a2:[8,18]});pack(800,1430,1.15,-1,2);const f=u>c[3];ben({x:800,s:1.15,dir:-1,mood:f?'happy':'worry',mouth:f&&u<c[3]+.7?'talk':null,lk:f?[0,0]:[-2,9],a1:[f?28:10,f?142:16],a2:[6,14]});
 bub('How are you?',330,650,{a:pop(u-c[1]),tail:[285,740],size:62});bub("I'm fine.",790,620,{a:pop(u-c[3]),tail:[800,745],size:68,fill:GRN,col:'#fff'})},
// 6 the car
(u,d,c)=>{night();O(180,650,54,54,{fill:'#ffe9b0'});R(720,840,420,640,{fill:'#4a5490'});P([[680,850],[930,660],[1200,850]],{fill:'#38406f',smooth:false});R(800,950,150,150,{fill:'#ffd978'});LN([[875,950],[875,1100]],7);R(980,1190,120,290,{fill:'#7a4a2e'});
 const x=390,y=1500,on=u>c[1];G(()=>{X.translate(x,y);
  P([[-190,-190],[-120,-390],[-100,-400],[110,-400],[130,-390],[230,-190]],{fill:'#39407a',smooth:false});
  G(()=>{X.beginPath();X.moveTo(-165,-195);X.lineTo(-104,-375);X.lineTo(108,-375);X.lineTo(200,-195);X.closePath();X.fillStyle='#6c78b8';X.fill();X.clip();ben({x:-30,y:72,s:.7,mood:'sad',lk:[2,8],tilt:12,a1:[50,90],a2:[60,95]})});
  P([[-340,-200],[-340,-200],[-180,-215],[210,-215],[350,-170],[370,-90],[365,-30],[365,-30],[-350,-30],[-350,-30]],{fill:COR});LN([[20,-210],[24,-40]],7);LN([[60,-150],[105,-150]],10);O(352,-125,18,28,{fill:'#ffe9b0',w:6});
  [-205,225].forEach(q=>{O(q,-20,72,72,{fill:INK});O(q,-20,32,32,{fill:'#b9bfda',w:6})})});
 const a=pop(u-c[2]);if(a)G(()=>{X.translate(560,790);X.scale(a,a);O(0,0,104,104,{fill:CREAM});const g=sm(u-c[2],2.6)*2.1;X.beginPath();X.moveTo(0,0);X.arc(0,0,84,-1.57,-1.57+g);X.fillStyle='#ffcb52';X.fill();txt('10',0,-6,84);txt('min',0,46,36)})},
// 7 typing
(u,d,c)=>{bg('#dfe3f3','#b9c0dd',1700);phone(540,1130,.03,()=>{O(-180,-394,28,28,{fill:PUR,w:5});txt('Lily',-130,-394,46,INK,'left');msg('you good?',-80,-250,270,'#e6d8f0',1);
  const full="I'm not okay",del=u-c[2];let n=Math.floor(cl((u-.15)/(c[1]-.35))*full.length);if(del>0)n=Math.max(0,full.length-Math.floor(del/.07));const sent=u>c[3]+.15;const s=full.slice(0,n);
  rr(-212,330,424,104,40);X.fillStyle='#f1ede4';X.fill();X.lineWidth=6;X.strokeStyle=INK;X.stroke();if(!sent){txt(s,-180,382,54,del>0?COR:INK,'left');X.font='800 54px Baloo';if(Math.sin(u*9)>0||n<full.length)LN([[-174+X.measureText(s).width,356],[-174+X.measureText(s).width,408]],6,INK,{j:.3})}
  if(sent){msg('all good! 🙂'.replace(' 🙂',''),80,-100,250,GRN,pop(u-c[3]-.15),'#fff')}});
 if(u>c[1]&&u<c[2]+.3)G(()=>{X.globalAlpha=sm(u-c[1]);txt('send?',930,1500,56,COR)})},
// 8 be strong
(u,d,c)=>{bg('#ecd9b8','#cfb78f');const s=sm(u-c[3],.5);G(()=>{X.globalAlpha=.9;R(150,650,230,210,{fill:'#d9ecf2'});LN([[265,650],[265,860]],7)});
 if(s>0)man({k:'a',x:mix(1300,800,s),y:1600,s:1.36,dir:-1,mood:'mad',lk:[3,9],tilt:9,mouth:u>c[4]&&u<c[4]+.9?'talk':'flat',a1:[24,100],a2:[-6,4]});
 ben({x:330,y:1600,s:.74,noglass:1,mood:u>c[4]+.2?'flat':'sad',tears:u>c[4]+.4?0:1,lk:s>.5?[6,-10]:[0,7],tilt:s>.5?-12:8,a1:[8,14],a2:[-4,8]});TAG('AGE 7',330,'#b0763f',pop(u-c[1])*(1-sm(u-c[3],.3)));
 bub('Be strong.',350,780,{a:pop(u-c[4]),tail:[690,960],size:84})},
// 9 carries more
(u,d,c)=>{bg('#ffd5bd','#f3b394');for(let i=0;i<7;i++){const x=1300-((u*300+i*230)%1700);LN([[x,1540+i%3*70],[x+90,1540+i%3*70]],9)}
 const n=1+cl((u-c[1]+.2)/(d-c[1]-.4))*5,W=['bills','the breakup',"mom's sick",'work'];pack(600,1470,1.2,1,n);ben({x:600,s:1.2,y:1470,mood:n>4?'worry':'happy',run:u*(7-n*.7),lean:3+n*2.6,a1:[28+Math.sin(u*6)*18,70],a2:[20-Math.sin(u*6)*18,64]});
 W.forEach((w,i)=>{const t0=c[1]-.1+i*(d-c[1]-.9)/4,p=(u-t0)/.55;if(p>0&&p<1.12)stone(w,mix(300,420,cl(p)),mix(560,1000-n*18,p*p),1-sm(p-.9,.2),rnd(i)*.5)})},
// 10 suppression
(u,d,c)=>{bg('#f7e3c8','#e8cba4');const h=sm(u-c[2],.4),b=sm(u-c[3],.5);ben({x:540,s:1.42,y:1500,front:1,mood:'happy',a1:[-10,-6],a2:[12,6],lk:[0,0],mouth:'smile'});
 if(b>0)G(()=>{X.globalAlpha=b;const g=X.createRadialGradient(545,1080,10,545,1080,230+20*Math.sin(u*7));g.addColorStop(0,'rgba(238,60,50,.9)');g.addColorStop(1,'rgba(238,60,50,0)');X.fillStyle=g;X.fillRect(280,830,520,520);const p=[];for(let i=0;i<26;i++)p.push([545+Math.cos(i*2.1)*(26+i*2.1),1090+Math.sin(i*2.7+u*.8)*(24+i*1.8)]);LN(p,8,'#7a1f2b');
   [[300,980],[790,980],[300,1190],[790,1190]].forEach(([x,y],i)=>{const q=Math.sin(u*8+i)*8;LN([[x+q,y-30],[x+18+q,y-10],[x-10+q,y+10],[x+10+q,y+30]],9,COR,{smooth:false})})});
 if(h>0&&b<1)G(()=>{X.globalAlpha=(1-b);const p=pop(u-c[2]);X.translate(545,1090);X.scale(p,p);heart(0,0,54,{fill:'#7fa6d8'});LN([[-90,-70],[90,70]],14,COR)});
 [['tight chest',220,820],['no sleep',860,820],['headaches',215,1390],['always tired',860,1390]].forEach(([s,x,y],i)=>msg(s,x,y,s.length*25+70,CREAM,pop(u-c[3]-.35-i*.22),INK,46,88))},
// 11 birthday, silent phone
(u,d,c)=>{bg('#c9cfe6','#a6aed0',1500);R(120,620,250,230,{fill:'#f3a35c'});LN([[245,620],[245,850]],7);[0,1,2,3,4].forEach(i=>{const x=440+i*140,y=600+Math.sin(i/4*3.14)*50;P([[x-44,y],[x+44,y],[x,y+80]],{fill:[COR,'#ffcb52',GRN,PUR,BLU][i],smooth:false,w:6})});LN([[400,592],[720,658],[1060,592]],6);
 ben({x:330,y:1560,s:1.25,mood:u>c[2]?'sad':'happy',hat:1,lk:u>c[2]?[7,9]:[3,0],tilt:u>c[2]?9:0,a1:[30,80],a2:[26,84]});R(70,1260,940,54,{fill:'#a8683f'});R(130,1314,44,320,{fill:'#8e5533'});R(906,1314,44,320,{fill:'#8e5533'});
 G(()=>{X.translate(745,1060);X.rotate(.05);R(-120,-200,240,395,{fill:INK});R(-100,-172,200,336,{fill:u>c[2]?'#3b4370':'#fffdf7',w:4});txt(u>c[2]?'0':'FRI',0,-60,u>c[2]?130:84,u>c[2]?'#fff':COR);txt(u>c[2]?'messages':'my day',0,40,46,u>c[2]?'#c9cfe6':INK)});
 if(u>c[1]&&u<c[2])[0,1,2,3].forEach(i=>{const p=pop(u-c[1]-i*.16);G(()=>{X.translate(470+i*150,840-i%2*70);X.scale(p,p);heart(0,0,36,{fill:COR})})});
 if(u>c[3])for(let i=0;i<3;i++)G(()=>{X.globalAlpha=sm(u-c[3]-i*.35);txt('.',715+i*36,770,130,INK)})},
// 12 knock, Lily with cake
(u,d,c)=>{bg('#c9cfe6','#a6aed0',1440);const o=sm(u-c[2]+.35,.45);door(790,o);if(o>.3)G(()=>{X.beginPath();X.rect(o>.98?-300:668,0,o>.98?1700:246,1445);if(o<=.98)X.clip();lily({x:mix(830,770,sm(u-c[2],.5)),dir:-1,y:1432,s:1.02,mood:'happy',a1:[52,94],a2:[48,92]});cake(mix(830,770,sm(u-c[2],.5))-182,1185,.9)});
 ben({x:250,y:1480,s:1.18,hat:1,mood:o>.6?'up':'worry',lk:[6,-2],a1:[8,14],a2:[-4,8]});
 if(u>.25&&o<.2)['knock','knock'].forEach((s,i)=>{const p=pop(u-.35-i*.35);G(()=>{X.translate(560-i*30,800+i*110);X.scale(p,p);X.rotate(-.12);txt(s,0,0,74,COR)})})},
// 13 I'm fine again
(u,d,c)=>{bg('#ffe0a0','#f3c676');lily({x:250,s:1.2,y:1460,mood:'happy',mouth:u<c[1]-.2?'talk':null,a1:[50,94],a2:[46,92],lk:[4,0]});cake(465,1165,.95);const f=u>c[2];ben({x:820,s:1.2,y:1460,dir:-1,hat:1,mood:u>c[1]?'happy':'worry',mouth:f&&u<c[2]+.7?'talk':null,lk:f?[-3,8]:[0,0],a1:[12,20],a2:[6,14]});
 bub('How are you?',330,640,{a:pop(u-.35),tail:[290,735],size:62});bub("I'm fine.",800,605,{a:pop(u-c[2]),tail:null,size:68,fill:GRN,col:'#fff'})},
// 14 she sits
(u,d,c)=>{bg('#f0dfcb','#d3b896',1500);couch();const s=sm(u-c[1],.5);pack(905,1690,1,1,6,{free:1});ben({x:700,y:1520,s:1.15,dir:-1,sit:1,mood:'worry',lk:[s>.5?4:0,s>.5?0:7],a1:[48,75],a2:[42,75]});
 if(s<.5)lily({x:mix(200,300,s*2),y:1560,s:1.15,mood:'worry',a1:[10,16],a2:[-4,8]});else lily({x:330,y:1520,s:1.15,sit:1,mood:u>c[2]?'up':'worry',lk:[5,0],mouth:u>c[2]+.4?'talk':null,a1:[46,75],a2:[40,75]});
 if(u>c[2])SECRET(pop(u-c[2]-.2),null,{tail:[375,960]})},
// 15 the question
(u,d,c)=>{bg('#ffcb52','#f2b134',1500);couch();pack(905,1690,1,1,6,{free:1});lily({x:330,y:1520,s:1.15,sit:1,mood:'up',mouth:u<d-.6?'talk':null,lk:[5,0],a1:[46,75],a2:[40,75]});ben({x:700,y:1520,s:1.15,dir:-1,sit:1,mood:'worry',lk:[4,-2],a1:[48,75],a2:[42,75]});
 const w=TM.scenes.find(s=>s.id==15).cards[0].map(w=>T-w[1]+.06);SECRET(1+.02*Math.sin(u*4),w,{tail:[375,960]})},
// 16 he cries
(u,d,c)=>{const k=sm(u-c[3],.8);bg('#c9cfe6','#a6aed0',1500);if(k)G(()=>{X.globalAlpha=k;bg('#33406f','#273158',1500)});const cry=u>c[4]-.35;ben({x:500,y:1640,s:1.75,sit:1,mood:u<c[2]?'worry':'sad',mouth:u>c[0]&&u<c[2]?'talk':cry?'sad':'flat',tears:cry?1:0,lk:cry?[0,9]:[3,2],tilt:cry?11:0,a1:[50,80],a2:[44,78],glow:k});
 if(u>c[1])G(()=>{const g=1-sm(u-c[2],.4);X.globalAlpha=Math.max(g,0);bub('fi...',830,700,{a:pop(u-c[1]),tail:[690,830],size:80,fill:GRN,col:'#fff'})})},
// 17 stays
(u,d,c)=>{const s=sm(u-c[2],.6);bg('#f0dfcb','#d3b896',1500);if(s)G(()=>{X.globalAlpha=s;bg('#ffd9a8','#eab67c',1500)});couch();pack(930,1690,.95,1,6,{free:1});ben({x:mix(700,650,s),y:1520,s:1.15,dir:-1,sit:1,mood:'sad',tears:1-s*.6,lk:[2,8],tilt:mix(8,16,s),a1:[48,75],a2:[42,75]});
 lily({x:mix(330,400,s),y:1520,s:1.15,sit:1,mood:s>.5?'up':'worry',lk:[4,2],tilt:s*8,a1:[46,75],a2:[mix(40,86,s),mix(75,100,s)]});
 const f=1-sm(u-c[2],.3);G(()=>{X.globalAlpha=f;bub('Cheer up!',300,640,{a:pop(u-.15),size:62,tail:null,strike:sm(u-.65,.35)});bub('You should...',740,730,{a:pop(u-c[1]),size:62,tail:null,strike:sm(u-c[1]-.55,.35)})});if(s>0)heart(525,760,(58+5*Math.sin(u*4))*pop(u-c[2]-.2),{fill:COR})},
// 18 opens a door
(u,d,c)=>{const o=sm(u-c[3]+.1,.7);bg('#dfe3f3','#b9c0dd',1440);door(760,o);if(u<c[2]){}ben({x:mix(300,400,o),y:1480,s:1.2,mood:o>.5?'happy':'flat',lk:[5,o>.5?-3:0],a1:[8,14],a2:o>.5?[60,80]:[-4,8]});
 const f=1-sm(u-c[2],.3);G(()=>{X.globalAlpha=f;bub('How are you?',330,610,{a:pop(u-.6),size:60,tail:null});bub('fine.',610,800,{a:pop(u-c[1]),size:70,fill:GRN,col:'#fff',tail:[430,900]})});
 if(o>.4)for(let i=0;i<5;i++){const p=(u*.5+i*.2)%1;G(()=>{X.globalAlpha=(1-p)*o;heart(700+rnd(i)*160-p*140,1000+rnd(i+5)*300-p*120,20,{fill:COR,w:5})})}},
// 19 text tonight
(u,d,c)=>{bg('#e6d8f0','#c9b3db',1700);phone(540,1130,-.03,()=>{O(-180,-394,28,28,{fill:GRN,w:5});txt('your friend',-130,-394,46,INK,'left');msg('you ok?',85,-245,240,'#f1ede4',pop(u-c[1])*(u>c[2]?1-sm(u-c[2],.25):1),INK,52,100);if(u>c[1]+.7&&u<c[2]+.1)LN([[-20,-240],[mix(-20,190,sm(u-c[1]-.7,.3)),-250]],9,COR);
  msg("what's been\nheavy lately?",50,-190,340,PUR,pop(u-c[2]-.25),'#fff',52,156);if(u>c[2]+1.1){msg('',-140,-10,150,'#dcefe7',pop(u-c[2]-1.1));for(let i=0;i<3;i++)O(-175+i*35,-10-6*Math.sin(u*9-i),7,7,{fill:INK,stroke:null})}})},
// 20 put it down
(u,d,c)=>{const f=cl((u-c[3]-.05)/.35),k=sm(u-c[3]-.3,.6);bg('#8f9cc8','#6f7bab');if(k)G(()=>{X.globalAlpha=k;bg('#ffe0a0','#f3c676')});if(k)G(()=>{X.globalAlpha=k;O(800,900-k*120,130,130,{fill:'#ff9d5c'})});
 if(f<=0)pack(520,1470,1.3,1,6);ben({x:520,y:1470,s:1.3,mood:k>.4?'happy':'sad',lean:mix(17,-2,sm(u-c[3],.5)),lk:k>.4?[3,-7]:[2,8],tilt:k>.4?-8:0,a1:[mix(24,10,f),mix(60,14,f)],a2:[mix(18,-6,f),mix(54,2,f)]});
 if(f>0)pack(mix(330,240,f),mix(1290,1560,f*f),1.2,1,6,{free:1});if(f>=1)[[60,1],[430,-1]].forEach(([x,q])=>LN([[x,1560],[x-q*40,1535]],9))},
// 21 end
(u,d,c)=>{bg('#bfe3d3','#93c9b1');const a=u-c[1];lily({x:300,y:1410,mood:'happy',front:1,a1:[-14,a>0?-150+Math.sin(u*9)*12:-6],a2:[14,8]});ben({x:780,dir:-1,y:1410,mood:'happy',front:1,a1:[-14,a>0?-150-Math.sin(u*9)*12:-6],a2:[14,8]});if(a>0)heart(540,760,(60+5*Math.sin(u*5))*pop(a),{fill:COR});
 if(a<=0)G(()=>{X.translate(540,740);const p=pop(u-.2);X.scale(p,p);txt('?',0,0,220,COR)})}
];
const DARK={0:2,2:2,5:0,15:3};  // scene index -> first caption card on a dark background
const DISP={"they can't answer with, fine.":"they can't answer with “fine.”",'how are you?':'“How are you?”','He always says...':'he always says...',"I'm fine.":"“I'm fine.”","He types, I'm not okay.":"He types: “I'm not okay.”",'and sends, all good!':'and sends: “All good!”','be strong.':'“Be strong.”','She asks, how are you?':'She asks: “How are you?”',"What's been heavy lately?":"“What's been heavy lately?”",'to say, fine.':'to say “fine.”','You can answer, how are you,':'You can answer “how are you”'};
const TINT={0:[INK,GRN,COR,COR],1:[PUR,PUR,PUR],2:[GRN,COR,INK,INK],3:[GRN,GRN,BLU,GRN],4:[PUR,PUR,GRN,GRN],6:[COR,INK,COR,GRN],8:[GRN,INK,COR],9:[PUR,PUR,BLU,COR],10:[COR,COR,INK,INK],11:[INK,INK,PUR,PUR],12:[PUR,GRN,GRN],13:[PUR,PUR,PUR],14:[COR],16:[PUR,PUR,COR],17:[INK,INK,PUR,PUR],18:[COR,INK,PUR],19:[GRN,GRN,COR,COR]};
const END={scene:20,card:1,a:"Who's your Adam?",b:'send this to them'};
