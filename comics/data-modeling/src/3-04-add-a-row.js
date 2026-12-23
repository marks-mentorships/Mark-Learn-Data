// size: 1500x2000
// out: comics/data-modeling/images/3-04-add-a-row.png
// kit: tools/comic-kit.js
// Reader gets: type 2 keeps the old row, gives it an end date, and adds a new row, so one listing has one row per version.
// tb3(x,y,cols,rows,{size,rh,hh}): cols = [[header,width,'end'?]]; returns the bottom y
const tb3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||66,hh=o.hh||rh,w=cols.reduce((a,c)=>a+c[1],0),h=hh+rh*rows.length;
  rect(x,y,w,h,{strokeWidth:3});line(x,y+hh,x+w,y+hh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const end=c[2]==='end',tx=end?cx+c[1]-18:cx+16,a=end?'end':'start',hs=c[0].split('\n');
    hs.forEach((l,k)=>text(l,tx,y+hh/2+sz*0.32+(k-(hs.length-1)/2)*sz*1.1,sz,a,GREY));
    rows.forEach((r,j)=>text(String(r[i]),tx,y+hh+rh*j+rh/2+sz*0.32,sz,a));cx+=c[1];});
  return y+h;};
cCaption('second answer: keep the old row and add a new one. type 2.',150,{size:64});
text('listing 8, Train Street Flat',750,380,54);
text('dim_listing_history',65,465,46,'start');text('one row per listing and version',1435,465,40,'end',GREY);
highlight(737,488,476,366);
tb3(65,490,[['listing_\nkey',170,'end'],['room_type',280],['nightly_\nprice_vnd',220,'end'],['valid_from',240],['valid_to',240],['is_current',220]],
  [[13,'private room','600,000','2019-10-26','2020-02-01','false'],[14,'entire home','700,000','2020-02-01','2020-05-20','false'],
   [15,'entire home','900,000','2020-05-20','9999-12-31','true']],{size:38,rh:82,hh:118});
arrow([[190,940],[160,900],[150,862]],{strokeWidth:2.8});text('a new key for each version',70,990,44,'start');
arrow([[1100,940],[1085,900],[1090,830]],{strokeWidth:2.8});text('no end yet',1100,990,44);
const gy=1870,s=0.72,head=gy-790*s;
person(820,gy,{s,pose:'point',to:[1180,1060],mood:'happy',look:-1});
cBubble('three rows, one home. the past stays where it was.',390,1500,{to:[790,head+5],size:48,maxW:520});
cLabel('an',890,1660);
signature();
