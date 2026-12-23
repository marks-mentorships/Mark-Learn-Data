// size: 1500x2000
// out: comics/data-modeling/images/3-09-close-then-insert.png
// kit: tools/comic-kit.js
// Reader gets: a daily load of new versions takes two steps: close the row that changed, then insert the new row.
// tb3(x,y,cols,rows,{size,rh,hh}): cols = [[header,width,'end'?]]; returns the bottom y
const tb3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||66,hh=o.hh||rh,w=cols.reduce((a,c)=>a+c[1],0),h=hh+rh*rows.length;
  rect(x,y,w,h,{strokeWidth:3});line(x,y+hh,x+w,y+hh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const end=c[2]==='end',tx=end?cx+c[1]-18:cx+16,a=end?'end':'start',hs=c[0].split('\n');
    hs.forEach((l,k)=>text(l,tx,y+hh/2+sz*0.32+(k-(hs.length-1)/2)*sz*1.1,sz,a,GREY));
    rows.forEach((r,j)=>text(String(r[i]),tx,y+hh+rh*j+rh/2+sz*0.32,sz,a));cx+=c[1];});
  return y+h;};
cCaption('july 1. a new export arrives, and a home in da lat has a new price.',120,{size:60});
rect(330,285,840,150,{strokeWidth:3});line(1110,285,1170,345,{strokeWidth:2.4});
text('app.listings_20200701',750,345,42);text('listing 3, Garden House, 1,250,000',750,405,42);
const cols=[['listing_\nkey',170,'end'],['nightly_\nprice_vnd',230,'end'],['valid_from',240],['valid_to',240],['is_current',220]];
const o={size:38,rh:54,hh:100};
text('before',200,500,44,'start');
tb3(200,515,cols,[[6,'1,150,000','2020-04-15','9999-12-31','true']],o);
text('1 close (UPDATE)',200,730,44,'start');
tb3(200,745,cols,[[6,'1,150,000','2020-04-15','2020-07-01','false']],o);
ell(949,872,250,62,{stroke:BLUE,strokeWidth:3.6,roughness:0.9});
text('2 insert (INSERT)',200,960,44,'start');
highlight(202,1130,1096,52);
tb3(200,975,cols,[[6,'1,150,000','2020-04-15','2020-07-01','false'],[41,'1,250,000','2020-07-01','9999-12-31','true']],o);
text('older versions not shown',200,1240,40,'start',GREY);
text('insert first? then the new row is skipped',200,1295,40,'start',GREY);
const gy=1890,s=0.52,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});
person(1360,gy,{s,mood:'happy',look:-1});
cBubble('the app forgets the old price tonight.',480,1495,{to:[160,head-6],size:46,maxW:420});
cBubble('we don\u2019t. close the old row, then open a new one.',880,1735,{to:[1345,head-6],size:44,maxW:440});
cLabel('tuan',190,1740);cLabel('an',1310,1740,{side:'left'});
signature();
