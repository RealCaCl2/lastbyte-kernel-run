function down(x,y,id=1){
  hover={x,y};
  for(let i=hot.length-1;i>=0;i--){
    const b=hot[i];
    if(!contains(b,x,y))continue;
    if(b.down)b.fn({x,y,id});else held[id]=b;
    return;
  }
  if(scene!=='play'||won(s.n)||drag)return;
  const i=atCell(x,y);
  if(i>=0){
    const k=s.m.stop.indexOf(i);
    drag={type:k>0&&K.anchor(planned())===k?'bar':'swipe',sx:x,sy:y,x,y,id,from:k,tile:i,moved:false};
  }
}
function move(x,y,id=1){
  hover={x,y};focusTime=0;
  if(!drag||drag.id!==id)return;
  drag.x=x;drag.y=y;drag.moved=drag.moved||hypot(x-drag.sx,y-drag.sy)>=8;
}
function up(x,y,id=1){
  const b=held[id];delete held[id];hover={x,y};
  if(b&&contains(b,x,y)){b.fn({x,y,id});return}
  if(!drag||id!==drag.id||scene!=='play')return;
  move(x,y,id);
  const g=drag;drag=null;
  const dest=atCell(x,y),k=s.m.stop.indexOf(dest);
  if(g.type==='bar'&&(!g.moved||g.from===0||k>0&&g.from!==k||y<top)){
    if(g.moved){
      if(k>0){if(k!==K.anchor(planned()))setBar(k)}
      else if(y<top)setBar(0);
      else note('横杠只能嵌进标有数字的黄框。','Place the minus in a numbered yellow slot.');
    }else if(g.from>0||K.anchor(planned())>0)setBar(0);
    else{armed=!armed;noticeTime=0;tone('pick')}
    return;
  }
  const vx=x-g.sx,vy=y-g.sy;
  if(g.moved&&hypot(vx,vy)>=13){
    act(abs(vx)>abs(vy)?(vx>0?1:3):(vy>0?2:0));return;
  }
  if(dest<0)return;
  if(armed){if(k>0)setBar(k);else armed=false;return}
  if(K.parked(s.n)===dest){act(4);return}
  if(k>0&&!K.occupied(s.n,dest)){setBar(k);return}
  const own=K.active(s.n);
  if(own!==dest&&cy(dest)===cy(own)){act(cx(dest)>cx(own)?1:3);return}
  if(own!==dest&&cx(dest)===cx(own)){act(cy(dest)>cy(own)?2:0);return}
  inspect=dest;focusTime=3;
}
const moves={arrowup:0,w:0,arrowright:1,d:1,arrowdown:2,s:2,arrowleft:3,a:3};
function key(k,on=true,ctrl=false,shift=false){
  k=k.toLowerCase();
  if(!on){delete keys[k];return}
  if(keys[k])return;keys[k]=1;
  if(k==='m'){muted=!muted;save();tone('pick');return}
  if(k==='escape'){
    if(armed||drag){halt();return}
    if(scene==='rooms'||scene==='help')scene=screenReturn;
    else if(scene==='clear'||scene==='play')viewScene('start');
    halt();return;
  }
  if(scene==='start'){if(k==='enter'||k===' ')launch();else if(k==='?'||k==='h')viewScene('help');return}
  if(scene==='clear'){if(k==='enter'||k===' ')next();else if(k==='z')undo();else if(k==='r')jumpTo(s.i);return}
  if(scene==='help'){if(k==='enter'||k===' ')scene=screenReturn;else if(k.includes('arrow'))helpPage=1-helpPage;return}
  if(scene==='rooms'){if(/^\d$/.test(k))roomSelect(k==='0'?9:+k-1);return}
  if(k in moves){act(moves[k]);return}
  if(k==='z'){if(shift)forward();else undo();return}
  if(k==='y'){forward();return}
  if(k==='r'){jumpTo(s.i);return}
  if(k==='tab'||k===' ')act(4);
  if(k==='q')toggleScan();
  if(k==='?')viewScene('help');
  if(k==='h')helpStep(shift);
  if(!won(s.n)){
    if(/^[0-3]$/.test(k))setBar(+k);
    if(k==='-'||k==='_'){
      const future=planned();let j=K.anchor(future);
      do{j=(j+1)%s.m.stop.length}while(j&&K.occupied(future,s.m.stop[j]));
      setBar(j);
    }
  }
}
function clickable(x,y){return hot.some(b=>contains(b,x,y))||scene==='play'&&atCell(x,y)>=0}
const mobileLine=()=>{
  if(scene==='start')return tr('内核挑战 · 按一次方向键，文件会一直滑到撞墙。','Sticky keys. Files slide until blocked.');
  if(scene==='clear')return tr('上传成功！','Uploaded!')+'  '+s.undo.length+tr(' 步',' moves');
  if(scene==='rooms')return tr('关卡全部开放。PAR 为最短通关步数。','All rooms open. PAR is the shortest route.');
  if(scene==='help')return tr('两份文件都能收集。只有白文件能上传。','Both files collect data. White uploads.');
  if(noticeTime>0)return notice;
  return tr('滑动或点方向键。收齐绿钻，让白文件进入上传口。','Swipe or use arrows. Collect all data and upload white.');
};
return {draw,tick,up,down,move,key,halt,clickable,begin:jumpTo,get info(){
  return {s,scene,hot,store,muted,drag,english,flight,scan,armed,mobile:mobileLine()}
}};
}
