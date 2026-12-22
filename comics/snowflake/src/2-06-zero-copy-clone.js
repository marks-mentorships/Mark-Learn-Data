// size: 1500x2000
// out: comics/snowflake/images/2-06-zero-copy-clone.png
// kit: tools/comic-kit.js
// Reader gets: a clone is a full copy that shares the same storage until one side changes, so testing on it is quick and safe.
cCaption('an wants a safe place to try things, and clones the whole schema.',150,{size:60,maxW:1300});
rect(160,320,400,120); text('RAW',360,400,54);
rect(820,320,400,120); text('RAW_DEV',1020,400,54);
const bx=[250,410,570,730];
bx.forEach(x=>{rect(x,590,110,110,{strokeWidth:2.8});[620,645,670].forEach(y=>line(x+22,y,x+88,y,{strokeWidth:1.8}));
  line(360,445,x+40,585,{strokeWidth:1.8});line(1020,445,x+75,585,{strokeWidth:1.8,stroke:GREY});});
text('shared files',545,755,42,'middle',GREY);
rect(1150,590,110,110,{strokeWidth:3.6,fill:'#ddd',fillStyle:'hachure'});line(1120,445,1205,585,{strokeWidth:2.6});
text('new, only here',1205,755,42);
highlight(880,803,212,62);
text('RAW.RAW_ORDERS 99 rows',750,850,48);
text('RAW_DEV.RAW_ORDERS 89 rows',750,920,48);
rect(100,970,1300,220,{strokeWidth:2.6});
lines(['CREATE SCHEMA RAW_DEV CLONE RAW;','','DELETE FROM RAW_DEV.RAW_ORDERS WHERE ID <= 10;'],160,1040,44,58);
const gy=1900,s=0.52,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1,pose:'wave'});
cLabel('an',275,gy-200);
cBubble('i deleted ten orders in the clone. the real table still has 99.',750,1325,{to:[260,head],size:44,maxW:800});
signature();
