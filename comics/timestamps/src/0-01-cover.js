// size: 1500x2000
// out: comics/timestamps/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: one booking, four ways to write its time: epoch, UTC, with an offset (TZ), or a bare clock time (NTZ). Three name the moment, the fourth does not.
text('timestamps',W/2,240,170);text('and time zones',W/2,400,140);
text('one booking. four ways to write its time.',W/2,520,56);
line(60,850,1440,850,{strokeWidth:4});
// three tags on one string under the pin
line(430,853,430,1590,{strokeWidth:3,roughness:0.8});
[['1578108600',980],['2020-01-04 03:30Z',1230],['2020-01-04 10:30+07',1480]].forEach(([s,y])=>{rect(95,y,670,150,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});text(s,430,y+95,60);});
tsPin(430,850,1.7);
// the loose one: a clock on a nail, not on the line
tsNail(1120,1210,150);tsClock(1120,1210,150,10,30);
highlight(845,1440,550,120);rect(845,1440,550,120,{strokeWidth:3.4});text('2020-01-04 10:30',1120,1520,60);
person(1000,1890,{s:0.4,pose:'think',mood:'unsure',look:1});
signature();
