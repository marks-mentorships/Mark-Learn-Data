// size: 1500x2000
// out: comics/capstone/images/2-05-which-day-is-it.png
// kit: tools/comic-kit.js
// Reader gets: the times are in UTC, and keeping them as plain timestamps gives every laptop the same day.
cCaption('a booking is stamped 23:03, UTC. on which day does it count?',130,{size:62});
text('2020-01-04T23:03:49Z',W/2,345,60);
text('Z = UTC, the reference time',W/2,405,40,'middle',GREY);
arrow([[560,425],[470,460],[400,505]],{strokeWidth:3.4}); arrow([[940,425],[1030,460],[1100,505]],{strokeWidth:3.4});
const side=(x,code,day,ok,note)=>{rect(x,520,640,510);const c=x+320;
  text(code,c,590,40);
  rect(c-160,640,320,250,{strokeWidth:2.8}); line(c-160,705,c+160,705,{strokeWidth:2.4});
  [-80,80].forEach(d=>line(c+d,620,c+d,665,{strokeWidth:5}));
  text(day,c,820,56);
  if(ok)curve([[c+190,760],[c+215,795],[c+260,710]],{strokeWidth:6});
  else{line(c+195,725,c+255,790,{strokeWidth:6});line(c+255,725,c+195,790,{strokeWidth:6});}
  cWrap(note,580,40).forEach((l,i)=>text(l,c,945+i*50,40));};
side(60,'cast(... as timestamp)','4 january',true,'the same on every laptop');
side(800,'cast(... as timestamptz)','5 january',false,'on a laptop set to hanoi,\n7 hours ahead');
highlight(490,1113,520,82);
text('in the quarter,',W/2,1090,48); text('2,204 of 6,059',W/2,1175,66); text('bookings would move to the next day',W/2,1242,48);
text('one example time, not booking 44',W/2,1300,38,'middle',GREY);
const gy=1825,s=0.5,head=gy-790*s;
person(160,gy,{s,pose:'think',mood:'unsure',look:1});
person(1340,gy,{s,pose:'rest',mood:'neutral',look:-1});
text('an',160,gy+65,48); text('tuan',1340,gy+65,48);
cBubble('so my laptop could move a sale?',560,1480,{to:[180,head-5],size:46,maxW:520});
cBubble('about a third of them. keep UTC.',900,1700,{to:[1320,head-5],size:46,maxW:500});
signature();
