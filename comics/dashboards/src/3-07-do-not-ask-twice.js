// size: 1500x2000
// out: comics/dashboards/images/3-07-do-not-ask-twice.png
// kit: tools/comic-kit.js
// Reader gets: a cache keeps an answer for a set time, so the same question does not reach the database twice.
cCaption('every click asks the database again. a cache remembers the answer.',150,{size:62,maxW:1250});
rect(640,310,360,578);text('cache',820,370,50);
ell(690,855,56,56);line(690,855,690,835,{strokeWidth:3});line(690,855,706,862,{strokeWidth:3});text('600 seconds',735,868,38,'start');
[['opens the page: Hanoi',455],['Da Nang',550],['Hanoi',655],['Da Nang',765]].forEach(([t,y],i)=>text((i+1)+'  '+t,40,y+12,40,'start'));
[455,550].forEach(y=>arrow([[490,y],[830,y-4],[1165,y]]));
[655,765].forEach(y=>arrow([[490,y],[640,y],[720,y+14],[710,y+42],[640,y+48],[500,y+48]]));
cyl(1180,380,250,240);text('DuckDB',1305,540,46);
frame(40,915,1420,182,'terminal');
lines(['asking DuckDB for Hanoi','asking DuckDB for Da Nang'],80,1025,40,48);
highlight(396,1136,144,52);
rect(40,1108,660,150,{strokeWidth:2.4});
lines(['@st.cache_data(ttl=600)','def load_revenue(city):'],70,1170,42,60);
lines(['ttl = how long an answer stays valid','all readers share this cache'],750,1170,38,60,'start',GREY);
const gy=1895,s=0.45,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});
person(1370,gy,{s,mood:'happy',look:-1});
cBubble('in a cloud warehouse, that saves real money.',560,1690,{to:[145,head],size:44,maxW:540});
cBubble('four runs, two queries.',1060,1400,{to:[1355,head],size:46,maxW:520});
cLabel('tuan',180,1862);cLabel('an',1320,1815,{side:'left'});
signature();
