// size: 1500x2000
// out: comics/ai-agents/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: the agent works, but it runs whatever SQL it writes, so chapter 3 puts guards around it.
cChapter('chapter 3','guardrails','the agent works. it also runs any SQL it writes.');
const gate=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});
  line(x+w/3,y+14,x+w/3,y+h-14,{strokeWidth:2.2});line(x+w*2/3,y+14,x+w*2/3,y+h-14,{strokeWidth:2.2});};
const dy=-250;
rect(50,1200+dy,340,190);text('the agent',220,1312+dy,54);
arrow([[390,1296+dy],[760,1292+dy],[1175,1296+dy]]);
[500,665,830,995].forEach(x=>{gate(x,1130+dy,90,330);line(x-18,1130+dy,x-18,1480+dy,{strokeWidth:4});line(x+108,1130+dy,x+108,1480+dy,{strokeWidth:4});});
cyl(1200,1165+dy,240,270);text('snowflake',1320,1335+dy,42);
signature();
