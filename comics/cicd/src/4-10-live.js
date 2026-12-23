// size: 1500x2000
// out: comics/cicd/images/4-10-live.png
// kit: tools/comic-kit.js
// Reader gets: the new version is live, and going back is the same small move: point the link at the old release.
const dashed={strokeLineDash:[14,12],disableMultiStroke:true};
const sign=(x,y)=>{line(x,y,x,y+170,{strokeWidth:4});line(x-45,y+170,x+45,y+170,{strokeWidth:3});rect(x-110,y-42,220,78,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text('current',x,y+12,46);};
cCaption('1.4.0 is live. and the way back is one line.',120,{size:60,maxW:1450});
text('city_revenue',750,205,44);
rect(150,225,1200,315);line(150,290,1350,290,{strokeWidth:2.4});
highlight(765,233,280,300);
const xs=[190,440,780,1090];
['city','paid_bookings','paid_nights','revenue'].forEach((h,i)=>text(h,xs[i],273,42,'start'));
[['Da Nang','67','245','6849.50'],['Hanoi','72','281','4803.00'],['Hoi An','72','245','6507.50'],['Sa Pa','72','257','8268.00']].forEach((r,j)=>r.forEach((c,i)=>text(c,xs[i],340+j*58,44,'start')));
rect(200,590,250,110);text('1.3.0',325,665,58);
rect(1050,590,250,110);text('1.4.0',1175,665,58);
sign(750,610);
arrow([[865,612],[950,610],[1040,632]],{strokeWidth:3.6});
arrow([[635,615],[550,595],[462,632]],{...dashed,stroke:BLUE,strokeWidth:3.6});
const t=frame(70,800,1360,135,'terminal','stays');
text('$ ln -sfn "$DEPLOY_DIR/releases/1.3.0" "$DEPLOY_DIR/current"',105,t+45,38,'start');
text('only if something is wrong. nothing is built again',750,985,38,'middle',GREY);
const gy=1880,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});
person(700,gy,{s,mood:'happy'});
person(1310,gy,{s,mood:'happy',look:-1});
cBubble('281 paid nights in hanoi!',275,1205,{to:[190,head+10],size:44,maxW:340});
cBubble('and the revenue did not move. good.',750,1210,{to:[710,head],size:44,maxW:340});
cBubble('if it was wrong, i could be back in a second.',1215,1210,{to:[1300,head+10],size:44,maxW:400});
cLabel('bao',200,1720);cLabel('linh',730,1720);cLabel('an',1280,1720,{side:'left'});
signature();
