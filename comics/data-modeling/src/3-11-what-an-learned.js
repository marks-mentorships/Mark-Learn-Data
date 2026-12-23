// size: 1500x2000
// out: comics/data-modeling/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,140,44,'middle',GREY);
text('what an learned',W/2,250,90);
highlight(640,872,532,66);
['type 1 overwrites: good for mistakes','type 2 adds a row: good for real changes','the start day counts, the end day does not',
 'join each booking to the version of its day','load: close, insert, check, and run it twice']
  .forEach((a,i)=>{const y=440+i*160;ell(130,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6});text(a,170,y,50,'start');});
const gy=1880,s=0.65,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
cBubble('one good star. now they want more than bookings.',890,1400,{to:[330,head],size:48,maxW:480,think:true});
cLabel('an',250,1700,{side:'left'});
signature();
