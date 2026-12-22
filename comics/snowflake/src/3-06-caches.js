// size: 1500x2000
// out: comics/snowflake/images/3-06-caches.png
// kit: tools/comic-kit.js
// Reader gets: the same query can be answered from a saved result, or run faster because the warehouse still holds the data.
cCaption('an runs the same query again, and it comes back at once. where did the answer come from?',150,{size:60});
rect(100,370,330,100);text('SELECT ...',265,435,46);
arrow([[265,475],[265,505],[265,535]]);
highlight(880,562,460,56);
[['1  result cache','same text, same data: kept 24 hours','warehouse not used'],
 ['2  warehouse cache','files already on its disk,','gone when it suspends'],
 ['3  storage','read from the start','']].forEach(([h,a,b],i)=>{const y=540+i*240;
  rect(100,y,1300,190);text(h,130,y+65,50,'start');
  if(i==0){text(a,130,y+138,40,'start');text(b,1110,y+65,44);}else text((a+' '+b).trim(),130,y+138,40,'start');
  if(i<2)arrow([[265,y+194],[265,y+215],[265,y+236]]);});
arrow([[900,560],[930,500],[1010,440]],{stroke:BLUE,strokeWidth:3.6});
text('0 bytes scanned',1040,430,44);
text('ALTER SESSION SET USE_CACHED_RESULT = FALSE;',W/2,1290,42);
const gy=1870,s=0.42,head=gy-790*s;
person(330,gy,{s,pose:'think',mood:'neutral',look:1});
cLabel('an',285,1690,{side:'left'});
cBubble('when i time a query, i switch the result cache off first.',800,1432,{to:[345,head],size:44,maxW:700});
signature();
