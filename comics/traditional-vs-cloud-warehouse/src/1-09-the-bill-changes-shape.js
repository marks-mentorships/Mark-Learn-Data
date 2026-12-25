// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/1-09-the-bill-changes-shape.png
// kit: tools/comic-kit.js
// Reader gets: a bought box costs about the same whether it works or rests, and a rented one usually follows use, so a dashboard that refreshes all night is on the bill.
cCaption('one day on the bill, hour by hour.',150,{size:64});
const yb=960,x0=118,pw=53,use=[90,90,90,90,90,90,90,110,250,390,500,520,430,470,530,510,440,330,190,110,90,90,90,90];
highlight(x0-6,yb-104,7*pw+2,104);
use.forEach((h,i)=>rect(x0+i*pw,yb-h,42,h,{strokeWidth:2.6,fill:INK,hachureGap:11,fillWeight:1.3}));
line(100,yb,1410,yb,{strokeWidth:3});
[0,6,12,18].forEach(h=>text(h+':00',x0+h*pw+20,yb+56,40,'middle',GREY));text('24:00',1385,yb+56,40,'middle',GREY);
line(100,yb-330,1410,yb-330,{stroke:BLUE,strokeWidth:5,roughness:0.8});
text('bought: the same',110,yb-428,44,'start');text('all day',110,yb-374,44,'start');
text('rented: it usually follows use',750,yb-590,48);
['a dashboard','refreshes,','nobody looks'].forEach((t,i)=>text(t,112,yb-262+i*50,42,'start'));
text('a drawing, not real costs',750,yb+136,40,'middle',GREY);
const gy=1885,s=0.55,head=gy-790*s;
person(1230,gy,{s,mood:'unsure',look:-1});
person(270,gy,{s,look:1});
cBubble('at 3 at night\ni was asleep!',940,1270,{to:[1215,head-4],size:50,maxW:430});
cBubble('your dashboard was not. let it rest too.',700,1610,{to:[340,head+90],size:48,maxW:440});
cLabel('bao',1230+75*s,gy-200*s);cLabel('an',270+75*s,gy-120*s);
signature();
