// Files move in whole turns. An animation may be interrupted by undo.
const validIndex=i=>Number.isInteger(i)&&i>=0&&i<rooms.length;
const record=i=>store.best?.[i]||{};
const cleared=()=>rooms.filter((_,i)=>record(i).moves).length;
const gilded=()=>rooms.filter((_,i)=>record(i).gold).length;
const won=n=>!!(K.flags(n)&K.WON);
const shining=n=>!!(K.flags(n)&K.GOLD);
const tone=k=>{if(!muted)io.beep(k,.62)};
function save(){
  store.en=english;store.muted=muted;store.scan=scan;
  io.write(store);
}
function snapshot(){
  store.last=s.i;
  if(won(s.n))delete store.progress;
  else store.progress={room:s.i,sequence:s.undo.map(e=>e.action),aided:s.aided};
  save();
}
function fresh(i){
  const m=rooms[i];return {i,m,n:m.start,undo:[],redo:[],aided:false,flash:0,trail:[],lastTool:-1,face:[1,-1]};
}
function halt(){keys={};held={};holds={};drag=null;pending=[];armed=false}
function jumpTo(i,resume=false){
  if(!validIndex(i))i=0;
  halt();s=fresh(i);scene='play';flight=null;fx=[];inspect=-1;
  shake=noticeTime=finishTime=focusTime=0;
  if(resume&&store.progress?.room===i&&Array.isArray(store.progress.sequence)){
    for(let action of store.progress.sequence.slice(0,4096)){
      if(!Number.isInteger(action)||action<0||action>8)break;
      const n=K.apply(s.m,s.n,action);if(n===s.n||won(n))break;
      s.undo.push({before:s.n,action});s.n=n;
    }
    s.aided=!!store.progress.aided;
  }
  snapshot();tone('go');
}
function launch(){
  const last=store.progress?.room;
  if(validIndex(last)){jumpTo(last,true);return}
  const i=rooms.findIndex((r,k)=>!record(k).moves);jumpTo(i===-1?0:i)
}
function note(zh,en,duration=2.2){notice=tr(zh,en);noticeTime=duration}
function puff(i,color,n=10){spark(cx(i),cy(i),color,n)}
function viewScene(name){
  if(scene==='play'&&won(s.n))return;
  halt();noticeTime=0;focusTime=0;
  if(name==='rooms'||name==='help')screenReturn=scene;
  scene=name;helpPage=0;
}
function roomSelect(i){
  if(s.i===i&&screenReturn==='play'&&!won(s.n)){scene='play';return}
  jumpTo(i,true);
}
function finish(){
  if(finishTime>0||!won(s.n))return;
  halt();let moves=s.undo.length;
  const stats=record(s.i);store.best??={};
  if(!stats.moves||stats.moves>moves)stats.moves=moves;
  if(shining(s.n)&&(!stats.gold||stats.gold>moves))stats.gold=moves;
  if(!s.aided)stats.solo=true;
  store.best[s.i]=stats;delete store.progress;
  finishTime=.74;puff(s.m.gate,M,42);puff(s.m.gate,G,17);tone('win');save();
}
function next(){
  if(s.i===rooms.length-1){screenReturn='start';scene='rooms'}else jumpTo(s.i+1)
}
function planned(){
  let n=s.n;for(let action of pending)n=K.apply(s.m,n,action);return n;
}
function setBar(k){
  if(scene!=='play')return;
  const future=planned(),to=k===K.anchor(future)?0:k;armed=false;
  if(to&&K.occupied(future,s.m.stop[to])){
    note('这个槽位有人，先把文件移开。','A file is in this slot. Move it first.');tone('lost');return;
  }
  act(5+to);
}
function act(action,redo=false){
  if(scene!=='play'||won(s.n))return;
  if(flight){if(pending.length<48)pending.push(action);return}
  const before=s.n,trace=[];
  const n=K.apply(s.m,before,action,trace);
  if(n===before){
    if(action<4){
      s.bump={dir:action,time:.14};tone('pick');
      if(trace.length>90)note('这是个死循环。','That path loops.');
    }
    return;
  }
  if(!redo)s.redo=[];
  s.undo.push({before,action});
  s.n=n;armed=false;noticeTime=0;focusTime=0;inspect=-1;
  s.lastTool=action;s.flash=.36;s.trail=[];
  if(action<4){
    flight={trace,index:0,partial:0,blue:!!(K.flags(n)&K.BLUE),vis:before};
    tone('pick');
  }else if(action===4){
    puff(K.active(n),K.flags(n)&K.BLUE?Q:W,9);tone('flip')
  }else{
    puff(s.m.stop[K.anchor(n)||K.anchor(before)],G,9);tone('paste')
  }
  if(!won(n))snapshot();
}
function undo(){
  if(!['clear','play'].includes(scene)||!s.undo.length)return;
  halt();scene='play';flight=null;finishTime=0;noticeTime=0;focusTime=0;fx=[];
  const e=s.undo.pop();s.redo.push(e.action);s.n=e.before;
  s.trail=[];s.flash=.28;s.lastTool=-1;s.bump=null;
  puff(K.active(s.n),L,9);tone('rewind');snapshot();
}
function forward(){
  if(!flight&&s.redo.length)act(s.redo.pop(),true);
}
function helpStep(wantGold=false){
  if(scene!=='play'||flight||won(s.n))return;
  const sol=K.solve(s.m,s.n,wantGold);
  if(!sol){
    note('当前位置没有可行路线。试试撤销几步。','No route from here. Undo a few moves.',4);return;
  }
  const labels=['向上滑','向右滑','向下滑','向左滑','按 Tab 切换文件','收回横杠','横杠放进 1 号槽','横杠放进 2 号槽','横杠放进 3 号槽'];
  const other=['Slide up','Slide right','Slide down','Slide left','Switch with Tab','Stow the minus','Minus to slot 1','Minus to slot 2','Minus to slot 3'];
  note((wantGold?'带芯片':'通关')+'还需 '+sol.length+' 步。下一步，'+labels[sol[0]]+'。',(wantGold?'Chip route':'Exit')+' in '+sol.length+' moves. Next, '+other[sol[0]]+'.',4.4);
  s.aided=true;snapshot();tone('pick');
}
function flightTick(dt){
  let f=flight;f.partial+=dt;
  while(flight){
    let e=f.trace[f.index],span=e.warp?.19:.084;
    if(f.partial<span)break;
    f.partial-=span;
    if(e.dir%2)s.face[+f.blue]=e.dir===1?1:-1;
    const p=e.to;
    let vis=f.blue?K.pack(K.pos(f.vis),p,e.f):K.pack(p,K.twin(f.vis),e.f);
    s.trail.push({from:e.from,to:p,warp:e.warp,life:.43,blue:f.blue});
    if(e.warp){puff(e.from,L);puff(p,L);tone('shrink')}
    if(e.f!==e.prev){
      const bits=e.f^e.prev;
      if(bits&(K.A|K.B)){
        puff(p,bits&K.A?P:Q);tone('open');
        for(let k=0;k<K.CELLS;k++)if(s.m.board[k]===(bits&K.A?'A':'B'))puff(k,bits&K.A?P:Q);
      }
      if(bits&(s.m.all|K.GOLD)){
        puff(p,bits&K.GOLD?G:M,15);tone('chip');
        if(!K.secured(s.m,f.vis)&&K.secured(s.m,vis)){puff(s.m.gate,M,15);tone('open')}
      }
    }
    f.vis=vis;
    if(++f.index===f.trace.length){
      flight=null;s.flash=.18;
      if(won(s.n))finish();
      else{
        if(K.active(s.n)===s.m.gate){
          if(!K.secured(s.m,s.n))note('上传口还在等剩下的绿钻。','The gate still needs the remaining data.');
          else note('上传口只接收白文件。','Only the white file can upload.');
        }
        while(!flight&&pending.length&&!won(s.n))act(pending.shift());
      }
      break
    }
  }
}
function tick(dt){
  dt=limit(dt,0,.14);t+=dt;
  if(scene!=='play')return;
  noticeTime-=dt;focusTime-=dt;s.flash-=dt;
  if(s.bump)s.bump.time-=dt;
  for(let z of s.trail)z.life-=dt;
  s.trail=s.trail.filter(z=>z.life>0);
  for(let q of fx){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=170*dt;q.life-=dt}
  fx=fx.filter(q=>q.life>0);
  if(flight)flightTick(dt*(1+min(1.15,pending.length*.28)));
  if(finishTime>0){
    finishTime-=dt;
    if(finishTime<=0){scene='clear';halt()}
  }
}
s=fresh(0);
