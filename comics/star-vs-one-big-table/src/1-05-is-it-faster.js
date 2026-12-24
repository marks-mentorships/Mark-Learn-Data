// size: 1500x2000
// out: comics/star-vs-one-big-table/images/1-05-is-it-faster.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: the big table is faster because it needs no join. At ten million rows the star took 34 thousandths of a second (ms), so at this size speed does not decide.
cCaption('so is the big table faster?\nyes. but look at the clock.',150,{size:64});
// bars, 24 px per millisecond
const bar=(y,ms,name,q)=>{text(name,370,y+48,46,'end');rect(400,y,ms*24,66,{strokeWidth:3,fill:q?'#111':'#fff',fillStyle:q?'hachure':'solid',hachureGap:14,fillWeight:1.6});text(ms+' ms',400+ms*24+25,y+50,54,'start');};
text('money from finished stays, per city and month',100,400,46,'start');bar(430,34,'star',1);bar(515,25,'big table',0);
text('money from finished stays, per country of the guest',100,680,46,'start');bar(710,34,'star',1);bar(795,12,'big table',0);
lines(['ms: a thousandth of a second.','measured on one laptop, 10 million made-up bookings.'],W/2,920,40,50,'middle',GREY);
// the same times on a ruler of one second, 1280 px
highlight(110,1095,44,120);
rect(110,1095,1280,120,{strokeWidth:3.2});for(let i=1;i<10;i++)line(110+i*128,1095,110+i*128,i===5?1155:1130,{strokeWidth:2.4});
text('0',110,1265,46);text('half a second',750,1265,46);text('1 second',1390,1265,46,'end');
text('all four answers are in here',215,1065,48,'start');arrow([[205,1050],[150,1050],[134,1086]],{stroke:BLUE,strokeWidth:4});
const gy=1830,s=0.5,head=gy-790*s;
person(210,gy,{s,mood:'neutral',look:1});person(1290,gy,{s,mood:'happy',look:-1});
cBubble('i pressed enter. both\nwere there at once.',690,1425,{to:[255,head+50],size:48,maxW:560});
cBubble('at our size,\nspeed does not decide.',730,1715,{to:[1235,head+70],size:48,maxW:560});
text('linh, founder',210,1892,46);cLabel('an',1258,1800,{side:'left',size:46});
signature();
