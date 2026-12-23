// size: 1500x2000
// out: comics/docker/images/4-09-clean-up.png
// kit: tools/comic-kit.js
// Reader gets: down removes the containers and keeps the data, down -v deletes the data too, and a prune takes from every project on the computer.
const box4=(x,y,w,h,o={})=>{rect(x,y,w,h,o);line(x,y,x-28,y-28,o);line(x+w,y,x+w+28,y-28,o);};
const cross4=(x,y,r,o={strokeWidth:5})=>{line(x-r,y-r,x+r,y+r,o);line(x-r,y+r,x+r,y-r,o);};
const tick4=(x,y,r,o={strokeWidth:5})=>{curve([[x-r,y],[x-r*0.3,y+r*0.7],[x+r,y-r*0.8]],o);};
const heart4=(x,y,r,c=INK)=>curve([[x,y+r],[x-r,y],[x-r*0.9,y-r*0.7],[x-r*0.4,y-r*0.8],[x,y-r*0.3],[x+r*0.4,y-r*0.8],[x+r*0.9,y-r*0.7],[x+r,y],[x,y+r]],{stroke:c,strokeWidth:5,roughness:0.6});

cCaption('the disk of the shared computer is almost full. an cleans up, slowly.',120,{size:60,maxW:1200});
line(750,320,750,920,{strokeWidth:2});
const side4=x=>{['db','load','api'].forEach((n,i)=>{const bx=x+40+i*210;box4(bx,450,150,110);text(n,bx+75,520,42);cross4(bx+75,505,65,{strokeWidth:2,stroke:GREY});});};
text('docker compose down',390,370,46);text('docker compose down -v',1110,370,46);
side4(60);side4(780);
highlight(225,710,330,56);
cyl(200,610,380,210);text('homestay_pgdata',390,750,38);tick4(640,720,45);
cyl(920,610,380,210);text('homestay_pgdata',1110,750,38);cross4(1110,720,105,{strokeWidth:3,stroke:GREY});
text('the data is gone for good',1110,900,42);
rect(60,960,1380,340,{strokeWidth:3});text('only my old jobs',90,1025,46,'start');
text('$ docker ps -a --filter label=homestay.job=nightly',90,1100,38,'start');
text('look first, then remove the same list',130,1160,38,'start',GREY);
text('$ docker rm $(docker ps -aq --filter label=homestay.job=nightly)',90,1240,38,'start');
text('docker system prune -a does not know which project is yours',750,1370,38,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});person(1350,gy,{s,mood:'unsure',look:-1});
cBubble('please, no prune. i have boxes there too.',860,1540,{to:[1285,head+20],size:44,maxW:500});
cBubble('by name, or by label. only mine.',540,1790,{to:[205,head+50],size:46,maxW:440});
text('an',140,1950,44);text('tuan',1215,1820,44,'end');line(1230,1805,1300,1805,{strokeWidth:2.6});
signature();
