const assert=require('node:assert/strict'),boot=require('./preview.cjs'),{beamH}=require('./levels.js');
function verify(en=false){
 const {a,time}=boot(en);const game=()=>a.info.s;const tap=(x,y)=>{a.down(x,y);a.up(x,y);a.draw()},drag=(x,y,u,v)=>{a.down(x,y);for(let i=1;i<=12;i++)a.move(x+(u-x)*i/12,y+(v-y)*i/12);a.up(u,v);a.draw()};
 const tick=n=>{for(let j=0;j<n;j++)a.tick(1/120);a.draw()};
 const walk=x=>{let n=0;a.key('d');while(game().x<x&&!game().finished&&n++<600&&!game().reset)a.tick(1/120);a.key('d',false);a.draw();if(n>599)throw new Error('Walk blocked at room '+(game().i+1)+' x '+game().x+' y '+game().y)};
 const jump=()=>{a.key(' ');a.key(' ',false)};
 function pauseHigh(i){let n=0;if(game().paused)tap(211,295);while(beamH(game(),i)>127&&n++<400)tick(2);tap(220,295);assert.ok(game().paused)}
 function copy(){tap(198,293);tap(247,293);assert.equal(game().open,true)}
 const route=[
 ()=>{if(!en)drag(429,11,256,212);else{tap(429,11);tap(256,214)};assert.ok(game().bar);walk(464)},
 ()=>{walk(247);tick(5);drag(199,295,322,295);assert.equal(game().y,151);jump();tick(98);walk(464)},
 ()=>{walk(182);jump();walk(257);tick(20);jump();tick(98);tap(211,295);walk(384);jump();walk(464)},
 ()=>{walk(132);copy();walk(230);jump();walk(464)},
 ()=>{drag(244,98,206,197);walk(141);jump();walk(221);tick(12);jump();walk(326);jump();walk(464)},
 ()=>{pauseHigh(0);walk(218);jump();walk(261);tick(64);pauseHigh(1);walk(464)},
 ()=>{walk(105);copy();tap(460,12);walk(359);tap(462,9);walk(464)},
 ()=>{walk(93);jump();tick(94);drag(464,188,93,188);tick(4)},
 ()=>{walk(94);copy();walk(224);tick(6);drag(296,297,370,297);assert.equal(game().y,147);drag(430,13,333,147);walk(296);jump();walk(464)},
 ()=>{drag(238,87,182,194);pauseHigh(0);tap(350,296);walk(126);jump();walk(198);tick(5);jump();walk(300);jump();walk(464)}
 ];
 tap(70,294);for(let i=0;i<route.length;i++){
  assert.equal(a.info.scene,'play');assert.equal(game().i,i);
  route[i]();time(1);
  const st=game();if(!en)console.log(i+1,st.finished,st.star,st.falls,Math.round(st.x),Math.round(st.y));assert.ok(st.finished,'not finished '+(i+1));assert.ok(st.star,'chip missed '+(i+1));assert.equal(st.falls,0);assert.equal(a.info.scene,'clear');tap(325,234)
 }
 assert.equal(a.info.scene,'rooms');assert.ok(a.info.store.finished);assert.equal(a.info.store.chips.filter(Boolean).length,10)
}
verify();verify(true);
console.log('Cleared 10 rooms in Chinese and English with all collectibles.');
