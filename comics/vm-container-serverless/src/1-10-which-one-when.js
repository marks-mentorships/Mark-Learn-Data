// size: 1500x2000
// out: comics/vm-container-serverless/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: take a VM for software that needs a whole computer, a container for a program that must run the same in many places or for hours, and serverless for short work that an event starts.
cCaption('take the one with the fewest chores\nthat still fits.',130,{size:62,maxW:1300});
const card=(y,n,why)=>{rect(60,y,1380,330,{strokeWidth:3.2});text(n,520,y+82,62,'start');text('take this when',520,y+140,42,'start',GREY);
  why.forEach((l,i)=>text(l,520,y+206+i*60,44,'start'));};
card(280,'VM',['the software needs a whole computer, or','its own settings of the operating system.']);
vHouse(130,415,300,165,105);vJob(280,500,250,{size:40});
card(640,'container',['the program must run the same in many','places, or runs too long for a function.']);
vFlats(130,675,300,265,2,3,{pad:14}).forEach(([x,y,w,h],i)=>{if(i<2||i>3)rect(x,y,w,h,{strokeWidth:2.2,stroke:GREY});});rect(144,765,272,82,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});text('night_job.py',280,818,40);
highlight(508,1022,330,78);
card(1000,'serverless',['the work is short, comes now and then,','and an event starts it.']);
vHotel(130,1090,300,215);rect(144,1152,272,88,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});text('night_job.py',280,1208,40);
text('for our night job',875,1078,48,'start');
text('you can mix them: a container can run on a VM, or serverless too.',W/2,1395,42,'middle',GREY);
const gy=1890,s=0.56,head=gy-790*s;
person(1270,gy,{s,look:-1,mood:'happy'});cLabel('tuan',1222,gy-60,{side:'left'});
cBubble('ten minutes, once a night: serverless. if it grows to hours, a container.',600,1640,{to:[1214,head+74],size:50,maxW:760});
signature();
