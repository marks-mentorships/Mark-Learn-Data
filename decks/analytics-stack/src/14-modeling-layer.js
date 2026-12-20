// size: 2000x1125
// out: decks/analytics-stack/images/14-modeling-layer.png
// Reader gets: one shared layer defines each business term once, in code, so every dashboard reading through it gets the same answer.
text('the modeling layer',1000,115,80);
// top: two dashboards and the words people use
const dash=(x,y)=>{frame(x,y,500,250,'browser','');
  [[x+50,90],[x+120,60],[x+190,110]].forEach(([bx,bh])=>rect(bx,y+240-bh,50,bh,{strokeWidth:2.4}));
  text('revenue',x+390,y+140,38); text('840',x+390,y+205,48);};
dash(60,170); dash(1440,170);
lines(['commission','revenue','total guests','active users'],1000,262,44,54,'middle');
text('business words',1000,205,38,'middle',GREY);
[[310,430],[1000,450],[1690,430]].forEach(([x,y])=>arrow([[x,y],[x+5,y+30],[x,y+55]],{strokeWidth:2.6}));
// middle: the layer
highlight(75,510,1850,250);
rect(60,495,1880,265,{strokeWidth:3.4});
lines(['commission = 0.05 * amount','revenue = sum(amount)'],110,585,40,70,'start');
lines(['total guests = adults + children + babies','active users = booked in 30 days'],1010,585,40,70,'start');
text('defined once, in code, under version control',1000,730,38,'middle',GREY);
// bottom: warehouse tables
[[340,'closed_deals'],[830,'bookings'],[1320,'listings']].forEach(([x,n])=>{
  rect(x,840,340,130,{strokeWidth:3});line(x,892,x+340,892,{strokeWidth:2.4});
  line(x+120,892,x+120,970,{strokeWidth:1.8});line(x+230,892,x+230,970,{strokeWidth:1.8});
  text(n,x+170,880,38);
  arrow([[x+170,770],[x+178,800],[x+170,835]],{strokeWidth:2.6});});
cyl(70,830,150,140); text('warehouse',145,1030,38,'middle',GREY);
signature();
