// size: 1500x2000
// out: comics/docker/images/2-10-entrypoint-and-cmd.png
// kit: tools/comic-kit.js
// Reader gets: ENTRYPOINT is the part that always runs, CMD holds the defaults, and words after the image name replace only the defaults.
cCaption('linh wants one city at a time, and no python words',130,{size:62,maxW:1200});
frame(60,270,1380,380,'editor','Dockerfile');
text('ENTRYPOINT ["python", "report.py"]',110,420,44,'start'); text('always runs',110,475,38,'start',GREY);
text('CMD ["--city", "Hanoi"]',110,560,44,'start'); text('the default, you can replace it',110,615,38,'start',GREY);
frame(60,700,1380,390,'terminal');
highlight(772,948,305,52);
lines(['$ docker run --rm homestay-city','Hanoi: 44 confirmed bookings','$ docker run --rm homestay-city --city "Da Nang"','Da Nang: 43 confirmed bookings'],110,850,42,66,'start');
arrow([[1085,968],[1210,860],[1130,660],[900,560],[620,545]],{stroke:BLUE,strokeWidth:4});
const gy=1885,s=0.45,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1}); person(1170,gy,{s,mood:'happy',look:-1});
cBubble('how is Da Nang doing?',370,1285,{to:[330,head-4],size:48,maxW:420});
cBubble('put the city at the end. 43 confirmed.',1110,1285,{to:[1170,head-4],size:48,maxW:460});
cLabel('linh',375,1730); cLabel('an',1125,1730,{side:'left'});
signature();
