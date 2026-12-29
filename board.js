// The board uses the same 512 x 320 logical display as the title screen.
const dx=[0,1,0,-1],dy=[-1,0,1,0];
function caret(x,y,d,col,r=5,thick=2){
  for(let k=-r;k<=r;k++){
    const a=floor(r/2)-abs(k);
    pix(x+a*dx[d]+k*dy[d],y+a*dy[d]+k*dx[d],thick,thick,col)
  }
}
function corners(x,y,r,col,k=5){
  for(let a of [-1,1])for(let b of [-1,1]){
    pix(x+(r-1)*a-(a===1?k-1:0),y+(r-1)*b,k,1,col);
    pix(x+(r-1)*a,y+(r-1)*b-(b===1?k-1:0),1,k,col);
  }
}
function jewel(x,y,lit=true,r=9){
  const dim=lit?'#087b82':'#353763';
  if(lit)glow(x,y,19,'#06ffb158');
  for(let i=-r;i<=r;i++){
    const w=r-abs(i);
    pix(x-w-1,y+i,2*w+3,1,A);
    pix(x-w,y+i,w+1,1,lit?(i<0?'#c2ffdb':'#31e9b0'):dim);
    pix(x+1,y+i,w,1,lit?(i<0?M:'#00a99b'):dim);
  }
  for(let i=-3;i<=3;i++)pix(x-(3-abs(i)),y+i,7-2*abs(i),1,lit?'#055369':A);
  if(lit)pix(x-1,y-1,2,2,'#eafff5');
}
function port(x,y,open){
  const color=open?M:P;
  glow(x,y,23,open?'#24ff9577':'#ff00514b');
  edge(x-15,y-16,31,33,A,color,3);pix(x-12,y-13,25,27,open?'#124755':'#411737');
  for(let j=0;j<4;j++)pix(x-12,y+12-floor((t*11+j*7)%26),25,1,open?'#1b6767':'#5a2445');
  for(let j of [-1,1])pix(x+12*j,y-13,1,25,color);
  if(open){
    let yy=y+round(1.8*sin(t*6));caret(x-1,yy-5,0,M,6,3);pix(x-1,yy-5,4,10,M);
    pix(x-6,yy+5,2,4,W);pix(x+5,yy+5,2,4,W);pix(x-6,yy+8,13,2,W)
  }else{
    edge(x-5,y-9,11,10,A,G,2);edge(x-4,y-8,9,9,A,G,2);block(x-7,y-4,15,11,Y,2);
    pix(x-6,y-4,13,2,G);pix(x-1,y,3,4,A);
    caret(x,y+11,0,P,3,1)
  }
}
function wall(x,y,k){
  edge(x-19,y-19,39,39,'#11132f','#090e27',2);
  block(x-18,y-18,37,32,'#494b81',3);
  block(x-17,y-16,35,28,'#2e335e',2);
  pix(x-15,y-18,31,1,'#8087bc');
  pix(x-17,y-16,2,26,'#5d6497');
  pix(x+15,y-15,2,26,'#22254a');
  pix(x-15,y+12,31,2,'#202344');
  for(let j=-1;j<=1;j+=2)for(let b=-1;b<=1;b+=2)pix(x+j*12,y-2+b*10,2,2,'#181c42');
  for(let j=0;j<3;j++){
    const z=x-9+j*6;
    seg(z,y+2,z+5,y-5,'#5e6093',2);seg(z,y+1,z+5,y-6,'#181c3e',2)
  }
  pix(x-11,y+16,10,1,'#4a5187');pix(x+8,y+16,3,1,k%2?L:Q);
}
function socket(x,y,num,filled,available){
  const aiming=armed||drag?.type==='bar';
  const col=aiming&&available?G:'#cda771';
  if(filled){
    glow(x,y,21,'#fce35760');edge(x-17,y-16,35,33,A,Y,3);edge(x-15,y-14,31,26,Y,G,2);
    pix(x-14,y-12,29,20,'#ffda7c');pix(x-8,y-4,17,4,A);
    for(let i=0;i<5;i++)seg(x-13+i*6,y+11,x-10+i*6,y+8,A,2);
    pix(x-4,y+9,10,9,A);micro(num,x,y+10,G,1,.5);
  }else{
    if(aiming&&available)pix(x-15,y-11,31,23,'#ffdd7044');
    corners(x,y,15,col,6);
    for(let u of [-9,0,9])pix(x+u-1,y-1,3,2,col);
    block(x-5,y+8,11,11,A,2);micro(num,x,y+10,G,1,.5);
  }
}
function relay(x,y,ch,on){
  const tag=ch.toUpperCase(),pad=tag==='P',color=pad?'#ffaa5c':tag==='A'?'#ff719c':'#67d9ff';
  if(ch===tag){
    if(!on){
      edge(x-16,y-16,33,33,'#180f27',color,2);
      for(let j=-12;j<=12;j+=6){pix(x+j-1,y-13,3,27,color);pix(x+j,y-13,1,27,'#fff4c077')}
    }else{
      corners(x,y,17,color,6);for(let j=-1;j<=1;j+=2)pix(x+j*15,y-9,1,19,color)
    }
    const xx=on?x-10:x,yy=on?y-10:y;
    edge(xx-6,yy-6,13,13,A,color,2);micro(tag,xx,yy-3,color,1,.5);
  }else{
    if(on)glow(x,y,21,color+'66');
    if(pad){
      edge(x-15,y-6,31,17,A,color,3);pix(x-10,y+8,21,2,color);
      edge(x-11,y-(on?4:9),23,13,on?M:color,A,2);
      micro(tag,x,y-(on?1:6),A,1,.5);
    }else{
      disk(x,y,14,A);ring(x,y,13,color);disk(x,y,10,on?color:'#272149');
      micro(tag,x,y-6,on?A:color,2,.5);
      for(let u of [-1,1])pix(x+u*13-1,y-2,3,5,color);
      pix(x-4,y+12,9,3,on?M:'#915b86')
    }
  }
}
function warp(x,y){
  glow(x,y,19,'#b86cff88');disk(x,y,13,'#25134a');ring(x,y,13,'#7b54cc');ring(x,y,10,L);
  for(let j=0;j<3;j++)for(let k=0;k<10;k++){
    const a=t*3+j*PI*2/3+k*.105,r=14-k*.4;
    pix(x+r*cos(a)-1,y+r*sin(a)-1,2,2,k>6?'#f9e7ff':'#b496ff')
  }
  ring(x,y,6,'#cbadff');disk(x,y,4,A)
}
function cellIcon(i,n){
  const m=s.m,ch=m.board[i], x=cx(i), y=cy(i),f=K.flags(n);
  switch(ch){
    case '#': wall(x,y,i);break;
    case '+':if(!(m.bits[i]&f))jewel(x,y+round(1.5*sin(t*3+i)));else{caret(x-1,y,2,'#389f8c',3,2)}break;
    case '*':if(!(f&K.GOLD)){chip(x,y);corners(x,y,12,'#ffd67e',3)}break;
    case 'G':port(x,y,K.secured(m,n));break;
    case 'O':warp(x,y);break;
    case '-':socket(x,y,m.stop.indexOf(i),m.stop[K.anchor(n)]===i,!K.occupied(n,i));break;
    case 'a':case 'A':relay(x,y,ch,f&K.A);break;
    case 'b':case 'B':relay(x,y,ch,f&K.B);break;
    case 'p':case 'P':relay(x,y,ch,K.occupied(n,m.hold));break;
    case '>':case '<':case '^':case 'v':
      const d=K.direction.indexOf(ch);edge(x-13,y-13,27,27,'#163657','#469aa5',4);
      for(let j of [-1,1])caret(x+dx[d]*j*4,y+dy[d]*j*4,d,M,6,2);
      break;
  }
}
function drawLines(list,col,delay=0){
  for(let k=0;k<list.length;k++){
    let e=list[k];if(e.warp)continue;
    const a=cx(e.from),b=cy(e.from);
    for(let j=0;j<40;j+=6){
      const q=((j+delay)%40)/40;pix(a+(cx(e.to)-a)*q-1,b+(cy(e.to)-b)*q-1,3,3,col)
    }
  }
}
function forecast(n){
  if(flight||won(s.n)||scene!=='play')return;
  const origin=K.active(n),x=cx(origin),y=cy(origin);
  let h=hover?atCell(hover.x,hover.y):-1;
  for(let d=0;d<4;d++){
    let path=[];const v=K.apply(s.m,n,d,path);if(v===n)continue;
    const over=h>=0&&h!==origin&&((dx[d]&&cy(h)===y&&(cx(h)-x)*dx[d]>0)||(dy[d]&&cx(h)===x&&(cy(h)-y)*dy[d]>0));
    if(!scan&&!over)continue;
    const col=K.flags(n)&K.BLUE?Q:W;
    drawLines(path,over?col+'cd':col+'66',t*22);
    const end=K.active(v);corners(cx(end),cy(end),18,over?G:col,4);
  }
}
function drawFiles(n){
  for(let active of [false,true]){
    let blue=!!(K.flags(n)&K.BLUE)===active;
    let idx=blue?K.twin(n):K.pos(n),x=cx(idx),y=cy(idx),moving=active&&flight;
    if(!blue&&won(n))continue;
    let dir=s.face[+blue],alpha=1;
    if(moving){
      const e=flight.trace[flight.index],u=flight.partial/(e.warp?.19:.084);
      if(e.warp){x=cx(u<.5?e.from:e.to);y=cy(u<.5?e.from:e.to);alpha=abs(2*u-1)}
      else{x+=(cx(e.to)-x)*u;y+=(cy(e.to)-y)*u;if(e.dir%2)dir=e.dir===1?1:-1}
    }else if(active&&s.bump?.time>0){
      let v=sin(s.bump.time*PI/.14)*3;
      x+=dx[s.bump.dir]*v;y+=dy[s.bump.dir]*v
    }
    const col=blue?Q:W;
    if(active&&!moving&&!won(n)){
      const a=3+round(sin(t*5));
      corners(x,y,18,col,6);caret(x-1,y-16+a-3,2,M,3,2);
    }
    if(!moving&&s.m.board[idx]!=='-'){
      if('AaBbPpG<>O'.includes(s.m.board[idx])){
        block(x+5,y+5,14,13,A,2);micro(s.m.board[idx],x+12,y+8,G,1,.5)
      }
    }
    c.save();c.globalAlpha=alpha;glow(x,y,20,blue?'#159eff55':'#ffaf784c');
    pix(x-11,y+11,22,3,A);paper(x,y+11,dir,moving,false,false,blue);c.restore();
  }
}
function drawBoard(){
  const n=flight?flight.vis:s.n;
  pix(X0-4,Y0-4,369,209,'#0a0929c2');
  for(let k=0;k<2;k++){
    const x=X0-4+k*2,y=Y0-4+k*2,w=369-4*k,h=209-4*k,col=k?'#48477c':'#9991da';
    for(let j of [0,1]){
      pix(x+3,y+(h-1)*j,w-6,1,col);
      pix(x+(w-1)*j,y+3,1,h-6,col)
    }
  }
  for(let i=0;i<45;i++){
    const x=cx(i),y=cy(i);
    pix(x-19,y-19,39,39,i%2?'#302d5827':'#23254835');
    pix(x-20,y-20,40,1,'#827ebd44');pix(x-20,y-20,1,40,'#827ebd44');
    pix(x-20,y-20,2,2,'#746ca8');pix(x,y,1,1,'#726ea3');
    if(hover&&i===atCell(hover.x,hover.y)&&scene==='play')pix(x-19,y-19,39,39,'#8393e834');
    cellIcon(i,n);
  }
  for(let e of s.trail){c.globalAlpha=limit(e.life/.5,0,1);drawLines([e],e.blue?Q:M)}c.globalAlpha=1;
  forecast(n);drawFiles(n);
  for(let q of fx){c.globalAlpha=limit(q.life/q.m*1.7,0,1);pix(q.x,q.y,q.r,q.r,q.col)}c.globalAlpha=1;
  if(drag?.type==='bar'&&drag.moved){edge(drag.x-16,drag.y-7,33,15,G,A,2);pix(drag.x-8,drag.y-1,17,3,A)}
}
