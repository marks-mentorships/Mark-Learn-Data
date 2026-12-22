// size: 1500x2000
// out: comics/airflow/images/2-06-xcom.png
// kit: tools/comic-kit.js
// Reader gets: XCom passes small values between tasks through the metadata db, so pass a file path, not the file.
cCaption('tasks do not share memory. a returned value travels through XCom.',130,{size:60,maxW:1200});
rect(120,300,340,110); text('extract',290,370,46);
rect(1040,300,340,110); text('transform',1210,370,46);
cyl(610,400,280,220); text('metadata db',750,545,42);
arrow([[290,418],[380,500],[600,520]],{strokeWidth:3}); text('push',340,540,42);
arrow([[900,520],[1120,500],[1210,420]],{stroke:BLUE,strokeWidth:3.4}); text('pull',1165,540,42);
highlight(628,672,712,64);
rect(120,660,1240,88); text('extract',240,718,38); text('|',350,716,38,'middle',GREY); text('return_value',485,718,38); text('|',615,716,38,'middle',GREY);
text('s3://homestay/raw/2026-04-04.csv',985,718,38);
const yc=frame(200,785,1100,265,'editor');
lines(['@task','def extract():','    path = "s3://homestay/raw/2026-04-04.csv"','    return path'],250,yc+42,38,45);
line(220,1085,238,1105,{strokeWidth:5}); line(238,1105,275,1065,{strokeWidth:5});
text('a path, a count, a status',300,1103,42,'start');
line(225,1128,265,1163,{strokeWidth:5}); line(265,1128,225,1163,{strokeWidth:5});
text('a whole table of 10,000 rows',300,1160,42,'start');
const gy=1900,s=0.45,head=gy-790*s;
person(300,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1220,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('tuan',255,gy-180,{side:'left'}); cLabel('an',1265,gy-180);
cBubble("that database runs all of airflow. don't fill it with tables.",410,1335,{to:[305,head-6],size:44,maxW:540});
cBubble("i'll pass the path, not the file.",1130,1335,{to:[1215,head-6],size:44,maxW:380});
signature();
