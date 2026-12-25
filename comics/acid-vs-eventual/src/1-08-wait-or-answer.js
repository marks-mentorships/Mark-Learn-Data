// size: 1500x2000
// out: comics/acid-vs-eventual/images/1-08-wait-or-answer.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: with copies you choose. synchronous: a write waits until the copy shows it too (remote_apply in Postgres). asynchronous: the app answers now, and a reader can get an old number.
cCaption('with copies you choose:\nwait until they agree, or answer now.',130,{size:62,maxW:1400});
const num=(x,y,n)=>{ell(x,y,72,72,{strokeWidth:3});text(String(n),x,y+17,50);};
const col=(x,name,term,steps)=>{rect(x,290,670,1130,{strokeWidth:3.4});text(name,x+335,375,68);text(term,x+335,435,44,'middle',GREY);
  steps.forEach(([w,st],i)=>{const y=480+i*215;num(x+70,y+90,i+1);text(w,x+120,y+105,42,'start');
    if(st==='say'){ell(x+530,y+88,230,130,{strokeWidth:3});text('booked!',x+530,y+104,48);}
    else night(x+440,y,180,180,'9',st,{day:60,size:46});
    if(i<2)arrow([[x+70,y+135],[x+73,y+200],[x+70,y+255]],{strokeWidth:2.6});});};
col(60,'wait','synchronous',[['main database','booked'],['copy shows it','booked'],['tam is told','say']]);
col(770,'answer now','asynchronous',[['main database','booked'],['tam is told','say'],['copy, later','booked']]);
line(100,1140,690,1140,{strokeWidth:2,stroke:GREY});line(810,1140,1400,1140,{strokeWidth:2,stroke:GREY});
lines(['after 3, no old answers.','but tam waits longer,','and can get stuck when','the copy is down.'],110,1195,46,59);
lines(['fast for tam.','but between 2 and 3','a reader of the copy','sees "free".'],820,1195,46,59);
const gy=1880,s=0.52,head=gy-790*s;
person(210,gy,{s,look:1});cLabel('tuan',210+75*s,gy-190*s);
cBubble('Postgres answers now,\nunless you tell it to wait.\nDynamoDB lets you choose\nfor each read.',845,1665,{to:[250,head+55],size:48,maxW:720});
signature();
