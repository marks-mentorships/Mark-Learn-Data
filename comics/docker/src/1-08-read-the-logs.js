// size: 1500x2000
// out: comics/docker/images/1-08-read-the-logs.png
// kit: tools/comic-kit.js
// Reader gets: docker logs shows what a container printed, even after it stopped, so the reason is usually there.
cCaption('last night\u2019s load stopped. an asks the box what happened.',150,{size:64,maxW:1200});
const ty=frame(40,380,1420,490,'terminal');
text('$ docker logs --tail 4 homestay-loader',80,ty+70,40,'start');
text('loaded B0036 nights=2',80,ty+150,40,'start');text('loaded B0037 nights=3',80,ty+220,40,'start');
highlight(65,ty+250,1040,60);
text("ERROR B0038: nights is 'three', expected a number",80,ty+293,40,'start');
text('stopped after 37 rows',80,ty+365,40,'start');
// stopped box with its lid closed, and the paper strip
rect(130,980,500,240,{strokeWidth:3.4});rect(110,950,540,55,{fill:'#fff',fillStyle:'solid'});
text('homestay-loader',380,1090,44);text('stopped',380,1160,38,'middle',GREY);
curve([[630,1080],[720,1060],[790,1130],[860,1180]]);curve([[630,1130],[700,1115],[760,1185],[830,1230]]);line(860,1180,830,1230);
[[670,1088,690,1112],[720,1090,735,1120],[765,1125,765,1160],[800,1150,795,1188]].forEach(p=>line(...p,{strokeWidth:2}));
text('--tail 4: only the last 4 lines',1460,990,38,'end',GREY);text('-f: keep following',1460,1070,38,'end',GREY);
const gy=1910,s=0.44,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1170,gy,{s,mood:'happy',look:-1});
cBubble('somebody typed three as a word.',430,1370,{to:[240,head],size:46,maxW:430});
cBubble('always read the log before you guess.',1070,1355,{to:[1160,head],size:46,maxW:490});
cLabel('an',265,1750);cLabel('tuan',1135,1750,{side:'left'});
signature();
