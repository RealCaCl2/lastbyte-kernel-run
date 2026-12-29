const {once}=require('node:events'),{spawn}=require('node:child_process');
const {a,canvas}=require('./preview.cjs')(),c=canvas.getContext('2d');
const ff=spawn('ffmpeg',['-y','-hide_banner','-loglevel','error','-f','rawvideo','-pixel_format','rgba','-video_size','512x320','-framerate','30','-i','pipe:0','-vf','scale=1536:960:flags=neighbor','-c:v','libx264','-pix_fmt','yuv420p','-crf','16','-preset','veryfast','-movflags','+faststart','-an','LASTBYTE-Kernel-Run-Preview.mp4'],{stdio:['pipe','ignore','inherit']});
const end=once(ff,'exit');let x=152,y=254,hold=0,bounce=0,n=0;
function cursor(){
 let px=Math.round(x),py=Math.round(y);
 c.save();c.translate(px,py);
 if(bounce>0){c.strokeStyle='#65ffce';c.lineWidth=2;c.beginPath();c.arc(0,0,15-bounce,0,6.3);c.stroke();bounce--}
 const ptr=['B','BB','BWB','BWWB','BWWWB','BWWWWB','BWWWWWB','BWWWWWWB','BWWWWWWWB','BWWWWBBBBB','BWWBWWB','BWB BWB','BB  BWWB','     BWB','     BBB'];ptr.forEach((r,j)=>[...r].forEach((z,i)=>{if(z!==' '){c.fillStyle=z==='B'?'#080927':hold?'#44ffce':'#fffdf0';c.fillRect(i,j,1,1)}}));c.restore();
}
async function go(frames,tx=x,ty=y,speed=1.36,visible=true){let x0=x,y0=y;for(let j=1;j<=frames;j++){
 let f=.5-.5*Math.cos(Math.PI*j/frames);x=x0+(tx-x0)*f;y=y0+(ty-y0)*f;
 if(visible)a.move(x,y);a.tick(speed/30);a.draw();if(visible)cursor();n++;
 if(!ff.stdin.write(Buffer.from(c.getImageData(0,0,512,320).data)))await once(ff.stdin,'drain')
}}
function down(){hold=1;bounce=12;a.down(x,y);a.draw()}
function up(){hold=0;a.up(x,y);a.draw()}
function click(){down();up()}

async function action(i){
 let el=a.info.hot.find(z=>z.key===(i===4?'tab':'move'+i));
 await go(7,el.x+el.w/2,el.y+el.h/2,1);click();
 await go(13,x,y,.85);
 while(a.info.flight)await go(1,x,y,.85);
 await go(3)
}
async function record(){
 await go(57,x,y,1,false);a.begin(2);a.draw();await go(12,113,277);
 await action(1);await action(4);
 await go(19,426,12);down();await go(22,351,202,1);up();await go(10);
 await action(2);await action(3);await go(19);
 a.begin(8);a.draw();await go(12,190,270);
 for(let i of [4,0,2,1,4,1,4,3])await action(i);
 await go(17);a.begin(9);a.draw();await go(17,105,292);
 for(let i of [3,0,2,1,4,3,2])await action(i);
 await go(16);console.log(n,n/30,a.info.s.undo.length);
 ff.stdin.end();const [code]=await end;process.exitCode=code;
}record().catch(e=>{console.error(e);ff.stdin.end();process.exitCode=1});
