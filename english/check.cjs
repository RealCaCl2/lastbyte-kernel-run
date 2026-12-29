const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{createCanvas}=require('@napi-rs/canvas');
const html=fs.readFileSync(process.argv[2]||'index.html','utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];
assert.ok(!src.includes('/*PROGRAM*/'));
assert.ok(!/[\u3400-\u9fff]/.test(html));
assert.ok(!/https?:\/\//.test(html));
for(const [w,h] of [[390,820],[844,390],[1536,960]]){
 let events={},queue=[],writes=[],cv=createCanvas(512,320);
 const elm=()=>({clientWidth:w,clientHeight:h,style:{},dataset:{},append(){},replaceChildren(){},addEventListener(k,v){events[k]=v},setPointerCapture(){},getBoundingClientRect(){return{left:0,top:0,width:512,height:320}}});
 let nodes={game:Object.assign(cv,elm()),main:elm(),controls:elm(),landscape:elm(),mobileTask:elm()};
 let document={documentElement:{lang:'en'},createElement:k=>k==='canvas'?createCanvas(512,320):elm(),getElementById:k=>nodes[k],querySelectorAll:()=>[]};
 const env={window:elm(),document,localStorage:{getItem:k=>k==='lastbyte-kernel-2'?'{"en":false}':null,setItem:(k,v)=>writes.push([k,v])},getComputedStyle:()=>({paddingTop:'0',paddingLeft:'0',paddingBottom:'0',paddingRight:'0',display:w<h?'block':'none'}),requestAnimationFrame(fn){queue.push(fn)}};
 vm.runInNewContext(src,env);
 let now=0;const tick=n=>{for(let i=0;i<n;i++)queue.shift()(now+=80)};
 const press=key=>{for(const type of ['keydown','keyup'])events[type]({key,target:{tagName:'CANVAS'},preventDefault(){}})};
 tick(1);assert.match(nodes.mobileTask.textContent,/Swipe/);
 press('Enter');tick(1);assert.match(nodes.mobileTask.textContent,/white file/);
 for(let k of ['ArrowRight','ArrowUp','ArrowDown','ArrowLeft','ArrowUp','ArrowDown','ArrowRight'])press(k);
 tick(47);assert.equal(nodes.mobileTask.textContent,'Uploaded!  7 moves');assert.ok(writes.every(v=>v[0]==='lastbyte-kernel-en-2'));
 if(w>1100)fs.writeFileSync('clear.png',cv.toBuffer('image/png'));
 console.log('Standalone HTML passed',w,h,cv.style.width,cv.style.height,nodes.mobileTask.textContent)
}
