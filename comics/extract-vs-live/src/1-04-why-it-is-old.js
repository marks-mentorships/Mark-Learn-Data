// size: 1500x2000
// out: comics/extract-vs-live/images/1-04-why-it-is-old.png
// kit: tools/comic-kit.js
// Reader gets: the number is as old as the last refresh, and BI tools limit scheduled refreshes: 8 a day in Power BI Pro, 48 in Premium.
cCaption('after 6:00 the copy stands still.\nthe bookings do not.',140,{size:64});
// 6:00 to 9:00, 330px per hour
const at=h=>330+h*330, b1=at(71/60), b2=at(1.5), end=at(3);
line(at(0),900,end+30,900,{strokeWidth:3.4});
[6,7,8,9].forEach((h,i)=>{line(at(i),885,at(i),915,{strokeWidth:3.4});text(h+':00',at(i),965,46);});
// the warehouse goes up with each booking
const step=[[at(0),620],[b1,620],[b1,520],[b2,520],[b2,420],[end,420]];
step.slice(1).forEach((p,i)=>line(step[i][0],step[i][1],p[0],p[1],{strokeWidth:5}));
text('the',60,560,48,'start');text('warehouse',60,615,48,'start');
text('241',at(0)+70,595,56);text('242, at 7:11',b1-25,505,44,'end');text('243, at 7:30',b2+30,395,48,'start');
// the extract stays
highlight(at(0)+15,748,end-at(0)-30,64);
line(at(0),832,end,832,{strokeWidth:5});
text('extract',60,825,48,'start');text('241',at(0)+70,805,56);text('241, three hours old',end-30,805,50,'end');
// how often may the copy be made again
const day=(y,n,name,every)=>{text(name,60,y-55,48,'start');text(every,1440,y-55,42,'end',GREY);line(60,y+25,1440,y+25,{strokeWidth:3});
  for(let i=0;i<n;i++)line(75+i*1380/n,y-15,75+i*1380/n,y+25,{strokeWidth:n>10?3.4:7});};
text('refresh = make the copy again. scheduled ones are limited:',60,1080,47,'start');
day(1240,8,'Power BI Pro: 8 a day','spread evenly: every 3 hours');
day(1395,48,'Power BI Premium: 48 a day','spread evenly: every 30 minutes');
const gy=1880,s=0.5,head=gy-790*s;
person(200,gy,{s,mood:'unsure',look:1});cLabel('linh',245,gy-95);
cBubble('then my number can be three hours old at 9:00, and nothing is broken.',800,1640,{to:[245,head+50],size:48,maxW:620});
signature();
