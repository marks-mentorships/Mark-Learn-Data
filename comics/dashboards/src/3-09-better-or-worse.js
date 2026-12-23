// size: 1500x2000
// out: comics/dashboards/images/3-09-better-or-worse.png
// kit: tools/comic-kit.js
// Reader gets: a delta says whether a number got better, and for a metric where up is bad the colors must be swapped.
cCaption('a number alone does not say if things are good. an adds the change since february.',150,{size:60,maxW:1300});
const card=(x,l,v,d,up)=>{rect(x,350,660,400);text(l,x+330,440,52);text(v,x+330,575,110);
  const ax=x+170,a=up?630:700,b=up?700:630;line(ax,b,ax,a,{strokeWidth:5});line(ax,a,ax-22,a+(up?28:-28),{strokeWidth:5});line(ax,a,ax+22,a+(up?28:-28),{strokeWidth:5});
  text(d,x+220,688,60,'start');text('green',x+480,688,44,'start',GREY);};
card(60,'Paid revenue','$1,200,000','+17.6%',true);
card(780,'Cancellation rate','7.2%','-1.5 pp',false);
highlight(835,792,550,60);
text('delta_color="inverse"',1110,838,46);
lines(['fewer cancellations is','good news, so down is green'],1110,905,40,52,'middle',GREY);
rect(200,1030,1100,160);lines(['pp = percentage points:','8.7% to 7.2% is 1.5 points down'],750,1095,46,62,'middle');
const gy=1900,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});
person(1330,gy,{s,mood:'happy',look:-1});
cBubble('down, and green?',440,1370,{to:[185,head],size:48,maxW:520});
cBubble('fewer cancellations. down is good here.',1060,1350,{to:[1320,head],size:46,maxW:540});
cLabel('linh',240,1840);cLabel('an',1270,1840,{side:'left'});
signature();
