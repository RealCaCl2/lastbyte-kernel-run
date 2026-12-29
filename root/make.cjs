const fs=require('node:fs');
const read=n=>fs.readFileSync(n,'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
const files=['kernel','rooms','pixel','sprites','primitives','play','board','desktop','input'];
const js=files.map(n=>read(n+'.js')).join('\n');
module.exports=Function(js+'\nreturn LastByte')();
if(require.main===module){
  const html=read('frame.html').replace('/*PROGRAM*/',()=>js);
  fs.writeFileSync('index.html',html);
  console.log('Built standalone game, '+Buffer.byteLength(html)+' bytes.');
}
