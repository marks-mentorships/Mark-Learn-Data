// size: 1500x2000
// out: comics/terraform/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['containers and buckets are resources too','data lives outside the container, in a volume','prevent_destroy guards what you cannot lose','a module is code you write once and call often','no etag, no notice when a file changes'];
highlight(152,706,410,66);
items.forEach((s,i)=>{const y=480+i*135;ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(s,160,y,50,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('it works. now everybody wants to use it.',850,1370,{to:[350,head],size:48,maxW:460,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
