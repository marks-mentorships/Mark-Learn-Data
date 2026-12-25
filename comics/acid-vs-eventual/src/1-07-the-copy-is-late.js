// size: 1500x2000
// out: comics/acid-vs-eventual/images/1-07-the-copy-is-late.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: a change reaches the copy a moment later. until then the copy gives the old answer. this is eventual consistency, and it is not the C in ACID.
cCaption('what if the copy is two seconds late?\nthen wei gets the old answer.',130,{size:64,maxW:1350});
cyl(290,280,400,1010,{strokeWidth:3.4});cyl(800,280,400,1010,{strokeWidth:3.4});
text('main database',490,425,48);text('copy',1000,425,48);
const nt=(x,y,st,m)=>{if(m){highlight(x+10,y+10,190,190);rect(x,y,210,210,{strokeWidth:3.4});text('9',x+105,y+98,72);text(st,x+105,y+175,52);}else night(x,y,210,210,'9',st,{day:72,size:52,sw:3.2});};
[[460,'10:00:00','free'],[705,'10:00:01','free'],[950,'10:00:02','booked']].forEach(([y,t,st],i)=>{
  text(t,255,y+120,48,'end');nt(385,y,'booked');nt(895,y,st,i===1);});
arrow([[605,575],[755,800],[880,1040]],{stroke:BLUE});
person(1365,960,{s:0.42,look:-1,mood:'happy'});text('wei',1365,1015,46);arrow([[1310,820],[1220,828],[1120,820]]);
text('eventual consistency: a copy can be late,',W/2,1390,52);
text('but when changes stop, it catches up.',W/2,1455,52);
text('careful: one word, two meanings',W/2,1570,46,'middle',GREY);
[[60,'the C in ACID','the rules hold'],[780,'consistency of copies','the copies agree']].forEach(([x,a,b])=>{
  rect(x,1605,660,190,{strokeWidth:3.2});text(a,x+330,1680,50);text(b,x+330,1755,54);});
text('a Postgres copy is usually less than one second late',600,1890,40,'middle',GREY);
signature();
