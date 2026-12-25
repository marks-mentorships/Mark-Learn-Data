// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/1-08-what-is-not-new.png
// kit: tools/comic-kit.js
// Reader gets: SQL, MPP, star schemas and column storage are all older than the cloud warehouse.
// chip: a processor, drawn as a small square with pins
const chip=(x,y,w,h,o={})=>{for(let i=1;i<4;i++){line(x+w*i/4,y-14,x+w*i/4,y,{strokeWidth:2.4,...o});line(x+w*i/4,y+h,x+w*i/4,y+h+14,{strokeWidth:2.4,...o});}
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',...o});rect(x+w*0.3,y+h*0.3,w*0.4,h*0.4,{strokeWidth:2,...o});};
cCaption('so what did the cloud invent? not these four.',150,{size:64,maxW:1000});
line(750,320,750,1130,{strokeWidth:1.8,stroke:GREY});line(70,722,1430,722,{strokeWidth:1.8,stroke:GREY});
const name=(s,age,x,y)=>{text(s,x,y,50);text(age,x,y+56,42,'middle',GREY);};
// SQL
const c0=frame(150,330,480,220,'editor');lines(['SELECT count(*)','FROM bookings;'],190,c0+62,44,58);
name('SQL','from the 1970s',390,625);
// MPP
rect(1000,325,220,66,{strokeWidth:3});text('one query',1110,367,40);
[0,1,2,3].forEach(i=>{const x=830+i*150;line(1110,398,x+55,456,{strokeWidth:2.4});chip(x,475,110,66);});
name('many machines (MPP)','from the 1980s',1110,625);
// star schema
[[165,760,'homes'],[465,760,'guests'],[315,940,'dates']].forEach(([x,y,t])=>{line(x+75,y+30,390,882,{strokeWidth:2.4});
  rect(x,y,150,62,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});text(t,x+75,y+40,38);});
rect(285,843,210,74,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});text('bookings',390,894,44);
name('star schema','in a book from 1996',390,1065);
// column storage: each column on its own
[['id',['44','45','46'],820,110],['listing_id',['2','8','21'],955,205],['amount_vnd',['1,500,000','1,800,000','6,600,000'],1185,235]].forEach(([h,v,x,w])=>{
  rect(x,755,w,245,{strokeWidth:3});line(x,815,x+w,815,{strokeWidth:2.2});text(h,x+w-12,792,38,'end',GREY);v.forEach((t,j)=>text(t,x+w-14,862+j*56,40,'end'));});
name('column storage','in a paper from 2005',1110,1065);
highlight(100,1168,1300,82);
text('what changed: you rent it, and each part can grow alone',750,1226,46);
const gy=1875,s=0.5,head=gy-790*s;
person(220,gy,{s,mood:'unsure',look:1});
person(1270,gy,{s,mood:'happy',look:-1});
cBubble('so i can still use SQL?',560,1400,{to:[275,head+55],size:48,maxW:400});
cBubble('yes. and we can\nstill draw a star.',850,1660,{to:[1200,head+75],size:48,maxW:500});
cLabel('hoa, marketing',220+75*s,gy-120*s);cLabel('an',1270+75*s,gy-200*s);
signature();
