// size: 1500x2000
// out: comics/docker/images/1-02-works-on-my-machine.png
// kit: tools/comic-kit.js
// Reader gets: the same script fails on another computer when that computer lacks something the script needs.
cCaption('an sends report.py to tuan. it is the same file. it does not do the same thing.',150,{size:62,maxW:1250});
const lap=x=>{rect(x,560,690,520,{strokeWidth:3.4});line(x-20,1125,x+710,1125);line(x-20,1125,x,1082);line(x+710,1125,x+690,1082);};
lap(40);lap(770);
curve([[320,480],[355,515],[370,520]],{strokeWidth:6});curve([[370,520],[400,470],[455,420]],{strokeWidth:6});
line(1070,430,1160,520,{strokeWidth:6});line(1160,430,1070,520,{strokeWidth:6});
text('$ python3 report.py',70,640,38,'start');text('$ python3 report.py',800,640,38,'start');
const c=[90,330,600],row=(y,a,b)=>{c.forEach(x=>text('|',x,y,38));text(a,c[0]+30,y,38,'start');text(b,c[2]-30,y,38,'end');};
row(720,'city','bookings');
c.forEach(x=>text('|',x,780,38));for(let i=0;i<9;i++)text('-',105+i*26,780,38);for(let i=0;i<12;i++)text('-',345+i*22,780,38);
row(840,'Da Lat','58');row(900,'Da Nang','43');text('...',90,970,38,'start');
highlight(790,700,560,130);
text('ModuleNotFoundError:',800,750,38,'start');text("No module named 'tabulate'",800,805,38,'start');
text('same script, different computers',750,1200,42,'middle',GREY);
const gy=1910,s=0.44,head=gy-790*s;
person(200,gy,{s,mood:'happy',look:1});person(1170,gy,{s,mood:'neutral',look:-1});
cBubble('it works on my machine.',420,1345,{to:[210,head],size:46,maxW:420});
cBubble('then send me your machine.',1070,1345,{to:[1160,head],size:46,maxW:430});
cLabel('an',235,1750);cLabel('tuan',1135,1750,{side:'left'});
signature();
