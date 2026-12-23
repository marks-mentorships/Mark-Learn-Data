// size: 1500x2000
// out: comics/ingestion/images/2-10-save-it-last.png
// kit: tools/comic-kit.js
// Reader gets: save the new watermark only after the rows are loaded, so a failed run fetches them again instead of losing them.
cCaption('four steps, and the order matters.',160);
const box=(x,y,t)=>{rect(x,y,500,120);text(t,x+250,y+76,44);};
highlight(112,528,456,70);
box(90,260,'1 read the state'); box(910,260,'2 fetch what changed'); box(910,500,'3 load the rows'); box(90,500,'4 save the new state');
arrow([[600,320],[750,310],[900,320]]); arrow([[1160,390],[1170,440],[1160,490]]); arrow([[900,560],[750,570],[600,560]]); arrow([[340,490],[330,440],[340,390]]);
add(rc.polygon([[770,490],[715,570],[748,570],[715,645],[800,545],[762,545],[800,490]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3.4})));
lines(['stops here? the next run','fetches them again. fine.'],750,700,42,54,'middle');
[['day 1','500 rows fetched'],['day 2','68 rows fetched'],['day 2 again','1 rows fetched']].forEach(([d,o],i)=>{const y=790+i*84;
  text(d,500,y+49,44,'end'); rect(540,y,560,70,{strokeWidth:2.4}); text(o,575,y+49,42,'start');});
const gy=1890,s=0.45,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});
person(1250,gy,{s,mood:'happy',look:-1});
cLabel('an',210,gy-160,{side:'left'}); cLabel('tuan',1290,gy-160,{size:40});
cBubble('what if you save the state first, and then it crashes?',1090,1205,{to:[1245,head],size:44,maxW:520});
cBubble('then those rows are marked done, and never come.',380,1290,{to:[255,head],size:44,maxW:430});
signature();
