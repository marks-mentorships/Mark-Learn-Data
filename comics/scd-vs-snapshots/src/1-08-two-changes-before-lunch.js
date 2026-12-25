// size: 1500x2000
// out: comics/scd-vs-snapshots/images/1-08-two-changes-before-lunch.png
// kit: tools/comic-kit.js
// Reader gets: a nightly copy sees only the last value of the day, and so does a type 2 table built from it. a log of every change (log-based change data capture, CDC) keeps both.
cCaption('what if the price changes at 9:00, and again at 11:00?',140,{size:64,maxW:1100});
text('a made-up day',120,330,42,'start',GREY);
line(270,370,270,960,{strokeWidth:4});line(270,1010,270,1150,{strokeWidth:4});
line(240,975,300,955,{strokeWidth:3});line(240,1015,300,995,{strokeWidth:3});
[['8:00',420,'900,000'],['9:00',565,'950,000'],['10:00',710,'bao sells a night'],['11:00',855,'1,000,000'],['24:00',1100,'the nightly copy']].forEach(([h,y,t],i)=>{
  ell(270,y,26,26,{fill:i===2?'#fff':INK,fillStyle:'solid'});text(h,225,y+16,46,'end');text(t,320,y+17,i===2||i===4?44:52,'start');});
// what each table kept
text('kept from this day',860,330,42,'start',GREY);
rect(860,370,560,175);text('a copy a day',890,430,44,'start',GREY);text('1,000,000',1390,510,52,'end');
rect(860,585,560,215);text('type 2, built from',890,645,44,'start',GREY);text('the copies',890,695,44,'start',GREY);text('1,000,000',1390,770,52,'end');
highlight(872,1012,536,68);
rect(860,840,560,325);text('type 2, built from',890,900,44,'start',GREY);text('a log of every change',890,950,44,'start',GREY);
[['from 9:00','950,000',1064],['from 11:00','1,000,000',1134]].forEach(([h,p,y])=>{text(h,890,y,42,'start');text(p,1390,y,50,'end');});
text('reading such a log is called log-based change data capture (CDC).',750,1235,40,'middle',GREY);
const gy=1870,s=0.56,head=gy-790*s;
person(220,gy,{s,mood:'unsure',look:1});person(1280,gy,{s,mood:'neutral',look:-1});
cBubble('at which price did i sell?',600,1395,{to:[245,head+6],size:48,maxW:380});
cBubble('the copy does not know. the log does.',860,1695,{to:[1240,head+30],size:48,maxW:420});
cLabel('bao',275,1760);cLabel('an',1330,1760);
signature();
