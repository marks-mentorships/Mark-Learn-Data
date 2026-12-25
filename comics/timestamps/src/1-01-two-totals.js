// size: 1500x2000
// out: comics/timestamps/images/1-01-two-totals.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: one dashboard can show two totals for one day, because it cuts the day in the time zone of whoever looks. an sees 4,500,000 VND for 4 january, linh sees 0.
cCaption('what if linh is in New York, and opens\nthe same dashboard as an in Hanoi?',140,{size:64});
const scr=(x,zone,a,b)=>{const y=frame(x,340,650,720,'browser','bookings');
  text('booked per day, VND',x+325,y+70,46);text('time zone: '+zone,x+325,y+130,42,'middle',GREY);
  line(x+60,y+510,x+590,y+510,{strokeWidth:3});
  [[185,'3 january',a],[465,'4 january',b]].forEach(([d,n,v])=>{const c=x+d;
    if(v)rect(c-75,y+260,150,250,{fill:INK,fillStyle:'hachure',strokeWidth:3});
    text(v?'4,500,000':'0',c,v?y+235:y+490,v?54:76);text(n,c,y+580,46);});};
highlight(475,840,120,76);
scr(70,'New York',1,0);scr(780,'Hanoi',0,1);
text('the same two bookings, 43 and 44, made in Hanoi',W/2,1145,50);
const gy=1800,s=0.62,head=gy-790*s;
person(170,gy,{s,mood:'unsure',look:1});person(1330,gy,{s,mood:'neutral',look:-1});
cBubble('nothing on the 4th?',660,1340,{to:[222,head+60],size:50});
cBubble('but i see 4,500,000.',830,1590,{to:[1278,head+100],size:50});
text('linh, founder',210,1875,48);text('an, analyst',1290,1875,48);
signature();
