// size: 1500x2000
// out: comics/spark/images/1-07-an-rdd.png
// kit: tools/comic-kit.js
// Reader gets: an RDD is a collection cut into partitions; it never changes, so every step makes a new one.
cCaption('an starts with six views. spark cuts them into partitions.',150,{size:64});
text('rdd = spark.sparkContext.parallelize(views, 3)',750,400,46);
const d={strokeWidth:2.6,strokeLineDash:[18,14],roughness:0.8};
rect(60,480,1380,440,d);text('rdd',1400,465,48,'end');
highlight(545,545,410,300);
[['Hanoi, 40','Hanoi, 20'],['Da Nang, 30','Da Nang, 50'],['Hanoi, 60','Hoi An, 10']].forEach((r,i)=>{const x=110+i*450;
  rect(x,560,380,310);line(x,650,x+380,650,{strokeWidth:2.4});text('partition '+(i+1),x+190,622,46);
  r.forEach((v,j)=>text(v,x+190,730+j*85,50));});
text('RDD = resilient distributed dataset',750,1000,44,'middle',GREY);
rect(330,1140,100,85,{fill:INK,fillStyle:'hachure',hachureGap:12});
curve([[350,1140],[352,1090],[380,1070],[408,1090],[410,1140]]);
text('never changes: each step makes a new one',480,1190,44,'start');
const gy=1880,s=0.6,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('six rows today. 480 million tomorrow. same idea.',900,1420,{to:[340,head],size:48,maxW:620});
cLabel('an',255,gy-230,{side:'left'});
signature();
