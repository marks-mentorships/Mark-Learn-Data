// size: 1500x2000
// out: comics/acid-vs-eventual/images/1-01-two-screens.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: what if a guest books the night of 9 july, and one second later another guest still sees it as free?
cCaption('what if tam, a guest, books 9 july,\nand a second later wei still sees it free?',130,{size:60,maxW:1400});
line(170,290,170,960,{strokeWidth:3});
[[290,'10:00:00','tam','booked'],[645,'10:00:01','wei','free']].forEach(([y,t,who,st],i)=>{
  ell(170,y+80,26,26,{fill:INK,fillStyle:'solid'});
  rect(65,y+115,215,70,{fill:'#fff',fillStyle:'solid',stroke:'none'});text(t,170,y+167,48);
  const c=frame(320,y,1115,315,'browser','Train Street Flat, july 2020');
  text(who,350,c+112,56,'start');text('sees',350,c+168,46,'start');
  strip(545,c+36,212,172,st,{day:64,size:48,sw:3.2,mark:i});
});
const gy=1860,s=0.58,head=gy-790*s;
person(230,gy,{s,look:1,mood:'unsure'});person(740,gy,{s});person(1370,gy,{s,look:-1});
cBubble('two answers! is this a bug?',330,1165,{to:[238,head-6],size:48,maxW:400});
cBubble('maybe not. let us first see how a booking is saved.',980,1165,{to:[755,head-6],size:48,maxW:500});
text('linh, founder',230,1930,44);text('tuan, engineer',740,1930,44);cLabel('an, analyst',1370-75*s,1690,{side:'left'});
signature();
