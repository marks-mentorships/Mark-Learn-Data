// size: 1500x2000
// out: comics/full-incremental-cdc/images/1-07-inside-one-event.png
// kit: tools/comic-kit.js
// Reader gets: an event says what happened, with the row after it. By default Postgres sends only the key of a deleted row. REPLICA IDENTITY FULL adds the whole old row.
cCaption('an event can hold the row after, the row before, or both.',140,{size:64,maxW:1100});
text('event 2: update',395,350,52);text('event 4: delete',1105,350,52);[[300,380],[480,805],[1005,1295]].forEach(([a,b])=>line(750,a,750,b,{strokeWidth:2,stroke:GREY}));
const box=(x,y,name,ls)=>{rect(x,y,310,290,ls?{strokeWidth:3.2}:{strokeWidth:2.4,stroke:GREY,strokeLineDash:[12,10]});text(name,x+20,y+48,40,'start',GREY);if(ls)lines(ls,x+20,y+(ls.length>1?104:160),ls.length>1?44:58,53);else text('nothing',x+155,y+165,42,'middle',GREY);};
const X=[60,410,780,1130];
text('Postgres, by default: no old row. for a delete, only the id.',W/2,440,44);
box(X[0],480,'before');box(X[1],480,'after',['id 44','listing 2','checked_in','1,500,000']);
box(X[2],480,'before',['id 43']);box(X[3],480,'after');
rect(130,815,1240,100,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});text('ALTER TABLE bookings REPLICA IDENTITY FULL;',750,880,48);
text('after this command: the old row too.',W/2,973,44);
highlight(786,1065,298,222);
box(X[0],1005,'before',['id 44','listing 2','confirmed','1,500,000']);box(X[1],1005,'after',['id 44','listing 2','checked_in','1,500,000']);
box(X[2],1005,'before',['id 43','listing 8','checked_out','3,000,000']);box(X[3],1005,'after');
const gy=1840,s=0.62,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
cBubble('the id is enough to delete it.\nto know what we lost,\nask for the old row.',850,1580,{to:[288,head+90],size:50,maxW:860});
cLabel('tuan',285,gy-90);
signature();
