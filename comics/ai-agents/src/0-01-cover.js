// size: 1500x2000
// out: comics/ai-agents/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about AI agents: a question goes in, the agent works in a loop with tools, and a checked answer comes out.
const paper=(cx,cy,w,a,s)=>{const c=Math.cos(a*Math.PI/180),d=Math.sin(a*Math.PI/180);
  add(rc.polygon([[-w/2,-60],[w/2,-60],[w/2,60],[-w/2,60]].map(([x,y])=>[cx+x*c-y*d,cy+x*d+y*c]),O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));
  text(s,cx,cy+14,42).setAttribute('transform',`rotate(${a} ${cx} ${cy})`);};
paper(390,190,520,-9,'how many bookings?');
paper(1070,180,380,8,'which city?');
paper(720,330,420,4,'is it growing?');
paper(330,460,460,11,'why did it drop?');
paper(1100,470,440,-7,'top 10 listings?');
paper(730,590,330,-12,'by friday?');
highlight(580,880,340,105);
text('ai agents,',750,830,112);text('drawn',750,960,112);
text('a comic in four chapters',750,1075,56,'middle',GREY);
rect(30,1370,350,110);text('how many orders?',205,1438,38);
arrow([[385,1425],[412,1420],[442,1425]]);
rect(505,1350,280,150);text('claude',645,1443,56);
arrow([-70,-20,30,80,130,180,230,265].map(a=>[645+195*Math.cos(a*Math.PI/180),1425+150*Math.sin(a*Math.PI/180)]),{stroke:BLUE,strokeWidth:3.4});
text('think, use a tool, read',645,1650,42);
arrow([[850,1425],[885,1420],[920,1425]]);
rect(935,1350,170,190);text('99',1020,1435,72);
line(985,1485,1010,1515,{strokeWidth:5});line(1010,1515,1065,1460,{strokeWidth:5});
person(1300,1820,{s:0.55,pose:'point',look:-1,mood:'happy',to:[1125,1470]});
text('an',1300,1890,50);
signature();
