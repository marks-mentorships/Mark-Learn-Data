// size: 1500x2000
// out: comics/terminal/images/3-06-stop-that.png
// kit: tools/comic-kit.js
// Reader gets: ctrl + c stops the command in front of you, and kill with a PID stops one from another window.
cCaption('a command does not come back. an learns to stop things.',140,{size:62,maxW:1200});
highlight(410,315,330,100);
rect(420,310,160,110,{strokeWidth:3.4});text('ctrl',500,385,54);text('+',620,385,54);rect(660,310,80,110,{strokeWidth:3.4});text('c',700,385,54);
text('first thing to try,',790,355,40,'start');text('in the same window',790,405,40,'start');
const a=frame(80,520,620,320,'terminal','window 1');
text('$ sleep 300',120,a+75,44,'start');rect(122,a+108,22,44,{fill:INK,fillStyle:'solid'});
text('waits 300 seconds, no prompt',390,900,38,'middle',GREY);
const b=frame(800,520,620,320,'terminal','window 2');
lines(['$ pgrep sleep','5120','$ kill 5120'],840,b+75,44,70,'start');
arrow([[890,850],[800,915],[725,880],[706,800]],{stroke:BLUE,strokeWidth:4});
text('please stop',850,965,46);
text('5120 is the PID, the process number',750,1065,42,'middle',GREY);
text('last resort: kill -9 5120',750,1120,42,'middle',GREY);
text('only stop what you started',750,1175,42,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(260,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1240,gy,{s,pose:'rest',mood:'neutral',look:-1});
cBubble('is it broken, or just busy?',390,1325,{to:[265,head],size:44,maxW:440});
cBubble('on a mac it is control, not cmd. cmd + c copies.',1090,1325,{to:[1240,head],size:44,maxW:600});
cLabel('an',260+60*s,gy-380*s);
cLabel('tuan',1240-60*s,gy-380*s,{side:'left'});
signature();
