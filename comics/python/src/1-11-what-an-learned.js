// size: 1500x2000
// out: comics/python/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['each project has its own python, in .venv','read an error from the last line up','money is a whole number, text needs cleaning first','a table is a list of dictionaries','a loop does the same work for every row'];
highlight(518,507,480,62);
items.forEach((t,i)=>{const y=440+i*115;ell(148,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(t,190,y,48,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('four rows work. but the file has 600.',850,1220,{to:[350,head],size:50,maxW:480,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
