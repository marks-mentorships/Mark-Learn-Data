// size: 1500x2000
// out: comics/vm-container-serverless/images/1-06-who-runs-the-boxes.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: many containers on many computers need somebody who finds room for them and starts them again: container orchestration. Kubernetes does this, or a service of the cloud.
cCaption('one container is easy.\nwhat if we have forty, and a computer breaks?',140,{size:58,maxW:1550});
const row=(y,after)=>{for(let i=0;i<5;i++){const x=75+i*285,bad=i===3;
  if(after&&bad){rect(x,y,210,340,{strokeWidth:2.4,stroke:GREY,strokeLineDash:[12,10]});text('gone',x+105,y+185,46,'middle',GREY);continue;}
  vFlats(x,y,210,340,2,5,{pad:14}).forEach(([a,b,c,d],k)=>{
    const moved=after?k<2:bad;
    if(!after&&k<2)rect(a,b,c,d,{strokeWidth:1.8,stroke:GREY,strokeLineDash:[7,7],roughness:0.6});
    else rect(a,b,c,d,{strokeWidth:2.8,...(moved?{fill:INK,fillStyle:'hachure',hachureGap:9,fillWeight:2}:{})});});
  if(bad){line(x-20,y-20,x+230,y+355,{strokeWidth:8});line(x+230,y-20,x-20,y+355,{strokeWidth:8});}}
  for(let i=0;i<5;i++)if(!(after&&i===3))text('computer '+(i+1),75+i*285+105,y+400,40);};
row(330,false);row(910,true);
text('5 computers, 8 containers on each',75,805,50,'start');text('= 40',1425,805,60,'end');
text('dark: the 8 containers of computer 4',W/2,872,42,'middle',GREY);
text('4 computers, 10 containers on each',75,1385,50,'start');text('= 40',1425,1385,60,'end');
const gy=1900,s=0.54,head=gy-790*s;
person(190,gy,{s,mood:'unsure',look:1});cLabel('tuan',235,gy-105);
cBubble('at 3 in the morning?\na program must do this.',800,1550,{to:[240,head+68],size:50,maxW:680});
highlight(430,1702,542,62);
text('container orchestration:',442,1746,46,'start');text('find room, start containers again.',442,1808,46,'start');
text('Kubernetes does it, or a service of the cloud.',442,1870,45,'start');
signature();
