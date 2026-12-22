// size: 1500x2000
// out: comics/terminal/images/1-04-first-command.png
// kit: tools/comic-kit.js
// Reader gets: you type a command after the prompt, press enter, and the shell prints the answer; no answer usually means it worked.
cCaption('an types a first command, and presses enter.',150,{size:64,maxW:1100});
text('the prompt. do not type it',70,400,42,'start');text('the command',760,400,42,'start');
const ty=frame(120,460,920,560,'terminal');
highlight(180,ty+196,180,70);
text('$',190,ty+130,64,'start');text('echo',260,ty+130,64,'start');text('hello',430,ty+130,64,'start');
text('hello',190,ty+250,64,'start');text('$',190,ty+370,64,'start');
rect(255,ty+322,32,62,{fill:INK,fillStyle:'solid'});
line(217,420,217,ty+65,{strokeWidth:2.4});
line(790,420,340,ty+78,{strokeWidth:2.4});
text('what to print',690,ty+200,42,'start');line(675,ty+185,555,ty+140,{strokeWidth:2.4});
text('the answer',600,ty+310,42,'start');line(585,ty+295,370,ty+250,{strokeWidth:2.4});
rect(1140,700,280,170,{strokeWidth:3.4});rect(1160,715,240,130,{strokeWidth:2});text('enter',1280,800,60);
arrow([[1200,885],[900,960],[370,ty+262]],{stroke:BLUE,strokeWidth:3.4});
text('your prompt may end in %. from here on we write it as $',750,1075,40,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(340,gy,{s,mood:'happy',look:1});person(1130,gy,{s,look:-1});
text('an',340,gy+80,48);text('tuan',1130,gy+80,48);
cBubble('it answered me!',360,1280,{to:[345,head],size:48,maxW:420});
cBubble('many commands print nothing when they work. silence is good news.',1040,1250,{to:[1125,head],size:44,maxW:600});
signature();
