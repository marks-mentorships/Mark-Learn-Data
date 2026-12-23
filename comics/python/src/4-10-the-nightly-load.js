// size: 1500x2000
// out: comics/python/images/4-10-the-nightly-load.png
// kit: tools/comic-kit.js
// Reader gets: the nightly load joins everything: fetch every page, refuse an empty answer, and replace one month in one transaction.
const pyc=(arr,x,y,sz,lh)=>arr.forEach((l,i)=>{const n=l.length-l.trimStart().length;text(l.slice(n),x+n/4*sz*1.9,y+i*lh,sz,'start');});

cCaption('an puts the pieces together. one month, fetched, checked and loaded.',140,{size:62,maxW:1250});
const box=(x,w,ls)=>{rect(x,270,w,160);ls.forEach((l,i)=>text(l,x+w/2,362-(ls.length-1)*23+i*46,38));};
box(40,130,['API']);box(215,240,['fetch every','page']);box(500,300,['any rows?','if not, stop']);box(845,330,['replace the','month, all','or nothing']);
[[172,213],[457,498],[802,843],[1177,1240]].forEach(([a,b])=>arrow([[a,350],[(a+b)/2,350],[b,350]]));
cyl(1245,265,205,175);text('bookings',1347,375,38);
frame(50,465,1400,370,'editor');
pyc(['def run(base_url, db_path, month):','    rows = fetch_month(base_url, month)','    if not rows:','        raise ValueError(f"no bookings for {month}")','    return load_month(db_path, month, rows)'],90,590,40,52);
highlight(550,1000,170,48);
text('month',80,890,44,'start');text('result',560,890,44,'start');line(60,912,1420,912,{strokeWidth:2.6});
[['2026-03','99 rows'],['2026-03 again','99 rows'],['2027-03','ValueError: no bookings for 2027-03']].forEach(([m,r],i)=>{text(m,80,972+i*63,40,'start');text(r,560,972+i*63,40,'start');});
text('99: march bookings with any status',1420,972,38,'end',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(150,gy,{s,pose:'wave',mood:'happy',look:1});person(1350,gy,{s,mood:'happy',look:-1});
cLabel('an',200,1760);cLabel('tuan',1300,1830,{side:'left'});
cBubble('i ran it twice. still 99.',560,1300,{to:[195,head-5],size:44,maxW:470});
cBubble('then i trust it at night.',940,1640,{to:[1310,head-5],size:44,maxW:470});
signature();
