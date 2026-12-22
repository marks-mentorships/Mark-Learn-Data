// size: 1500x2000
// out: comics/airflow/images/1-09-fan-out-fan-in.png
// kit: tools/comic-kit.js
// Reader gets: `>>` sets order without passing data, and a list lets tasks run side by side.
cCaption('bookings and listings can be cleaned at the same time. load waits for both.',150,{size:62,maxW:1250});
const bx=(cx,y,w,s)=>{rect(cx-w/2,y,w,100);text(s,cx,y+66,46);};
highlight(180,568,1140,124);
bx(750,340,280,'extract');bx(420,580,420,'clean_bookings');bx(1080,580,420,'clean_listings');bx(750,820,280,'load');
[[[700,445],[550,490],[430,570]],[[800,445],[950,490],[1070,570]],[[430,688],[550,770],[700,812]],[[1070,688],[950,770],[800,812]]].forEach(p=>arrow(p));
text('fan-out',750,540,44,'middle',GREY);text('fan-in',750,770,44,'middle',GREY);
const ft=frame(70,960,1360,170,'editor');
text('extract() >> [clean_bookings(), clean_listings()] >> load()',750,ft+62,40);
const gy=1900,s=0.45,head=gy-790*s;
person(330,gy,{s,pose:'think',look:1});person(1110,gy,{s,mood:'happy',look:-1});
cBubble('two at once? so it\u2019s faster?',390,1290,{to:[340,head],size:46,maxW:560});
cBubble('yes, and load still waits for both.',1100,1290,{to:[1105,head],size:46,maxW:560});
cLabel('linh',330-70*s,gy-380*s,{side:'left'});cLabel('an',1110+70*s,gy-380*s);
signature();
