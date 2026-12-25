// size: 1500x2000
// out: comics/kimball-vs-inmon/images/1-01-two-books.png
// kit: tools/comic-kit.js
// Reader gets: a company that wants one data warehouse for every team can follow one of two classic books, Inmon's from 1992 or Kimball's from 1996.
cCaption('linh wants one warehouse for every team. two books say how.',150,{size:64,maxW:1100});
const book=(x,t,by,yr)=>{rect(x,350,480,470,{strokeWidth:3.6});line(x+44,352,x+44,818,{strokeWidth:2.6});
  [0,1].forEach(k=>curve([[x+8+k*4,826+k*10],[x+240,829+k*11],[x+486+k*8,824+k*10]],{strokeWidth:2,stroke:GREY}));
  lines(t,x+262,440,60,74,'middle');text(by,x+262,678,44,'middle',GREY);text(yr,x+262,765,64);};
book(110,['Building','the Data','Warehouse'],'W. H. Inmon','1992');
book(910,['The Data','Warehouse','Toolkit'],'Ralph Kimball','1996');
const gy=1800,s=0.62,head=gy-790*s;
person(270,gy,{s,mood:'happy',look:1});person(750,gy,{s,pose:'think',mood:'unsure'});person(1230,gy,{s,mood:'happy',look:-1});
cBubble('i have read this one.',270,1090,{to:[270,head-6],size:46,maxW:300});
cBubble('which one do\nwe follow?',750,1050,{to:[750,head-6],size:46,maxW:500});
cBubble('i have read that one.',1230,1090,{to:[1230,head-6],size:46,maxW:300});
[['tuan, engineer',270],['linh, founder',750],['an, analyst',1230]].forEach(([n,x])=>text(n,x,1870,44));
signature();
