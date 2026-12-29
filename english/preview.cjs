const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas'),game=require('./make.cjs');
function boot(){const canvas=createCanvas(512,320);const a=game({canvas,make:createCanvas,read:()=>({}),write:()=>{},beep:()=>{},lines:true});a.draw();
 const shot=(n,k=2)=>{a.draw();const cv=createCanvas(512*k,320*k);let c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(canvas,0,0,cv.width,cv.height);fs.writeFileSync(n+'.png',cv.toBuffer('image/png'))};
 const time=d=>{for(let f=0;f<Math.round(d*60);f++)a.tick(1/60);a.draw()};return{a,canvas,shot,time}}
module.exports=boot;
if(require.main===module){
  const {a,shot,time}=boot();time(1);shot('title');
  const click=name=>{const b=a.info.hot.find(item=>item.key===name);a.down(b.x+6,b.y+5);a.up(b.x+6,b.y+5);a.draw()};
  click('rooms');shot('select');click('back');click('guide');shot('rules');click('page');shot('mechanics');click('back');
  for(let i=0;i<10;i++){a.begin(i);time(.6);shot('room'+(i+1),[0,7,9].includes(i)?2:1)}
}
