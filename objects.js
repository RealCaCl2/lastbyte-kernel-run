const page=['..##########....','.##wwwwwwww##...','.#wwwwwwwwwa##..','.#wwwwwwwwwgc##.','.#wwwwwwwwwggc##','.#wwwwwwwwwwwwc#','.#wwwwwwwwwwwwc#','.#ww########www#','.#ww#mm##mm#www#','.#ww#mm##mm#www#','.#ww########www#','.#wwwwwwwwwwwwc#','.#wwppwwwwwwppc#','.#wwwwwwwwwwwwc#','.#ccccccccccccc#','.#ppppppppppppp#','..#############.'];
function paper(x,y,dir,walk,offGround,tiny,ghost=false,scale=1){
 const k=scale*(tiny?.55:1);
 c.save();c.translate(round(x),round(y));c.scale(k*dir,k);
 if(ghost){c.globalAlpha=.68;glow(0,-9,28,'#66efff86')}
 const alt=sin(t*18)>0,hop=offGround?1:walk&&alt?1:0;
 for(let j=0;j<2;j++){let dx=offGround?(j?3:-2):walk?((j===0)===alt?2:-2):0,dy=offGround?(j?2:0):walk&&alt===(j===1)?1:0;pix(-5+8*j+dx,-4-dy,3,3,A);pix(-6+8*j+dx,-2-dy,5,2,A);pix(-5+8*j+dx,-2-dy,4,1,M)}
 for(let i=0;i<(walk||offGround?13:8);i++){let yy=-6+round(sin(t*7-i*.52)*1.5)-hop;pix(-7-i,yy-1,1,5,A);pix(-7-i,yy,1,3,(i===6||i===7)?W:P)}
 art(-8,-20-hop,page,{'#':A,w:ghost?'#79e4f4':W,a:'#fae692',g:Y,c:ghost?'#78a2db':'#88c2df',p:ghost?Q:P,m:ghost?W:M});
 if((t%3.2>3.05)&&!ghost)pix(-3,-12-hop,6,1,A);
 if(ghost){for(let i=0;i<17;i+=3)pix(-8,-20+i,16,1,'#2351c285')}
 c.restore()
}
function spark(x,y,color,n=10){
 for(let j=0;j<n;j++){let a=Math.random()*6.28,v=15+Math.random()*52,d=.2+Math.random()*.45;
 fx.push({x,y,vx:cos(a)*v,vy:sin(a)*v-17,life:d,m:d,col:color,r:Math.random()<.63?1:2})}
}
function platform(b){
 const {x,y,w,h,id}=b;
 if(id==='gate'||id==='win')return;
 let shade=id==='bar'?G:id==='lift'?Q:id==='phase1'?L:id==='phase0'?Y:M;
 if(!b.solid){
  pix(x-1,y,w+2,11,A);pix(x,y+1,w,7,'#293052');pix(x+1,y,w-2,2,shade);
  for(let j=4;j<w-5;j+=10){seg(x+j,y+6,x+j+3,y+3,shade,1);seg(x+j+1,y+6,x+j+4,y+3,shade,1)}
  pix(x+w/2-14,y+2,28,6,A);if(id==='bar'){pix(x+w/2-7,y+4,14,2,G)}else for(let i=-1;i<=1;i++){star(x+w/2+i*6,y+4,shade,1)}
  if(id==='lift')for(let k of [x+7,x+w-12]){pix(k,y+11,5,bottom-y-11,'#0b1026');pix(k+2,y+11,1,bottom-y-11,'#2d4166');for(let l=y+14;l<bottom;l+=12)pix(k+1,l,3,2,Q)}
  return
 }
 const u=rnd(212+x+y);
 pix(x,y,w,h,'#0c1029');pix(x,y,w,2,'#a0ffcd');pix(x,y+2,w,3,'#36beac');pix(x,y+5,w,3,'#205570');
 for(let i=0;i<w-3;i+=13)pix(x+i,y+3,3,1,'#162746');
 for(let i=x+3;i<x+w-10;i+=25){let len=min(23,x+w-i-2);pix(i,y+10,len,5,'#202242');pix(i+1,y+11,len-2,1,'#35466e');if(u()<.41)pix(i+3,y+12,4,1,Q)}
 for(let i=0;i<w;i+=31){
  const len=min(x+w-(x+i)-2,29);if(len<=4)continue;
  pix(x+i+1,y+17,len,h-20,'#171938');pix(x+i+2,y+19,len-2,h-23,'#0c0f29');let h2=min(h-25,9+floor(u()*32));
  if(h2>0&&len>=15){
   const m=x+i+9;pix(m,y+18,1,h2,D);seg(m,y+18+h2,m+5,y+h2+23,D);pix(m+4,y+22+h2,3,3,u()<.5?L:'#6543b8');
   if(len>20){pix(m+6,y+18,1,h2-2,'#262457');pix(m+11,y+17,2,min(h2,6),u()<.7?P:Q)}
  }
 }
 for(let i of [x+1,x+w-9]){pix(i,y+7,8,8,'#263657');pix(i+2,y+9,4,4,A);pix(i+3,y+10,2,2,'#6e87af')}
 if(s.i===6&&id==='b1'){pix(x,y+h-2,w,2,'#5c4cab');pix(x+15,y+58,w-30,23,'#1a1b3c');micro('COMPACT MODE',x+w/2,y+66,Q,1,.5);for(let i=0;i<5;i++)pix(x+57+i*11,y+91,5,5,i<2?P:D)}
}
function chip(x,y){
 y+=round(sin(t*3.2)*2);
 glow(x,y,17,'#ffec7774');let pal={'#':A,'+':G,d:Y,w:W,h:'#ac5625'};
 art(x-6,y-6,['...#######...','..#w+++++d#..','.#w++ddd+dd#.','.#++ddhdd+d#.','.#++dhhhd+d#.','.#++hd+dh+d#.','.#++hd+dh+d#.','.#++dhhhd+d#.','.#++ddhdd+d#.','..#d++++dd#..','...#ddddd#...','....#####....'],pal);
 if(sin(t*5)>0)star(x+5,y-5,W,2)
}
function portal(x,y,lock=false){
 const cc=lock?P:M;glow(x,y-21,39,lock?'#ff277a42':'#3cffae60');
 pix(x-17,y-3,35,3,A);pix(x-14,y-4,29,2,cc);
 for(let j of [-1,1]){let xx=x+j*14;pix(xx-2,y-34,5,30,A);pix(xx-1,y-32,3,27,j===1?cc:'#5281a4');pix(xx,y-29,1,22,W)}
 pix(x-15,y-36,30,4,A);pix(x-13,y-35,27,2,cc);pix(x-12,y-32,25,28,lock?'#421b3f':'#0e535a');
 for(let i=0;i<4;i++)pix(x-12,y-5-floor((t*15+i*7)%27),25,1,lock?'#782541':'#12706d');
 let yy=y-19+round(1.5*sin(t*4));
 if(!lock){for(let i=0;i<6;i++)pix(x-i,yy-6+i,1+2*i,1,M);pix(x-2,yy-1,5,6,M);pix(x-6,yy+6,13,1,W)}
 else{edge(x-5,yy-7,11,9,A,G);pix(x-7,yy-2,15,9,Y);pix(x-1,yy,3,4,A)}
 let str=lock?'LOCKED':'UPLOAD';pix(x-21,y-51,43,13,A);micro(str,x,y-48,cc,1,.5);
}
function popUp(a,front=true){
 const [x,y,w]=a;
 edge(x+3,y+4,w,61,A,A,2);edge(x,y,w,61,'#ffecce',A);
 pix(x+2,y+2,w-4,15,'#2d4bd5');pix(x+5,y+6,7,7,W);micro('DIALOG.SYS',x+17,y+6,W);
 for(let i=82;i<w-24;i+=4)pix(x+i,y+7,1,4,'#8d9eff');
 pix(x+w-16,y+4,11,11,W);micro('X',x+w-13,y+6,A);
 pix(x+10,y+26,21,22,A);pix(x+9,y+25,21,21,Y);micro('!',x+14,y+28,A,2);
 label(tr('空间不足','LOW DISK SPACE'),x+39,y+30,A,11,'left',w-47,800);
 label(tr('试着移动这个窗口。','Try moving this window.'),x+39,y+46,'#535071',10,'left',w-48,600)
}
function props(){
 for(const p of blocks(s))platform(p);
 if(s.m.phase)for(const [x,y,w,phase] of s.m.phase)if(s.night!==phase)for(let u=x;u<x+w;u+=7)pix(u,y,3,2,'#ffe2fb66');
 if(s.win)popUp(s.win);
 if(s.m.pad){
  const [x,y]=s.m.pad;edge(x-20,y-5,40,7,A,Y);pix(x-14,y-6+(s.open?3:0),28,4,s.open?M:Y);
  const k=s.m.gate;pix(k-9,top,18,7,A);pix(k-7,top+4,14,3,s.open?M:P);
  if(!s.open){
   pix(k-5,top+8,11,bottom-top-8,'#310f3288');for(let j=0;j<bottom-top-12;j+=8)pix(k-3,top+10+j,7,4,P);pix(k-1,top+8,3,bottom-top-8,'#ffe4ad')
  }
 }
 if(s.m.beams)for(let j=0;j<s.m.beams.length;j++){
  const x=s.m.beams[j],y=beamH(s,j);
  pix(x-7,top,15,9,A);pix(x-3,top+4,7,5,P);pix(x-5,top+9,11,y-top-10,'#ff003c50');pix(x-2,top+8,5,y-top-9,P);pix(x,top+8,1,y-top-8,W);
  for(let d=0;d<8;d++)pix(x+2*sin(d*4),y+(d*3+floor(s.tm*30))%9,1,1,Y);
  glow(x,y,22,'#ff4761b2');star(x,y,W,4)
 }
 portal(s.goal[0],s.goal[1],(s.m.needFull&&s.tiny)||(has(s,'time')&&!s.rewound));
 if(!s.star)chip(...s.m.bonus);
 if(s.echo)paper(s.echo.x,s.echo.y,s.echo.look,false,false,s.echo.tiny,true);
 if(!s.reset&&!s.finished){
  if(s.on)pix(s.x-10,s.y+1,20,1,'#0e153a62');
  paper(s.x,s.y,s.look,abs(s.vx)>0,!s.on,s.tiny)
 }
 if(s.target!==null){let x=s.target;for(let y=top+13;y<bottom;y+=8)pix(x,y,1,2,'#fcdef066');star(x,s.y-8,W,2)}
 for(let f of fx){c.globalAlpha=limit(f.life/f.m*1.65,0,1);pix(f.x,f.y,f.r,f.r,f.col)}c.globalAlpha=1;
 if(armed||drag?.id==='bar'){
  const [x,y]=s.i===0?[256,212]:[332,147];
  for(let i=-65;i<68;i+=8)pix(x+i,y,5,2,G);star(x,y,G,3);
 }
}
