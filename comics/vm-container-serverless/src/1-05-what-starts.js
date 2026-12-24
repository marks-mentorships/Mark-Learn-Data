// size: 1500x2000
// out: comics/vm-container-serverless/images/1-05-what-starts.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: a VM starts a whole operating system before your program (boot). A container starts on one that already runs, so there is less to start.
cCaption('why is a container ready so fast?\nlook at what has to start.',130,{size:62,maxW:1350});
const X0=330,sw=275,rise=112,steps=[['kernel',''],['system','programs'],['python',''],['the job','']];
const stairs=(base,off)=>steps.forEach((t,i)=>{const x=X0+i*sw,h=(i+1)*rise,o=i<off;
  rect(x,base-h,sw,h,o?{strokeWidth:2.6,stroke:GREY,strokeLineDash:[12,10]}:{strokeWidth:3.6});
  const y=base-h+(t[1]?46:68);text(t[0],x+sw/2,y,46,'middle',o?GREY:INK);if(t[1])text(t[1],x+sw/2,y+48,46,'middle',o?GREY:INK);});
const b1=870,b2=1590,s=0.42;
stairs(b1,0);line(40,b1,1460,b1,{strokeWidth:4});
person(170,b1,{s,mood:'unsure',look:1});text('tuan',118,b1-80,42,'end');
cBubble('every step,\nevery time.',500,400,{to:[190,b1-790*s-8],size:48,maxW:370});
text('a VM starts its operating system first: it boots.',W/2,b1+75,50);
stairs(b2,2);line(40,b2,1460,b2,{strokeWidth:4});
person(742,b2-2*rise,{s,mood:'happy',look:1});text('an',668,b2-2*rise-80,42,'end');
cBubble('i start up here.',440,1130,{to:[704,b2-2*rise-280],size:48,maxW:220});
text('already on',X0-30,b2-60,46,'end',GREY);
text('a container starts on a computer that already runs.',W/2,b2+75,50);
highlight(92,1722,436,88);text('about 0.4 s',310,1790,76);
lines(['for one run: start, print one line, stop.','measured on our laptop, image already there.','we did not measure a VM.'],570,1738,40,58,'start',GREY);
signature();
