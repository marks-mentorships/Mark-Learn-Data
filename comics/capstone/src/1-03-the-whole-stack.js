// size: 1500x2000
// out: comics/capstone/images/1-03-the-whole-stack.png
// kit: tools/comic-kit.js
// Reader gets: the plan: load the data raw, clean it, shape it, define revenue once, then show it on a page, all on one laptop.
cCaption('an draws the whole road before building any of it',140,{size:62,maxW:1100});
ell(150,370,120,120);line(150,370,150,330);line(150,370,178,385);text('every day',240,388,46,'start');
cyl(500,380,980,690,{stroke:GREY,strokeWidth:3});
text('homestay.duckdb',990,505,44);
highlight(556,833,378,52);
const box=(x,y,ls)=>{rect(x,y,390,150,{fill:'#fff',fillStyle:'solid'});const y0=y+88-(ls.length-1)*25;ls.forEach((l,i)=>text(l,x+195,y0+i*50,38));};
box(40,605,['files +','booking API']);box(550,605,['raw:','as it arrived']);box(1050,605,['staging:','clean, typed']);
rect(1050,795,390,150,{fill:'#fff',fillStyle:'solid'});['star: bookings','and what','describes them'].forEach((l,i)=>text(l,1245,840+i*44,38));
rect(550,795,390,150);text('mart_daily_revenue:',745,870,38);text('the number',745,920,38);
box(40,795,['dashboard']);
arrow([[438,680],[543,680]]);arrow([[948,680],[1043,680]]);arrow([[1245,757],[1245,791]]);
arrow([[1043,870],[948,870]]);arrow([[543,870],[438,870]]);
const gy=1890,s=0.55,head=gy-790*s;
person(230,gy,{s,pose:'point',mood:'happy',look:1,to:[400,1530]});person(1270,gy,{s,mood:'neutral',look:-1});
cLabel('an',230-70*s,gy-380*s,{side:'left'});text('tuan',1180,gy-200,44,'end');line(1190,gy-214,1235,gy-214,{strokeWidth:2.6});
cBubble('follow one booking, from the app to the page.',440,1240,{to:[240,head],size:44,maxW:440});
cBubble('take 44. user 5, listing 2. here is a folder.',1070,1240,{to:[1260,head],size:44,maxW:440});
signature();
