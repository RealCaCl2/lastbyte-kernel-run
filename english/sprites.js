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
