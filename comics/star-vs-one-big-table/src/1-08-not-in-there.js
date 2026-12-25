// size: 1500x2000
// out: comics/star-vs-one-big-table/images/1-08-not-in-there.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: a big table of bookings knows only homes with a booking: 22. The dimension table of the star has all 24, because it does not wait for something to happen.
cCaption('linh asks one easy question:\nhow many homes do we have?',150,{size:64});
// bookings per home, listing 1 to 24
const n=[13,28,11,16,15,9,23,36,6,19,35,8,21,31,10,19,23,12,21,32,3,9,0,0];
text('every home, and how often it was booked',W/2,385,46);
highlight(978,858,434,132);
n.forEach((v,i)=>{const a=95+(i%6)*222,b=420+Math.floor(i/6)*146,z=v===0;rect(a,b,200,126,z?{strokeWidth:3,strokeLineDash:[14,10],roughness:0.7}:{strokeWidth:3});
  text('home '+(i+1),a+100,b+44,38,'middle',GREY);text(String(v),a+100,b+106,62);});
text('nobody has booked 23 and 24. so the big table has no row for them.',W/2,1055,42);
const gy=1820,s=0.5,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});person(740,gy,{s,mood:'happy',look:-1});person(1230,gy,{s,mood:'unsure',look:-1});
cBubble('22, says my\nbig table.',270,1215,{to:[252,head-8],size:46,maxW:420});
cBubble('24, says\nthe star.',735,1215,{to:[740,head-8],size:46,maxW:420});
cBubble('so i would miss\ntwo homes?',1200,1215,{to:[1230,head-8],size:46,maxW:420});
['hoa','an','linh'].forEach((t,i)=>text(t,[250,740,1230][i],1882,46));
signature();
