// size: 1500x2000
// out: comics/data-modeling/images/2-09-average-of-averages.png
// kit: tools/comic-kit.js
// Reader gets: never average a rate; add up the money, add up the nights, and divide at the end.
cCaption('bao wants the price of a night. the easy way is wrong.',150,{size:62,maxW:1200});
const bar2=(y,n,name,rate)=>{text(name,80,y-25,46,'start');
  for(let i=0;i<n;i++)rect(80+i*150,y,150,100,{strokeWidth:3});
  text(rate,720,y+65,46,'start');};
bar2(385,1,'booking 109','1 night, 1,950,000 a night');
bar2(580,4,'booking 55','4 nights, 450,000 a night');
text('average of the two rates: 1,200,000',750,800,48);line(330,795,1170,775,{strokeWidth:4});
highlight(1094,856,192,62);
text('all the money / all the nights = 3,750,000 / 5 = 750,000',705,900,44);
curve([[1340,885],[1365,915],[1420,845]],{strokeWidth:5});
const y=frame(280,980,940,180,'editor','price of a night');
text('sum(amount_vnd) / sum(nights)',750,y+74,46);
const gy=1870,s=0.6,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
person(1260,gy,{s,mood:'happy',look:-1});
cBubble('i just used avg.',440,1270,{to:[245,head-6],size:48,maxW:420});
cBubble('then one short stay weighs as much as four nights.',820,1550,{to:[1215,head+10],size:46,maxW:480});
cLabel('bao',180,1720,{side:'left'});cLabel('an',1310,1720);
signature();
