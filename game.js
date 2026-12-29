let keys={},heldBtn={},elapsed=0;
const save=()=>{store.en=english;store.muted=muted;io.write(store)};
const tone=type=>{if(!muted)io.beep(type,has(s,'lift')?.13+.87*s.lift:.72)};
function halt(){armed=false;drag=null;heldBtn={};keys={};holds={};s.target=null;s.dragged=false}
function begin(i){
 halt();s=startLevel(i);scene='play';fx=[];noticeTime=hintTime=finishTime=elapsed=shake=0;store.last=i;save();tone('go')
}
function next(){
 if(s.i<9)begin(s.i+1);else{screenReturn='start';scene='rooms'}
}
function note(a,b,sec=2){notice=tr(a,b);noticeTime=sec}
function events(){
 for(const q of s.events){
  let {type:k,x,y}=q;
  if(k==='land'){spark(x,y,M,4);continue}
  if(k==='shut')continue;
  tone(k);
  if(k==='scan'||k==='lost'){spark(x,y-10,P,25);shake=.14;note(k==='lost'?'文件已恢复，机关保留。':'碰到扫描线了。试试暂停。',k==='lost'?'File restored. Your changes remain.':'Caught in the scan. Try pause.',1.35)}
  if(k==='win'){
   store.done??={};store.chips??=[];store.done[s.i]=true;if(s.star)store.chips[s.i]=true;store.finished=Object.keys(store.done).length===10;save();
   finishTime=.6;spark(x,y,M,45);spark(x,y,G,25);halt()
  }
  if(k==='chip')spark(x,y,G,16);
  if(k==='copy')note('已复制位置。点粘贴或按 Ctrl+V。','Position copied. Paste with Ctrl+V.',2.2);
  if(k==='paste'){spark(x,y-8,Q,18);note('副本已留下。','Copy placed.',1)}
  if(k==='empty')note('先复制，再粘贴。','Copy first, then paste.');
  if(k==='blocked')note('这里不够高，出了隧道再放大。','Too low here. Grow outside.');
  if(k==='locked')note(s.tiny?'上传口只接收原尺寸。':'已经过了午夜，点右下角的时间。',s.tiny?'Restore your original size first.':'Midnight! Try the clock.');
  if(k==='rewind')spark(x,y,G,16);
  if(k==='jump'||k==='respawn'||k==='shrink')spark(x,y,M,6)
 }s.events=[];
}
function tick(delta){
 const dt2=min(.16,delta);t+=dt2;noticeTime-=dt2;hintTime-=dt2;shake=max(0,shake-dt2);
 for(let f of fx){f.x+=f.vx*dt2;f.y+=f.vy*dt2;f.vy+=136*dt2;f.life-=dt2}fx=fx.filter(f=>f.life>0);
 if(scene!=='play')return;
 if(s.finished){finishTime-=dt2;if(finishTime<=0)scene='clear';return}
 acc+=dt2;const held=Object.values(holds);let dir=Number(!!(keys.d||keys.arrowright||held.includes(1)))-Number(!!(keys.a||keys.arrowleft||held.includes(-1)));
 while(acc>=dt){step(s,dir);events();acc-=dt}
 if(s.age>=8&&s.age-dt2<8&&!s.i&&!s.bar&&s.x<200)hintTime=4;
}
function draw(){
 c.imageSmoothingEnabled=false;hot=[];pix(0,0,512,320,A);c.save();
 if(shake>0)c.translate(round(sin(t*214)*shake*9),round(cos(t*298)*shake*8));
 let active=scene==='start'?0:s.i;let night=active===2?!!s.night:active===9?!s.rewound:[3,6,7].includes(active);skyline(night,[0,1,0,0,2,3,1,2,0,0][active]);
 if(scene==='start'){title()}else{
  c.save();c.beginPath();c.rect(0,top,width,bottom-top);c.clip();props();mission();c.restore();dock();frame()
 }
 c.restore();if(!['start','play'].includes(scene))overlay();
 if(io.lines){c.globalAlpha=.05;for(let i=0;i<320;i+=2)pix(0,i,512,1,'#080934');c.globalAlpha=1}
}
function down(x,y,id=1){
 hover={x,y};let e={x,y,id};
 for(let i=hot.length-1;i>=0;i--){const b=hot[i];if(contains(b,x,y)){
  if(b.down){b.fn(e);events()}else heldBtn[id]=b;
  return
 }}
 if(scene==='start'){begin(store.finished?0:store.last||0);return}
 if(scene!=='play'||s.reset||s.finished||y<top||y>=bottom||drag)return;
 if(armed){moveItem(s,'bar',x,y);armed=false;tone('pick');spark(s.bar[0],s.bar[1],G,6);return}
 if(s.bar&&abs(x-s.bar[0])<70&&abs(y-s.bar[1])<15){drag={who:id,id:'bar',tap:false};return}
 if(s.win&&x>=s.win[0]&&x<=s.win[0]+s.win[2]&&y>=s.win[1]-4&&y<=s.win[1]+26){
  if(x>s.win[0]+s.win[2]-19&&y<s.win[1]+19){s.win=null;note('弹窗被关掉了。点重开恢复。','Popup closed. Reset to restore it.');return}
  drag={who:id,id:'window',dx:x-s.win[0],dy:y-s.win[1]};s.target=null;tone('pick');return
 }
 if(has(s,'goal')&&abs(x-s.goal[0])<29&&y>s.goal[1]-61&&y<s.goal[1]+7){drag={who:id,id:'goal',dx:x-s.goal[0],dy:y-s.goal[1]};s.dragged=true;return}
 if(x<305&&y<61&&y>34){hintTime=hintTime>0?0:4;noticeTime=0;return}
 s.target=x
}
function move(x,y,id=1){
 hover={x,y};if(!drag||drag.who!==id)return;
 if(drag.id==='bar'){
  if(drag.tap&&y<top+9)return;
  drag.tap=false;armed=false;noticeTime=0;moveItem(s,'bar',x,y)
 }else if(drag.id==='lift')moveItem(s,'lift',(x-drag.start)/drag.w);
 else moveItem(s,drag.id,x-drag.dx,y-drag.dy)
}
function up(x,y,id=1){
 delete holds[id];const b=heldBtn[id];delete heldBtn[id];
 if(b&&contains(b,x,y)){b.fn({x,y,id});events();return}
 if(drag&&drag.who===id){move(x,y,id);if(!drag.tap)tone('pick');drag=null;s.dragged=false}
}
function key(k,on=true,ctrl=false){
 k=k.toLowerCase();
 if(!on){delete keys[k];return}
 if(keys[k])return;keys[k]=1;
 if(k==='m'){muted=!muted;save();return}
 if(k==='escape'){
  if(scene==='help')scene='play';else if(scene==='rooms')scene=screenReturn;else scene='start';
  halt();return
 }
 if(scene==='start'&&(k==='enter'||k===' ')){begin(store.finished?0:store.last||0);return}
 if(scene==='clear'&&(k==='enter'||k===' ')){next();return}
 if(scene!=='play'||s.finished)return;
 if(k==='h'||k==='?'){hintTime=6;noticeTime=0}
 if(k==='r'){begin(s.i);return}
 if(k===' '||k==='arrowup'||k==='w'){if(!s.i)note('跳跃键不见了，找一截平台。','No jumping here. Find a platform.');jump(s)}
 if(k==='c')special(s,'copy');if(k==='v'&&has(s,'copy'))paste(s);
 if(k==='p')special(s,'pause');if(k==='n')special(s,'night');
 if(k==='f')special(s,'size');if(k==='t')special(s,'time');events()
}
function clickable(x,y){
 return hot.some(b=>contains(b,x,y))||scene==='start'||(s.win&&x>s.win[0]&&x<s.win[0]+s.win[2]&&abs(y-s.win[1]-8)<15)||(s.bar&&abs(x-s.bar[0])<71&&abs(y-s.bar[1])<15)||(has(s,'goal')&&abs(x-s.goal[0])<27&&abs(y-s.goal[1]+24)<28)
}
return {draw,tick,up,down,move,key,halt,clickable,begin,get info(){return {s,scene,hint:hintTime>0,hot,store,muted,drag,english}}}
}
