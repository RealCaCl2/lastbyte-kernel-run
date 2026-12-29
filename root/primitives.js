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
function modal(winW,winH,titleText,sub){
 hot=[];pix(0,0,width,height,'#06071d98');const x=(512-winW)/2,y=(320-winH)/2;
 pix(x+5,y+5,winW,winH,A);edge(x,y,winW,winH,A,M);
 pix(x+3,y+3,winW-6,20,'#353181');micro(sub,x+12,y+10,W);
 label(titleText,256,y+48,W,18,'center',winW-25,900);return [x,y]
}
