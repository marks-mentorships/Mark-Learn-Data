// size: 1500x2000
// out: comics/acid-vs-eventual/images/1-03-all-or-none.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: atomic, the A in ACID: a transaction is a group of writes that happens completely or not at all, so there is no booking without its night.
cCaption('what if both writes go in one transaction?\nthen both happen, or none.',130,{size:62,maxW:1400});
acid(60,300,0);
text('atomic',640,372,64,'start');text('all of it, or nothing',640,428,46,'start');
text('transaction: a group of writes that counts as one',W/2,525,46);
const card=(x,y,on)=>{rect(x,y,300,190,on?{strokeWidth:3.2}:{strokeWidth:2.2,stroke:GREY,strokeLineDash:[14,12]});
  text('booking',x+150,y+75,48,'middle',on?INK:GREY);text(on?'401':'not there',x+150,y+145,on?60:44,'middle',on?INK:GREY);};
[['both','the app says "booked"','booked',1],['none','tam can try again','free',0]].forEach(([n,w,st,on],i)=>{
  const y=590+i*400;rect(60,y,1380,360,{strokeWidth:3.4});
  text(n,100,y+80,64,'start');tickAt(1370,y+68,1.1);
  text(w,1310,y+80,46,'end');
  card(150,y+130,on);strip(570,y+130,200,190,st,{day:64,size:46});});
rect(60,1390,1380,360,{strokeWidth:2.4,stroke:GREY,strokeLineDash:[18,14]});
text('only one',100,1470,64,'start',GREY);text('a transaction cannot end here',1300,1470,46,'end',GREY);
card(150,1520,1);strip(570,1520,200,190,'free',{day:64,size:46});
crossAt(1378,1455,1.1);
text('something failed? the first write is undone.',640,1870,46);
signature();
