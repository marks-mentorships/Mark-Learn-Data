// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/1-07-ten-for-one-hour.png
// kit: tools/comic-kit.js
// Reader gets: on rented compute, ten machines for one hour cost the same as one machine for ten hours, and a job that splits well is done nine hours earlier: elasticity.
cCaption('say you pay per machine, per hour.\nhow many machines do you take?',150,{size:64,maxW:1200});
const x0=330,pw=108,sq=(x,y)=>rect(x,y,94,56,{strokeWidth:2.8,fill:INK,hachureGap:10,fillWeight:1.4});
for(let r=0;r<10;r++)sq(x0,330+r*64);
for(let c=0;c<10;c++)sq(x0+c*pw,1035);
text('ten',165,630,54);text('machines',165,690,48);
text('one',165,1055,54);text('machine',165,1108,48);
line(x0-10,1120,x0+10*pw+10,1120,{strokeWidth:3});
for(let c=0;c<10;c++)text(String(c+1),x0+c*pw+47,1172,42,'middle',GREY);
text('hours',165,1172,42,'middle',GREY);
text('one block: one machine for one hour',930,405,42,'middle',GREY);
highlight(560,455,740,80);
text('10 blocks each: the same bill',930,512,50);
text('grow, then shrink: elasticity',930,612,46);
text('done 9 hours earlier',930,775,54);
arrow([[1385,1010],[1385,850],[1300,822],[930,818],[445,822]],{stroke:BLUE,strokeWidth:5});
text('a made-up job that splits well into ten parts',750,1243,40,'middle',GREY);
const gy=1875,s=0.48,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
person(1245,gy,{s,mood:'happy',look:-1});
cBubble('ten machines sound expensive.',570,1400,{to:[285,head+45],size:48,maxW:400});
cBubble('for one hour. then\nwe give them back.',800,1668,{to:[1175,head+75],size:48,maxW:600});
cLabel('linh',230+75*s,gy-200*s);cLabel('tuan',1245+75*s,gy-200*s);
signature();
