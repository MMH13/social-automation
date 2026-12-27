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
const LOOK={c:{top:COR,skin:'#b9774f',hair:'#43213d',leg:'#33406b'},q:{top:BLU,skin:'#f2c9a6',hair:'#2a2e47',leg:'#5d5875'},b:{top:'#3f9c7a',skin:'#8f5d3f',hair:'#2a1d22',leg:'#3a4468'},a:{top:'#6d5a4c',skin:'#8f5d3f',hair:'#3a3136',leg:'#4f4138'},l:{top:'#8d5bb5',skin:'#f3cba8',hair:'#b9502f',leg:'#46507a'}};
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
   if(k=='c'){O(-34,-118,46,42,{fill:L.hair});O(-12,-14,104,104,{fill:L.hair})}else if(k=='l'){P([[-104,-20],[-84,-96],[-8,-122],[70,-96],[92,-20],[92,70],[84,150],[30,160],[-60,166],[-116,150],[-116,60]],{fill:L.hair})}
   else if(k=='b')[[-92,20,30],[-100,-30,34],[-78,-78,38],[-34,-106,40],[16,-114,40],[62,-92,36],[88,-50,30]].forEach(c=>O(c[0],c[1],c[2],c[2],{fill:L.hair,w:8}));else O(-14,-16,103,100,{fill:L.hair});
   LN([[0,70],[0,95]],40,sk,{j:0});
   P([[f-86,-40],[f-50,-78],[f+10,-84],[f+58,-62],[f+76,-10],[f+70,44],[f+34,80],[f-16,86],[f-66,60],[f-88,8]],{fill:sk});
   if(k=='c'){P([[-98,-10],[-94,-66],[-46,-108],[20,-110],[72,-78],[92,-30],[58,-46],[18,-68],[-26,-58],[-58,-26],[-74,14]],{fill:L.hair,w:7})}
   else if(k=='b'){P([[-92,16],[-88,-50],[-40,-92],[20,-98],[70,-76],[88,-34],[64,-50],[20,-62],[-30,-54],[-62,-24],[-72,20]],{fill:L.hair,w:0,stroke:null});[[-62,-52,27],[-22,-76,28],[24,-82,28],[62,-62,24]].forEach(c=>O(c[0],c[1],c[2],c[2],{fill:L.hair,stroke:null,j:1}))}
   else if(k=='l'){P([[-104,30],[-100,-54],[-48,-112],[26,-116],[78,-84],[98,-24],[96,40],[78,-6],[46,-52],[4,-74],[-20,-40],[-60,-16],[-78,40]],{fill:L.hair,w:7})}
   else{P([[-104,8],[-106,-62],[-58,-114],[14,-122],[76,-96],[102,-40],[84,-18],[62,-46],[44,-22],[20,-50],[-6,-24],[-34,-48],[-58,-14],[-76,24]],{fill:L.hair,w:7})}
   if(k=='c')O(-70,34,9,9,{fill:'#ffd05c',w:5,j:1});
   const bl=(T+(k=="c"?.9:2.2))%3.1<.12?.12:1,ex=[f-26,f+32],lx=lk[0],ly=lk[1];
   ex.forEach((e,i)=>{O(e+lx,8+ly,8.5,12.5*bl,{fill:INK,stroke:null,j:.4});
    const d=i?1:-1;const t={sad:[-17,-25],mad:[-20,-10],worry:[-19,-31],flat:[-22,-22],happy:[-26,-33],up:[-36,-34]}[mood]||[-22,-22];LN([[e+d*17+lx*.4,t[0]+ly*.4],[e+lx*.4,(t[0]+t[1])/2-3+ly*.4],[e-d*13+lx*.4,t[1]+ly*.4]],7,INK,{j:.6})});
   if(k=='b'&&!o.noglass){ex.forEach(e=>O(e+lx*.3,8,25,25,{w:6,j:.5}));LN([[ex[0]+25,6],[ex[1]-25,6]],6,INK,{j:.3})}
   if(o.tears)ex.forEach((e,i)=>{for(let q=0;q<2;q++){const p=(T*.7+q*.5+i*.23)%1;G(()=>{X.globalAlpha*=o.tears*(1-p*.6);const y=26+p*78;P([[e,y-15],[e+10,y+4],[e,y+13],[e-10,y+4]],{fill:'#8fd3f5',w:4,j:.5})})}});
   if(o.hat){P([[f-46,-92],[f+4,-212],[f+52,-90]],{fill:'#ffd05c',smooth:false,w:8});LN([[f-24,-134],[f+36,-122]],9,COR);O(f+4,-214,15,15,{fill:COR,w:6})}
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

const mk=(k)=>(o)=>man({k,...o});const ben=mk('b'),lily=mk('l');
// Ben's backpack: n = how full it is (0..6). x,y = his feet
function pack(x,y,s,dir,n,o={}){const h=150+n*24,w=104+n*20;G(()=>{X.translate(x-dir*(o.free?0:(62+w*.42)*s),o.free?y:y-228*s);X.scale(s*dir,s);
 const st=[[-30,-6,40],[26,-14,44],[-4,-44,42],[-46,-50,34],[42,-60,38],[2,-92,40]];for(let i=Math.min(6,Math.floor(n))-1;i>=0;i--)O(st[i][0]*w/140,-h+st[i][1]*.8,st[i][2],st[i][2]*.82,{fill:['#8e93ad','#7b809c','#a0a4ba'][i%3],w:8});
 P([[-w/2,-h],[-w/2,-h],[w/2,-h],[w/2,-h],[w/2+14,-h*.4],[w/2+6,0],[w/2+6,0],[-w/2-6,0],[-w/2-6,0],[-w/2-14,-h*.4]],{fill:'#d9713f'});R(-w*.34,-h*.46,w*.68,h*.36,{fill:'#ee8f57',w:7});LN([[-w*.2,-h*.3],[w*.2,-h*.3]],6)})}
function stone(s,x,y,a=1,r=0){if(a>0)G(()=>{X.translate(x,y);X.scale(a,a);X.rotate(r);X.font='800 50px Baloo';const w=X.measureText(s).width/2+48;P([[-w,10],[-w*.8,-46],[-w*.1,-62],[w*.7,-50],[w,0],[w*.82,46],[0,58],[-w*.75,50]],{fill:'#8e93ad'});txt(s,0,0,50,'#fff')})}
function cake(x,y,s=1){G(()=>{X.translate(x,y);X.scale(s,s);P([[-72,0],[-72,0],[-72,-62],[-72,-62],[72,-62],[72,-62],[72,0],[72,0]],{fill:'#fbe3ef'});P([[-76,-60],[-40,-84],[0,-74],[40,-84],[76,-60],[60,-36],[34,-48],[4,-30],[-26,-46],[-56,-34]],{fill:'#f08fa8',w:7});R(-7,-128,14,50,{fill:CREAM,w:6});const g=X.createRadialGradient(0,-150,4,0,-150,90);g.addColorStop(0,'rgba(255,214,120,.8)');g.addColorStop(1,'rgba(255,214,120,0)');X.fillStyle=g;X.fillRect(-100,-250,200,200);P([[0,-176+4*Math.sin(T*9)],[15,-148],[0,-132],[-15,-148]],{fill:'#ffb648',w:5,j:1})})}
function phone(x,y,r,f){G(()=>{X.translate(x,y);X.rotate(r);P([[-265,-500],[-265,-500],[265,-500],[265,-500],[265,520],[265,520],[-265,520],[-265,520]],{fill:INK});R(-232,-440,464,900,{fill:'#fffdf7',w:5});R(-232,-440,464,92,{fill:'#dcefe7',w:5});f()})}
function msg(s,x,y,w,f,a,col=INK,size=44,h=92){if(a>0)G(()=>{X.translate(x,y);X.scale(a,a);rr(-w/2,-h/2,w,h,34);X.fillStyle=f;X.fill();X.lineWidth=6;X.strokeStyle=INK;X.stroke();const L=s.split('\n');L.forEach((l,i)=>txt(l,0,(i-(L.length-1)/2)*size*1.1,size,col))})}
function rain(n,a=.5){for(let i=0;i<n;i++){const x=(i*173)%1180-40,y=(T*900+i*311)%1500+520;G(()=>{X.globalAlpha=a;LN([[x,y],[x-10,y+48]],6,'#9fc4ea',{j:.5})})}}
function night(){bg('#252c52','#3c4580',1480);for(let i=0;i<26;i++)G(()=>{X.globalAlpha=.35+.5*Math.abs(Math.sin(T*1.3+i));X.fillStyle='#ffe9b0';X.beginPath();X.arc((i*317)%1080,540+(i*191)%420,3+i%3,0,7);X.fill()})}
function couch(y=1500){P([[90,y-330],[90,y-330],[140,y-400],[940,y-400],[990,y-330],[990,y-330],[990,y],[990,y],[90,y],[90,y]],{fill:'#5b8fb0'});R(150,y-150,390,110,{fill:'#7aa9c6',w:7});R(540,y-150,390,110,{fill:'#7aa9c6',w:7});P([[50,y-240],[150,y-250],[160,y-20],[160,y+10],[50,y+10],[50,y+10]],{fill:'#4d7d9c'});P([[930,y-250],[1030,y-240],[1030,y+10],[1030,y+10],[920,y+10],[920,y-20]],{fill:'#4d7d9c'})}
function door(x,open,o={}){R(x-150,640,300,800,{fill:'#7a4a2e'});if(open>0){R(x-122,672,244,768,{fill:'#fff1c2'});G(()=>{X.globalAlpha=.5*open;P([[x-122,1440],[x+122,1440],[x+20,1900],[x-520,1900]],{fill:'#fff1c2',stroke:null,smooth:false})})}
 const w=mix(244,60,open),k=open*60;P([[x+122-w,672+k*.5*1],[x+122,672],[x+122,1440],[x+122-w,1440+k]],{fill:'#c0693f',smooth:false});if(open<.5)O(x-84,1070,13,13,{fill:'#ffd05c',w:6})}
function SECRET(a,k,o={}){if(a<=0)return;G(()=>{X.translate(540,690+(o.dy||0));X.scale(a,a);if(o.tail)P([[-60,110],[o.tail[0]-540,o.tail[1]-690],[60,110]],{fill:CREAM,smooth:false});P([[-390,-135],[-390,-135],[390,-135],[390,-135],[405,0],[390,135],[390,135],[-390,135],[-390,135],[-405,0]],{fill:CREAM});if(o.tail){X.fillStyle=CREAM;X.fillRect(-54,80,108,46)}
 const W_=[["What's",-160,-52,230],['been',150,-52,170],['heavy',-178,58,230],['lately?',152,58,260]];W_.forEach((w,i)=>{const p=k?pop(k[i]):0;if(p>0)G(()=>{X.translate(w[1],w[2]);X.scale(p,p);txt(w[0],0,0,104,i==2?COR:INK)});else R(w[1]-w[3]/2,w[2]-32,w[3],64,{fill:INK,w:4,smooth:false})})})}
function TAG(s,x,f,p){if(p>0)G(()=>{X.translate(x,1520);X.scale(p,p);X.rotate(-.03);X.font='800 62px Baloo';const w=X.measureText(s).width+70;R(-w/2,-52,w,104,{fill:f});txt(s,0,0,62,'#fff')})}
// scenes.js must define SC, DARK, DISP, TINT, END
function cap(si,s,t){let k=0;s.cards.forEach((c,i)=>{if(t>=c[0][1]-.06)k=i});const c=s.cards[k],raw=c.map(w=>w[0]).join(' '),ws=(DISP[raw]||raw).split(' '),dark=k>=(DARK[si]??99),tint=(TINT[si]||[])[k]||INK;
 if(END&&si==END.scene&&k==END.card&&t>c[c.length-1][2]+.35){const p=pop(t-c[c.length-1][2]-.35);G(()=>{X.translate(540,345);X.scale(p,p);txt(END.a,0,-48,100,INK);txt(END.b,0,52,70,INK)});return}
 const size=98;X.font=`800 ${size}px Baloo`;const sp=X.measureText(' ').width+6,m=ws.map(w=>X.measureText(w).width),tot=m.reduce((a,b)=>a+b+sp,-sp);
 let lines=[[]];if(tot<=900)lines=[ws.map((_,i)=>i)];else{let best=1e9;for(let i=1;i<ws.length;i++){const l=m.slice(0,i).reduce((a,b)=>a+b+sp,-sp),r=tot-l-sp;if(Math.max(l,r)<best){best=Math.max(l,r);lines=[ws.map((_,j)=>j).slice(0,i),ws.map((_,j)=>j).slice(i)]}}}
 const y0=345-(lines.length-1)*56;let act=0;c.forEach((w,i)=>{if(t>=w[1]-.03)act=i});const talking=t<c[c.length-1][2]+.05;
 lines.forEach((ln,li)=>{let x=540-ln.reduce((a,i)=>a+m[i]+sp,-sp)/2;ln.forEach(i=>{const y=y0+li*114;const on=i==act&&talking;if(on){X.fillStyle=dark&&tint==INK?'#ffcb52':tint;rr(x-15,y-55,m[i]+30,108,24);X.fill()}
  X.globalAlpha=i>act?.42:1;txt(ws[i],x,y,size,on?(dark&&tint==INK?INK:'#fff'):(dark?CREAM:INK),'left');X.globalAlpha=1;x+=m[i]+sp})})}
function frame(t){T=t;B=Math.floor(t*6);K=0;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;let i=TM.scenes.findIndex(s=>t<s.end);if(i<0)i=TM.scenes.length-1;const s=TM.scenes[i],n=(s.id||i+1)-1,u=t-s.start,d=s.end-s.start,c=s.cards.map(k=>k[0][1]-s.start);
 G(()=>{const z=1+.045*(u/d)+(i?.05*(1-sm(u,.22)):0);X.translate(540,1050);X.scale(z,z);X.translate(-540,-1050);SC[n](u,d,c)});
 cap(n,s,t);G(()=>{X.globalAlpha=.55;txt('@psychology.tube',540,506,32,u>=(c[DARK[n]??99]??1e9)-.06?CREAM:INK,'center',700)})}
