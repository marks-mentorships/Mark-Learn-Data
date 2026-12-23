// size: 1500x2000
// out: comics/data-modeling/images/3-06-build-the-history.png
// kit: tools/comic-kit.js
// Reader gets: a change log has only start dates, and lead looks at the next row to find where each version ends.
// tb3(x,y,cols,rows,{size,rh,hh}): cols = [[header,width,'end'?]]; returns the bottom y
const tb3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||66,hh=o.hh||rh,w=cols.reduce((a,c)=>a+c[1],0),h=hh+rh*rows.length;
  rect(x,y,w,h,{strokeWidth:3});line(x,y+hh,x+w,y+hh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    const end=c[2]==='end',tx=end?cx+c[1]-18:cx+16,a=end?'end':'start',hs=c[0].split('\n');
    hs.forEach((l,k)=>text(l,tx,y+hh/2+sz*0.32+(k-(hs.length-1)/2)*sz*1.1,sz,a,GREY));
    rows.forEach((r,j)=>text(String(r[i]),tx,y+hh+rh*j+rh/2+sz*0.32,sz,a));cx+=c[1];});
  return y+h;};
cCaption('tuan has a log of changes. it says when things started, not when they ended.',130,{size:60});
text('app.listing_changes',80,330,42,'start');text('listing 8',80,375,38,'start',GREY);
tb3(80,395,[['changed_on',320]],[['2019-10-26'],['2020-02-01'],['2020-05-20']],{size:42,rh:110,hh:80});
tb3(720,395,[['valid_from',320],['valid_to',340]],[['2019-10-26',''],['2020-02-01',''],['2020-05-20','']],{size:42,rh:110,hh:80});
['2020-02-01','2020-05-20','9999-12-31'].forEach((d,i)=>text(d,1100,543+i*110,42,'start'));
arrow([[402,640],[560,600],[720,586],[1040,585],[1092,556]],{strokeWidth:2.8,roughness:0.8});
arrow([[402,750],[560,710],[720,696],[1040,695],[1092,666]],{stroke:BLUE,strokeWidth:3.4,roughness:0.8});
arrow([[1230,845],[1225,815],[1220,785]],{strokeWidth:2.6});text('no next row',1220,890,42);
highlight(226,1064,695,54);
const y=frame(90,915,1320,525,'editor');
lines(["SELECT changed_on AS valid_from,","       lead(changed_on, 1, DATE '9999-12-31')","         OVER (PARTITION BY listing_id",
  "               ORDER BY changed_on) AS valid_to","FROM app.listing_changes","WHERE listing_id = 8","ORDER BY valid_from;"],130,y+60,40,58);
const gy=1890,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});
person(1360,gy,{s,mood:'happy',look:-1});
cBubble('i only wrote down the starts.',500,1585,{to:[160,head-6],size:46,maxW:400});
cBubble('the next start is this one\u2019s end.',880,1790,{to:[1345,head-6],size:46,maxW:420});
cLabel('tuan',190,1760);cLabel('an',1310,1760,{side:'left'});
signature();
