const assert=require('node:assert/strict');
const K=require('./kernel.js'),boot=require('./preview.cjs'),build=require('./make.cjs');
const {createCanvas}=require('@napi-rs/canvas');
function controls(a){
  function tap(x,y){a.down(x,y);a.up(x,y);a.draw()}
  function button(key){
    const b=a.info.hot.find(q=>q.key===key);
    assert.ok(b,key+' missing in '+a.info.scene);
    tap(b.x+b.w/2,b.y+b.h/2)
  }
  function key(k,shift=false){a.key(k,true,false,shift);a.key(k,false);a.draw()}
  function swipe(x,y,u,v){
    a.down(x,y);
    for(let i=1;i<=8;i++)a.move(x+(u-x)*i/8,y+(v-y)*i/8);
    a.up(u,v);a.draw()
  }
  function step(act,mode){
    const {s}=a.info,before=s.n,expect=K.apply(s.m,before,act);
    if(mode==='key')key(['ArrowUp','ArrowRight','ArrowDown','ArrowLeft','Tab','0','1','2','3'][act]);
    else if(act<4){
      if(mode==='swipe')swipe(190,145,190+[0,35,0,-35][act],145+[-35,0,35,0][act]);
      else button('move'+act);
    }else if(act===4)button('tab');
    else if(act===5)button('bar');
    else{
      const n=s.m.stop[act-5],x=31+40*(n%9),y=82+40*Math.floor(n/9);
      if(mode==='swipe')tap(x,y);else swipe(426,12,x,y);
    }
    assert.equal(a.info.s.n,expect,'unexpected result in room '+s.i+' act '+act+' '+mode);
    for(let j=0;j<400&&a.info.flight;j++)a.tick(1/60);
    assert.ok(!a.info.flight);
    for(let j=0;j<8;j++)a.tick(.125);
    a.draw()
  }
  return {button,key,tap,step,swipe}
}
function run(gold,mode){
  const {a}=boot(),{button,step,key}=controls(a);
  let pattern;
  button('start');
  for(let i=0;i<10;i++){
    let {s,hot}=a.info;
    assert.equal(s.i,i);assert.equal(a.info.scene,'play');
    const layout=hot.map(z=>[z.x,z.y,z.w,z.h,z.key]);
    if(!pattern)pattern=layout;else assert.deepEqual(layout,pattern);
    const route=K.solve(s.m,s.n,gold);assert.ok(route);
    assert.equal(route.length,gold?s.m.gold:s.m.par);
    if(mode==='key'&&!gold){
      if(i>1)assert.equal(K.solve(s.m,s.n,false,1<<4),null);
      if(i===1||i>1&&i!==8)assert.equal(K.solve(s.m,s.n,false,480),null);
    }
    key('h',gold);assert.ok(a.info.mobile.includes(String(route.length)));
    key('q');assert.equal(a.info.scan,true);key('q');
    for(let [index,act] of route.entries()){
      const n=s.n;step(act,mode);
      if(index===Math.floor(route.length/2)){
        const target=s.n;key('z');assert.equal(s.n,n);key('y');
        for(let j=0;j<32;j++)a.tick(.125);a.draw();assert.equal(s.n,target)
      }
    }
    assert.equal(a.info.scene,'clear');
    assert.equal(s.undo.length,route.length);assert.ok(K.flags(s.n)&K.WON);
    assert.ok(K.secured(s.m,s.n));assert.equal(K.pos(s.n),s.m.gate);
    assert.equal(a.info.store.best[i].moves,route.length);
    if(gold)assert.equal(a.info.store.best[i].gold,route.length);
    button('next')
  }
  assert.equal(a.info.scene,'rooms');
  console.log('EN',gold?'gold':'any',mode,': all 10 routes and controls passed.');
}
function persistence(){
  let data=null;
  function game(){
    const a=build({canvas:createCanvas(512,320),make:createCanvas,read:()=>JSON.parse(data),write:v=>data=JSON.stringify(v),beep:()=>{}});
    a.draw();return a;
  }
  const a=game(),c=controls(a);c.button('rooms');c.button('room9');
  const {s}=a.info,route=K.solve(s.m,s.n,true);
  for(const act of route.slice(0,11))c.step(act,'touch');
  let b=game(),d=controls(b);d.key('Enter');
  assert.equal(b.info.s.n,s.n);assert.equal(b.info.s.undo.length,11);
  d.button('help');d.button('page');d.button('back');
  d.button('undo');assert.equal(b.info.s.undo.length,10);
  d.key('r');assert.equal(b.info.s.n,b.info.s.m.start);
  d.button('rooms');d.button('room0');
  let first=b.info.s.n;d.key('d');b.tick(.055);d.key('z');assert.equal(b.info.s.n,first);
  d.button('bar');assert.ok(b.info.armed);d.tap(191,82);
  assert.equal(K.anchor(b.info.s.n),1);d.key('z');assert.equal(b.info.s.n,first);
  assert.ok(!b.info.hot.some(e=>e.key==='lang'));assert.match(b.info.mobile,/diamond/);
  console.log('Save / resume, mid-slide cancel, tap placement, English UI and guide passed.');
}
for(const mode of ['key','touch','swipe'])for(const gold of [false,true])run(gold,mode);
persistence();
// Replay whole keyboard routes without advancing the animation between inputs.
for(let i=0;i<10;i++){
  let {a}=boot();a.begin(i);a.draw();
  const s=a.info.s,seq=K.solve(s.m,s.n,true);
  for(const act of seq){
    const k=['w','d','s','a','Tab','0','1','2','3'][act];
    a.key(k);a.key(k,false)
  }
  for(let j=0;j<650&&a.info.scene!=='clear';j++)a.tick(.1);
  assert.equal(a.info.scene,'clear','burst room '+i);
  assert.equal(s.undo.length,seq.length);assert.ok(K.flags(s.n)&K.GOLD);
}
console.log('All 10 burst input replays passed.');

const html=require('fs').readFileSync('index.html','utf8');
assert.match(html,/<html lang="en">/);
assert.doesNotMatch(html,/[\u3400-\u9fff]/u);
console.log('Standalone English release verified.');
