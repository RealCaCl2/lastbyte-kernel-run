function hit(x,y,w,h,key,fn,down=false){
 const b={x,y,w,h,key,fn,down};hot.push(b);return hover&&contains(b,hover.x,hover.y)
}
function contains(b,x,y){return x>=b.x&&y>=b.y&&x<b.x+b.w&&y<b.y+b.h}
function button(x,y,w,h,key,tit,fn,accent=null,small=false,down=false){
 const over=hit(x,y,w,h,key,fn,down);
 let color=accent?(over?W:accent):over?'#4c417c':'#2a2952',fg=accent?A:W;
 pix(x+2,y+2,w,h,A);edge(x,y,w,h,color,accent?A:'#655997');pix(x+2,y+1,w-4,1,accent?'#ffffff96':'#aba4f282');pix(x+2,y+h-3,w-4,2,'#070f394d');
 if(small)micro(tit,x+w/2,y+floor(h/2)-3,fg,1,.5);
 else label(tit,x+w/2,y+h/2,fg,12,'center',w-6);
}
function soundIcon(x,y){
 pix(x,y-2,3,5,M);for(let j=0;j<4;j++)pix(x+3+j,y-1-j,1,3+j*2,M);
 if(muted){micro('X',x+9,y-3,P)}else{pix(x+9,y-2,1,5,M);for(let j of [-1,1])pix(x+11,y+4*j,2,1,M);pix(x+13,y-3,1,7,M)}
}
function frame(){
 pix(0,0,512,top,A);pix(0,top-1,512,1,'#7167ad');pix(0,0,512,1,'#36345f');
 art(10,6,['mmmmmmmmmm..','mttttmtktkm.','mttttmtktkm.','mttttmttttm.','mmmmmmmmmmm.','mmmmmmmmmmm.','mwwwwwwwwwm.','mwtttttttwm.','mwwwwwwwwwm.','mwtttttttwm.','mwwwwwwwwwm.','mmmmmmmmmmm.'],{m:M,t:A,k:Q,w:W});
 micro('C:/LASTBYTE.EXE',28,9,W);
 if(scene==='play'||scene==='clear'||scene==='help'){
  pix(128,6,1,14,C);micro(num(s.i+1)+'/10',139,9,M);label(tr(s.m.title,s.m.en),182,12,W,12,'left',120)
 }else micro('CAMPUS OS',145,9,L);
 const about=scene==='play';if(about)button(313,3,25,19,'help','?',()=>{scene='help';halt()},null,true);
 button(344,3,29,19,'lang',english?'中':'EN',()=>{english=!english;save();noticeTime=0},null,!english);
 hit(379,1,31,22,'audio',()=>{muted=!muted;save();if(!muted)tone('pick')});soundIcon(386,12);
 const barOn=about&&has(s,'bar'),shrink=about&&has(s,'size');
 const over=hit(415,2,31,21,'minus',e=>{
   if(barOn){armed=true;drag={id:'bar',tap:true,who:e.id,x:e.x,y:e.y};note('往断口拖，或点一下缺口。','Drop it in the gap.',1.5)}
   else if(about){screenReturn=scene;scene='rooms';halt()}else if(scene==='start'){screenReturn='start';scene='rooms'}
 },true);
 edge(416,3,29,19,(barOn||over)?(armed?W:G):'#252449',barOn?Y:'#5d578e');
 if(!(barOn&&s.bar))pix(423,14,15,3,barOn||over?A:W);else{for(let i=0;i<4;i++)pix(423+i*4,14,2,2,A)}
 if(barOn&&!s.bar){pix(418+floor(t*14)%24,4,3,1,W)}
 const over2=hit(447,2,28,21,'resize',()=>{if(shrink)special(s,'size');else if(about)note('这个窗口已经足够大了。','Already maximized.')});
 edge(447,3,28,19,shrink||over2?Q:'#252449','#655996');const z=shrink||over2?A:W;
 edge(456,7,11,11,nullOr(shrink||over2),z,0);pix(456,8,11,1,z);if(shrink&&s.tiny){pix(453,11,9,8,z);pix(454,13,7,5,Q)}
 button(478,3,29,19,'home','X',()=>{if(scene!=='start'){scene='start';halt()}else{tone('scan');shake=.16}},P,true);
}
function nullOr(q){return q?Q:'#252449'}
function title(){
 // Live desktop, no cover art or external images.
 platform({x:0,y:226,w:199,h:47,solid:true});platform({x:309,y:226,w:203,h:47,solid:true});
 paper(101,226,1,false,false,false,false,2+sin(t*2)*.02);portal(436,226);chip(245,217);
 c.save();c.globalAlpha=.65;pix(0,26,311,125,'#130d351c');c.restore();
 pix(24,44,143,15,A);micro('> STUDENT_01   23:59',31,48,M);
 const x=23,y=67;
 micro('LASTBYTE',x+3,y+7,A,6,0,1);micro('LASTBYTE',x+1,y+4,P,6,0,1);
 micro('LASTBYTE',x,y,W,6,0,1);micro('BYTE',x+144,y,M,6,0,1);
 pix(x+1,y+48,282,1,A);pix(x+1,y+50,282,1,M);
 edge(23,125,111,27,A,W);label(tr('末 班 提 交','LAST SUBMIT'),78,138,G,15,'center',103,900);
 micro('1.0',145,133,W);for(let i=0;i<17;i++)pix(172+i*4,131,2,i%3===0?14:10,A);
 if(sin(t*3)>0)pix(245,131,6,13,M);
 pix(24,159,english?285:275,19,A);
 label(tr('午夜前，送一份走丢的作业穿过电脑桌面。','Guide a lost assignment through a broken desktop.'),32,168,W,12,'left',271);
 const ty=round(sin(t*2)*3);
 pix(324,43+ty,107,16,A);micro('MISSING: 1 FILE',333,47+ty,G);
 for(let k=0;k<10;k++)pix(208+10*k,225,4,1,G);
 pix(0,273,512,47,A);pix(0,273,512,1,D);
 button(14,282,153,29,'start',store.last&&store.finished!==true?tr('▶  继续游戏','▶  RESUME'):tr('▶  开始游戏','▶  START'),()=>begin(store.finished?0:store.last||0),M);
 button(177,282,106,29,'rooms',tr('关卡目录','ROOMS'),()=>{screenReturn='start';scene='rooms'});
 micro('CHIPS '+num((store.chips||[]).filter(Boolean).length)+'/10',308,294,G);micro('ENTER >',451,294,M);
 frame()
}
function dock(){
 pix(0,273,512,47,A);pix(0,273,512,1,'#7269a4');pix(0,275,512,1,'#24234a');
 function arrow(x,k,q){
  const down=Object.values(holds).includes(q)||pressed[q<0?'a':'d'];button(x,280,43,33,k,'',e=>{holds[e.id]=q;s.target=null},down?M:null,false,true);
  let mid=x+21;for(let u=0;u<7;u++)pix(mid+(u-4)*q,290+u,2,14-u*2,down?A:W);pix(mid-8*q-(q<0?10:0),295,10,4,down?A:W)
 }
 arrow(9,'left',-1);arrow(56,'right',1);
 if(s.i===0){edge(104,280,53,33,'#171633','#424267');micro('NO JMP',130,294,F,1,.5);hit(104,280,54,33,'nojump',()=>note('这一关没有跳跃键。','Jump is missing.'))}
 else button(104,280,53,33,'jump',tr('跳','JUMP'),()=>jump(s),null,english,true);
 pix(168,281,1,30,D);
 let xx=178;
 if(has(s,'copy')){
  button(xx,282,44,28,'copy',tr('复制','COPY'),()=>special(s,'copy'),s.copy?Q:null,english);xx+=48;
  button(xx,282,44,28,'paste',tr('粘贴','PASTE'),()=>paste(s),s.copy?M:null,english);xx+=51;
 }
 if(has(s,'lift')){
  let barW=s.i===8?66:123;
  const x=xx+20;soundIcon(xx,297);pix(x,295,barW,4,D);pix(x,295,round(barW*s.lift),4,Q);edge(x+round(barW*s.lift)-4,288,9,18,W,A);hit(x-7,279,barW+14,36,'lift',p=>{drag={id:'lift',who:p.id,start:x,w:barW};moveItem(s,'lift',(p.x-x)/barW)},true);
  xx=x+barW+10
 }
 if(has(s,'night')){button(xx,281,95,30,'night',s.night?tr('切换到白天','DAY MODE'):tr('切换到夜晚','DARK MODE'),()=>special(s,'night'),s.night?G:L,english);xx+=102}
 if(has(s,'pause')){button(xx,281,95,30,'pause',s.paused?tr('▶  继续','PLAY'):tr('Ⅱ  暂停','PAUSE'),()=>special(s,'pause'),s.paused?M:null,english);xx+=101}
 if(xx===178)micro(s.i===0?'[A/D]  +  DRAG':s.i===7?'DRAG + DROP':'[A/D]  [SPACE]',180,293,M);
 if(!has(s,'time')&&xx<327){let q=354;chip(q,296);micro(s.star?'1/1':'0/1',q+11,293,s.star?G:F)}
 if(has(s,'time'))button(309,282,78,28,'time',s.rewound?'23:59':'00:00',()=>special(s,'time'),s.rewound?M:P,true);
 button(399,282,46,28,'retry',tr('重开','RESET'),()=>begin(s.i),null,english);
 button(449,282,54,28,'rooms',tr('选关','ROOMS'),()=>{screenReturn='play';scene='rooms';halt()},null,english)
}
function mission(){
 let first=s.m.mission,second=s.m.eng;
 if(hintTime>0){first=s.m.hint;second=s.m.hintEn}
 if(noticeTime>0){first=second=notice}
 const str=tr(first,second),w=min(480,max(146,round(Array.from(str).reduce((a,x)=>a+(x.charCodeAt(0)>255?12:6.45),0))+30));
 pix(12,36,w,22,'#090c24eb');pix(12,36,3,22,noticeTime>0?G:M);
 micro('>',20,44,noticeTime>0?G:M);label(str,32,47,noticeTime>0?G:W,12,'left',w-25,600);
 if(!s.i&&!s.bar&&!s.falls&&!armed){
  const k=round(3*sin(t*4));pix(429,34+k,3,10,Y);for(let x=0;x<5;x++)pix(430-x,31+x+k,x*2+1,1,Y);
  if(s.age>4) {edge(376,52,109,18,A,G);label(tr('试着拽下横杠','DRAG THE MINUS'),430,61,G,11,'center',102)}
 }
 if(s.paused){micro('II',489,38,G,1,.5)}
 if(s.i===0&&s.bar&&abs(s.bar[0]-256)<18&&abs(s.bar[1]-212)<3&&s.x<109){
  const q=80+round(sin(t*5)*3);pix(q,191,53,15,A);micro('D   >>>',q+6,195,M)
 }
 if(s.i===4&&s.falls===0&&s.age<4&&s.win&&s.win[1]===91){micro('DRAG ME',s.win[0]+s.win[2]*.5,s.win[1]-12,G,1,.5)}
 if(drag?.id==='bar'&&drag.tap)star(430,46,G)
}
function modal(winW,winH,titleText,sub){
 hot=[];pix(0,0,width,height,'#06071d98');const x=(512-winW)/2,y=(320-winH)/2;
 pix(x+5,y+5,winW,winH,A);edge(x,y,winW,winH,A,M);
 pix(x+3,y+3,winW-6,20,'#353181');micro(sub,x+12,y+10,W);
 label(titleText,256,y+48,W,18,'center',winW-25,900);return [x,y]
}
function overlay(){
 if(scene==='help'){
  let [x,y]=modal(414,212,tr('桌面生存指南','Desktop field guide'),'README.TXT');
  const l=english?['Move with A/D or arrows. Space jumps from room 02.','Or tap a destination and use the on-screen controls.','Gold chips are optional. A fall resets only the file.','TIP  '+s.m.hintEn]:['用 A、D 或左右键走，第二关起可以用空格跳跃。','也可以按住下方方向键，或点击地面，让纸片自己走。','金色芯片是额外挑战。掉下去会回到起点，机关保留。','本关提示  '+s.m.hint];
  l.forEach((a,i)=>label(a,x+16,y+78+i*22,i===3?G:W,12,'left',382,500));
  button(163,y+170,186,29,'back',tr('返回桌面','RESUME'),()=>{scene='play';hintTime=6},M)
 }
 if(scene==='rooms'){
  let [x,y]=modal(452,239,tr('关卡目录','Room directory'),'C:/CAMPUS/PUZZLES');
  for(let i=0;i<10;i++){
   const xx=x+15+i%5*85,yy=y+72+floor(i/5)*54;
   const picked=!!store.done?.[i],collected=!!store.chips?.[i];
   button(xx,yy,80,48,'room'+i,'',()=>begin(i),picked?M:null);
   micro(num(i+1),xx+9,yy+8,picked?A:L);
   if(collected)chip(xx+65,yy+11);else if(picked)micro('OK',xx+56,yy+8,A);
   label(tr(maps[i].title,maps[i].en),xx+40,yy+31,picked?A:W,11,'center',71)
  }
  button(149,y+190,214,29,'back',tr('返回','BACK'),()=>scene=screenReturn)
 }
 if(scene==='clear'){
  const last=s.i===maps.length-1;
  let [x,y]=modal(373,212,last?tr('提交成功！','Upload complete!'):tr('传送成功','Packet delivered'),'UPLOAD.LOG    /   '+num(s.i+1)+' OF 10');
  chip(167,y+80);micro(s.star?'1/1':'0/1',183,y+77,s.star?G:F);micro('FALLS '+num(s.falls),231,y+77,L);micro(s.age.toFixed(1)+' S',304,y+77,M);
  label(tr(s.m.lesson,s.m.lessonEn),256,y+119,'#cccfee',12,'center',338,500);
  if(last)label(tr('十关旅程结束。再来收齐所有芯片吧。','End of the desktop. Can you get all ten chips?'),256,y+141,G,11,'center');
  button(x+18,y+164,119,32,'replay',tr('再来一次','RETRY'),()=>begin(s.i));
  button(x+148,y+164,207,32,'next',last?tr('查看关卡','ALL ROOMS'):tr('下一关   →','NEXT   >'),next,M)
 }
}
