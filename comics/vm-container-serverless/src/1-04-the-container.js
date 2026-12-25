// size: 1500x2000
// out: comics/vm-container-serverless/images/1-04-the-container.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: a container is your program with its libraries, started from a package called an image. It brings no kernel, the core of the operating system: it shares the one of the computer it runs on.
cCaption('second idea: give the job a box with all it needs.\nthis is a container.',110,{size:58,maxW:1550});
const block=(x,name,rows,mine)=>{const y=mine.y0,w=560,h=rows*250+20;
  lines(name,x+w/2,y-30-(name.length-1)*54,48,54,'middle');rect(x,y,w,h,{strokeWidth:3.6});line(x-20,y,x+w+20,y,{strokeWidth:5});
  for(let i=0;i<rows;i++){const fy=y+20+i*250;
    if(i===mine.row){if(mine.hl)highlight(x+20,fy,w-40,230);rect(x+20,fy,w-40,230,{strokeWidth:4});vJob(x+w/2,fy+60,360,{size:48,h:84});
      text('python',x+w/2,fy+148,44);text('libraries',x+w/2,fy+202,44);}
    else{rect(x+20,fy,w-40,230,{strokeWidth:2.4,stroke:GREY});text('another container',x+w/2,fy+128,44,'middle',GREY);}}
  rect(x,y+h,w,130,{strokeWidth:3.6,fill:'#ddd',fillStyle:'hachure',hachureGap:14,fillWeight:1.4});
  rect(x+130,y+h+25,300,80,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6});text('the kernel',x+w/2,y+h+80,50);};
block(70,["tuan's laptop"],1,{y0:870,row:0});
block(870,['a server: a computer','that is always on'],3,{y0:370,row:1,hl:true});
line(30,1270,1470,1270,{strokeWidth:4});
arrow([[640,960],[750,860],[870,760]],{stroke:BLUE,strokeWidth:4});
lines(['the same','image'],725,700,46,56,'middle');
lines(['the kernel is the core of the operating system.','containers on one computer share it.'],W/2,1340,46,58,'middle');
const gy=1900,s=0.52,head=gy-790*s;
person(210,gy,{s,look:1,mood:'happy'});cLabel('tuan',250,gy-110);
cBubble('the packed box is an image.\neach run of it is a container.',795,1605,{to:[258,head+66],size:46,maxW:740});
lines(['laptop and server need the same kind of chip.','on a mac, the kernel sits in a small VM.'],470,1800,40,54,'start',GREY);
signature();
