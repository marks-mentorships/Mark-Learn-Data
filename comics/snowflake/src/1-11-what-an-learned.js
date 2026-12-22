// size: 1500x2000
// out: comics/snowflake/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the chapter’s ideas in five lines: storage and compute are separate, compute bills per second, limits first, roles hold access, stage then copy.
text('chapter 1',W/2,150,44,'middle',GREY);
text('what an learned',W/2,265,90);
rect(80,360,1340,930,{strokeWidth:3});
const items=['storage and compute are separate','you pay for compute per second, 60 at least','set limits before you run anything','give access to roles, never more than needed','files go to a stage, then COPY INTO a table'];
highlight(185,465,cWidth(items[0],50)+50,68);
items.forEach((s,i)=>{const y=520+i*165;ell(145,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(s,195,y,50,'start');});
person(420,1870,{s:0.68,pose:'point',mood:'happy',look:1,to:[620,1330]});
line(590,1365,635,1295,{strokeWidth:7});
cLabel('an',370,1620,{side:'left'});
signature();
