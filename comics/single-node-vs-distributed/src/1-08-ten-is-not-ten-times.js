// size: 1500x2000
// out: comics/single-node-vs-distributed/images/1-08-ten-is-not-ten-times.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: the part that cannot be split sets the limit. If it is a tenth of the job, 10 machines are about 5 times faster and 100 about 9 times. This is Amdahl’s law.
cCaption('what if a job takes 100 minutes, and 10 of them cannot be split?',130,{size:64,maxW:1250});
const x0=110,k=12.5,bar=(y,n,m)=>{rect(x0,y,10*k,110,{strokeWidth:3.2});rect(x0+10*k,y,m*k,110,{strokeWidth:3.2});text(n,x0+10*k+18,y-28,50,'start');};
highlight(x0,400,10*k,745);
bar(420,'1 machine',90);text('10',x0+62,492,52);text('90 minutes that many desks can share',x0+10*k+560,492,52);text('100 min',1360,392,50,'end');
bar(725,'10 machines',9);text('10',x0+62,797,52);text('9',x0+10*k+56,797,52);
text('19 min',420,780,64,'start');text('about 5 times faster',420,840,50,'start');
bar(1030,'100 machines',0.9);text('10',x0+62,1102,52);
text('10.9 min',420,1085,64,'start');text('about 9 times faster',420,1145,50,'start');
text('one desk must do these 10 minutes alone',x0,1215,46,'start');
const gy=1800,s=0.58,head=gy-790*s;
person(200,gy,{s,mood:'unsure',look:1});person(1290,gy,{s,mood:'neutral',look:-1});
cBubble('100 machines, and only 9 times faster?',695,1395,{to:[258,head+40],size:48,maxW:580});
cBubble('yes. the 10 minutes never get shorter.',830,1690,{to:[1235,head+90],size:48,maxW:530});
text('linh, founder',210,gy+62,44);text('an',1290,gy+62,44);
text('calculated with Amdahl\u2019s law, not measured',W/2,1935,38,'middle',GREY);
signature();
