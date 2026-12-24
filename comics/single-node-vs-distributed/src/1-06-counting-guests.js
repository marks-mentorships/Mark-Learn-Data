// size: 1500x2000
// out: comics/single-node-vs-distributed/images/1-06-counting-guests.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: to count different guests exactly, everything about one guest must meet on one machine. That move over the network is the shuffle, and it is slow.
cCaption('now count the guests. the desks say 202, but we have only 81.',130,{size:64,maxW:1200});
[['43',330],['+',420],['48',510],['+',600],['55',690],['+',780],['56',870],['=',960],['202',1070]].forEach(([t,x])=>text(t,x,355,66));
['desk 1','desk 2','desk 3','desk 4'].forEach((t,i)=>text(t,330+i*180,410,40,'middle',GREY));snvCross(1190,332);
highlight(80,538,370,88);text('the shuffle',95,602,64,'start');
lines(['the rows move','over the network'],95,680,46,58);
// three desks on the right send the bookings of guest 5 to desk 1
[[655,2],[985,3],[1315,4]].forEach(([y,n])=>{snvPaper(1200,y-17,90,32,2);snvPaper(1203,y-51,90,32,-3);
  snvCore(1330,y,0.85);snvDesk(1130,y,300,130,{drawers:1,pw:95});text('desk '+n,1324,y+85,38);});
arrow([[1100,640],[690,755],[360,870],[275,1045]],{strokeWidth:3.4});arrow([[1100,985],[880,990],[675,1035]],{strokeWidth:3.4});arrow([[1100,1330],[900,1290],[735,1225]],{strokeWidth:3.4});
[[935,682,-10,'148'],[690,755,-16,'151'],[890,988,4,'253'],[915,1290,12,'360']].forEach(([x,y,a,t])=>snvPaper(x,y,130,58,a,t,44));
['11','44'].forEach((t,i)=>snvPaper(265+(i%2?5:-5),1158-i*44,220,42,i%2?2:-2,t,38));
snvCore(530,1180,1.4);snvDesk(90,1180,610,210,{drawers:2});text('desk 1',490,1310,46);
text('guest 5 has six bookings, but is one guest',90,1475,46,'start');
text('every guest gets one desk',90,1535,46,'start');
text('after the move',90,1660,48,'start');
text('20 + 21 + 20 + 20 = 81',90,1750,54,'start');snvTick(695,1732);
person(1350,1870,{s:0.5,mood:'happy',look:-1});
cBubble('four desks counted guest 5!',965,1685,{to:[1300,1545],size:46,maxW:290});
cLabel('bao',1312,1820,{side:'left'});
signature();
