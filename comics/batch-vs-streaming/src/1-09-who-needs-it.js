// size: 1500x2000
// out: comics/batch-vs-streaming/images/1-09-who-needs-it.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: ask who acts on the number, and how fast. A stolen card or a cancelled stay needs an answer at once, a call to a late guest can wait a few minutes, and revenue per day can wait until tomorrow (latency).
cCaption('who acts on the number, and how fast?',150,{size:64,maxW:1450});
arrow([[60,400],[750,400],[1440,400]],{strokeWidth:4});
[[265,'at once'],[750,'in minutes'],[1235,'tomorrow']].forEach(([x,t])=>{line(x,380,x,420,{strokeWidth:4});text(t,x,345,54);});
highlight(1122,503,226,112);
const card=(x,y,q,who)=>{rect(x-210,y,420,290,{strokeWidth:3});lines(q,x,y+70,44,58,'middle');lines(who,x,y+195,40,54,'middle',GREY);};
card(265,470,['what if a stolen','card pays?'],['a program stops','the payment']);
card(265,790,['what if tonight\u2019s','guest cancels?'],['a program tells','the host']);
card(750,470,['which guest is','late today?'],['bao, sales,','calls the guest']);
card(1235,470,['revenue','per day'],['linh reads it','in the morning']);
// the wrong choice, both ways
text('a bucket for the stolen card?',490,1640,40,'start',GREY);text('at 6:00 it is too late.',490,1692,44,'start');
text('a tap for revenue per day?',490,1775,40,'start',GREY);text('tuan gets up at 3:00 for nothing.',490,1827,44,'start');
{const gy=1700,s=0.66;person(1235,gy,{s,look:-1,mood:'happy'});cBubble('at 10:05 i would\nchange nothing.\n6:00 is fine.',830,1000,{to:[1190,gy-790*s+24],size:46,maxW:600});cLabel('linh',1235+52,gy-130);}
{const gy=1840,s=0.66;person(230,gy,{s,look:1,mood:'happy'});cBubble('then you get\nthe bucket.',660,1420,{to:[275,gy-790*s+36],size:46,maxW:500});cLabel('an',230+52,gy-130);}
signature();
