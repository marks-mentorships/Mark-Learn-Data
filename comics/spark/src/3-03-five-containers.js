// size: 1500x2000
// out: comics/spark/images/3-03-five-containers.png
// kit: tools/comic-kit.js
// Reader gets: the practice cluster is five docker containers: one for local runs, a master, two workers and a history server.
cCaption('an builds a practice cluster: five containers on one laptop',150,{size:64,maxW:1200});
text('$ docker compose up -d',80,345,46,'start');
rect(50,385,1400,640,{strokeWidth:3.2});text('docker',110,445,44,'start',GREY);
const cbox=(x,y,wd,n,sub)=>{rect(x,y,wd,170,{strokeWidth:2.8});text(n,x+wd/2,y+65,42);text(sub,x+wd/2,y+130,40,'middle',GREY===0?INK:INK);};
highlight(330,875,840,60);
cbox(100,490,370,'spark-local','local runs');
cbox(565,490,370,'spark-master',':8080  :7077');
cbox(1030,490,370,'spark-history',':18080');
cbox(330,790,370,'spark-worker-1','4 cores, 4 GB');
cbox(800,790,370,'spark-worker-2','4 cores, 4 GB');
line(690,665,520,785);line(810,665,980,785);
// data folder
rect(430,1085,90,30,{strokeWidth:2.4});rect(430,1115,260,100,{strokeWidth:2.8});text('data/events',560,1178,38);
lines(['0000.parquet to 0007.parquet,','about 20 GB'],720,1140,38,48);
line(475,1080,500,965,{strokeWidth:2.4});line(670,1110,850,965,{strokeWidth:2.4});
const gy=1900,s=0.55,head=gy-790*s;
person(300,gy,{s,pose:'wave',mood:'happy',look:1});cLabel('an',350,gy-200);
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('it\u2019s still my laptop. but it behaves like a real cluster.',800,1360,{to:[320,head-4],size:46,maxW:690});
signature();
