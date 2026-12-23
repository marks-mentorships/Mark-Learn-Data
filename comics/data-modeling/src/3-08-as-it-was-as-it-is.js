// size: 1500x2000
// out: comics/data-modeling/images/3-08-as-it-was-as-it-is.png
// kit: tools/comic-kit.js
// Reader gets: "as booked" and "as it is today" are two honest reports of the same money, so say which one you show.
// tb3(x,y,cols,rows,{size,rh,hh}): cols = [[header,width,'end'?]]; returns the bottom y
const tb3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||66,hh=o.hh||rh,w=cols.reduce((a,c)=>a+c[1],0),h=hh+rh*rows.length;
  rect(x,y,w,h,{strokeWidth:3});line(x,y+hh,x+w,y+hh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const end=c[2]==='end',tx=end?cx+c[1]-18:cx+16,a=end?'end':'start',hs=c[0].split('\n');
    hs.forEach((l,k)=>text(l,tx,y+hh/2+sz*0.32+(k-(hs.length-1)/2)*sz*1.1,sz,a,GREY));
    rows.forEach((r,j)=>text(String(r[i]),tx,y+hh+rh*j+rh/2+sz*0.32,sz,a));cx+=c[1];});
  return y+h;};
cCaption('hoa\u2019s old report is back. and there is a second one.',150,{size:64});
highlight(112,744,1276,86);
tb3(110,380,[['room type',440],['when booked',400,'end'],['now',440,'end']],
  [['entire home','513,450,000','544,600,000'],['private room','352,750,000','324,600,000'],['shared room','127,550,000','124,550,000'],['total','993,750,000','993,750,000']],{size:46,rh:90});
line(750,842,750,862,{strokeWidth:2.4});line(1170,842,1170,862,{strokeWidth:2.4});
text('join on listing_key',750,910,38);
text('then to the current row',1190,910,38);text('of the same listing',1190,958,38);
text('finished stays only',110,1050,42,'start',GREY);
const gy=1860,s=0.7,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,mood:'happy',look:-1});
cBubble('which one is true?',520,1170,{to:[240,head-6],size:50,maxW:520});
cBubble('both. write in the title which one it is.',850,1470,{to:[1265,head-6],size:50,maxW:440});
cLabel('hoa',290,1600);cLabel('an',1340,1600);
signature();
