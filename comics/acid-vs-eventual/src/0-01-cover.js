// size: 1500x2000
// out: comics/acid-vs-eventual/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: one booking, two screens, two answers. ACID protects the booking, and eventual consistency lets a copy show it a moment later.
text('ACID vs',W/2,230,170);text('eventual consistency',W/2,390,130);
highlight(912,460,378,76);
text('one booking, two screens, two answers.',W/2,517,56);
[[45,'booked'],[765,'free']].forEach(([x,st],i)=>{
  const c=frame(x,680,690,620,'browser');
  text('Train Street Flat',x+345,c+100,60);text('july 2020',x+345,c+165,42,'middle',GREY);
  strip(x+29,c+220,158,190,st,{day:72,size:38,sw:3.4});
  if(i){rect(x+207,c+440,275,86,{strokeWidth:3.4});text('book it',x+345,c+500,50);}else text('booked for you',x+345,c+500,50);
});
person(390,1880,{s:0.65,look:1,mood:'happy'});person(1110,1880,{s:0.65,look:-1,mood:'happy'});
text('10:00:01',750,1640,64);text('the same second',750,1705,44,'middle',GREY);
signature();
