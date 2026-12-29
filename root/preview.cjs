const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas'),game=require('./make.cjs');
function boot(en=false){const canvas=createCanvas(512,320);const a=game({canvas,make:createCanvas,read:()=>({en}),write:()=>{},beep:()=>{},lines:true});a.draw();
 const shot=(n,k=2)=>{a.draw();const cv=createCanvas(512*k,320*k);let c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(canvas,0,0,cv.width,cv.height);fs.writeFileSync(n+'.png',cv.toBuffer('image/png'))};
 const time=d=>{for(let f=0;f<Math.round(d*60);f++)a.tick(1/60);a.draw()};return{a,canvas,shot,time}}
module.exports=boot;
if(require.main===module){
  for(let en of [false,true]){
    const {a,shot,time}=boot(en),k=en?'en':'cn';
    time(1);shot(k+'title');
    for(let i of [0,1,2,3,4,6,7,8,9]){a.begin(i);time(.6);shot(k+i,i===0||i===9?2:1)}
    a.key('?');a.key('?',false);shot(k+'help',1);
  }
}
