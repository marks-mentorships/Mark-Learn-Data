// size: 1500x2000
// out: comics/append-overwrite-merge/images/1-02-why-twice.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: a retry is normal: a job can write its rows and crash before it reports success, and the scheduler cannot see the difference, so if it is set to try again, it runs the job a second time.
cCaption('the first run did its work.\nthen it crashed before it said "done".',150,{size:64,maxW:1400});
text('run 1',60,385,50,'start');
const st=(x,a,b,d)=>{rect(x,420,300,210,d?{strokeWidth:2.8,stroke:GREY,strokeLineDash:[14,12],roughness:0.8}:{strokeWidth:3.6});text(a,x+150,510,54,'middle',d?GREY:INK);text(b,x+150,580,46,'middle',d?GREY:INK);};
st(60,'read','2 rows');st(430,'write','2 rows');st(1130,'say','"done"',1);
arrow([[368,525],[392,522],[420,525]],{strokeWidth:3.4});line(738,525,800,525,{strokeWidth:3.4});
// the crash
add(rc.polygon([[930,372],[958,452],[1035,415],[1008,490],[1090,525],[1008,560],[1035,640],[958,602],[930,680],[902,602],[825,640],[852,560],[790,525],[852,490],[825,415],[902,452]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3.6})));
text('crash',932,543,54);
// what is in the table
arrow([[580,640],[583,680],[580,725]],{strokeWidth:3.4});
pile(350,945,460,100,[['43'],['44']],{size:58,wob:0,mark:0});
lines(['already in the table','behind the report'],860,835,50,64,'start');
// the scheduler
rect(330,1120,840,270,{strokeWidth:4});
text('the scheduler',750,1195,58);text('starts each job at its time',750,1245,42,'middle',GREY);
text('4 january: no "done". try again.',750,1340,50);
arrow([[320,1255],[140,1210],[105,950],[180,645]],{stroke:BLUE,strokeWidth:6});text('run 2',60,1330,54,'start');
const gy=1870,s=0.56;
person(1290,gy,{s,mood:'happy',look:-1});
cBubble('it cannot see that the rows are in. i told it to try again, so it does.',660,1625,{to:[1235,gy-650*s],size:46,maxW:640});
cLabel('tuan',1240,1770,{side:'left'});
signature();
