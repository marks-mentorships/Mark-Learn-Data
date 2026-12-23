// size: 1500x2000
// out: comics/docker/images/4-08-out-of-memory.png
// kit: tools/comic-kit.js
// Reader gets: when a job stops with no error and exit code 137, ask Docker if it ran out of memory.
const box4=(x,y,w,h,o={})=>{rect(x,y,w,h,o);line(x,y,x-28,y-28,o);line(x+w,y,x+w+28,y-28,o);};
const cross4=(x,y,r,o={strokeWidth:5})=>{line(x-r,y-r,x+r,y+r,o);line(x-r,y+r,x+r,y-r,o);};
const tick4=(x,y,r,o={strokeWidth:5})=>{curve([[x-r,y],[x-r*0.3,y+r*0.7],[x+r,y-r*0.8]],o);};
const heart4=(x,y,r,c=INK)=>curve([[x,y+r],[x-r,y],[x-r*0.9,y-r*0.7],[x-r*0.4,y-r*0.8],[x,y-r*0.3],[x+r*0.4,y-r*0.8],[x+r*0.9,y-r*0.7],[x+r,y],[x,y+r]],{stroke:c,strokeWidth:5,roughness:0.6});

cCaption('this job has no error message. the log simply stops.',130,{size:62,maxW:1200});
box4(330,350,840,470,{strokeWidth:4});text('homestay-bigjob',750,420,50);
// glass, filled over the rim
line(540,520,590,780);line(590,780,790,780);line(790,780,840,520);
curve([[540,520],[600,475],[690,500],[780,470],[840,520]]);curve([[540,520],[515,560],[520,640]]);curve([[840,520],[868,575],[860,660]]);
[570,610,650,690].forEach(y=>curve([[560+(y-540)*0.19,y],[650,y-10],[730,y+8],[820-(y-540)*0.19,y]],{strokeWidth:2}));
line(520,540,880,540,{strokeWidth:3,strokeLineDash:[14,10]});text('limit: 64 MB',900,555,42,'start');
frame(60,870,1380,400,'terminal');
text('$ docker logs homestay-bigjob',100,995,40,'start');text('reading file',100,1050,40,'start');
text('$ docker inspect --format \\',100,1110,40,'start');
text("'{{.State.ExitCode}} {{.State.OOMKilled}}' homestay-bigjob",145,1165,40,'start');
highlight(90,1188,190,56);
text('137 true',100,1230,40,'start');
text('137',130,1345,46);arrow([[190,1330],[230,1328],[270,1330]],{stroke:GREY,strokeWidth:2.4});text('killed from outside',290,1345,42,'start',GREY);
text('true',800,1345,46);arrow([[865,1330],[905,1328],[945,1330]],{stroke:GREY,strokeWidth:2.4});text('out of memory',965,1345,42,'start',GREY);
text('137 alone is no proof. docker kill gives it too.',750,1420,38,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'unsure',look:1});person(1350,gy,{s,mood:'neutral',look:-1});
cBubble('it did not even say goodbye.',540,1565,{to:[210,head+20],size:46,maxW:420});
cBubble('it was killed. it had no time to write.',800,1810,{to:[1285,head+50],size:44,maxW:500});
text('an',140,1950,44);text('tuan',1215,1815,44,'end');line(1228,1800,1300,1800,{strokeWidth:2.6});
signature();
