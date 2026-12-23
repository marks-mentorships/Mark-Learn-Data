// size: 1500x2000
// out: comics/ingestion/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=[['extract a copy, load it raw,','clean it later'],['files are text: do not let','a tool guess types'],['count values before and after a cast'],['check the status code before','you trust the answer'],['follow the page cursor,','rename the file at the end']];
let y=450;
items.forEach((ls,i)=>{if(i===0)highlight(160+'extract a copy, '.length*23,y-48,270,64);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));y+=ls.length*62+55;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('it worked once, with me watching. tomorrow?',900,1420,{to:[350,head],size:48,maxW:480,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
