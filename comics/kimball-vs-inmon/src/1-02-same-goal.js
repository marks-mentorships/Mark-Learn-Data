// size: 1500x2000
// out: comics/kimball-vs-inmon/images/1-02-same-goal.png
// kit: tools/comic-kit.js
// Reader gets: Inmon and Kimball want the same thing, one answer per question for the whole company; they differ in what you build first and which tables people query.
cCaption('both books want the same thing: one question, one answer.',150,{size:64,maxW:1100});
[[70,'Inmon','one central warehouse','marts made from it'],[790,'Kimball','one star','the stars']].forEach(([x,n,a,b])=>{
  rect(x,340,640,440,{strokeWidth:3.2});text(n,x+320,415,62);line(x+30,445,x+610,445,{strokeWidth:2.4});
  text('build first',x+40,510,40,'start',GREY);text(a,x+40,570,50,'start');
  text('people ask',x+40,660,40,'start',GREY);text(b,x+40,720,50,'start');});
arrow([[390,795],[410,860],[520,925]],{strokeWidth:3.6});arrow([[1110,795],[1090,860],[980,925]],{strokeWidth:3.6});
frame(370,940,760,280,'browser','finished stays');
highlight(445,1090,610,96);text('993,750,000 VND',750,1165,72);
const gy=1870,s=0.6,head=gy-790*s;
person(200,gy,{s,mood:'unsure',look:1});person(1290,gy,{s,mood:'happy',look:-1});
cBubble('so where do they differ?',540,1400,{to:[245,head+40],size:48,maxW:320});
cBubble('in what we build\nfirst, and in which\ntables you ask.',860,1690,{to:[1225,head+95],size:46,maxW:600});
cLabel('linh',200+80*s,gy-160*s);cLabel('an',1290+80*s,gy-250*s);
signature();
