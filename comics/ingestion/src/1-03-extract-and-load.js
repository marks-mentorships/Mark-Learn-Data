// size: 1500x2000
// out: comics/ingestion/images/1-03-extract-and-load.png
// kit: tools/comic-kit.js
// Reader gets: ingestion is two steps: extract gets a copy out of the source, and load puts it into the warehouse as it is.
cCaption('the job has a name: ingestion.\nit has two steps.',130,{size:62,maxW:1150});
rect(80,320,360,140); text('booking API',260,408,50);
rect(620,270,800,230,{strokeWidth:2.8});
lines(['{"id": 44, "user_id": 5,','"listing_id": 2, ...','"created_at": "2020-01-04T09:30:00Z"}'],655,340,38,60,'start');
arrow([[445,390],[520,385],[610,390]]); text('extract',525,355,44);
arrow([[1020,510],[1040,570],[1020,640]]); text('load',1070,585,44,'start');
// warehouse holding the table card
ell(750,690,1380,90); line(60,690,60,960); line(1440,690,1440,960);
curve([[60,960],[400,992],[750,1000],[1100,992],[1440,960]]);
text('warehouse',230,780,48);
text('raw_bookings',910,780,46);
rect(110,810,1280,150,{fill:'#fff',fillStyle:'solid'});
line(110,885,1390,885,{strokeWidth:2.4});
const tx=[110,300,580,890,1390];
tx.slice(1,4).forEach(x=>line(x,810,x,960,{strokeWidth:2}));
['id','user_id','listing_id','created_at'].forEach((h,i)=>text(h,(tx[i]+tx[i+1])/2,862,40));
['44','5','2','2020-01-04 09:30:00'].forEach((v,i)=>text(v,(tx[i]+tx[i+1])/2,937,40));
highlight(92,1042,120,66);
rect(72,1030,640,96,{strokeWidth:2.2}); text('raw_ = as the source sent it',97,1092,40,'start');
rect(800,1020,640,130,{strokeWidth:2.2}); lines(['stg_ = cleaned later,','inside the warehouse'],830,1072,40,54);
const gy=1890,s=0.45,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,mood:'happy',look:-1});
cBubble('why keep it raw? it\u2019s messy.',350,1330,{to:[235,head],size:44,maxW:380});
cBubble('if your cleaning is wrong, you start again from raw.',1040,1310,{to:[1260,head],size:44,maxW:620});
cLabel('an',230+60*s,gy-380*s);
cLabel('tuan',1270-60*s,gy-380*s,{side:'left'});
signature();
