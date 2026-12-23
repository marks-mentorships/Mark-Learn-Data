// size: 1500x2000
// out: comics/streaming/images/3-08-old-news-must-not-win.png
// kit: tools/comic-kit.js
// Reader gets: the last event to arrive is not always the newest, so update a row only when the incoming event is newer.
const p3box=(x,y,w,h,o={})=>rect(x,y,w,h,Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:2.8},o));
const p3cross=(x,y,r=28,c=INK)=>{line(x-r,y-r,x+r,y+r,{stroke:c,strokeWidth:4});line(x-r,y+r,x+r,y-r,{stroke:c,strokeWidth:4});};
cCaption('bao wants a table with the status right now. booking 1020 was paid, but the table says created.',140,{size:60,maxW:1250});
const card=(x,n,a)=>{p3box(x,420,620,200);text(a,x+310,480,40);text(n[0],x+310,545,40);text(n[1],x+310,595,40);};
text('arrives 1st',400,400,40,'middle',GREY);text('arrives 2nd',1100,400,40,'middle',GREY);
card(90,['happened 09:11:22,','arrived 09:13:58'],'evt-0018 booking_paid 1020');
card(790,['happened 09:10:20,','arrived 09:26:49'],'evt-0014 booking_created 1020');
text('utc. the phone was offline',1100,670,40,'middle',GREY);
arrow([[240,630],[215,700],[240,760]]);
text('status_now',270,755,44,'start');
const xs=[260,520,790,1010];
rect(260,780,750,170);line(260,855,1010,855,{strokeWidth:2.6});[520,790].forEach(x=>line(x,780,x,950,{strokeWidth:2}));
['booking_id','status','updated_at'].forEach((h,i)=>text(h,(xs[i]+xs[i+1])/2,832,38));
['1020','booking_paid','09:11:22'].forEach((v,i)=>text(v,(xs[i]+xs[i+1])/2,918,42));
// the old card bounces off
arrow([[1180,700],[1110,790],[1015,860],[1110,895],[1250,880]],{strokeWidth:3});
p3cross(1070,780,28);
highlight(122,1256,1145,58);
const cy=frame(90,980,1320,360,'editor');
lines(['INSERT INTO status_now VALUES (?, ?, ?)','ON CONFLICT (booking_id) DO UPDATE','SET status = excluded.status, updated_at = excluded.updated_at','WHERE excluded.updated_at > status_now.updated_at'],130,cy+60,40,62);
text('excluded: the row that wants to come in',960,1390,40,'middle',GREY);
const gy=1840,s=0.48,head=gy-790*s;
person(160,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1320,gy,{s,pose:'rest',mood:'neutral',look:-1});
cBubble('i called a guest who had already paid.',580,1520,{to:[195,head-5],size:44,maxW:500});
cBubble('sorry. old news may not win any more.',840,1770,{to:[1290,head-5],size:44,maxW:520});
text('bao',160,1908,44);cLabel('an',1320-70*0.48,gy-200*0.48,{side:'left'});
signature();
