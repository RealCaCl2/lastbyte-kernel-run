// One permanent toolbar. No room selects a special control or highlights a solution.
function toggleScan(){scan=!scan;save();tone('pick');note(scan?'已显示本步的落点。':'已隐藏轨迹。',scan?'Move preview on.':'Move preview off.',1.3)}
function frame(){
  pix(0,0,512,26,A);pix(0,25,512,1,'#7167ad');pix(0,0,512,1,'#36345f');
  art(9,6,['mmmmmmmmmm..','mttttmtktkm.','mttttmtktkm.','mttttmttttm.','mmmmmmmmmmm.','mmmmmmmmmmm.','mwwwwwwwwwm.','mwtttttttwm.','mwwwwwwwwwm.','mwtttttttwm.','mwtttttttwm.','mmmmmmmmmmm.'],{m:M,t:A,k:Q,w:W});
  micro('C:/LASTBYTE.EXE',27,9,W);
  pix(125,6,1,14,C);
  if(scene==='start'){micro('ROOT / STICKY KEYS',136,9,M)}
  else{micro(num(s.i+1)+'/10',135,9,M);label(tr(s.m.zh,s.m.en),179,12,W,12,'left',122)}
  button(307,3,29,19,'help','?',()=>viewScene('help'),null,true);
  button(342,3,31,19,'lang',english?'中':'EN',()=>{english=!english;save();noticeTime=0},null,!english);
  hit(376,1,32,22,'audio',()=>{muted=!muted;save();tone('pick')});soundIcon(385,12);
  let bar=scene==='play',over=hit(411,2,32,21,'bar',e=>{
    if(!bar){viewScene('rooms');return}
    if(!won(s.n))drag={type:'bar',id:e.id,sx:e.x,sy:e.y,x:e.x,y:e.y,moved:false,from:0}
  },true);
  edge(412,3,30,19,armed?G:over?'#51425f':'#2a2649',bar?Y:'#655996');
  pix(419,13,16,3,armed?A:bar?G:W);
  over=hit(445,2,30,21,'preview',()=>scene==='play'?toggleScan():viewScene('help'));
  edge(446,3,28,19,scan&&bar?Q:over?'#515583':'#29284e','#655996');
  const col=scan&&bar?A:W;
  corners(460,12,6,col,5);pix(459,11,3,3,col);
  button(478,3,29,19,'home','X',()=>scene==='start'?viewScene('help'):viewScene('start'),P,true);
}
function title(){
  for(let [x,w] of [[0,198],[311,201]]){
    pix(x,226,w,47,'#0b0d26');pix(x,226,w,2,'#bdffdb');pix(x,228,w,3,'#40c8b2');pix(x,231,w,2,'#206580');
    for(let j=x;j<x+w-15;j+=24){pix(j+3,236,18,5,'#2d3153');pix(j+5,237,8,1,'#695a98');pix(j+4,243,1,27,D);pix(j+6,243,18,2,B);seg(j+13,243,j+13,254,D);seg(j+13,254,j+17,258,D);pix(j+16,258,3,3,j%3?C:L)}
  }
  paper(99,225,1,true,false,false,false,2);
  paper(348,225,-1,false,false,false,true,1.5);portal(453,226);jewel(254,214+round(sin(t*3)*2));
  for(let k=0;k<10;k++)pix(206+k*10,225,4,1,G);
  pix(24,44,151,15,A);micro('> STUDENT_01   23:59',31,48,M);
  let x=23,y=67;
  micro('LASTBYTE',x+3,y+7,A,6,0,1);micro('LASTBYTE',x+1,y+4,P,6,0,1);
  micro('LASTBYTE',x,y,W,6,0,1);micro('BYTE',x+144,y,M,6,0,1);
  pix(x+1,y+48,282,1,A);pix(x+1,y+50,282,1,M);
  edge(23,125,111,27,A,W);label(tr('末 班 提 交','LAST SUBMIT'),78,138,G,15,'center',103,900);
  edge(141,125,112,27,A,P);label(tr('内核挑战','KERNEL RUN'),197,138,'#ffa3c0',14,'center',99,900);
  micro('2.0',263,135,W);if(sin(t*3)>0)pix(285,133,6,12,M);
  pix(24,159,english?283:261,19,A);
  label(tr('方向键卡住了。两份文件，只有一份能上传。','Stuck keys. Two files. One upload.'),31,168,W,12,'left',276);
  const ty=round(sin(t*2)*3);
  pix(339,43+ty,126,16,A);micro('STICKY KEYS / ON',351,47+ty,G);
  pix(0,273,512,47,A);pix(0,273,512,1,D);
  button(13,282,146,29,'start',validIndex(store.progress?.room)&&store.progress?.sequence?.length?tr('▶  继续挑战','▶  RESUME'):tr('▶  开始挑战','▶  START'),launch,M);
  button(168,282,100,29,'rooms',tr('选关','ROOMS'),()=>viewScene('rooms'));
  button(277,282,87,29,'guide',tr('规则','RULES'),()=>viewScene('help'));
  micro('CLEAR '+num(cleared())+'/10',381,287,M);micro('CHIPS '+num(gilded())+'/10',381,300,G);
  chip(479,296);frame();
}
const tools=[
  ['白文件','收集绿钻后','由它进入上传口','WHITE FILE','Collect the data.','Upload this file.'],
  ['蓝副本','也能收集绿钻','能挡住白文件','BLUE COPY','Collect data or','block the white.'],
  ['移动','滑到撞墙才停','两份文件可互挡','MOVEMENT','Slide to a wall.','Files block files.'],
  ['绿钻','两个文件都能拿','集齐后解锁出口','DATA','Either file can','pick these up.'],
  ['金芯片','额外收集目标','不影响通关','CHIP','Optional bonus','for a longer run.'],
  ['上传口','收齐全部绿钻','白文件滑入即可','UPLOAD','After all data,','slide white here.'],
  ['挡板槽','拖入右上角的 —','点已放的可收回','BRAKE SLOT','Drag the minus.','Tap to remove.'],
  ['电路开关','滑过圆形开关','同字母的门翻转','TOGGLE','Cross a circle to','flip its gates.'],
  ['电路门','实线阻挡通行','虚线表示已开','GATE','Bars block files.','Corners are open.'],
  ['压力板','停在 P 板上','另一个才能过门','HOLD PAD','Park one on P','to open its gate.'],
  ['传送口','穿过另一个出口','保持原滑行方向','WORMHOLE','Warp and keep','your direction.'],
  ['单向带','经过时会立刻','按箭头方向转弯','ROUTER','Turns files in','arrow direction.'],
  ['挡板','挡在文件前面','可移动或收回','BRAKE','Stops a slide.','Drag to relocate.'],
  ['交换控制','Tab 切到另一份','位置保持不变','SWITCH','Tab changes','the active file.'],
  ['预览','点方框查看','四个方向的落点','PREVIEW','Show all four','landing spots.'],
  ['内存墙','墙前一格停住','边界也会挡住你','WALL','Files stop just','before a wall.']
];
function description(n){
  if(armed||drag?.type==='bar')return tools[6];
  let i=focusTime>0?inspect:hover?atCell(hover.x,hover.y):-1;
  if(i>=0){
    if(K.pos(n)===i)return tools[0];if(K.twin(n)===i)return tools[1];
    const k=s.m.board[i];
    if(k==='-'&&s.m.stop[K.anchor(n)]===i)return tools[12];
    if(k==='+'&&(K.flags(n)&s.m.bits[i])||k==='*'&&shining(n))return tools[2];
    const desc={'+':3,'*':4,G:5,'-':6,a:7,b:7,A:8,B:8,p:9,P:9,O:10,'>':11,'<':11,'#':15};
    if(desc[k])return tools[desc[k]];
  }
  if(hover&&hover.y<26&&hover.x>=411&&hover.x<476)return tools[hover.x<445?6:14];
  if(hover&&hover.y>274&&hover.x>=170&&hover.x<240)return tools[13];
  return tools[2];
}
function status(){
  const m=s.m,n=flight?flight.vis:s.n,blue=!!(K.flags(n)&K.BLUE),color=blue?Q:W;
  const numGot=K.count(m.all&K.flags(n)),total=K.count(m.all);
  let message=tr('收齐绿钻，让白文件滑进上传口。','Collect the data, slide white to the upload gate.');
  if(armed)message=tr('选择一个黄框槽位。再点横杠可取消。','Pick a yellow socket, or tap minus to cancel.');
  if(noticeTime>0)message=notice;
  edge(7,30,368,24,'#0a0a25f5','#424473',2);
  micro('>',14,39,noticeTime>0?G:M);
  label(message,26,42,noticeTime>0?G:W,12,'left',341);
  edge(382,30,122,24,'#0c0a27fb','#434573',2);
  jewel(396,42,true,6);micro(numGot+'/'+total,409,39,M);chip(452,42);micro(shining(n)?'1/1':'0/1',466,39,shining(n)?G:'#b6b1d8');
  edge(382,58,122,49,'#090e28de',blue?Q:'#9691c8',3);
  paper(405,94,1,false,false,false,blue,1);
  micro(pending.length?'Q +'+pending.length:'FOCUS',430,68,blue?Q:M);label(blue?tr('蓝副本','Blue copy'):tr('白文件','White file'),430,89,color,13,'left',69,800);
  edge(382,113,122,63,'#0b0b28e8','#70629c',3);
  label(tr('步数','Moves'),392,132,W,12,'left',53);
  micro(s.undo.length<=99?num(s.undo.length):s.undo.length,492,124,M,s.undo.length<100?2:1,1);
  pix(390,146,106,1,'#363962');
  label(tr('最短','Par'),389,160,L,11);micro(num(m.par),417,157,W);
  label(tr('最佳','Best'),444,160,L,11);micro(record(s.i).moves?num(record(s.i).moves):'--',494,157,W,1,1);
  edge(382,182,122,85,'#0c0c28ed','#60558d',3);
  const desc=description(n),j=english?3:0;
  pix(386,186,114,19,'#2d2958');micro('>',392,192,M);
  label(desc[j],404,195,M,12,'left',93,800);
  label(desc[j+1],392,220,W,12,'left',104,650);label(desc[j+2],392,238,W,12,'left',104,650);
  micro('?',393,253,G);label(tr('查看全部规则','Full rules'),405,256,'#bcbde4',10,'left',88);
  hit(383,245,120,22,'rules',()=>viewScene('help'));
}
function dock(){
  pix(0,273,512,47,A);pix(0,273,512,1,'#7366ae');pix(0,275,512,1,'#202042');
  for(let i=0;i<4;i++){
    const d=[3,0,2,1][i],x=7+i*38;
    const lit=s.lastTool===d&&s.flash>0;
    button(x,281,34,30,'move'+d,'',()=>act(d),lit?M:null);
    const col=lit?A:W;caret(x+16+dx[d]*3,295+dy[d]*3,d,col,6,3);
    pix(x+17-(dx[d]?7:1),296-(dy[d]?7:1),dx[d]?14:3,dy[d]?14:3,col)
  }
  pix(160,281,1,31,D);
  button(167,281,75,30,'tab',tr('Tab 切换','Tab Swap'),()=>act(4),s.lastTool===4&&s.flash>0?Q:null);
  button(249,281,59,30,'undo',tr('撤销 Z','Undo Z'),undo);
  button(315,281,58,30,'reset',tr('重开 R','Reset R'),()=>jumpTo(s.i));
  button(380,281,58,30,'rooms',tr('选关','Rooms'),()=>viewScene('rooms'));
  button(445,281,59,30,'hint',tr('提示 H','Hint H'),()=>helpStep());
}

function overlay(){
  if(scene==='rooms'){
    let [x,y]=modal(476,254,tr('内核挑战  /  选关','Kernel run  /  Rooms'),'ROOT / MEMORY    '+num(cleared())+' OF 10');
    for(let i=0;i<10;i++){
      const xx=x+13+i%5*91,yy=y+68+floor(i/5)*60;
      const r=rooms[i],rec=record(i),done=!!rec.moves,fg=done?A:W;
      button(xx,yy,83,53,'room'+i,'',()=>roomSelect(i),done?M:null);
      micro(num(i+1),xx+8,yy+6,done?A:M);
      if(rec.gold)chip(xx+68,yy+10);
      else if(done)micro('OK',xx+56,yy+6,A);
      label(tr(r.zh,r.en),xx+41,yy+25,fg,11,'center',75);
      micro('PAR '+num(r.par),xx+42,yy+37,done?B:L,1,.5);
    }
    label(tr('所有关卡开放。PAR 表示最短通关步数。','All rooms open. PAR is the minimum number of moves.'),256,y+195,W,11,'center',432);
    button(150,y+211,212,30,'back',tr('返回','BACK'),()=>scene=screenReturn);
  }
  if(scene==='help'){
    const [x,y]=modal(466,274,helpPage?tr('桌面元件','Components'):tr('粘滞键已开启','Sticky keys are on'),'README.TXT    /    0'+(helpPage+1)+' OF 02');
    const rows=helpPage?[
      ['A / B','滑过圆形开关，同字母的栅栏立刻反转。','Cross a round switch to toggle matching gates.'],
      ['P','一份文件停在压力板上，另一份才能穿过 P 门。','Park a file on the P pad to open the P gate.'],
      ['O','紫色传送口成对相连。穿过后继续朝原方向滑。','Paired purple portals preserve slide direction.'],
      ['> <','碰到青色箭头，文件立即转向。','Cyan arrows turn the file in mid-slide.'],
      ['[ ]','点右上方框或按 Q，查看四个方向的落点。','Click the square or press Q to preview stops.'],
      ['H','提示只给一步。按 Shift + H 可按金芯片路线提示。','H gives one step. Shift + H plans for the chip.']
    ]:[
      ['01','两份文件都能收集绿钻。收齐后让白文件进入上传口。','Both files collect data. Slide white into the open gate.'],
      ['WASD','按方向键、滑动画面或点同一行列。撞到障碍才停。','Arrow keys, swipes or taps slide a file until blocked.'],
      ['TAB','切换白文件和蓝副本。另一份文件能挡住你。','Switch files. The parked file can stop your slide.'],
      ['-','将右上角横杠拖进黄框当挡板，或直接点槽位。','Drag the minus into a socket, or tap the socket.'],
      ['1 2 3','数字键放置挡板，再按一次收回。每次只有一块。','Press 1, 2 or 3 to move the brake. Repeat to stow.'],
      ['Z / Y','撤销和重做。不限步数，金芯片可选。','Undo or redo. No move cap. Gold chips are optional.']
    ];
    rows.forEach(([key,zh,en],i)=>{
      const yy=y+67+i*25;
      edge(x+17,yy,61,20,'#2b2855','#534c8c',2);
      micro(key,x+48,yy+7,i%2?Q:G,1,.5);
      label(tr(zh,en),x+88,yy+10,W,12,'left',357,550);
    });
    button(x+16,y+226,148,32,'page',helpPage?tr('← 操作','< Controls'):tr('元件说明 →','Components >'),()=>{helpPage=1-helpPage});
    button(x+173,y+226,105,32,'chipHint',screenReturn==='play'?tr('芯片提示','Chip hint'):tr('选关','Rooms'),()=>{
      scene=screenReturn;if(scene==='play')helpStep(true);else viewScene('rooms')
    });
    button(x+287,y+226,162,32,'back',tr('返回','Resume'),()=>scene=screenReturn,M)
  }
  if(scene==='clear'){
    const last=s.i===rooms.length-1,all=cleared()===rooms.length;
    const steps=s.undo.length,perfect=steps===(shining(s.n)?s.m.gold:s.m.par);
    let [x,y]=modal(390,234,perfect?tr('最短路径！','Optimal route!'):all?tr('全部提交成功！','All files uploaded!'):tr('上传成功','File uploaded'),'UPLOAD.LOG   /   '+num(s.i+1)+' OF 10');
    for(let j of [-1,1])star(256+103*j,y+47,perfect?G:M,4);
    const details=[[tr('本次步数','Moves'),steps,M],[tr('最短通关','Minimum'),s.m.par,W],[tr('带芯片最短','With chip'),s.m.gold,G]];
    details.forEach(([q,v,col],i)=>{
      let left=x+16+i*121;edge(left,y+72,113,52,B,D);label(q,left+56,y+85,col,11,'center');micro(String(v),left+56,y+98,col,2,.5)
    });
    if(shining(s.n))chip(x+281,y+105);
    const news=shining(s.n)?tr('芯片已回收','Chip secured'):tr('金芯片还在桌面上','Gold chip still on the desktop');
    label(news+'    /    '+gilded()+'  '+tr('枚已收集','of 10 collected'),256,y+145,G,12,'center',353);
    label(s.aided?tr('本次使用了提示。','Hint used this run.'):tr('本次未使用提示。','No hints used this run.'),256,y+163,'#acaad3',11,'center');
    button(x+15,y+184,123,32,'again',tr('再试一次','Retry'),()=>jumpTo(s.i));
    button(x+146,y+184,228,32,'next',last?tr('查看关卡','Rooms'):tr('下一关   →','Next room  >'),next,M)
  }
}
function draw(){
  hot=[];c.imageSmoothingEnabled=false;pix(0,0,width,height,A);
  let menu=scene==='start'||((scene==='help'||scene==='rooms')&&screenReturn==='start');
  let i=menu?0:s.i;
  skyline(!menu&&[2,3,5,6,8,9].includes(i),[0,1,0,1,2,3,2,1,2,0][i]);
  if(menu)title();
  else{drawBoard();status();dock();frame()}
  if(scene!=='start'&&scene!=='play')overlay();
  if(io.lines){c.globalAlpha=.045;for(let y=0;y<320;y+=2)pix(0,y,512,1,'#080934');c.globalAlpha=1}
}
