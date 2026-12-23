// size: 1500x2000
// out: comics/data-modeling/images/2-03-24-bookings-vanish.png
// kit: tools/comic-kit.js
// Reader gets: an inner join silently drops every booking that has no matching guest, and no error tells you.
cCaption('bao adds up the bookings with their guests. the total is too low.',150,{size:62,maxW:1250});

const y=frame(100,300,1300,280,'editor','count and total');
lines(['SELECT count(*) AS bookings, sum(b.amount_vnd) AS total_vnd','FROM app.bookings b','JOIN app.users u ON u.id = b.user_id;'],140,y+58,40,52);
ell(273,y+150,320,66,{stroke:BLUE,strokeWidth:3});
highlight(416,993,284,66);
const card2=(x,a,b,c)=>{rect(x,620,500,230,{strokeWidth:3});text(a,x+250,685,42,'middle',GREY);text(b,x+250,750,50);text(c,x+250,815,50);};
card2(90,'the app:','400 bookings','1,306,100,000');
card2(910,'after the join:','376 bookings','1,224,550,000');
[[640,660,70],[760,750,-20],[660,860,30],[790,890,60]].forEach(([x,cy,d])=>{
  const p=[[x,cy+d*0.3],[x+90,cy-d*0.2],[x+102,cy+55-d*0.2],[x+12,cy+55+d*0.3]];p.forEach((a,i)=>line(...a,...p[(i+1)%4]));});
text('24 bookings, 81,550,000 VND',750,1040,48);
text('9 have no user, 15 have a deleted account',750,1120,40,'middle',GREY);
const gy=1870,s=0.55,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
person(1260,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('where did 24 bookings go?',460,1270,{to:[245,head-6],size:46,maxW:380});
cBubble('their guest is not in the users table. the join dropped them.',800,1580,{to:[1215,head+10],size:44,maxW:500});
cLabel('bao',180,1730,{side:'left'});cLabel('an',1305,1730);
signature();
