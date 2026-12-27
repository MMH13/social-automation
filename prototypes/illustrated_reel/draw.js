const W=1080,H=1920,INK='#1d2440',CREAM='#fff8ea',COR='#ee5f45',BLU='#2f78a8';
const cv=document.getElementById('c'),X=cv.getContext('2d');
let T=0,K=0,B=0;
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)-.5};
const cl=(a,l=0,h=1)=>Math.max(l,Math.min(h,a)),mix=(a,b,k)=>a+(b-a)*k;
const sm=(a,d=.4)=>{const k=cl(a/d);return k*k*(3-2*k)};
const pop=(a,d=.32)=>{if(a<=0)return 0;const k=cl(a/d)-1;return 1+2.4*k*k*k+1.4*k*k};
const G=(f)=>{X.save();f();X.restore()};
function P(pts,o={}){const{fill,stroke=INK,w=9,closed=true,smooth=true,j=2}=o;K++;
 const q=pts.map((p,i)=>[p[0]+rnd(K*31+i*7+B*97)*j*2,p[1]+rnd(K*17+i*13+B*53)*j*2]);X.beginPath();const n=q.length;
 if(smooth&&closed){const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];const s=m(q[n-1],q[0]);X.moveTo(...s);for(let i=0;i<n;i++)X.quadraticCurveTo(...q[i],...m(q[i],q[(i+1)%n]))}
 else if(smooth){X.moveTo(...q[0]);for(let i=1;i<n-1;i++){const e=i==n-2?q[n-1]:[(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2];X.quadraticCurveTo(...q[i],...e)}if(n==2)X.lineTo(...q[1])}
 else{X.moveTo(...q[0]);q.slice(1).forEach(p=>X.lineTo(...p))}
 if(closed)X.closePath();X.lineJoin=X.lineCap='round';if(fill){X.fillStyle=fill;X.fill()}if(stroke&&w){X.strokeStyle=stroke;X.lineWidth=w;X.stroke()}}
const O=(x,y,rx,ry=rx,o={})=>{const n=12,k=1.035,p=[];for(let i=0;i<n;i++){const a=i/n*6.2832;p.push([x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k])}P(p,o)};
const R=(x,y,w,h,o={})=>P([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],{smooth:false,...o});
const LN=(p,w=9,stroke=INK,o={})=>P(p,{closed:false,w,stroke,...o});
function limb(a,b,c,w,col){const p=[a,b,c];const k=K,j={j:1};LN(p,w+15,INK,j);K=k;LN(p,w,col,j)}
function rr(x,y,w,h,r){X.beginPath();X.roundRect(x,y,w,h,r)}
function txt(s,x,y,size,col=INK,al='center',wt=800){X.font=`${wt} ${size}px Baloo`;X.textAlign=al;X.textBaseline='middle';X.fillStyle=col;X.fillText(s,x,y+size*.06)}
const LOOK={c:{top:COR,skin:'#b9774f',hair:'#43213d',leg:'#33406b'},q:{top:BLU,skin:'#f2c9a6',hair:'#2a2e47',leg:'#5d5875'}};
function heart(x,y,s,o={}){P([[x,y+s*.95],[x-s*.55,y+s*.45],[x-s*1.15,y-s*.1],[x-s*.95,y-s*.85],[x-s*.3,y-s*.85],[x,y-s*.25],[x+s*.3,y-s*.85],[x+s*.95,y-s*.85],[x+s*1.15,y-s*.1],[x+s*.55,y+s*.45]],o)}
// person. feet at x,y. arms: [upperAngle,foreAngle] degrees, 0=down, + = forward
function man(o){const{k='c',x,y=1430,s=1.2,dir=1,mood='flat',a1=[8,14],a2=[-6,4],lean=0,sit=0,run=null,lk=[0,0],glow=0,alpha=1,front=0,hold}=o;const L=LOOK[k];
 G(()=>{X.globalAlpha*=alpha;X.translate(x,y);
 G(()=>{X.globalAlpha*=.16;X.fillStyle=INK;X.beginPath();X.ellipse(sit?40*dir*s:0,8,(sit?165:120)*s,17*s,0,0,7);X.fill()});
 X.scale(dir*s,s);const hy=sit?-62:-190+(run!=null?-Math.abs(Math.sin(run))*16:0),br=Math.sin(T*2.1+(k=='c'?0:1.7))*3;
 const arm=(sx,a)=>{const r=Math.PI/180,S=[sx,hy-182+br],e=[S[0]+92*Math.sin(a[0]*r),S[1]+92*Math.cos(a[0]*r)],h=[e[0]+88*Math.sin(a[1]*r),e[1]+88*Math.cos(a[1]*r)];limb(S,e,h,38,L.top);O(h[0]+10*Math.sin(a[1]*r),h[1]+10*Math.cos(a[1]*r),21,21,{fill:L.skin,w:7,j:1});return h};
 const leg=(sx,ph)=>{if(sit){limb([10,hy+6],[108+sx,-190],[150+sx,-22],42,L.leg);O(170+sx,-14,40,19,{fill:INK,w:4,j:1})}
  else{const q=run!=null?Math.sin(run+ph):0,u=run!=null?Math.max(0,Math.cos(run+ph)):0;const f=[sx+q*85,-16-u*55];limb([sx*.8,hy],[sx+q*38+(run!=null?18:0),hy/2-6],f,42,L.leg);O(f[0]+14,f[1]+4,40,19,{fill:INK,w:4,j:1})}};
 leg(34,3.14);if(!sit)leg(-34,0);
 G(()=>{X.translate(0,hy);X.rotate(lean*Math.PI/180);X.translate(0,-hy);
  arm(46,a2);
  P([[-30,hy-236+br],[34,hy-236+br],[74,hy-196+br],[80,hy-90],[90,hy+14],[86,hy+34],[0,hy+34],[-86,hy+34],[-90,hy+14],[-80,hy-90],[-74,hy-196+br]],{fill:L.top});
  LN([[-80,hy+8],[0,hy+13],[80,hy+8]],5);
  if(glow){G(()=>{const g=X.createRadialGradient(18,hy-125,4,18,hy-125,120);g.addColorStop(0,`rgba(255,214,120,${.95*glow})`);g.addColorStop(1,'rgba(255,214,120,0)');X.fillStyle=g;X.fillRect(-140,hy-280,320,320)});heart(18,hy-125,25+3*Math.sin(T*5),{fill:'#ffe08a',w:6})}
  // head
  const hx=front?0:10,Y=hy-312+br;
  G(()=>{X.translate(hx,Y);X.rotate((o.tilt||0)*Math.PI/180);const f=front?-3:20,sk=L.skin;
   if(k=='c'){O(-34,-118,46,42,{fill:L.hair});O(-12,-14,104,104,{fill:L.hair})}else O(-14,-16,103,100,{fill:L.hair});
   LN([[0,70],[0,95]],40,sk,{j:0});
   P([[f-86,-40],[f-50,-78],[f+10,-84],[f+58,-62],[f+76,-10],[f+70,44],[f+34,80],[f-16,86],[f-66,60],[f-88,8]],{fill:sk});
   if(k=='c'){P([[-98,-10],[-94,-66],[-46,-108],[20,-110],[72,-78],[92,-30],[58,-46],[18,-68],[-26,-58],[-58,-26],[-74,14]],{fill:L.hair,w:7})}
   else{P([[-104,8],[-106,-62],[-58,-114],[14,-122],[76,-96],[102,-40],[84,-18],[62,-46],[44,-22],[20,-50],[-6,-24],[-34,-48],[-58,-14],[-76,24]],{fill:L.hair,w:7})}
   if(k=='c')O(-70,34,9,9,{fill:'#ffd05c',w:5,j:1});
   const bl=(T+(k=="c"?.9:2.2))%3.1<.12?.12:1,ex=[f-26,f+32],lx=lk[0],ly=lk[1];
   ex.forEach((e,i)=>{O(e+lx,8+ly,8.5,12.5*bl,{fill:INK,stroke:null,j:.4});
    const d=i?1:-1;const t={sad:[-17,-25],mad:[-20,-10],worry:[-19,-31],flat:[-22,-22],happy:[-26,-33],up:[-36,-34]}[mood]||[-22,-22];LN([[e+d*17+lx*.4,t[0]+ly*.4],[e+lx*.4,(t[0]+t[1])/2-3+ly*.4],[e-d*13+lx*.4,t[1]+ly*.4]],7,INK,{j:.6})});
   const mx=f+4+lx*.5,my=48+ly*.3;const mt=o.mouth||{sad:'sad',mad:'sad',worry:'sad',flat:'flat',happy:'smile',up:'smile'}[mood];
   if(mt=='talk')O(mx,my,13,5+9*Math.abs(Math.sin(T*11)),{fill:'#7a2233',w:6,j:.5});
   else LN(mt=='smile'?[[mx-24,my-7],[mx,my+15],[mx+24,my-7]]:mt=='sad'?[[mx-20,my+8],[mx,my-10],[mx+20,my+8]]:[[mx-17,my],[mx,my+1],[mx+17,my]],7,INK,{j:.6});
   G(()=>{X.globalAlpha*=.28;X.fillStyle='#e8452f';[ex[0]-14,ex[1]+14].forEach(q=>{X.beginPath();X.ellipse(q,34,13,9,0,0,7);X.fill()})});
  });
  arm(-52,a1);
 })})}
function bub(s,x,y,o={}){const{size=66,fill=CREAM,col=INK,tail=[x,y+140],a=1,strike=0,pad=44}=o;if(a<=0)return;const L=s.split('\n');X.font=`800 ${size}px Baloo`;const w=Math.max(...L.map(l=>X.measureText(l).width))/2+pad,h=L.length*size*.52+pad*.62;
 G(()=>{X.translate(x,y);X.scale(a,a);const tl=tail||[x,y],tx=tl[0]-x,ty=tl[1]-y,sy=Math.sign(ty)||1;
 const body=()=>P([[-w,-h],[-w*.4,-h-8],[w*.4,-h-8],[w,-h],[w+16,0],[w,h],[w*.4,h+8],[-w*.4,h+8],[-w,h],[-w-16,0]].flatMap((p,i)=>[0,2,3,5,7,8].includes(i)?[p,p]:[p]),{fill});
 if(tail){const bx=cl(tx*.5,-w*.6,w*.6);body();P([[bx-26,sy*h*.82],[tx,ty],[bx+30,sy*h*.82]],{fill,smooth:false});X.fillStyle=fill;X.fillRect(bx-27,sy>0?h*.55:-h*.9,58,h*.35)}else body();
 L.forEach((l,i)=>txt(l,0,(i-(L.length-1)/2)*size*1.02,size,col));
 if(strike){LN([[-w*.86,6],[0,-4],[mix(-w*.86,w*.86,strike),-6]].map((p,i)=>i==1?[mix(-w*.86,w*.86,strike*.5),0]:p),14,COR)}})}
function bg(a,g,y=1400){X.fillStyle=a;X.fillRect(-300,-300,1700,2600);P([[-300,y],[100,y-6],[540,y+4],[980,y-5],[1400,y],[1400,2400],[-300,2400]],{fill:g,smooth:false,w:9})}
const BR=['#c96f55','#d98367','#bd6450','#cf7a5e'];
function wall(cx,n,cols=2,y=1430,o={}){const bw=112,bh=56,off=o.fall||0;for(let i=0;i<Math.ceil(n);i++){const r=Math.floor(i/cols),c=i%cols,a=cl(n-i),e=1-(1-a)**3;const x=cx-cols*bw/2+c*bw+(r%2?26:-26),yy=y-(r+1)*bh-(1-e)*240;G(()=>{X.globalAlpha*=cl(a*3);R(x,yy,bw,bh,{fill:o.dark?['#4b4a78','#53528a','#46456f','#504f80'][i*7%4]:BR[i*7%4],w:8,j:1.4})})}}
const DUO=(t,o={})=>{};
// ---- scenes: u time in scene, d duration, c[k] start of caption card k (relative)
const SC=[
(u,d,c)=>{bg('#ffcb52','#f2b134');const a=sm(u-c[1],.35),b=sm(u-c[2],.35),q=sm(u-c[3],.35);
 man({k:'c',x:mix(235,290,a)+Math.sin(u*9)*5*a*(1-q),dir:1,mood:a>.5?'worry':'mad',mouth:a>.5&&b<.5?'talk':null,lean:mix(0,13,a)*(1-q*.6),a1:[mix(25,78,a),mix(95,96,a)],a2:[mix(20,64,a),mix(80,84,a)]});
 man({k:'q',x:mix(850,815,b),dir:b>.5?1:-1,mood:b>.5?'sad':'mad',a1:[mix(20,28,b),mix(100,118,b)],a2:[mix(15,24,b),mix(110,112,b)],lk:[0,b*6],tilt:b*7});
 if(b<.5)for(let i=0;i<3;i++)LN([[560+(i-1)*48,640+i%2*30],[538+(i-1)*48,700],[578+(i-1)*48,722],[552+(i-1)*48,790+i%2*24]],11,COR,{smooth:false});
 if(q>0){txt('?',560,690,170*pop(u-c[3]),COR);txt('?',668,690,170*pop(u-c[3]-.15),BLU)}},
(u,d,c)=>{bg('#f7e3c8','#e8cba4',1700);const y=mix(90,0,sm(u,.4));G(()=>{X.translate(540,1130+y);X.rotate(-.04);
 P([[-265,-500],[-265,-500],[265,-500],[265,-500],[265,520],[265,520],[-265,520],[-265,520]],{fill:INK});R(-232,-440,464,900,{fill:'#fffdf7',w:5});R(-232,-440,464,92,{fill:'#f3dcc0',w:5});O(-180,-394,28,28,{fill:BLU,w:5});txt('them',-130,-394,42,INK,'left');
 const m=(s,x,yy,w,f,a,col)=>{if(a>0)G(()=>{X.translate(x,yy);X.scale(a,a);rr(-w/2,-46,w,92,34);X.fillStyle=f;X.fill();X.lineWidth=6;X.strokeStyle=INK;X.stroke();txt(s,0,0,44,col)})};
 m('how was your day?',22,-260,392,COR,pop(u-.1),'#fff');m('miss you ♥'.replace(' ♥',''),102,-140,232,COR,pop(u-.45),'#fff');if(u>.45)heart(-55,-146,20,{fill:COR,w:6});
 if(u<c[2]&&u>.8){m('',-140,20,150,'#dbe8ee',pop(u-.8));for(let i=0;i<3;i++)O(-175+i*35,20-6*Math.sin(u*9-i),7,7,{fill:INK,stroke:null})}
 m('k.',-152,20,120,'#dbe8ee',pop(u-c[2]),INK)});
 if(u>c[2])for(let i=0;i<6;i++){const a=i*1.05+u*.5,r=70+rnd(i+3)*30;G(()=>{X.translate(395+Math.cos(a)*r*1.5,1150+Math.sin(a)*r);LN([[-13,0],[13,0]],6,BLU);LN([[0,-13],[0,13]],6,BLU)})}},
(u,d,c)=>{bg('#ffd5bd','#f3b394');const r=sm(u-c[1],.5);
 man({k:'q',x:mix(830,915,sm(u,2)),s:.82,y:1400,dir:1,mood:'flat',lk:[4,3],a1:[14,60],a2:[10,60]});
 LN([[430,1475],[560,1482],[mix(700,785,sm(u,2)),1475]],7,INK);[[430,1],[mix(700,785,sm(u,2)),-1]].forEach(([x,s])=>LN([[x+s*22,1457],[x,1475],[x+s*22,1493]],7,INK,{smooth:false}));
 man({k:'c',x:215,s:1.3,y:1440,mood:'worry',lean:mix(0,8,r),a1:[mix(15,82,r),mix(20,96,r)],a2:[mix(5,68,r),mix(15,86,r)],mouth:u>c[2]?'talk':null});
 bub('Are we okay?',765,640,{a:pop(u-c[2]),tail:[455,790],size:68});bub('Talk to me.',770,800,{a:pop(u-c[3]),tail:null,size:58,fill:COR,col:'#fff'})},
(u,d,c)=>{bg('#c7dfe8','#9fc3d1');const r=sm(u-c[1],.5);
 const N=9;for(let i=0;i<N;i++){const p=u*1.1-i*.22;if(p>0){const x=mix(-140,150+rnd(i)*170,sm(p,.6))-r*0,y=680+i%5*165+rnd(i+9)*50;bub(['?','?!','hello?','why?'][i%4],x+Math.sin(u*3+i)*7,y,{size:58,fill:COR,col:'#fff',tail:null})}}
 man({k:'q',x:mix(640,760,r),s:1.17,y:1440,dir:-1,mood:r>.5?'flat':'worry',lean:-mix(3,15,r),a1:[mix(20,78,r),mix(40,120,r)],a2:[mix(10,64,r),mix(30,130,r)],lk:[-4,2],mouth:u>c[2]?'flat':null});
 bub("I'm fine.",760,625,{a:pop(u-c[2])*(1-sm(u-c[3],.15)),tail:[800,745],size:70});bub('I just need\nspace.',760,645,{a:pop(u-c[3]),tail:[800,760],size:62})},
(u,d)=>{bg('#ffcb52','#f2b134');for(let i=0;i<8;i++){const x=1300-((u*900+i*230)%1840);LN([[x,1500+i%3*60],[x+95,1500+i%3*60]],9,INK)}
 for(let i=0;i<4;i++){const x=1200-((u*330+i*380)%1500);O(x,690+i%2*110,80,28,{fill:'#ffe3a0',w:7})}
 man({k:'q',x:830+Math.sin(u*3)*18,dir:1,mood:'worry',run:u*12,lean:12,a1:[Math.sin(u*12)*55,Math.sin(u*12)*55+70],a2:[-Math.sin(u*12)*55,-Math.sin(u*12)*55+70],s:1.12});
 man({k:'c',x:mix(230,350,sm(u,d)),dir:1,mood:'worry',mouth:'talk',run:u*13+1,lean:17,a1:[84,94],a2:[70,86],s:1.12});
 bub('Wait!',300,650,{a:pop(u-.5),tail:[380,760],size:72})},
(u,d)=>{bg('#c7dfe8','#9fc3d1');const n=2+u/d*18;wall(470,n,2);const ph=(n%1),L=ph<.5;
 man({k:'c',x:170,dir:1,s:1.05,mood:'sad',a1:[10,20],a2:[5,20]});
 man({k:'q',x:800,dir:-1,mood:'flat',lean:6,a1:[mix(30,105,ph),mix(70,110,ph)],a2:[mix(25,96,ph),mix(70,104,ph)]});
 for(let i=0;i<5;i++)R(930+i%2*60-20,1430-56*(1+Math.floor(i/2)),108,54,{fill:BR[i%4],w:8})},
(u,d,c)=>{bg('#ffd5bd','#f3b394');G(()=>{X.translate(330,0);for(let r=0;r<14;r++)for(let q=0;q<7;q++)R(250+q*122+(r%2?-34:26),1430-(r+1)*58,122,58,{fill:BR[(r*3+q*5)%4],w:8,j:1.2})});
 man({k:'c',x:270,s:.95,mood:'sad',lk:[7,-9],tilt:-14,a1:[8,16],a2:[-4,8]});
 const a=pop(u-c[1]);if(a)G(()=>{O(372,770,15,15,{fill:CREAM,w:7});O(350,722,22,22,{fill:CREAM,w:7});bub("don't\ncare",290,610,{a,size:54,tail:null})})},
(u,d,c)=>{bg('#a9c9d8','#83aec2');for(let r=0;r<14;r++)for(let q=0;q<3;q++)R(-120+q*122+(r%2?-34:26),1430-(r+1)*58,122,58,{fill:BR[(r*3+q*5)%4],w:8,j:1.2});
 const W_=['more','why?','again?','more','not enough','talk!','more'];for(let i=0;i<12;i++){const p=u*1.05-i*.27;if(p>0){const x=360+((i*197)%560),y=mix(615,1560,p*p*.55+p*.2);if(y<1390-(Math.abs(x-640)<190?430:0))G(()=>{X.translate(x,y);X.rotate(rnd(i)*.5);bub(W_[i%7],0,0,{size:46,fill:i%3?CREAM:COR,col:i%3?INK:'#fff',tail:null,pad:32})})}}
 man({k:'q',x:610,s:1.25,sit:1,mood:'sad',lean:3,tilt:9+Math.sin(u*2)*2,a1:[52,78],a2:[46,78],lk:[2,8]})},
(u,d,c)=>{const z=1+.0*u;bg('#252c52','#3c4580');for(let i=0;i<34;i++){G(()=>{X.globalAlpha=.4+.5*Math.abs(Math.sin(u*1.3+i));X.fillStyle='#ffe9b0';X.beginPath();X.arc((i*317)%1080,540+(i*191)%560,3+i%3,0,7);X.fill()})}O(880,650,58,58,{fill:'#ffe9b0'});
 wall(540,24,2,1430,{dark:1});const g=sm(u-c[1],.6);
 man({k:'c',x:375,dir:-1,sit:1,s:1.12,mood:'sad',lk:[0,6],tilt:8,a1:[50,75],a2:[45,75],glow:g});man({k:'q',x:705,dir:1,sit:1,s:1.12,mood:'sad',lk:[0,6],tilt:8,a1:[50,75],a2:[45,75],glow:g})},
(u,d,c)=>{const s=sm(u-c[2],.4);bg('#6b3a58','#54294a');
 G(()=>{X.beginPath();X.rect(-300,-300,1700,2600);X.clip();man({k:'q',x:mix(560,mix(720,840,u/d),sm(u,1)),dir:1,s:1.1,mood:'flat',alpha:cl(.75-u*.28,.12)});man({k:'c',x:270,s:1.2,mood:'worry',a1:[60,80],a2:[46,66],lk:[3,0]})});
 if(s>0)G(()=>{const e=mix(1180,540,s);X.beginPath();X.moveTo(e+30,520);X.lineTo(1500,520);X.lineTo(1500,2300);X.lineTo(e-30,2300);X.closePath();X.clip();bg('#234a70','#1a3a5a');
  man({k:'q',x:830,dir:-1,s:1.2,mood:'worry',tilt:6,lk:[2,8],a1:[42,98],a2:[34,92]});
  const v=u-c[3];G(()=>{X.translate(705,1085);heart(0,0,52,{fill:'#ffd05c'});LN([[4,-20],[-14,2],[12,14],[-3,42]],8,INK,{smooth:false});if(v>0){const f=v*v*420;G(()=>{X.translate(0,Math.min(f,320));X.rotate(v);R(-14,40,26,22,{fill:'#ffd05c',w:6})})}})});
 if(s>0){const e=mix(1180,540,s);LN([[e+30,520],[e-14,1500],[e-30,2000]],12,CREAM,{smooth:false})}},
(u,d,c)=>{bg('#f7e3c8','#f7e3c8',2300);const q=sm(u-c[2],.4),rot=u*.7;G(()=>{X.translate(540,1030);const r=300;[0,1].forEach(i=>{const a0=rot+i*Math.PI+.2,p=[];for(let j=0;j<=14;j++){const a=a0+j/14*2.6;p.push([Math.cos(a)*r,Math.sin(a)*r])}const C=q>.5?'#8d5bb5':(i?BLU:COR);LN(p,40,INK);K--;LN(p,24,C);const a=a0+2.72,e=[Math.cos(a)*r,Math.sin(a)*r];G(()=>{X.translate(...e);X.rotate(a+Math.PI/2);P([[-34,-52],[44,0],[-34,52]],{fill:C,smooth:false})})});
  txt('asks more',0,-95,64,COR);txt('pulls away',0,95,64,BLU);LN([[-80,0],[80,0]],6)});
 G(()=>{X.beginPath();X.rect(0,1180,1080,900);const k=mix(0,1,1);man({k:'c',x:170,y:1690,s:.86,mood:q>.5?'up':'sad',front:1,lk:[4,-6]});man({k:'q',x:910,y:1690,s:.86,dir:-1,mood:q>.5?'up':'sad',front:1,lk:[4,-6]})})},
(u,d,c)=>{bg('#ffd5bd','#f3b394');const a=u-c[2],b=u-c[3];
 man({k:'c',x:290,s:1.32,y:1450,mood:a>0?'happy':'worry',mouth:a>0&&b<0?'talk':null,a1:[a>0?20:15,a>0?130:20],a2:[10,24],lean:3});
 bub('I miss you.',765,mix(720,720,1),{a:pop(a),tail:[545,815],size:70,fill:COR,col:'#fff'});bub('You never talk.',755,1010,{a:pop(b)*.95,tail:null,size:56,fill:'#eadfd2',strike:sm(b-.35,.4)});
 if(a>0)for(let i=0;i<3;i++){const p=(a*.55+i*.33)%1;G(()=>{X.globalAlpha=1-p;heart(850+i*70-60,640-p*90,16+i*4,{fill:COR,w:6})})}},
(u,d,c)=>{bg('#c7dfe8','#9fc3d1');const a=u-c[2],b=u-c[3];
 man({k:'q',x:790,s:1.32,y:1450,dir:-1,mood:a>0?'happy':'flat',mouth:a>0?'talk':null,a1:[mix(12,55,sm(a)),mix(20,150,sm(a))],a2:[8,20],lean:2});
 bub('20 minutes.',325,690,{a:pop(a),tail:[565,830],size:70});bub("I'm coming back.",320,868,{a:pop(b),tail:null,size:56,fill:BLU,col:'#fff'});
 if(a>0)G(()=>{const s=pop(a-.2);X.translate(270,1210);X.scale(s,s);O(0,0,120,120,{fill:CREAM});const g=cl(a/2.6)*Math.PI*2/3;X.beginPath();X.moveTo(0,0);X.arc(0,0,96,-Math.PI/2,-Math.PI/2+g);X.fillStyle='#ffcb52';X.fill();LN([[0,0],[0,-80]],9);LN([[0,0],[Math.sin(g)*84,-Math.cos(g)*84]],9,COR);O(0,0,9,9,{fill:INK})})},
(u,d,c)=>{bg('#ffe0a0','#f3c676');G(()=>{const g=mix(0,1,sm(u,d));O(540,1010-g*170,150,150,{fill:'#ff9d5c'});for(let i=0;i<12;i++){const a=i/12*6.283+u*.15;LN([[540+Math.cos(a)*190,1010-g*170+Math.sin(a)*190],[540+Math.cos(a)*230,1010-g*170+Math.sin(a)*230]],10,'#ff9d5c')}});
 const n=mix(20,5,cl(u/(d-.7)));wall(540,n,2);const f=n%1,h=sm(u-(d-.9),.5),w=Math.sin(u*7)*14*(1-h);
 man({k:'c',x:265,mood:'happy',lean:6,a1:[mix(72+w,64,h),mix(105+w,76,h)],a2:[mix(62-w,70,h),mix(96,80,h)]});man({k:'q',x:815,dir:-1,mood:'happy',lean:6,a1:[mix(72-w,64,h),mix(105-w,76,h)],a2:[mix(62+w,70,h),mix(96,80,h)]});
 if(h>.4)heart(540,870,48*pop(u-(d-.7)),{fill:COR});
 [[70,0],[1010,1]].forEach(([x,k])=>{for(let i=0;i<Math.floor((20-n)/4);i++)R(x-54,1430-54*(i+1)+60,108,54,{fill:BR[i%4],w:8})})},
(u,d,c)=>{bg('#ffcb52','#f2b134');const a=u-c[1],b=u-c[2],e=u-(c[2]+1.5);
 const ca=a>0&&b<0;man({k:'c',x:290,y:1400-Math.max(0,Math.sin(cl(a/.4)*3.14))*40,mood:'happy',front:1,a1:[-14,ca?-150:-6],a2:[14,8]});
 man({k:'q',x:790,dir:-1,y:1400-Math.max(0,Math.sin(cl(b/.4)*3.14))*40,mood:'happy',front:1,a1:[-14,b>0&&e<0?-150:-6],a2:[14,8]});
 const tag=(s,x,f,p)=>p>0&&G(()=>{X.translate(x,1520);X.scale(p,p);X.rotate(-.03);X.font='800 62px Baloo';const w=X.measureText(s).width+70;R(-w/2,-52,w,104,{fill:f});txt(s,0,0,62,'#fff')});
 tag('CHASER',290,COR,pop(a));tag('QUIET ONE',790,BLU,pop(b))}
,(u,d,c)=>{bg('#e6d8f0','#c9b3db');const r=sm(u-c[2],.4);man({k:'c',x:250,y:1500,s:.94,mood:'worry',lk:[5,-9],tilt:-9});man({k:'q',x:830,y:1500,s:.94,dir:-1,mood:'worry',lk:[5,-9],tilt:-9});
 SECRET(pop(u-.05),null,Math.sin(u*2)*6-r*10);if(u>c[1])G(()=>{const p=pop(u-c[1]);X.translate(540,905);X.scale(p,p);txt('?',0,0,150,'#8d5bb5')})},
(u,d,c)=>{bg('#ffcb52','#f2b134');const n=sm(u-c[2],.5),a=pop(u-c[0]+.12),b=pop(u-c[1]);
 G(()=>{X.translate(0,(1-a)*500);man({k:'c',x:mix(290,385,n),mood:'happy',front:n<.5?1:0,a1:[-14,u<c[1]?-150+Math.sin(u*10)*14:-6],a2:[mix(14,20,n),mix(8,16,n)],lean:n*4})});
 if(b)G(()=>{X.translate(0,(1-b)*500);man({k:'q',x:mix(790,695,n),dir:-1,mood:'happy',front:n<.5?1:0,a1:[-14,u<c[2]?-150+Math.sin(u*10)*14:-6],a2:[mix(14,20,n),mix(8,16,n)],lean:n*4})});
 if(u>c[2])heart(540,690,(46+4*Math.sin(u*5))*pop(u-c[2]-.2),{fill:COR});
 TAG('MAYA',mix(290,350,n),COR,pop(u-c[0]));TAG('SAM',mix(790,730,n),BLU,pop(u-c[1]-.1))},
(u,d,c)=>{bg('#dfd3c3','#c4b29c',1500);LN([[540,535],[540,610]],8);P([[450,690],[490,610],[590,610],[630,690]],{fill:'#f2b134',smooth:false});G(()=>{X.globalAlpha=.3;X.fillStyle='#fff3c4';X.beginPath();X.moveTo(455,694);X.lineTo(625,694);X.lineTo(900,1180);X.lineTo(180,1180);X.fill()});
 man({k:'c',x:215,y:1500,s:1.15,mood:'worry',lean:u>c[3]?9:3,mouth:(u>c[1]&&u<c[2])||u>c[3]?'talk':null,a1:[34,80],a2:[30,84]});man({k:'q',x:865,y:1500,s:1.15,dir:-1,mood:'sad',lk:[2,9],tilt:8,a1:[26,80],a2:[22,84]});
 R(70,1200,940,54,{fill:'#a8683f'});R(130,1254,44,330,{fill:'#8e5533'});R(906,1254,44,330,{fill:'#8e5533'});
 [400,680].forEach(x=>{O(x,1190,92,20,{fill:CREAM,w:7});O(x,1172,50,24,{fill:'#e2925a',w:7});G(()=>{X.globalAlpha=cl(1-u*.35);LN([[x,1135],[x+10,1110],[x-8,1085]],6,CREAM)})});
 bub("What's wrong?",330,615,{a:pop(u-c[1])*(1-sm(u-c[3],.12)),tail:[285,760],size:58});bub('Nothing.',780,650,{a:pop(u-c[2]),tail:[820,780],size:58,fill:BLU,col:'#fff'});bub("What's wrong?",345,605,{a:pop(u-c[3]),tail:[285,760],size:62,fill:COR,col:'#fff'})},
(u,d,c)=>{const w=sm(u-c[4],.5);bg('#252c52','#1d2346',1560);if(w)G(()=>{X.globalAlpha=w*.75;X.fillStyle='#7a3550';X.fillRect(-300,-300,840,2600);X.fillStyle='#1f5580';X.fillRect(540,-300,900,2600)});
 R(410,560,260,190,{fill:'#39457c'});LN([[540,560],[540,750]],7);O(610,625,26,26,{fill:'#ffe9b0',w:5});
 P([[70,1100],[70,850],[110,800],[540,780],[970,800],[1010,850],[1010,1100]],{fill:'#8e5533'});
 [[285,-1],[795,1]].forEach(([x])=>P([[x-190,880],[x+190,880],[x+205,960],[x+190,1090],[x-190,1090],[x-205,960]],{fill:CREAM}));
 man({k:'c',x:270,y:1545,s:1.12,dir:-1,mood:'sad',lk:[0,-10],tilt:-6});man({k:'q',x:810,y:1545,s:1.12,mood:'flat',lk:[4,10],tilt:9});
 P([[50,1130],[50,1090],[300,1072],[540,1096],[780,1072],[1030,1090],[1030,1130],[1040,1560],[1040,1620],[40,1620],[40,1560]],{fill:'#5b6cb3'});P([[50,1160],[50,1090],[300,1072],[540,1096],[780,1072],[1030,1090],[1030,1160],[540,1170]],{fill:'#dfe4f7'});
 G(()=>{const g=X.createRadialGradient(880,1070,10,880,1070,230);g.addColorStop(0,'rgba(150,215,255,.3)');g.addColorStop(1,'rgba(150,215,255,0)');X.fillStyle=g;X.fillRect(640,830,480,480)});G(()=>{X.translate(885,1090);X.rotate(.18);R(-45,-75,90,150,{fill:INK,w:7});R(-33,-60,66,118,{fill:'#bfe6ff',w:4})});O(935,1130,24,24,{fill:LOOK.q.skin,w:7});
 if(u>c[3]){const h=sm(u-c[3],.5);LN([[540,1090],[522,1210],[556,1320],[524,1440],[545,1620]].map(p=>[p[0],mix(1090,p[1],h)]),14,INK,{smooth:false})}
 if(u>c[1]&&u<c[4])for(let i=0;i<3;i++){const p=((u-c[1])*.45+i*.33)%1;G(()=>{X.globalAlpha=(1-p)*.9;txt('...',250+i*26,800-p*120,70,CREAM)})}},
(u,d,c)=>{bg('#fbe6c9','#e0b98c');G(()=>{X.globalAlpha=.55;P([[700,1410],[965,1410],[620,1900],[180,1900]],{fill:'#fff4cf',stroke:null,smooth:false})});R(690,640,290,780,{fill:'#8e5533'});R(722,674,226,744,{fill:'#fff4cf'});P([[948,674],[1040,730],[1040,1500],[948,1418]],{fill:'#a8683f',smooth:false});O(1015,1090,11,11,{fill:'#ffd05c',w:5});
 man({k:'q',x:190,s:1.02,mood:u>c[2]?'worry':'sad',a1:[8,16],a2:[-4,8]});const t=u>c[2];man({k:'c',x:560,s:1.1,dir:t?-1:1,mood:'sad',lk:t?[2,4]:[3,6],a1:[8,14],a2:[-6,6]});
 const p=pop(u-c[1]);if(p)G(()=>{X.translate(800,1500);X.scale(p,p);BAG(0,0)})},
(u,d,c)=>{bg('#c7dfe8','#9fc3d1');const o=sm(u-c[2],.5),z=u>c[1];wall(500,8,2,1480);
 man({k:'c',x:215,y:1480,s:.96,mood:u>c[3]?'up':'sad',lk:[4,-3],a1:[8,14],a2:[-4,8]});man({k:'q',x:800,y:1480,s:.98,dir:-1,mood:'worry',lean:5*o,mouth:z?'talk':null,a1:[mix(12,58,o),mix(20,150,o)],a2:[mix(8,40,o),mix(16,60,o)],glow:sm(u-c[3],.5)});BAG(330,1560,.7);
 if(u>c[2]-.3)SECRET(pop(u-c[2]+.3),[u>c[2]?"I'm not against you,":'',u>c[3]?"I'm scared too.":''],0,[765,895],[u-c[2],u-c[3]])},
(u,d,c)=>{bg('#ffd5bd','#f3b394');const f=cl((u-c[1]-.25)/.28),y=mix(1330,1475,f*f),h=u-c[1]-.55;man({k:'c',x:470,s:1.35,y:1450,mood:h>0?'happy':'sad',lk:[3,h>0?0:8],a1:[mix(20,12,f),mix(14,22,f)],a2:[24,20]});BAG(700,y+(f>=1?0:Math.sin(u*3)*4),1.15);
 if(h>0){[[565,1495],[840,1495]].forEach(([x,yy],i)=>LN([[x,yy],[x+(i?55:-55),yy-22]],9));for(let i=0;i<3;i++){const p=(h*.6+i*.33)%1;G(()=>{X.globalAlpha=1-p;heart(760+i*80,900-p*150,24,{fill:COR,w:6})})}}},
(u,d,c)=>{bg('#ffe0a0','#f3c676');const t=sm(u-c[1],.5),m=u>c[2]?mix(1,.55,sm(u-c[2],1)):1;
 man({k:'c',x:mix(300,215,t),s:1.08,dir:1,mood:u<c[1]?'mad':'happy',a1:[mix(20,-20,t),mix(90,-10,t)],a2:[mix(15,38,t),mix(85,46,t)]});man({k:'q',x:mix(780,475,t),s:1.08,dir:t>.5?1:-1,mood:u<c[1]?'mad':'happy',a1:[mix(20,-38,t),mix(90,-46,t)],a2:[mix(15,62,t),mix(85,96,t)]});
 if(t>0)G(()=>{X.translate(mix(1300,850,t)+(1-m)*130,1190+(1-m)*130);X.scale(m,m);X.rotate(Math.sin(u*6)*.05);const C='#8d5bb5';[0,1].forEach(i=>{const a0=u*1.3+i*Math.PI,p=[];for(let j=0;j<=12;j++)p.push([Math.cos(a0+j/12*2.5)*165,Math.sin(a0+j/12*2.5)*165]);LN(p,54,INK);K--;LN(p,36,C);const a=a0+2.62;G(()=>{X.translate(Math.cos(a)*165,Math.sin(a)*165);X.rotate(a+1.57);P([[-46,-56],[48,0],[-46,56]],{fill:C,smooth:false})})});
  O(0,0,104,104,{fill:C});[-34,34].forEach((x,i)=>{O(x,-8,19,23,{fill:CREAM,w:5});O(x-7,-4,8,10,{fill:INK,stroke:null});LN([[x+(i?24:-24),-46],[x+(i?-16:16),-28]],9)});LN(m<.9?[[-26,48],[0,38],[26,48]]:[[-28,40],[-10,50],[8,38],[28,48]],8)});
 if(u>c[3])heart(345,730,42*pop(u-c[3]),{fill:COR})}
];
function BAG(x,y,s=1){G(()=>{X.translate(x,y);X.scale(s,s);LN([[-42,-150],[-38,-205],[38,-205],[42,-150]],22,INK);K--;LN([[-42,-150],[-38,-205],[38,-205],[42,-150]],9,'#8e5533');P([[-120,-150],[-120,-150],[120,-150],[120,-150],[128,0],[128,0],[-128,0],[-128,0]],{fill:'#4f8f7b'});R(-78,-150,24,150,{fill:'#f2b134',w:6});R(54,-150,24,150,{fill:'#f2b134',w:6})})}
function TAG(s,x,f,p){if(p>0)G(()=>{X.translate(x,1520);X.scale(p,p);X.rotate(-.03);X.font='800 62px Baloo';const w=X.measureText(s).width+70;R(-w/2,-52,w,104,{fill:f});txt(s,0,0,62,'#fff')})}
// the hidden sentence: teased as blacked-out bars in the hook, revealed in the same bubble later
function SECRET(a,lines,dy=0,tail=null,ages=[]){if(a<=0)return;G(()=>{X.translate(540,680+dy);X.scale(a,a);if(tail){P([[120,80],[tail[0]-540,tail[1]-680],[230,80]],{fill:CREAM,smooth:false})}P([[-400,-120],[-400,-120],[400,-120],[400,-120],[415,0],[400,120],[400,120],[-400,120],[-400,120],[-415,0]],{fill:CREAM});if(tail){X.fillStyle=CREAM;X.fillRect(124,60,102,50)}
 const B1=[[-330,-62,390],[84,-62,240],[-250,20,300],[74,20,190]];if(lines&&lines[0]&&!lines[1]){txt(lines[0],0,-44,72,BLU);B1.slice(2).forEach(b=>R(b[0],b[1]+4,b[2],50,{fill:INK,w:4,smooth:false}))}else if(lines&&lines[1]){txt(lines[0],0,-44,72,BLU);const p=pop(ages[1]);G(()=>{X.translate(0,48);X.scale(p,p);txt(lines[1],0,0,80,COR)})}else B1.forEach(b=>R(b[0],b[1],b[2],50,{fill:INK,w:4,smooth:false}))})}

const DARK=[8,9,18];
const DISP={'Are we okay?':'“Are we okay?”','Talk to me.':'“Talk to me.”',"I'm fine.":"“I'm fine.”",'I just need space.':'“I just need space.”',"She asks what's wrong.":"She asks what's wrong.",'He says, nothing.':'He says: “Nothing.”',"I'm not against you.":"“I'm not against you,","I'm scared too.":"I'm scared too.”",'Say, I miss you.':'Say: “I miss you.”','Not, you never talk.':'Not: “You never talk.”','Say, I need twenty minutes,':'Say: “I need twenty minutes,',"and I'm coming back.":"and I'm coming back.”"};
const TINT={0:[INK,COR,BLU,INK],2:[COR,COR,COR,COR],3:[BLU,BLU,BLU,BLU],4:[COR,COR],5:[BLU,BLU],6:[COR,COR],7:[BLU,BLU,BLU],9:[COR,COR,BLU,BLU],11:[COR,COR,COR,COR],12:[BLU,BLU,BLU,BLU],14:[INK,COR,BLU],16:[COR,BLU,INK,INK],17:[INK,COR,BLU,COR],18:[INK,COR,BLU,INK,INK],19:[COR,COR,INK,INK],20:[BLU,BLU,BLU,BLU],21:[COR,COR]};
function cap(si,s,t){let k=0;s.cards.forEach((c,i)=>{if(t>=c[0][1]-.06)k=i});const c=s.cards[k],raw=c.map(w=>w[0]).join(' '),ws=(DISP[raw]||raw).split(' '),dark=DARK.includes(si),tint=(TINT[si]||[])[k]||INK;
 // end card: swap caption for the comment prompt once the question is asked
 if(si==14&&t>c[c.length-1][2]+.35&&k==2){const p=pop(t-c[c.length-1][2]-.35);G(()=>{X.translate(540,345);X.scale(p,p);txt('Comment yours',0,-48,100,INK);txt('chaser or quiet?',0,52,76,INK)});return}
 const size=98;X.font=`800 ${size}px Baloo`;const sp=X.measureText(' ').width+6,m=ws.map(w=>X.measureText(w).width),tot=m.reduce((a,b)=>a+b+sp,-sp);
 let lines=[[]];if(tot<=900)lines=[ws.map((_,i)=>i)];else{let best=1e9;for(let i=1;i<ws.length;i++){const l=m.slice(0,i).reduce((a,b)=>a+b+sp,-sp),r=tot-l-sp;if(Math.max(l,r)<best){best=Math.max(l,r);lines=[ws.map((_,j)=>j).slice(0,i),ws.map((_,j)=>j).slice(i)]}}}
 const y0=345-(lines.length-1)*56;let act=0;c.forEach((w,i)=>{if(t>=w[1]-.03)act=i});const talking=t<c[c.length-1][2]+.05;
 lines.forEach((ln,li)=>{let x=540-ln.reduce((a,i)=>a+m[i]+sp,-sp)/2;ln.forEach(i=>{const y=y0+li*114;const on=i==act&&talking;if(on){X.fillStyle=dark&&tint==INK?'#ffcb52':tint;rr(x-15,y-55,m[i]+30,108,24);X.fill()}
  X.globalAlpha=i>act?.42:1;txt(ws[i],x,y,size,on?(dark&&tint==INK?INK:'#fff'):(dark?CREAM:INK),'left');X.globalAlpha=1;x+=m[i]+sp})})}
function frame(t){T=t;B=Math.floor(t*6);K=0;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;let i=TM.scenes.findIndex(s=>t<s.end);if(i<0)i=TM.scenes.length-1;const s=TM.scenes[i],n=(s.id||i+1)-1,u=t-s.start,d=s.end-s.start,c=s.cards.map(k=>k[0][1]-s.start);
 G(()=>{const z=1+.045*(u/d)+(i?.05*(1-sm(u,.22)):0);X.translate(540,1050);X.scale(z,z);X.translate(-540,-1050);SC[n](u,d,c)});
 cap(n,s,t);G(()=>{X.globalAlpha=.55;txt('@psychology.tube',540,506,32,DARK.includes(n)?CREAM:INK,'center',700)})}
