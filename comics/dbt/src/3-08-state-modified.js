// size: 1500x2000
// out: comics/dbt/images/3-08-state-modified.png
// kit: tools/comic-kit.js
// Reader gets: dbt can compare the project with a saved earlier version and build only the models that changed and those after them.
cCaption('an changes one file.\nwhy rebuild everything?',170);
const G={stroke:GREY,strokeWidth:2.4},K={strokeWidth:3.2};
const node=(n,cx,cy,w,ink)=>{rect(cx-w/2,cy-36,w,72,ink?K:G);text(n,cx,cy+13,38,'middle',ink?INK:GREY);};
node('raw_users',160,370,280);node('stg__users',500,370,290);node('dim_users',1310,370,270);
node('raw_bookings',160,500,280);node('stg__bookings',500,500,290);
node('raw_payments',160,630,280);node('stg__payments',500,630,290,true);node('int_booking_payments',900,630,420,true);
node('fct_bookings',1310,500,270,true);
[[[302,370],[352,370]],[[302,500],[352,500]],[[302,630],[352,630]],[[647,370],[1173,370]],[[647,385],[900,430],[1173,480]],[[647,500],[1173,500]]]
  .forEach(p=>arrow(p,G));
arrow([[647,630],[688,630]],K);arrow([[1080,592],[1140,560],[1215,540]],K);
ell(500,630,370,130,{stroke:BLUE,strokeWidth:3.4});
text('changed',500,745,42);
highlight(572,898,314,62);
frame(150,780,1200,280,'terminal');
lines(['$ dbt run --select state:modified+','    --state ../state_initial'],200,945,44,70);
text('state:modified = what changed',750,1105,40,'middle',GREY);
text('+ after = and everything that uses it',750,1155,40,'middle',GREY);
text('state_initial = a copy of the last target/ folder',750,1205,40,'middle',GREY);
const gy=1890,s=0.42,head=gy-790*s;
person(290,gy,{s,pose:'think',mood:'unsure',look:1});
person(1200,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('how does dbt know what changed?',375,1370,{to:[295,head],size:44,maxW:400});
cBubble('it compares my files with last time. three models, not all of them.',1065,1370,{to:[1195,head],size:40,maxW:560});
cLabel('tuan',290-70*s,gy-380*s,{side:'left'});
cLabel('an',1200+70*s,gy-380*s);
signature();
