// size: 1500x2000
// out: comics/single-node-vs-distributed/images/1-02-three-walls.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: a machine can run out of memory, of disk or of time. These are three different problems, and each has its own first fix.
cCaption('one machine can hit three walls. each wall has its own fix.',130,{size:64,maxW:1200});
[505,995].forEach(x=>line(x,330,x,1640,{strokeWidth:2,stroke:GREY,roughness:0.8}));
[['memory',260],['disk',750],['time',1240]].forEach(([t,x])=>text(t,x,400,68));
const y=880,h=270;
// memory: no free place on the desk top
[[165,0],[352,1]].forEach(([x,k])=>[0,1,2,3,4,5,6].forEach(i=>snvPaper(x+(i%2?5:-5),y-20-i*38,k?160:190,34,(i+k)%2?-3:2)));
snvCore(258,y,0.95,'unsure');
[0,1].forEach(i=>snvPaper(258+(i?4:-4),y-18-i*38,170,34,i?-2:2));
snvDesk(70,y,380,h,{drawers:2});
// disk: the drawers do not close
snvCore(850,y,1.15,'unsure');
snvDesk(560,y,380,h,{drawers:2,open:'all',pw:190});
[[830,y+252,8],[880,y+238,-14]].forEach(([x,yy,a])=>snvPaper(x,yy,90,34,a));
// time: the clock is past the deadline
ell(1240,555,190,190,{strokeWidth:3.4});line(1240,555,1240,490,{strokeWidth:4});line(1240,555,1210,508,{strokeWidth:6});
[0,1,2,3].forEach(i=>snvPaper(1130+(i%2?4:-4),y-20-i*38,130,34,i%2?-3:2));
snvCore(1310,y,1.05,'unsure');
snvDesk(1050,y,380,h,{drawers:2});
const col=(x,a,b)=>{lines(a,x,1240,46,58,'middle');text('first try',x,1400,42,'middle',GREY);lines(b,x,1470,46,60,'middle');};
col(260,['the desk top','is full.'],['work in pieces,','use the drawers.']);
col(750,['the drawers','are full.'],['delete old copies,','buy a bigger disk.']);
col(1240,['the answer','comes too late.'],['read fewer rows,','use more cores.']);
highlight(300,1712,900,82);
text('no first try here needs a cluster.',W/2,1770,54);
signature();
