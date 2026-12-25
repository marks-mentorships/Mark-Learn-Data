// size: 1500x2000
// out: comics/sql-vs-nosql/images/1-05-a-new-question.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: nobody planned this question. tables can be joined in a new way (ad hoc). documents are shaped for one screen, and these do not hold the guest’s country.
cCaption('then linh asks something\nthat nobody planned for.',130,{size:62,maxW:1400});
const gy=800,s=0.62,head=gy-790*s;
person(180,gy,{s,mood:'happy',look:1});
cLabel('linh',180+70*s,gy-150*s);
cBubble('what did guests from Singapore pay us, for each type of home?',880,480,{to:[250,head+90],size:54,maxW:760});
line(750,860,750,1800,{strokeWidth:2,stroke:GREY});
// tables: a new way through them
text('tables',60,900,56,'start');text('5 tables, 4 joins',700,900,42,'end');
const b=(w,x,y,ww)=>{rect(x,y,ww,72,{strokeWidth:2.8,fill:'#fff',fillStyle:'solid'});text(w,x+ww/2,y+49,42);};
line(250,966,480,966,{strokeWidth:4});line(560,1000,560,1090,{strokeWidth:4});line(480,1126,300,1126,{strokeWidth:4});
b('countries',60,930,220);b('users',480,930,190);b('bookings',470,1090,210);b('payments',60,1090,240);b('listings',470,1240,210);line(575,1162,575,1240,{strokeWidth:4});
tab(60,1420,'the answer, in VND',[['room_type',330],['paid',310,'end']],[['entire home','115,250,000'],['private room','49,700,000'],['shared room','17,550,000']],{size:44,rh:74});
tickAt(650,1385,0.9);
text('refunds are taken off',60,1765,40,'start',GREY);
// documents: the country is not there
text('documents',800,900,56,'start');text('400 bookings',1440,900,42,'end');
[24,12].forEach(d=>paper(800+d,930+d,610,330,{fold:60,sw:2.4}));paper(800,930,610,330,{fold:60});
lines(['{ "_id": 44,','  "guest": { "id": 5,','     "name": "Jia Koh" },'],825,990,44,62);
highlight(905,1140,290,70);
rect(905,1140,290,70,{strokeWidth:2.4,strokeLineDash:[12,10],stroke:GREY,roughness:0.6});text('country?',1050,1190,44);
rect(800,1420,636,286,{strokeWidth:3});text('the answer',804,1394,44,'start');
text('empty',1118,1550,72);text('and no error',1118,1625,44);
crossAt(1400,1385,0.9);
lines(['the country is not inside. add it to','376 documents (24 have no known','guest), and the sums are the same.'],800,1765,38,56);
signature();
