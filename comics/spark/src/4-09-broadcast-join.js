// size: 1500x2000
// out: comics/spark/images/4-09-broadcast-join.png
// kit: tools/comic-kit.js
// Reader gets: when one table is small, spark copies it to every executor, so the big table does not have to be shuffled.
cCaption('to get the city of each booking, an needs listings. it is tiny.',150,{size:62});
text('listings',750,328,46);
rect(600,355,300,120,{strokeWidth:3}); line(600,415,900,415,{strokeWidth:2});
text('2  Hanoi',750,399,38); text('8  Da Nang',750,455,38);
text('5,000 rows, less than 1 MB',750,528,42,'middle',GREY);
arrow([[585,420],[420,480],[370,610]],{stroke:BLUE,strokeWidth:3.8});
arrow([[915,420],[1080,480],[1130,610]]);
text('a full copy',240,480,42); text('a full copy',1260,480,42);
[[80,1],[800,2]].forEach(([x,n])=>{rect(x,630,620,350,{strokeWidth:3.4});text('executor',x+310,685,46);
  rect(x+200,705,220,75,{strokeWidth:2.6});text('listings',x+310,757,42);
  rect(x+30,805,560,150,{strokeWidth:2.6});text('bookings, part '+n,x+310,897,48);});
highlight(398,998,705,64);
text('bookings stay where they are',750,1048,48);
text('spark.sql.autoBroadcastJoinThreshold',750,1120,40);
text('default: 10 MB',750,1170,40,'middle',GREY);
text('BroadcastHashJoin',750,1240,56);
const gy=1900,s=0.5,head=gy-790*s;
person(260,gy,{s,pose:'think',look:1}); person(1230,gy,{s,mood:'happy',look:-1});
cLabel('tuan',310,gy-160); cLabel('an',1180,gy-160,{side:'left'});
cBubble('no shuffle at all?',310,1345,{to:[265,head],size:44,maxW:260});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('none for this join. move the small table, not the big one.',830,1455,{to:[1205,head-2],size:44,maxW:500});
signature();
