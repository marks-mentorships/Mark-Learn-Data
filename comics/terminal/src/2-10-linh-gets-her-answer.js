// size: 1500x2000
// out: comics/terminal/images/2-10-linh-gets-her-answer.png
// kit: tools/comic-kit.js
// Reader gets: cut, tail, sort and uniq joined by pipes turn ten bookings into a ranked count per city.
cCaption('an builds the answer one pipe at a time.',110,{size:60});
const step=(x,y,n,cmd,out,note)=>{rect(x,y,660,220);text(n+'  '+cmd,x+25,y+55,40,'start');
  lines(out,x+60,y+108,38,out.length>1?40:44);text(note,x+635,y+200,38,'end',GREY);};
step(60,170,'1','cut -d, -f4 bookings.csv',['city, Saigon, Hanoi, Hanoi, Hue ...'],'only column 4');
step(780,170,'2','tail -n +2',['Saigon, Hanoi, Hanoi, Hue ...'],'drop the header');
step(60,410,'3','sort',['Hanoi x5','Hue x2','Saigon x3'],'equal names together');
step(780,410,'4','uniq -c',['5 Hanoi','2 Hue','3 Saigon'],'count each group');
step(420,650,'5','sort -rn',['5 Hanoi','3 Saigon','2 Hue'],'biggest first');
const y=frame(70,885,1360,300,'terminal','reports/2020');
highlight(142,y+72,162,46);
text('$ cut -d, -f4 bookings.csv | tail -n +2 | sort | uniq -c | sort -rn',105,y+52,38,'start');
[['5','Hanoi'],['3','Saigon'],['2','Hue']].forEach(([n,c],i)=>{text(n,180,y+108+i*46,38,'end');text(c,200,y+108+i*46,38,'start');});
const gy=1920,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1180,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('so, which city books the most?',350,1325,{to:[232,head-4],size:44,maxW:420});
cBubble('hanoi. five of the ten in this sample.',1100,1325,{to:[1178,head-4],size:44,maxW:440});
cLabel('linh',270,1790); cLabel('an',1140,1790,{side:'left'});
signature();
