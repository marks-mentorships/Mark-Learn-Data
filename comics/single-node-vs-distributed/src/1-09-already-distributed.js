// size: 1500x2000
// out: comics/single-node-vs-distributed/images/1-09-already-distributed.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: Snowflake and BigQuery run your SQL on a cluster for you, so distributed does not only mean Spark. Snowflake calls it MPP, massively parallel processing.
cCaption('maybe you already use a cluster. you only see the window.',130,{size:64,maxW:1090});
frame(420,605,660,325,'browser');
lines(['SELECT count(DISTINCT user_id)','FROM bookings;'],450,735,39,56);text('81',1035,895,72,'end');
const gy=980,s=0.5,head=gy-790*s;
person(255,gy,{s,mood:'neutral',look:1});person(1265,gy,{s,mood:'happy',look:-1});
cBubble('so a cluster is not always Spark?',390,385,{to:[260,head-4],size:46,maxW:460});
cBubble('right. somebody else runs this one.',1110,385,{to:[1260,head-4],size:46,maxW:460});
cLabel('bao',205,860,{side:'left'});cLabel('an',1315,860);
// the floor between the window and the machines
line(40,990,1460,990,{strokeWidth:5});
arrow([[690,945],[650,1000],[590,1062]],{strokeWidth:3.4});arrow([[810,945],[850,1000],[910,1062]],{strokeWidth:3.4});
text('or',750,1370,46);
[['Snowflake',50],['BigQuery',790]].forEach(([t,x])=>{rect(x,1080,660,555,{strokeWidth:3.2});text(t,x+330,1152,58);
  [0,1].forEach(r=>[0,1,2].forEach(c=>{const dx=x+24+c*210,dy=1310+r*208;
    snvPaper(dx+42,dy-13,54,22,2);snvCore(dx+125,dy,0.62);snvDesk(dx,dy,194,82,{drawers:1});}));});
highlight(80,1677,1340,80);
text('many machines can work on one question, like in Spark.',W/2,1733,50);
text('Snowflake calls it MPP: massively parallel processing.',W/2,1822,46);
text('a drawing, not the real number of machines',60,1935,38,'start',GREY);
signature();
