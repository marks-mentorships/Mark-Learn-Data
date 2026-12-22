// size: 1500x2000
// out: comics/snowflake/images/3-07-pruning.png
// kit: tools/comic-kit.js
// Reader gets: snowflake has no indexes on normal tables; it skips files whose min and max cannot match, which works when similar values sit together.
cCaption('tuan asks for an index. a normal snowflake table has none. it skips files instead.',150,{size:60});
lines(['WHERE O_ORDERDATE BETWEEN',"  '1995-01-01' AND '1995-01-31'"],330,395,44,58);
const blocks=(y,labels,on,fs)=>labels.forEach((l,i)=>{const x=70+i*275,c=on(i)?INK:GREY;
  rect(x,y,250,170,{stroke:c,strokeWidth:on(i)?3.6:2.2});text(l,x+125,y+100,fs,'middle',c);
  if(!on(i)){line(x+20,y+20,x+230,y+150,{stroke:GREY,strokeWidth:2});line(x+230,y+20,x+20,y+150,{stroke:GREY,strokeWidth:2});}});
text('in date order',70,550,44,'start');text('1 of 5 read',1430,550,44,'end');
highlight(630,615,230,90);
const cross=['1994-11','1994-12','1995-01','1995-02','1995-03'];
cross.forEach((l,i)=>{const x=70+i*275,on=i==2,c=on?INK:GREY;rect(x,580,250,170,{stroke:c,strokeWidth:on?3.6:2.2});
  if(!on){line(x+30,700,x+220,735,{stroke:GREY,strokeWidth:2});line(x+220,700,x+30,735,{stroke:GREY,strokeWidth:2});}
  text(l,x+125,675,46,'middle',c);});
text('mixed up',70,825,44,'start');text('5 of 5 read',1430,825,44,'end');
blocks(850,Array(5).fill('1992 to 1998'),()=>true,38);
text('sample data. a drawing, not real file counts',W/2,1068,40,'middle',GREY);
const gy=1880,s=0.5,head=gy-790*s;

person(330,gy,{s,mood:'neutral',look:1});person(1150,gy,{s,mood:'happy',look:-1});
cLabel('tuan',280,1690,{side:'left'});cLabel('an',1200,1690);
cBubble('can we keep a table in order?',330,1245,{to:[330,head],size:44,maxW:380});
cBubble('with a clustering key. it costs credits, so only for very large tables.',1050,1245,{to:[1145,head],size:44,maxW:580});
signature();
