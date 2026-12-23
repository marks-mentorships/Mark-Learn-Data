// size: 1500x2000
// out: comics/data-modeling/images/1-09-flatten.png
// kit: tools/comic-kit.js
// Reader gets: a dimension copies the city, region and country onto the listing’s own row, so one join finds everything.
const tblQ=(x,y,cols,rows,sz=38,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let px=x;cols.forEach((c,i)=>{const end=c[2]==='end',tx=end?px+c[1]-16:px+16,an=end?'end':'start';
    text(c[0],tx,y+rh*0.68,sz,an,GREY);rows.forEach((r,j)=>text(String(r[i]),tx,y+rh*(j+1)+rh*0.68,sz,an,r[i]==='...'?GREY:INK));px+=c[1];});
  return y+h;};
cCaption('the app keeps the city two tables away. an copies it onto the row.',150,{size:62,maxW:1150});
[['app.listings','2, Lake View Studio, city_id 1',40,590],['app.cities','1, Hanoi, North, VN',700,400],['app.countries','VN, Vietnam',1170,290]]
.forEach(([n,r,x,w])=>{rect(x,320,w,170);line(x,390,x+w,390,{strokeWidth:2.4});text(n,x+w/2,368,40);text(r,x+w/2,455,38);});
arrow([[636,405],[665,402],[694,405]]);arrow([[1106,405],[1135,402],[1164,405]]);
[[-26,0],[26,0]].forEach(([d])=>line(750+d,520,750+d,620,{stroke:BLUE,strokeWidth:5}));
[[[724,620],[690,620]],[[690,620],[750,690]],[[750,690],[810,620]],[[810,620],[776,620]]].forEach(([a,b])=>line(...a,...b,{stroke:BLUE,strokeWidth:5}));
text('flatten',850,610,52,'start');
text('dim_listing',120,765,50,'start');text('one row per listing, 24 rows',1380,765,40,'end',GREY);
highlight(668,862,704,64);
tblQ(120,790,[['listing_id',200,'end'],['title',350],['city_name',230],['region',200],['country_name',280]],
  [[2,'Lake View Studio','Hanoi','North','Vietnam']],38,70);
const gy=1870,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
person(1270,gy,{s,mood:'happy',look:-1});
cBubble('you wrote Vietnam 22 times.',390,1160,{to:[235,head-6],size:46,maxW:400});
cBubble('nobody edits this table by hand. a rebuild sets every copy.',1060,1170,{to:[1270,head-6],size:46,maxW:480});
cLabel('tuan',230+80*s,gy-300*s);cLabel('an',1270-80*s,gy-300*s,{side:'left'});
signature();
