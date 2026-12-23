// size: 1500x2000
// out: comics/data-modeling/images/1-10-the-star-answers.png
// kit: tools/comic-kit.js
// Reader gets: in a star, one fact joins straight to its dimensions, so the question that needed three joins now needs one.
const tblQ=(x,y,cols,rows,sz=38,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let px=x;cols.forEach((c,i)=>{const end=c[2]==='end',tx=end?px+c[1]-16:px+16,an=end?'end':'start';
    text(c[0],tx,y+rh*0.68,sz,an,GREY);rows.forEach((r,j)=>text(String(r[i]),tx,y+rh*(j+1)+rh*0.68,sz,an,r[i]==='...'?GREY:INK));px+=c[1];});
  return y+h;};
cCaption('linh\u2019s question again. this time it needs one join.',130,{size:60,maxW:1100});
const c=frame(80,290,1340,470,'editor');
lines(['SELECT l.city_name, l.country_name,','       sum(f.amount_vnd) AS revenue_vnd','FROM fct_bookings f',
  'JOIN dim_listing l USING (listing_id)',"WHERE f.state = 'checked_out'",'GROUP BY l.city_name, l.country_name','ORDER BY revenue_vnd DESC;'],130,c+55,38,52);
ell(495,c+55+3*52-12,830,56,{stroke:BLUE,strokeWidth:3.4,roughness:0.6});
highlight(68,850,976,52);
tblQ(80,795,[['city_name',400],['country_name',290],['revenue_vnd',270,'end']],
  [['Hanoi','Vietnam','287,300,000'],['Hoi An','Vietnam','235,250,000'],['Ho Chi Minh City','Vietnam','156,250,000'],
   ['Da Lat','Vietnam','144,750,000'],['Da Nang','Vietnam','144,550,000'],['Singapore','Singapore','25,650,000']],38,54);
// the star, small
line(1270,880,1270,940,{strokeWidth:2.8});line(1270,1020,1270,1080,{strokeWidth:2.8});
[['dim_listing',800],['fct_bookings',940],['dim_guest',1080]].forEach(([n,y])=>{rect(1130,y,280,80,{strokeWidth:2.8});text(n,1270,y+53,38);});
text('finished stays only. together 993,750,000 VND.',80,1235,40,'start',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});
person(1310,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('hanoi first. so this is a star?',480,1395,{to:[195,head-6],size:46,maxW:400});
cBubble('one fact in the middle. every dimension one join away.',870,1690,{to:[1240,head+60],size:44,maxW:520});
cLabel('linh',170+75*s,gy-200*s);cLabel('an',1310+75*s,gy-200*s);
signature();
