// LASTBYTE · STICKY KEYS. One state graph for play, previews, hints and QA.
const Desk = (() => {
  const COLS=9, ROWS=5, CELLS=COLS*ROWS;
  const GOLD=1, A=2, B=4, BLUE=128, BAR=256, WON=1024;
  const direction='^>v<', step=[-COLS,1,COLS,-1];
  const pos=n=>n&63, twin=n=>(n>>6)&63, flags=n=>n>>12;
  const pack=(p,q,f)=>p+(q<<6)+(f<<12);
  const count=n=>{let t=0;for(;n;n&=n-1)t++;return t};
  function compile(rows) {
    const board=rows.join(''), stop=[-1], links=[], bits=[], adj=[];
    let all=0, next=8;
    if(rows.length!==ROWS||rows.some(row=>row.length!==COLS))throw Error('Invalid map dimensions');
    for(let i=0;i<CELLS;i++){
      const ch=board[i];
      if(ch==='-') stop.push(i);
      if(ch==='O') links.push(i);
      if(ch==='+'){all|=next;bits[i]=next;next*=2}
      adj[i]=step.map((d,j)=>{
        const v=i+d;
        return v<0||v>=CELLS||(j%2&&Math.floor(v/COLS)!==Math.floor(i/COLS))||board[v]==='#'?-1:v;
      })
    }
    if(stop.length>4||next>128||(links.length&&links.length!==2)||['@','&','G'].some(x=>board.split(x).length!==2))throw Error('Invalid map contents');
    return {rows,board,stop,links,bits,adj,all,
      start:pack(board.indexOf('@'),board.indexOf('&'),0),gate:board.indexOf('G'),hold:board.indexOf('p')};
  }
  const active=n=>flags(n)&BLUE?twin(n):pos(n);
  const parked=n=>flags(n)&BLUE?pos(n):twin(n);
  const anchor=n=>(flags(n)>>8)&3;
  const secured=(m,n)=>(flags(n)&m.all)===m.all;
  const occupied=(n,v)=>pos(n)===v||twin(n)===v;
  // Moves 0..3 slide. 4 changes focus. 5 stows the minus. 6..8 place it.
  function apply(m,n,act,trace){
    let f=flags(n), p=active(n), q=parked(n), k=anchor(n);
    if(f&WON)return n;
    if(act===4)return n^(BLUE<<12);
    if(act>=5){
      const to=act-5;
      if(to>=m.stop.length||to===k||occupied(n,m.stop[to]))return n;
      return pack(pos(n),twin(n),f+(to-k)*BAR);
    }
    let dir=act, limit=0;
    while(true){
      let v=m.adj[p][dir];
      if(v<0||v===q||v===m.stop[k])break;
      let ch=m.board[v];
      if((ch==='A'&&!(f&A))||(ch==='B'&&!(f&B))||(ch==='P'&&q!==m.hold))break;
      if(++limit>100)return n; // closed conveyor cycle
      const from=p,prev=f;
      p=v;
      if(ch==='+')f|=m.bits[p];
      if(ch==='*')f|=GOLD;
      if(ch==='a')f^=A;
      if(ch==='b')f^=B;
      if(ch==='G'&&!(f&BLUE)&&(f&m.all)===m.all)f|=WON;
      if(trace)trace.push({from,to:p,prev,f,dir});
      if(ch==='O'){
        v=m.links[0]===p?m.links[1]:m.links[0];
        if(q===v){if(trace)trace.pop();p=from;break}
        if(trace)trace.push({from:p,to:v,prev:f,f,dir,warp:true});
        p=v;
      }
      const turn=direction.indexOf(ch);
      if(turn>=0)dir=turn;
      if(f&WON)break;
    }
    return f&BLUE?pack(q,p,f):pack(p,q,f);
  }
  // Flat BFS. Parent links recover the shortest route, including all tool moves.
  function solve(m,start=m.start,needGold=false,ban=0,cap=240000){
    const seen=new Map(), list=[start], parent=[-1], key=[-1];
    seen.set(start,0);
    for(let i=0;i<list.length;i++){
      const n=list[i];
      if(flags(n)&WON){
        if(!needGold||(flags(n)&GOLD)){
          const path=[];for(let j=i;j;j=parent[j])path.push(key[j]);
          return path.reverse();
        }
        continue;
      }
      if(i>=cap)return null;
      for(let act=0;act<5+m.stop.length;act++){
        if(ban&(1<<act))continue;
        const v=apply(m,n,act);
        if(v===n||seen.has(v))continue;
        seen.set(v,list.length);list.push(v);parent.push(i);key.push(act);
      }
    }
    return null;
  }
  return {compile,apply,solve,pos,twin,active,parked,flags,anchor,secured,occupied,count,pack,direction,COLS,ROWS,CELLS,GOLD,A,B,BLUE,BAR,WON};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Desk;
