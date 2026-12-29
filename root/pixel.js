const {sin,cos,abs,PI,floor,ceil,min,max,round,hypot}=Math;
const limit=(v,a,b)=>max(a,min(b,v));
const width=512,height=320,top=26,bottom=273;
function LastByte(io){
const K=Desk, COL=K.COLS, CELL=40, X0=11, Y0=62;
let c=io.canvas.getContext('2d'), t=0, store=io.read()||{}, english=!!store.en, muted=!!store.muted;
let s,scene='start',screenReturn='start',fx=[],cache=[],hot=[],hover,drag,holds={},held={},keys={};
let flight=null,pending=[],notice='',noticeTime=0,shake=0,finishTime=0;
let inspect=-1,focusTime=0,scan=!!store.scan,armed=false,helpPage=0;
const cx=i=>X0+CELL*(i%COL)+20, cy=i=>Y0+CELL*floor(i/COL)+20;
const atCell=(x,y)=>x<X0||y<Y0||x>=X0+9*CELL||y>=Y0+5*CELL?-1:floor((y-Y0)/CELL)*COL+floor((x-X0)/CELL);
const A='#0a0b20',B='#141534',C='#27234c',D='#443577',M='#58ffd0',W='#fff5d9',G='#fff5a2',P='#fe598b',Y='#ffbd51',L='#ac9bff',Q='#58dffd',F='#8892be';
const tr=(a,b)=>english?b:a;
const num=n=>String(n).padStart(2,'0');
const glyphs={
A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101711110f',H:'1111111f111111',I:'0e04040404040e',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191513111111',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'1111111515150a',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',
'0':'0e11131519110e','1':'040c040404040e','2':'0e11010204081f','3':'1e01010601011e','4':'02060a121f0202','5':'1f10101e01011e','6':'0e10101e11110e','7':'1f010204080808','8':'0e11110e11110e','9':'0e11110f01010e',
'.':'00000000000c0c','+':'0004041f040400','-':'0000001f000000','/':'01010204081010','?':'0e110102040004','!':'04040404040004',':':'00040400040400','>':'00100804081000','<':'00010204020100','=':'00001f001f0000','_':'0000000000001f','[':'0e08080808080e',']':'0e02020202020e','%':'19190204081313','#':'0a0a1f0a1f0a0a','×':'00110a040a1100'
};
const pix=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))};
function block(x,y,w,h,col,k=1){pix(x+k,y,w-2*k,h,col);pix(x,y+k,w,h-2*k,col)}
function edge(x,y,w,h,col,cl,k=1){block(x,y,w,h,cl,k);block(x+1,y+1,w-2,h-2,col,k)}
function seg(x,y,u,v,col,d=1){let n=max(1,abs(round(u-x)),abs(round(v-y)));for(let i=0;i<=n;i++)pix(x+(u-x)*i/n,y+(v-y)*i/n,d,d,col)}
function ring(x,y,r,col){for(let a=0;a<6.284;a+=.65/r)pix(x+r*cos(a),y+r*sin(a),1,1,col)}
function disk(x,y,r,col){for(let j=-r;j<=r;j++){let k=floor(Math.sqrt(r*r-j*j));pix(x-k,y+j,k*2+1,1,col)}}
function star(x,y,col,n=2){pix(x-n,y,2*n+1,1,col);pix(x,y-n,1,2*n+1,col)}
function glow(x,y,r,col){
 const u=c.createRadialGradient(x,y,0,x,y,r);u.addColorStop(0,col);u.addColorStop(1,col.slice(0,7)+'00');pix(x-r,y-r,2*r,2*r,u)
}
function rnd(z){return()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296)}
function micro(v,x,y,col=W,k=1,align=0,bold=0){
 v=String(v).toUpperCase();x=round(x-(v.length*6-1)*k*align);
 for(let a of v){const bits=glyphs[a];if(bits)for(let j=0;j<7;j++){let m=parseInt(bits.slice(j*2,j*2+2),16);for(let i=0;i<5;i++)if(m&(16>>i))pix(x+i*k,y+j*k,k+bold,k,col)}
 x+=k*6}
}
function label(str,x,y,col=W,size=12,al='left',limitW=470,bold=700){
 c.font=bold+' '+size+'px "Microsoft YaHei","PingFang SC",Arial,sans-serif';c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(str,round(x),round(y)+.5,limitW)
}
function art(x,y,rows,palette,unit=1,flip=false){
 const l=rows[0].length;rows.forEach((row,i)=>{for(let j=0;j<row.length;j++){const cc=palette[row[j]];if(cc)pix(x+(flip?l-1-j:j)*unit,y+i*unit,unit,unit,cc)}})
}
function bake(night,variant=0){
 const prev=c,cv=io.make(512,273);c=cv.getContext('2d');c.imageSmoothingEnabled=false;const ran=rnd(37728);
 const grad=c.createLinearGradient(0,26,0,251);
 [ [0,'#0b0c36','#030929'],[.23,'#282064','#0b1745'],[.46,'#683d9b','#102754'],[.68,'#fa618b','#18607f'],[.84,'#ffac72','#3893a1'],[1,'#f4ba7a','#6286b3'] ].forEach(m=>grad.addColorStop(m[0],m[night?2:1]));pix(0,0,512,273,grad);
 for(let y=27;y<247;y+=2)for(let x=y%4;x<512;x+=4)if(ran()<.5)pix(x,y,1,1,'#907cd710');
 for(let i=0;i<131;i++){let x=floor(ran()*512),y=30+floor(ran()*117);pix(x,y,ran()<.08?2:1,1,['#9fb6fe','#e5e4ff96','#ffb3f386'][i%3])}
 const mx=370,my=111,r=49;
 glow(mx,my,112,night?'#2ad2ff44':'#ff5e9373');
 if(night){
  disk(mx,my,r-5,'#96f5dd');disk(mx-13,my-9,r-8,'#152456');glow(mx+30,my+27,35,'#82ffe633')
 }else{
  for(let i=-r;i<=r;i++){if((i>=1&&i%7===0)||(i>17&&i%7===1)||(i>31&&i%7===2)||(i>39&&i%7===3))continue;
   let q=floor(Math.sqrt(r*r-i*i)),col=i<-32?'#fff9b9':i<-13?'#ffe7a0':i<1?'#ffce88':i<20?'#ffac82':i<35?'#ff8877':'#ff6b7d';pix(mx-q,my+i,q*2+1,1,col)
  }
 }
 function cloud(x,y,w,h,cc,lit){
  for(let j=0;j<w;j+=3){
   let t=j/w,a=round(max(0,sin(t*PI)*(.6+.22*sin(t*13)+.15*cos(t*33))+ran()*.07)*h/2)*2;
   pix(x+j,y-a,3,a,cc);if(a>0)pix(x+j,y-a,3,1,lit)
  }
  for(let j=0;j<4;j++)pix(x+ran()*w*.6,y+ran()*7+1,ran()*w*.4+10,1,cc)
 }
 const cm=night?'#20507a':'#914787',cl=night?'#3882a0':'#f9939b';
 cloud(2,95,88,15,night?'#173361':'#553780',cm);cloud(224,119,99,11,cm,cl);cloud(391,97,96,10,night?'#1c4264':'#73418f',cl);cloud(268,145,158,11,cm,cl);cloud(61,132,134,20,cm,cl);cloud(21,156,140,9,cl,cl);
 for(let pass=0;pass<2;pass++)for(let i=0;i<512;i+=3){
  let h=round(165+pass*16+sin(i/51+pass*4)*10+cos(i/14)*2.4+sin(i/19)*4+ran()*2);
  pix(i,h,3,230-h,(night?['#25567c','#174167']:['#964e89','#684582'])[pass])
 }
 for(let j=0;j<3;j++){
  const cc=(night?['#1a3960','#11264e','#0c1538']:['#523675','#282659','#131739'])[j];
  for(let x=-10;x<512;){
   let w=9+floor(ran()*14)+j*5,y=172+j*20+floor(ran()*27)-(ran()<.12?25:0);
   pix(x,y,w,273-y,cc);pix(x+2,y-2,w-7,3,cc);
   if(ran()<.35){pix(x+4,y-8,2,8,cc);pix(x+4,y-9,1,1,P)}
   if(j<2)pix(x,y,2,228-y,night?'#24558a':'#f16a944d');
   for(let u=x+3;u<x+w-2;u+=5)for(let v=y+4;v<269;v+=7)if(ran()<.48)pix(u,v,j===2?3:2,ran()<.6?2:1,ran()<.57?(night?'#69e7f6a8':'#ffbd8dba'):'#8198e590');
   x+=w+floor(ran()*3)
  }
 }
 // Campus observatory and clock arcade.
 function tower(x,y){
  const cc='#1b1845',li=night?'#376c99':'#ca5b96';
  pix(x-15,y,31,100,cc);pix(x-17,y,35,4,'#39306e');pix(x+14,y,2,80,li);
  for(let i=0;i<15;i++){const w=17-floor(i*1.025);pix(x-w,y-i*2-2,2*w+1,2,i%4===0?'#513473':cc);pix(x+w,y-i*2-2,1,2,li)}
  pix(x,y-46,1,19,cc);pix(x+1,y-45,9,4,P);pix(x+10,y-44,4,3,P);
  disk(x,y+17,12,'#0c1130');disk(x,y+17,10,night?'#befaf4':'#ffdb9c');
  for(let i=0;i<12;i++)pix(x+cos(i*PI/6)*8,y+17+sin(i*PI/6)*8,1,1,'#9b5560');
  seg(x,y+17,x-4,y+13,A);seg(x,y+17,x+1,y+10,A);
  for(let i=0;i<2;i++){pix(x-17,y+31+i*5,35,3,'#36305c');pix(x-17,y+31+i*5,35,1,li)}
  for(let i=-1;i<=1;i++){block(x-2+i*8,y+45,5,19,night?'#2d8aa1':'#ffc581',2);pix(x+i*8,y+45,1,20,cc)}
 }
 tower(105,146);
 // Rooftop aerials, transmission lattice and slack power lines.
 for(let j of [0,1]){
  const x=j?491:18,y=j?97:123;pix(x-2,y,4,260-y,'#10112c');pix(x-10,y+16,20,3,A);pix(x-7,y+9,1,8,A);pix(x+6,y+9,1,8,A);
  for(let a=0;a<2;a++)for(let v=0;v<155;v++){
   let u=v/155;pix(x+(j?-1:1)*(v+4*a),y+19+7*a+u*80+31*(a+1)*u*(1-u),1,1,'#181334')
  }
 }
 for(let x of [0,446]){
  const h=x===0?170:155;
  pix(x,h+14,78,274-h,'#101336');pix(x+14,h,49,17,'#141535');pix(x+14,h,49,2,'#67477f');pix(x-4,h+13,86,4,'#241e43');
  for(let i=0;i<4;i++){for(let j=0;j<8;j++)pix(x+3+j*10,h+20+i*12,6,8,ran()<.31?'#ffb459':'#322658')}
 }
 for(let i=0;i<213;i++){let x=ran()*512,y=258+ran()*15;pix(x,y,ran()*4+1,1,ran()<.2?'#6da6fc55':'#91afd522')}
 if(variant){
  // Three dusk palettes for different groups of desktop problems.
  const raster=c.getImageData(0,0,512,273),d=raster.data;
  for(let i=0;i<d.length;i+=4){
   const a=d[i],b=d[i+1],k=d[i+2];
   if(variant===1){d[i]=a*.68+b*.24;d[i+1]=b*.64+k*.31;d[i+2]=k*.78+a*.37}
   else if(variant===2){d[i]=b*.56+a*.14;d[i+1]=a*.68+k*.36;d[i+2]=k*.86+b*.23}
   else{d[i]=a*1.11+b*.1;d[i+1]=b*.64+a*.32;d[i+2]=a*.22+k*.71}
  }
  c.putImageData(raster,0,0);
 }
 c=prev;return cv
}
function skyline(night,variant){
 const key=variant*2+Number(night);if(!cache[key])cache[key]=bake(night,variant);c.drawImage(cache[key],0,0);
 if((s.i===6||s.i===9)&&night){for(let i=0;i<68;i++){const y=(i*41+(118+i%35)*t)%290,x=(631+i*163-y*.25)%518;seg(x,y,x-1,y+4,'#8abce76b')}}
 if(variant===2){for(let j=0;j<16;j++){let y=round((t*(11+j%6)+61*j)%194+19);c.globalAlpha=.25;micro(j%3?'0':'1',j*34+2,y,M);pix(j*34+5,y-16,1,13,M)}c.globalAlpha=1}
 for(let j=0;j<14;j++){let x=14+(j*117)%487,y=35+(j*61)%85;c.globalAlpha=.52+sin(t*2.23+j*147)*.41;star(x,y,W,(j%4===0)?2:1)}
 c.globalAlpha=1;
 for(let j=0;j<4;j++){let a=(t*1.15+j*3.8)%31;if(a<1.3){let x=310+j*44-a*118,y=20+j*8+a*49;for(let i=0;i<15;i++){c.globalAlpha=1-i/15;pix(x+2*i,y-i*.83,2,1,M)}c.globalAlpha=1}}
 for(let i=0;i<6;i++){let x=round((562-(t*8+i*12)%612)),y=round(118+6*sin(i*4.7+t*.42)+i*2);const fl=sin(t*5+i)>0?1:-1;seg(x-3,y-fl,x,y,A);seg(x,y,x+3,y-fl,A)}
 for(let i=0;i<14;i++){let y=176+(i*31)%64;let x=12+(i*129)%486;if(sin(t*1.9+i*17)>.25)pix(x,y,3,1,G)}
}
