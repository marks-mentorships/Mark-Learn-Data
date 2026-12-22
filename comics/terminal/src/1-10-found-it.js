// size: 1500x2000
// out: comics/terminal/images/1-10-found-it.png
// kit: tools/comic-kit.js
// Reader gets: when you are lost, always run the same loop: where am i, what is here, what does it say, go deeper.
cCaption('linh asks where the bookings file is. an runs the same four steps you can run anywhere.',140,{size:60,maxW:1450});
const ty=frame(420,290,1050,770,'terminal');
highlight(445,ty+612,270,50);
const L=(t,i,x=460)=>text(t,x,ty+i,40,'start');
L('$ pwd',55);L('/Users/an/homestay',105);
L('$ ls',180);L('README.txt   exports   server.log   sheets',230);
L('$ cat README.txt',305);L('hi an. this folder is yours now.',355);L('the bookings are in exports/2020.',405);L('- tuan',455);
L('$ cd exports/2020',540);L('$ ls',595);L('bookings.csv',650);
[['1 where am i?',55],['2 what is here?',180],['3 what does it say?',305],['4 go deeper',540]].forEach(([s,i])=>text(s,400,ty+i,38,'end'));
[132,258,488].forEach(i=>line(60,ty+i,1440,ty+i,{stroke:GREY,strokeWidth:1.4}));
const gy=1895,s=0.5,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});person(1130,gy,{s,pose:'wave',mood:'happy',look:-1});
text('linh',450,gy-100,48);text('an',1250,gy-100,48);
cBubble('do you have the bookings file?',390,1280,{to:[335,head],size:44,maxW:440});
cBubble('found it. without one click.',1080,1285,{to:[1130,head],size:44,maxW:420});
signature();
