// LAST BYTE — an operating system that you can stand on.
const width=512,height=320,top=26,bottom=273;
const {sin,cos,abs,PI,floor,ceil,min,max,round,hypot}=Math;
const limit=(v,a,b)=>max(a,min(b,v));
const map=(title,en,mission,eng,hint,hintEn,lesson,lessonEn,tools,blocks,bonus,extra={})=>({title,en,mission,eng,hint,hintEn,lesson,lessonEn,tools,blocks,bonus,...extra});
const maps=[
 map('少了一横','Missing link','没法跳。屏幕上还有一截平台。','No jump. Find the missing platform.','把右上角的「—」拖到断桥中间，再按住 →。','Drag the top-right minus into the gap. Hold Right.','最小化会收起窗口，文件仍然开着。','Minimize hides a window without closing it.','bar',[[0,212,193],[319,212,193]],[257,199]),
 map('音量升高','Turn it up','这部电梯没有上下键。','An elevator with no up button.','先走到中间，再把下方的音量拉大。也能用 ↑ 跳。','Stand on the center lift. Raise the volume slider.','音量条只调节游戏音效，不会改变系统音量。','This slider changes in-game volume only.','lift',[[0,222,148],[364,151,148]],[247,126],{lift:[147,218,222,151]}),
 map('另一半夜色','Night shift','白天和夜里，各有半条路。','Two skies. Two halves of the route.','到中间实心平台上再点月亮。↑ 或空格跳跃。','Jump to the middle. Click the moon to change layers.','深色模式改变应用的配色，也会改变这里的路。','Dark mode changes colors. Here it changes paths.','night',[[0,218,108],[207,194,99],[405,171,107]],[255,154],{phase:[[108,218,99,0],[305,194,100,1]]}),
 map('分身有数','Copy that','你一走开，门就关了。','The gate shuts when you leave.','站在黄色踏板上复制、粘贴自己，再往右走。','Stand on the pad. Copy, paste, then walk away.','Ctrl+C 复制，Ctrl+V 粘贴。复制件会留在原地。','Ctrl+C copies. Ctrl+V pastes a separate copy.','copy',[[0,211,512]],[266,174],{pad:[132,211],gate:348}),
 map('烦人的弹窗','Unwanted guest','这次，别急着关掉弹窗。','For once, keep the popup.','拖蓝色标题栏，把弹窗架在两岸之间。关错了就点重开。','Drag the blue title bar. Stand on the popup itself.','按住窗口标题栏拖动，能把窗口移到别处。','Drag a title bar to move its window.','window',[[0,216,152],[358,197,154]],[255,155],{win:[211,91,165]}),
 map('时间不同步','Time out','红色扫描线在动，你也可以动。','Stop the scan, keep yourself moving.','等红线升起来时点暂停。通过后再恢复时间。','Pause with a beam high. Play to let the next move.','暂停的是桌面动画，你仍然可以控制文件。','The desktop pauses. Your file stays in your hands.','pause',[[0,212,512]],[252,173],{beams:[158,349]}),
 map('小窗潜行','Small matters','要留下一个人，还要过一条缝。','Leave a copy. Slip under the ceiling.','在踏板上复制粘贴。点右上角方框缩小自己，出洞后放大。','Copy on the pad. Shrink with the square. Grow again outside.','还原窗口会改变显示尺寸，不改变文件内容。','Resizing a window leaves the file contents intact.','copy size',[[0,220,512],[166,90,170,117]],[268,213],{pad:[105,220],gate:376,needFull:true}),
 map('终点在逃','Moving target','谁规定一定是你过去？','Who said you have to cross?','鼠标按住右侧上传门，把它拖到你身边。','Grab the upload portal itself and drag it to you.','拖放的关键是找到可移动的对象。','Drag and drop starts with the right object.','goal',[[0,206,121],[388,206,124]],[94,170]),
 map('三个窗口','Overtime','三个控件，一次接力。','A relay between three controls.','把分身留在踏板上。站上电梯调大音量，拖横杠填平右边。','Copy onto the pad. Raise the lift. Bridge the last gap.','你可以同时移动窗口、粘贴副本和调节声音。','Combine the tools you have learned.','lift copy bar',[[0,226,147],[396,147,116]],[331,113],{lift:[146,123,226,147],pad:[94,226],gate:419}),
 map('最后一分钟','One more minute','服务器说超时了。谁在掌管时间？','Timed out. Who controls the clock?','先拖弹窗接路。等扫描线上升时暂停，再点击右下角的时间。','Bridge with the popup. Freeze the scan. Click the clock.','这里只能倒拨游戏里的钟。现实交稿，记得提前留档。','Only this clock rewinds. In real life, submit early.','window pause time',[[0,211,135],[334,183,178]],[235,146],{win:[210,79,158],beams:[287]})
];
const FPS=120,dt=1/FPS;
function startLevel(i){
 const m=maps[i];return {i,m,x:45,y:m.blocks[0][1],vx:0,vy:0,look:1,on:'b0',coyote:.1,buffer:0,air:0,age:0,tm:0,night:0,paused:false,lift:0,bar:null,win:m.win?.slice(),copy:null,echo:null,open:false,tiny:false,goal:[464,m.blocks.find(b=>b[0]<=464&&b[0]+b[2]>=464)[1]],target:null,star:false,reset:0,falls:0,finished:false,rewound:false,events:[],dragged:false}
}
const has=(s,k)=>s.m.tools.split(' ').includes(k);
const sizeOf=s=>s.tiny?{w:4,h:10}:{w:7,h:19};
function blocks(s){
 const p=s.m.blocks.map(([x,y,w,h],i)=>({id:'b'+i,x,y,w,h:h||bottom-y,solid:true}));
 if(s.m.phase)for(const [x,y,w,k] of s.m.phase)if(s.night===k)p.push({id:'phase'+k,x,y,w,h:10});
 if(s.m.lift){const [x,w,y,z]=s.m.lift;p.push({id:'lift',x,w,y:round(y+(z-y)*s.lift),h:12})}
 if(s.bar)p.push({id:'bar',x:s.bar[0]-67,y:s.bar[1],w:134,h:10});
 if(s.win)p.push({id:'win',x:s.win[0],y:s.win[1],w:s.win[2],h:58});
 if(s.m.gate&&!s.open)p.push({id:'gate',x:s.m.gate-6,y:top,w:12,h:bottom-top,solid:true});
 return p
}
function report(s,type,x=s.x,y=s.y){s.events.push({type,x,y})}
function switchOn(s){
 const v=s.m.pad;
 if(!v)return;
 const pressed=(p)=>!!p&&abs(p.x-v[0])<=18&&abs(p.y-v[1])<3;
 const was=s.open;s.open=pressed(s)||pressed(s.echo);if(was!==s.open)report(s,s.open?'open':'shut',s.m.gate,139)
}
function shiftGround(s,id,fn){
 const a=blocks(s).find(o=>o.id===id);fn();const b=blocks(s).find(o=>o.id===id);
 if(s.on===id&&a&&b){s.y=b.y;s.x=limit(s.x+b.x-a.x,7,505);if(s.m.gate&&!s.open&&a.x<s.m.gate)s.x=min(s.x,s.m.gate-13);s.target=null}
}
function special(s,k){
 if(!has(s,k)||s.finished||s.reset)return;
 if(k==='copy'){s.copy={x:s.x,y:s.y,tiny:s.tiny,look:s.look};report(s,'copy')}
 if(k==='night'){s.night=1-s.night;report(s,'flip')}
 if(k==='pause'){s.paused=!s.paused;report(s,'pause')}
 if(k==='time'){s.rewound=!s.rewound;report(s,'rewind',s.goal[0],s.goal[1]-25)}
 if(k==='size'){
  const blocked=s.tiny&&blocks(s).some(o=>o.solid&&s.x+7>o.x&&s.x-7<o.x+o.w&&s.y>o.y&&s.y-19<o.y+o.h);
  if(blocked){report(s,'blocked');return}
  s.tiny=!s.tiny;report(s,'shrink')
 }
}
function paste(s){
 if(s.copy&&!s.finished&&!s.reset){s.echo={...s.copy};report(s,'paste',s.echo.x,s.echo.y);switchOn(s)}else report(s,'empty')
}
function moveItem(s,id,x,y){
 if(!has(s,id)||s.finished||s.reset)return;
 if(id==='lift')shiftGround(s,'lift',()=>s.lift=limit(x,0,1));
 if(id==='bar'){
  const target=s.i===0?[256,212]:[332,147];
  if(abs(y-target[1])<22)y=target[1];if(abs(x-target[0])<30)x=target[0];
  s.bar=[limit(round(x),68,444),limit(round(y),76,258)];
  if(s.on==='bar')s.on=null
 }
 if(id==='window'&&s.win){
  const snap=s.i===4?[174,190]:[154,186];
  if(abs(x-snap[0])<23)x=snap[0];if(abs(y-snap[1])<18)y=snap[1];
  shiftGround(s,'win',()=>{s.win[0]=limit(round(x),0,width-s.win[2]);s.win[1]=limit(round(y),54,bottom-15)})
 }
 if(id==='goal'){s.goal=[limit(round(x),23,489),limit(round(y),107,264)]}
}
function beamH(s,j){return round(164+69*sin(s.tm*2.1+j*2.33-.9))}
function jump(s){if(!s.finished&&!s.reset&&s.i!==0)s.buffer=.15}
function miss(s,cause){if(s.reset||s.finished)return;s.reset=.44;s.falls++;s.target=null;s.star=false;report(s,cause)}
function step(s,dir){
 if(s.finished)return;
 s.age+=dt;if(!s.paused)s.tm+=dt;
 if(s.reset>0){
  s.reset-=dt;if(s.reset<=0){Object.assign(s,{reset:0,x:45,y:s.m.blocks[0][1],vx:0,vy:0,on:'b0',coyote:.09,buffer:0,look:1,air:0,tiny:false});report(s,'respawn');switchOn(s)}
  return
 }
 if(dir)s.target=null;
 if(s.target!==null){if(abs(s.target-s.x)<1.4)s.target=null;else dir=Math.sign(s.target-s.x)}
 switchOn(s);
 const {w,h}=sizeOf(s),tile=blocks(s);
 if(s.on&&!tile.some(b=>b.id===s.on&&s.x+w>b.x&&s.x-w<b.x+b.w&&abs(s.y-b.y)<.5))s.on=null;
 if(s.on)s.coyote=.078;else s.coyote=max(0,s.coyote-dt);
 if(s.buffer>0&&s.coyote>0){s.on=null;s.buffer=s.coyote=0;s.vy=-194;report(s,'jump')}
 s.buffer=max(0,s.buffer-dt);
 if(dir)s.look=dir;
 s.vx=dir*106;let xx=limit(s.x+s.vx*dt,w+1,width-w-1);
 for(let o of tile)if(o.solid&&s.y>o.y+.02&&s.y-h<o.y+o.h-.02){
  if(s.x<=o.x&&xx+w>o.x)xx=o.x-w;
  if(s.x>=o.x+o.w&&xx-w<o.x+o.w)xx=o.x+o.w+w;
 }
 s.x=xx;
 s.vy=min(328,s.vy+535*dt);
 let yy=s.y+s.vy*dt,land=null;
 for(const o of tile)if(xx+w>o.x&&xx-w<o.x+o.w){
  if(s.y<=o.y+.02&&yy>=o.y&&s.vy>=0){yy=o.y;land=o.id;s.vy=0}
  else if(o.solid&&s.vy<0&&s.y-h>=o.y+o.h-.02&&yy-h<o.y+o.h){yy=o.y+o.h+h;s.vy=0}
 }
 if(!s.on&&land&&s.air>.14)report(s,'land',s.x,yy);
 s.air=land?0:s.air+dt;s.y=yy;s.on=land;switchOn(s);
 if(s.y>bottom+5){miss(s,'lost');return}
 if(s.m.beams)for(let j=0;j<s.m.beams.length;j++)if(abs(s.x-s.m.beams[j])<w+2&&s.y-h<beamH(s,j)){miss(s,'scan');return}
 if(!s.star&&hypot(s.x-s.m.bonus[0],s.y-h*.5-s.m.bonus[1])<15){s.star=true;report(s,'chip',...s.m.bonus)}
 if(abs(s.x-s.goal[0])<17&&abs(s.y-h*.5-(s.goal[1]-15))<21){
  if((s.m.needFull&&s.tiny)||(has(s,'time')&&!s.rewound)){if(!s.stopped){report(s,'locked');s.stopped=true};return}
  if(!s.dragged){s.finished=true;report(s,'win',s.goal[0],s.goal[1]-15)}
 }else s.stopped=false
}
if(typeof module!=='undefined'&&module.exports)module.exports={maps,startLevel,special,paste,moveItem,jump,step,blocks,beamH};

