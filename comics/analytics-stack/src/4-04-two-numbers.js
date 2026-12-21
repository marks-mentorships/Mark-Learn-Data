// size: 1500x2000
// out: comics/analytics-stack/images/4-04-two-numbers.png
// kit: tools/comic-kit.js
// Reader gets: marketing and sales show the founder two different revenue numbers for the same month.
cCaption('hoa and bao skip the shared layer and each write their own revenue query',170,{size:64});
// two dashboards: same title, different numbers
[[60,'marketing','1.20M'],[840,'sales','1.35M']].forEach(([x,team,num])=>{
  frame(x,340,600,400,'browser');text(team,x+195,389,40,'start',GREY);
  text('revenue, march',x+30,480,44,'start',GREY);
  text(num,x+30,620,110,'start');
  [70,100,60,130,160].forEach((h,i)=>rect(x+380+i*40,710-h,28,h,{strokeWidth:2.2}));});
const gy=1760,s=0.66,head=gy-790*s;
person(260,gy,{s,pose:'rest',mood:'happy',look:1});
person(750,gy,{s,pose:'think',mood:'unsure'});
person(1240,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('marketing says 1.20M.',270,1020,{to:[265,head],size:44,maxW:300});
cBubble('same month. which one is right?',750,880,{to:[755,head],size:46,maxW:440});
cBubble('sales says 1.35M.',1230,1020,{to:[1230,head],size:44,maxW:300});
[[260,'hoa'],[750,'linh'],[1240,'bao']].forEach(([x,n])=>text(n,x,gy+85,52));
signature();
