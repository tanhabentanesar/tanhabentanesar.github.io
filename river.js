// The river journey: a home, the bank that goes, the boat, the city. The page's own scrolling moves the story, forwards and back.
{
const box=document.getElementById('rj'),cv=document.getElementById('rc'),g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const caps=[...box.querySelectorAll('.rt')],pics=[...box.querySelectorAll('.rp')],fin=box.querySelector('.rf2'),hint=box.querySelector('.rh');
const INK='#080c19',RIM='#a8574c',WALL='#1b2440',WALL2='#27325a',GLOW='#f2b566',LAV='#bccbf2';
let W=0,H=0,s=1,gy=0,wy=0,p=0,want=0,on=false,raf=0,last=0,small=false;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ramp=(x,a,b)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t,J=(i,k)=>Math.sin(i*7.3+k*2.1)*.6+Math.sin(i*3.1+k*5.7)*.4;
const hex=(a,b,t)=>'rgb('+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t))).join()+')';
const poly=(a,f)=>{g.beginPath();a.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=f;g.fill()};
const box2=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
const line=(a,c,w)=>{g.beginPath();a.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.strokeStyle=c;g.lineWidth=w;g.stroke()};
const at=(x,y,a,k,f)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);f();g.restore()};
// things on the land, drawn from their own foot
const tree=(h,r)=>()=>{g.beginPath();g.moveTo(-7,4);g.quadraticCurveTo(-2,-h*.5,-9,-h);g.lineTo(5,-h);g.quadraticCurveTo(2,-h*.5,9,4);g.fillStyle='#120d14';g.fill();[[-.62,.05,.62],[.6,.1,.6],[0,-.45,.78],[-.2,.25,.55],[.35,-.2,.6]].forEach(([a,b,c])=>{g.beginPath();g.arc(a*r,-h+b*r-r*.3,c*r,0,7);g.fillStyle='#14201f';g.fill()});g.beginPath();g.arc(-.62*r,-h-r*.25,.6*r,3.3,4.9);g.strokeStyle=RIM;g.lineWidth=2.4;g.stroke();g.beginPath();g.arc(0,-h-r*.75,.76*r,3.4,5);g.stroke()};
const palm=h=>()=>{g.beginPath();g.moveTo(-4,4);g.quadraticCurveTo(10,-h*.5,2,-h);g.lineTo(7,-h);g.quadraticCurveTo(18,-h*.5,6,4);g.fillStyle='#120d14';g.fill();for(let i=0;i<7;i++){const a=-2.95+i*.46;g.beginPath();g.moveTo(4,-h);g.quadraticCurveTo(4+Math.cos(a)*44,-h+Math.sin(a)*48,4+Math.cos(a)*76,-h+Math.sin(a)*34+30);g.quadraticCurveTo(4+Math.cos(a)*36,-h+Math.sin(a)*32+6,4,-h);g.fillStyle='#14201f';g.fill()}};
const house=lit=>()=>{box2(-96,-6,204,12,'#3b2b26');box2(-84,-66,96,62,WALL);box2(12,-56,84,52,WALL2);poly([[-100,-62],[-36,-116],[28,-62]],'#3a1f27');poly([[-36,-116],[60,-104],[112,-52],[28,-62]],'#2c1a21');line([[-100,-62],[-36,-116],[60,-104]],RIM,2.6);box2(-46,-46,24,42,INK);g.fillStyle=lit>.02?`rgba(242,181,102,${lit})`:'#0d1226';g.fillRect(-74,-46,17,20);g.fillRect(-12,-46,15,18);g.fillRect(36,-40,18,18);g.fillRect(66,-40,16,18);if(lit>.1){const r=g.createRadialGradient(-20,-30,4,-20,-30,170);r.addColorStop(0,`rgba(242,181,102,${.2*lit})`);r.addColorStop(1,'rgba(242,181,102,0)');g.fillStyle=r;g.fillRect(-200,-200,370,200)}};
const kitchen=()=>{box2(-30,-34,60,36,WALL2);poly([[-40,-30],[0,-62],[40,-30]],'#3a1f27');line([[-40,-30],[0,-62]],RIM,2.2);box2(-8,-24,16,26,INK)};
const cloth=()=>{line([[-62,2],[-62,-58]],'#8a765f',3.4);line([[62,2],[62,-58]],'#8a765f',3.4);g.beginPath();g.moveTo(-62,-54);g.quadraticCurveTo(0,-42,62,-54);g.strokeStyle='#8a765f';g.lineWidth=1.4;g.stroke();[[-44,-51,22,36,'#7b0f22'],[-14,-47,18,26,'#bccbf2'],[12,-48,26,40,'#4f5f96']].forEach(c=>box2(...c))};
const kid=(c,h=30)=>{g.beginPath();g.arc(0,-h-5,6,0,7);g.fillStyle='#0d0a12';g.fill();poly([[-5,-h],[5,-h],[9,-6],[-9,-6]],c);line([[-3,-6],[-4,2]],'#0d0a12',3);line([[3,-6],[4,2]],'#0d0a12',3)};
const boat=t=>{const L=calm?0:Math.sin(t*.0014)*.02;g.rotate(L);
 g.beginPath();g.moveTo(-150,-26);g.quadraticCurveTo(-110,16,-40,18);g.lineTo(60,18);g.quadraticCurveTo(120,14,168,-34);g.quadraticCurveTo(110,-6,50,-6);g.lineTo(-60,-6);g.quadraticCurveTo(-110,-8,-150,-26);g.fillStyle='#150c12';g.fill();g.strokeStyle=RIM;g.lineWidth=2.4;g.beginPath();g.moveTo(-150,-26);g.quadraticCurveTo(-110,-8,-60,-6);g.lineTo(50,-6);g.quadraticCurveTo(110,-6,168,-34);g.stroke();
 g.beginPath();g.moveTo(-62,-6);g.lineTo(-58,-34);g.quadraticCurveTo(-22,-66,16,-34);g.lineTo(20,-6);g.fillStyle='#3a1f27';g.fill();for(let i=0;i<4;i++){g.beginPath();g.moveTo(-46+i*17,-6);g.lineTo(-44+i*16,-46+Math.abs(i-1.5)*5);g.strokeStyle='#5a3138';g.lineWidth=2;g.stroke()}
 box2(-104,-24,30,18,'#4a2a1e');line([[-104,-16],[-74,-16]],'#7a4b38',2);
 const seat=(x,c,h)=>{g.save();g.translate(x,-6);g.beginPath();g.arc(0,-h-4,6.4,0,7);g.fillStyle='#0b0810';g.fill();poly([[-6,-h],[6,-h],[12,1],[-12,1]],c);g.restore()};seat(38,'#7b0f22',24);seat(62,'#4f5f96',19);seat(82,'#2b3c5e',15);
 g.save();g.translate(-122,-16);g.beginPath();g.arc(2,-42,6.4,0,7);g.fillStyle='#0b0810';g.fill();poly([[-5,-37],[8,-37],[9,0],[-6,0]],'#23304f');line([[4,-28],[-30,34]],'#8a765f',3.2);g.restore();
 line([[104,-14],[104,-52]],'#8a765f',2.4);const r=g.createRadialGradient(104,-46,1,104,-46,70);r.addColorStop(0,'rgba(255,214,150,.95)');r.addColorStop(.12,'rgba(242,181,102,.5)');r.addColorStop(1,'rgba(242,181,102,0)');g.fillStyle=r;g.fillRect(30,-120,150,150)};
const things=()=>small?[[.36,0,tree(118,44)],[.52,0,()=>kid('#7b0f22',30)],[.72,1,null],[.93,0,palm(150)]]:[[.39,0,tree(112,46)],[.47,0,cloth],[.54,0,()=>kid('#7b0f22',30)],[.565,0,()=>kid('#4f5f96',22)],[.69,1,null],[.79,0,kitchen],[.87,0,palm(170)],[.95,0,tree(120,46)]];
const water=(y,t,k)=>{const f=(yy,a,q,c)=>{g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=20)g.lineTo(x,yy+Math.sin(x*.012+t*.0007+q)*a+Math.sin(x*.031-t*.001)*a*.5);g.lineTo(W+20,H);g.closePath();g.fillStyle=c;g.fill()};
 const u=g.createLinearGradient(0,y,0,H);u.addColorStop(0,hex('#3a2c4c','#1b2850',k));u.addColorStop(1,'#050913');f(y,4,0,u);
 for(let i=0;i<9;i++){const yy=y+14+i*i*(H-y)/90,w=(40+i*22)*s,x=((i*271+t*.006*(1+i*.2)+p*W*1.5)%(W+300))-150;g.fillStyle=`rgba(188,203,242,${.05+.012*i})`;g.beginPath();g.ellipse(x,yy,w,1.2+i*.3,0,0,7);g.fill()}};
// the land breaks in pieces: piece i leaves when the river has come that far
const N=9;
const draw=t=>{if(!W)return;const e=ramp(p,.15,.43)*1.02,b=ramp(p,.4,.72),c=ramp(p,.6,.84),n=ramp(p,.3,.7),x0=W*(small?.16:.3),x1=W*1.12,bw=(x1-x0)/N,q=e*N;
 const sky=g.createLinearGradient(0,0,0,wy);sky.addColorStop(0,hex('#0b1128','#04070f',n));sky.addColorStop(.55,hex('#2a1735','#0c1430',n));sky.addColorStop(1,hex('#8e3b37','#1c2347',n));g.fillStyle=sky;g.fillRect(0,0,W,H);
 for(let i=0;i<26;i++){g.fillStyle=`rgba(188,203,242,${(.1+.35*n)*(.5+.5*J(i,3)**2)})`;g.beginPath();g.arc((i*197.3)%W,(i*83.7)%(wy*.6),.7+(i%3)*.4,0,7);g.fill()}
 const sy=mix(wy-46*s,wy+90*s,ramp(p,0,.38)),sx=W*(small?.2:.16),sr=170*s,sg=g.createRadialGradient(sx,sy,2,sx,sy,sr);sg.addColorStop(0,`rgba(255,207,143,${1-n})`);sg.addColorStop(.2,`rgba(233,143,92,${.7*(1-n)})`);sg.addColorStop(1,'rgba(142,59,55,0)');g.fillStyle=sg;g.fillRect(sx-sr,sy-sr,sr*2,sr*2);
 if(n>.2){const mx=W*(small?.86:.92),my=mix(H*.55,H*(small?.31:.2),ramp(p,.36,.7)),mr=20*s+6;g.globalAlpha=cl((n-.2)*1.6);const m=g.createRadialGradient(mx,my,mr*.5,mx,my,mr*5);m.addColorStop(0,'rgba(217,225,250,.25)');m.addColorStop(1,'rgba(217,225,250,0)');g.fillStyle=m;g.fillRect(mx-mr*5,my-mr*5,mr*10,mr*10);g.fillStyle='#dfe6fb';g.beginPath();g.arc(mx,my,mr,0,7);g.fill();g.globalAlpha=1}
 // far bank moves past as the boat travels
 for(let k=0;k<2;k++){const o=b*W*(k?.95:.5);g.beginPath();g.moveTo(0,wy+6);for(let x=0;x<=W+16;x+=16){const a=(x+o)*.008/(s*.7+.3)+k*9;g.lineTo(x,wy-(k?7:16)*s-Math.max(0,Math.sin(a)*13+Math.sin(a*2.7)*8+Math.sin(a*6.1)*4)*s)}g.lineTo(W+16,wy+6);g.closePath();g.fillStyle=k?hex('#160e1d','#0a1026',n):hex('#3b1c30','#121b3d',n);g.fill()}
 // the city
 if(c>.001){const ox=W*(1-c)*1.05,row=(n0,y,h0,w0,col,seed,op)=>{let x=W*(small?.02:.3)+ox-(seed*9);for(let i=0;i<n0&&x<W+60;i++){const w=(w0+J(i,seed)*w0*.35)*s,h=(h0+J(i,seed+2)*h0*.5)*s;box2(x,y-h,w-3*s,h+12,col);if(i%3===0)box2(x+w*.3,y-h-9*s,w*.25,9*s,col);for(let a=0;a<4;a++)for(let r=0;r<h/(17*s)-1;r++)if(J(i*5+a*3+seed,r)>.18)box2(x+(6+a*(w/s-16)/3.6)*s,y-h+(9+r*17)*s,5*s,7*s,`rgba(242,181,102,${op})`);x+=w}};
  row(30,wy,240,62,'#0f1836',1,.34);row(30,wy,150,70,'#151f45',4,.55);
  let x=W*(small?.1:.4)+ox*1.12;for(let i=0;x<W+80;i++){const w=(92+J(i,8)*24)*s,h=(44+J(i,6)*10)*s,y=wy+8*s;for(let k=0;k<4;k++)line([[x+w*(.08+k*.27),y-2],[x+w*(.08+k*.27),y+30*s]],'#0c0910',3*s);box2(x,y-h,w-4*s,h,i%2?'#33202a':'#27304f');for(let k=1;k<9;k++)line([[x+k*w/9,y-h],[x+k*w/9,y]],'#0000002e',1);poly([[x-7*s,y-h+3*s],[x+w*.2,y-h-13*s],[x+w+4*s,y-h-5*s],[x+w+3*s,y-h+5*s]],'#5a3138');line([[x-7*s,y-h+3*s],[x+w*.2,y-h-13*s],[x+w+4*s,y-h-5*s]],RIM,1.8*s);if(i%2)box2(x+w*.3,y-h*.66,12*s,12*s,GLOW);else box2(x+w*.55,y-h*.72,14*s,h*.72,'#0c0910');x+=w}
  line([[W*(small?.1:.4)+ox,wy-62*s],[W+20,wy-74*s]],'#0c0910',1.4)}
 water(wy,t,n);
 // land
 if(q<N+1){const col=g.createLinearGradient(0,gy,0,H);col.addColorStop(0,'#5a3528');col.addColorStop(.45,'#38211b');col.addColorStop(1,'#170d10');
  const piece=(i,dx,dy,a)=>{const x=x0+i*bw,w=bw+1;g.save();g.translate(x+w/2+dx,gy+60*s+dy);g.rotate(a);g.translate(-x-w/2,-gy-60*s);const L=k=>x+(i||k?J(i,k)*9*s:0),R=k=>x+w+J(i+1,k)*9*s,a1=[];for(let k=0;k<=6;k++)a1.push([L(k),gy+(H-gy)*k/6]);for(let k=6;k>=0;k--)a1.push([R(k),gy+(H-gy)*k/6]);poly(a1,col);poly([[L(0)-2,gy-4*s],[R(0),gy-4*s],[R(0),gy+9*s],[x+w*.6,gy+14*s],[x+w*.3,gy+8*s],[L(0)-2,gy+12*s]],'#26301f');line([[x+8,gy+(H-gy)*.2+J(i,1)*5],[x+w*.5,gy+(H-gy)*.22],[x+w-8,gy+(H-gy)*.19]],'#7a4b3866',2);g.restore()};
  for(let i=0;i<N;i++){const f=q-i;if(f<=0)piece(i,0,0,0);else if(f<1.5){g.globalAlpha=cl(1.6-f*1.1);piece(i,-f*26*s,f*f*200*s,-f*.16);g.globalAlpha=1}}
  things().forEach(([fx,h,f])=>{const x=W*fx,i=(x-x0)/bw,a=cl((q-i+.25)/1.7),lit=cl(1-a*3)*(.75+.25*n);if(a>=1)return;g.globalAlpha=cl(3-a*3);at(x-a*46*s,gy-3*s+a*a*250*s,-a*(h?.42:1.05),s*(small?.92:1.12),h?house(lit):f);g.globalAlpha=1});
  water(wy+34*s,t+900,n);
  if(q>.05&&q<N)for(let i=0;i<9;i++){const f=(q*2.2+i*.37)%1,x=x0+q*bw-20*s+J(i,2)*46*s;g.fillStyle=`rgba(201,211,238,${.7*(1-f)})`;g.beginPath();g.arc(x+J(i,5)*40*f*s,wy+30*s-Math.sin(f*3.1)*46*s,(1.4+i%3)*s,0,7);g.fill()}}
 // the boat
 if(b>.001){const bx=mix(-190*s,W*(small?.42:.33),ramp(p,.4,.55))-ramp(p,.7,.86)*W*(small?.12:.06),by=wy+(small?84:62)*s+(calm?0:Math.sin(t*.0011)*3);g.globalAlpha=cl(b*8);at(bx,by,0,s*(small?1:1.2),()=>boat(t));g.globalAlpha=.07;g.fillStyle=GLOW;g.beginPath();g.ellipse(bx+120*s,by+46*s,16*s,44*s,0,0,7);g.fill();g.globalAlpha=1}
 // the way travelled
 const ro=ramp(p,.47,.52)*(1-ramp(p,.7,.75));if(ro>.01){g.globalAlpha=ro;const X=small?W*.12:W*.5,Y=small?H*.5:H*.4,L=small?W*.7:W*.31,A=(small?16:34)*s,pt=k=>[X+L*k,Y+Math.sin(k*9)*A*(1-k*.4)-k*A*1.5],k1=ramp(p,.49,.69),a=[],d=[];for(let k=0;k<=1.001;k+=.02){d.push(pt(k));if(k<=k1)a.push(pt(k))}g.lineCap='round';g.lineJoin='round';line(d,'rgba(188,203,242,.2)',9);line(d,'rgba(188,203,242,.35)',1.5);if(a.length>1)line(a,LAV,3);const q1=pt(k1);[pt(0),pt(1)].forEach((o,i)=>{g.beginPath();g.arc(o[0],o[1],6,0,7);g.fillStyle=i?'#fff':RIM;g.fill()});g.beginPath();g.arc(q1[0],q1[1],8,0,7);g.fillStyle=GLOW;g.fill();g.font='600 17px Figtree,"Hind Siliguri",sans-serif';g.fillStyle='#fff';g.textAlign='center';g.fillText(LG==='bn'?'বাড়ি':'Home',pt(0)[0],pt(0)[1]+30);g.fillText(tr('Dhaka'),pt(1)[0],pt(1)[1]-18);g.globalAlpha=1}
 const top=g.createLinearGradient(0,0,0,H*.5);top.addColorStop(0,'rgba(4,7,15,.62)');top.addColorStop(1,'rgba(4,7,15,0)');g.fillStyle=top;g.fillRect(0,0,W,H*.5);
 const z=ramp(p,.88,.97);if(z>0){g.fillStyle=`rgba(4,7,15,${z*.86})`;g.fillRect(0,0,W,H)}};
const words=()=>{[[-1,.14],[.17,.4],[.44,.68],[.7,.88]].forEach(([a,b],i)=>{const o=i?cl((p-a)/.03)*cl((b+.03-p)/.03):cl((b+.03-p)/.03);caps[i].style.opacity=o;caps[i].style.visibility=o<.02?'hidden':'visible';caps[i].style.transform=`translateY(${(p<a+.03&&i?1-o:o-1)*18}px)`});
 pics.forEach((x,i)=>{const o=ramp(p,.71+i*.03,.78+i*.03)*(1-ramp(p,.87,.91));x.style.opacity=o;x.style.visibility=o<.02?'hidden':'visible';x.style.transform=`translateY(${(1-o)*60}px) rotate(${[-4,3,-2][i]}deg)`});
 const o=ramp(p,.92,.98);fin.style.opacity=o;fin.style.visibility=o<.02?'hidden':'visible';hint.style.opacity=cl(1-p*14)};
const size=()=>{const d=Math.min(devicePixelRatio||1,1.75),w=cv.clientWidth,h=cv.clientHeight;if(!w||w===W&&h===H)return;W=w;H=h;small=W<700;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);s=small?cl(H/900,.62,.95)*.92:cl(Math.min(W/1240,H/760),.62,1.5);gy=H*(small?.7:.68);wy=gy+44*s};
const read=()=>{const r=box.getBoundingClientRect(),m=r.height-innerHeight;want=m>0?cl(-r.top/m):0};
const loop=t=>{raf=on?requestAnimationFrame(loop):0;if(t-last<24)return;last=t;size();read();p=calm||Math.abs(want-p)<.0006?want:p+(want-p)*.2;draw(calm?0:t);words()};
new IntersectionObserver(x=>{on=x[0].isIntersecting;if(on&&!raf)raf=requestAnimationFrame(loop)},{rootMargin:'80px'}).observe(box);
box.addEventListener('click',v=>{const b=v.target.closest('[data-go]');if(b)document.getElementById(b.dataset.go).scrollIntoView({behavior:calm?'auto':'smooth'})});
}
