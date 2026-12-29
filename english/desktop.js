// One permanent toolbar. No room selects a special control or highlights a solution.
function toggleScan(){scan=!scan;save();tone('pick');note(scan?'Showing landing spots.':'Landing spots hidden.',1.3)}
function frame(){
  pix(0,0,512,26,A);pix(0,25,512,1,'#7167ad');pix(0,0,512,1,'#36345f');
  art(9,6,['mmmmmmmmmm..','mttttmtktkm.','mttttmtktkm.','mttttmttttm.','mmmmmmmmmmm.','mmmmmmmmmmm.','mwwwwwwwwwm.','mwtttttttwm.','mwwwwwwwwwm.','mwtttttttwm.','mwtttttttwm.','mmmmmmmmmmm.'],{m:M,t:A,k:Q,w:W});
  micro('C:/LASTBYTE.EXE',27,9,W);
  pix(125,6,1,14,C);
  if(scene==='start'){micro('ROOT / CAMPUS OS',136,9,M)}
  else{micro(num(s.i+1)+'/10',135,9,M);label(s.m.name,179,12,W,12,'left',122)}
  button(307,3,66,19,'help','?  HELP',()=>viewScene('help'),null,true);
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
  edge(23,125,143,27,A,M,2);micro('KERNEL RUN',95,132,G,2,.5);
  edge(173,125,76,27,A,P,2);micro('10 ROOMS',211,135,'#ffa3c0',1,.5);
  micro('V2.0',260,135,W);if(sin(t*3)>0)pix(288,133,6,12,M);
  pix(24,159,263,19,A);
  label('Two files. One upload. Make every slide count.',32,168,W,12,'left',248);
  const ty=round(sin(t*2)*3);
  pix(339,43+ty,126,16,A);micro('STICKY KEYS / ON',351,47+ty,G);
  pix(0,273,512,47,A);pix(0,273,512,1,D);
  button(13,282,146,29,'start',validIndex(store.progress?.room)&&store.progress?.sequence?.length?'▶  RESUME':'▶  START',launch,M);
  button(168,282,100,29,'rooms','ROOMS',()=>viewScene('rooms'));
  button(277,282,87,29,'guide','RULES',()=>viewScene('help'));
  micro('ROOMS '+num(cleared())+'/10',381,287,M);micro('CHIPS '+num(gilded())+'/10',381,300,G);
  chip(479,296);frame();
}
const tools=[
  ["WHITE FILE","Collect diamonds.","Upload this file."],
  ["BLUE COPY","Grab diamonds or","block the white file."],
  ["MOVEMENT","Slide until you hit","a wall or a file."],
  ["DIAMOND","Either file can","collect diamonds."],
  ["GOLD CHIP","An optional","extra challenge."],
  ["UPLOAD GATE","Only the white","file can upload."],
  ["BRAKE SLOT","Drop the minus","sign into a slot."],
  ["SWITCH","Cross to toggle","matching gates."],
  ["GATE","Bars block you.","No bars? Go!"],
  ["PRESSURE PAD","Keep one file here","to open gate P."],
  ["PORTAL","Warp ahead in the","same direction."],
  ["CONVEYOR","Follow the arrow","as you slide."],
  ["BRAKE","Stops a file.","Tap to remove."],
  ["SWITCH FILES","Press Tab to play","as the other file."],
  ["PREVIEW","See where each","slide would end."],
  ["WALL","Files stop in the","cell before a wall."]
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
  let message='Collect all green diamonds. Upload the white file.';
  if(K.secured(m,n))message='Gate open! Slide the white file through it.';
  if(armed)message='Pick a yellow slot or tap the minus sign to cancel.';
  if(noticeTime>0)message=notice;
  edge(7,30,368,24,'#0a0a25f5','#424473',2);
  micro('>',14,39,noticeTime>0?G:M);
  label(message,26,42,noticeTime>0?G:W,12,'left',341);
  edge(382,30,122,24,'#0c0a27fb','#434573',2);
  jewel(396,42,true,6);micro(numGot+'/'+total,409,39,M);chip(452,42);micro(shining(n)?'1/1':'0/1',466,39,shining(n)?G:'#b6b1d8');
  edge(382,58,122,49,'#090e28de',blue?Q:'#9691c8',3);
  paper(405,94,1,false,false,false,blue,1);
  micro(pending.length?'QUEUE +'+pending.length:'ACTIVE',430,68,blue?Q:M);label(blue?'Blue copy':'White file',430,89,color,13,'left',69,800);
  edge(382,113,122,63,'#0b0b28e8','#70629c',3);
  label('Moves',392,132,W,12,'left',53);
  micro(s.undo.length<=99?num(s.undo.length):s.undo.length,492,124,M,s.undo.length<100?2:1,1);
  pix(390,146,106,1,'#363962');
  label('Par',389,160,L,11);micro(num(m.par),417,157,W);
  label('Best',444,160,L,11);micro(record(s.i).moves?num(record(s.i).moves):'--',494,157,W,1,1);
  edge(382,182,122,85,'#0c0c28ed','#60558d',3);
  const desc=description(n);
  pix(386,186,114,19,'#2d2958');micro('>',392,192,M);
  label(desc[0],404,195,M,12,'left',93,800);
  label(desc[1],392,220,W,12,'left',104,650);label(desc[2],392,238,W,12,'left',104,650);
  micro('?',393,253,G);label('How to play',405,256,'#bcbde4',10,'left',88);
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
  function shortcut(x,w,key,text,code,fn,accent=null){
    const cw=code.length>1?23:13;
    button(x,281,w,30,key,'',fn,accent);
    label(text,x+(w-cw)/2-1,296,accent?A:W,11,'center',w-cw-9,700);
    edge(x+w-cw-5,289,cw,14,A,accent?A:'#676398',2);
    micro(code,x+w-5-cw/2,293,accent?M:'#d6d8ff',1,.5);
  }
  shortcut(167,75,'tab','Swap','TAB',()=>act(4),s.lastTool===4&&s.flash>0?Q:null);
  shortcut(249,59,'undo','Undo','Z',undo);
  shortcut(315,58,'reset','Reset','R',()=>jumpTo(s.i));
  button(380,281,58,30,'rooms','Rooms',()=>viewScene('rooms'));
  shortcut(445,59,'hint','Hint','H',()=>helpStep());
}

function overlay(){
  if(scene==='rooms'){
    let [x,y]=modal(476,254,'Choose a Room','ROOT / MEMORY    '+num(cleared())+' OF 10');
    for(let i=0;i<10;i++){
      const xx=x+13+i%5*91,yy=y+68+floor(i/5)*60;
      const r=rooms[i],rec=record(i),done=!!rec.moves,fg=done?A:W;
      button(xx,yy,83,53,'room'+i,'',()=>roomSelect(i),done?M:null);
      micro(num(i+1),xx+8,yy+6,done?A:M);
      if(rec.gold)chip(xx+68,yy+10);
      else if(done)micro('OK',xx+56,yy+6,A);
      label(r.name,xx+41,yy+25,fg,11,'center',75);
      micro('PAR '+num(r.par),xx+42,yy+37,done?B:L,1,.5);
    }
    label('All rooms are unlocked. Par is the fewest moves needed to finish.',256,y+195,W,11,'center',432);
    button(150,y+211,212,30,'back','BACK',()=>scene=screenReturn);
  }
  if(scene==='help'){
    const [x,y]=modal(466,274,helpPage?'Board Mechanics':'How to Play','README.TXT    /    0'+(helpPage+1)+' OF 02');
    const rows=helpPage?[
      ['A / B','Cross a round switch to flip all gates with that letter.'],
      ['P','Leave one file on the pressure pad to keep gate P open.'],
      ['O','Purple portals send you out in the same direction.'],
      ['> <','Cyan arrows change your direction mid-slide.'],
      ['Q','Press Q or click the square to preview where you will stop.'],
      ['H','H suggests one move. Shift + H also targets the gold chip.']
    ]:[
      ['GOAL','Collect every green diamond, then upload the white file.'],
      ['WASD','Use WASD, arrow keys or swipes. Files slide until blocked.'],
      ['TAB','Switch files. Both can collect diamonds and stop each other.'],
      ['-','Drag the minus sign into a yellow slot to make a brake.'],
      ['1 2 3','Tap a slot or press its number. Repeat to remove the brake.'],
      ['Z / Y','Undo or redo any move. Gold chips are optional.']
    ];
    rows.forEach(([key,text],i)=>{
      const yy=y+67+i*25;
      edge(x+17,yy,61,20,'#2b2855','#534c8c',2);
      micro(key,x+48,yy+7,i%2?Q:G,1,.5);
      label(text,x+88,yy+10,W,12,'left',357,550);
    });
    button(x+16,y+226,148,32,'page',helpPage?'< Controls':'Mechanics >',()=>{helpPage=1-helpPage});
    button(x+173,y+226,105,32,'chipHint',screenReturn==='play'?'Chip Hint':'Rooms',()=>{
      scene=screenReturn;if(scene==='play')helpStep(true);else viewScene('rooms')
    });
    button(x+287,y+226,162,32,'back',screenReturn==='play'?'Resume':'Back',()=>scene=screenReturn,M)
  }
  if(scene==='clear'){
    const last=s.i===rooms.length-1,all=cleared()===rooms.length;
    const steps=s.undo.length,perfect=steps===(shining(s.n)?s.m.gold:s.m.par);
    let [x,y]=modal(390,234,perfect?'Perfect Route!':all?'All Rooms Clear!':'Upload Complete!','UPLOAD.LOG   /   '+num(s.i+1)+' OF 10');
    for(let j of [-1,1])star(256+103*j,y+47,perfect?G:M,4);
    const details=[['Your Moves',steps,M],['Par',s.m.par,W],['Chip Par',s.m.gold,G]];
    details.forEach(([q,v,col],i)=>{
      let left=x+16+i*121;edge(left,y+72,113,52,B,D);label(q,left+56,y+85,col,11,'center');micro(String(v),left+56,y+98,col,2,.5)
    });
    if(shining(s.n))chip(x+281,y+105);
    const news=shining(s.n)?'Chip secured':'Chip left behind';
    label(news+'    /    '+gilded()+' of 10 collected',256,y+145,G,12,'center',353);
    label(s.aided?'Hint used this run.':'Solved without hints.',256,y+163,'#acaad3',11,'center');
    button(x+15,y+184,123,32,'again','Retry',()=>jumpTo(s.i));
    button(x+146,y+184,228,32,'next',last?'Rooms':'Next Room  >',next,M)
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
