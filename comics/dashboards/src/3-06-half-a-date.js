// size: 1500x2000
// out: comics/dashboards/images/3-06-half-a-date.png
// kit: tools/comic-kit.js
// Reader gets: a date range is picked in two clicks, so the script must wait until both dates are there.
cCaption('a date range takes two clicks. between them, the script runs with only one date.',150,{size:60,maxW:1300});
[[40,540,'click 1'],[600,540,'click 2'],[1160,300,'then']].forEach(([x,w,t])=>{text(t,x+w/2,360,46);rect(x,385,w,330);});
[40,600].forEach(x=>{text('Booked between',x+30,450,40,'start');rect(x+20,475,500,80);text('2026-03-05',x+45,528,40,'start');});
rect(325,488,200,54,{stroke:GREY,strokeWidth:2,strokeLineDash:[10,10]});
text('2026-03-31',895,528,40,'start');
rect(60,590,500,105,{strokeWidth:2.4});lines(['Choose a start and','an end date.'],310,635,38,44,'middle');
[445,500,555,610,665].forEach((y,i)=>line(1190,y,1430-(i%2)*70,y,{stroke:GREY,strokeWidth:3}));
highlight(178,1002,230,52);
frame(100,760,1300,400,'editor','revenue_app.py');
lines(['if len(dates) != 2:','    st.info("Choose a start and an end date.")','    st.stop()','start, end = dates'],140,900,42,70);
arrow([[640,1043],[540,1030],[425,1030]],{strokeWidth:2.4});
text('nothing below this line is drawn',660,1056,38,'start',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'unsure',look:1});
person(1330,gy,{s,mood:'happy',look:-1});
cBubble('i clicked once and it broke yesterday.',450,1320,{to:[185,head],size:46,maxW:460});
cBubble('now it waits for your second click.',1125,1335,{to:[1320,head],size:44,maxW:490});
cLabel('bao',240,1840);cLabel('an',1270,1840,{side:'left'});
signature();
