// size: 1500x2000
// out: comics/terraform/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['write what must exist, not the steps','init once, then plan, then apply','plan changes nothing. apply needs yes','-/+ means destroy, then create','a reference sets the order'];
items.forEach((s,i)=>{const y=470+i*150;
  if(i===3)highlight(150,y-48,82,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(s,160,y,50,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('how did it know that the file was already there?',870,1370,{to:[350,head],size:48,maxW:460,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
