// size: 1500x2000
// out: comics/cicd/images/2-08-triggers.png
// kit: tools/comic-kit.js
// Reader gets: the lines under on decide which events start the workflow, and a workflow that never starts leaves its check waiting.
cCaption('when should it run? an picks the events.',150,{size:64,maxW:1350});
highlight(120,283,280,60);
text('pull_request',260,328,42);
text('push',750,300,42);text('branches: [main]',750,355,42);
text('schedule',1240,310,42);text('cron: "30 1 * * 1"',1240,365,42);
const d=[14,12];
[260,750,1240].forEach((x,i)=>{const o=i===2?{strokeLineDash:d,strokeWidth:3}:{strokeWidth:3.4};rect(x-105,390,210,290,o);ell(x+65,540,22,22);});
const sign=(s,x)=>cWrap(s,400,38).forEach((l,i)=>text(l,x,735+i*48,38));
sign('a pull request is opened, or gets new commits',260);
sign('a push to main',750);
sign('monday 01:30 UTC, 08:30 in hanoi',1240);
rect(560,570,320,80,{fill:'#fff',fillStyle:'solid'});text('push to fix-typo',720,623,38);
arrow([[555,612],[500,630],[478,705]],{strokeWidth:3});
line(520,665,560,705,{strokeWidth:3.5});line(560,665,520,705,{strokeWidth:3.5});
rect(580,940,340,120,{strokeWidth:3.4});text('CI',750,1025,64);
arrow([[330,860],[560,975]]);arrow([[750,790],[750,925]]);
arrow([[1240,805],[1240,925]],{strokeLineDash:d});rect(1040,940,400,120,{strokeLineDash:d,strokeWidth:3});text('another workflow',1240,1013,40);
rect(60,1100,1380,150,{stroke:GREY});
text('paths: can skip a workflow. then a required check waits as Pending,',750,1163,38,'middle',GREY);
text('and the merge is blocked',750,1215,38,'middle',GREY);
const gy=1800,s=0.55,head=gy-790*s;
person(170,gy,{s,pose:'rest',mood:'happy',look:1});
person(1330,gy,{s,mood:'neutral',look:-1});
text('an',170,gy+80,48);text('tuan',1330,gy+80,48);

cBubble('why check main again, after the merge?',680,1400,{to:[215,head+10],size:46,maxW:560});
cBubble('main is what ships. i want to know it is green.',800,1700,{to:[1270,1470],size:44,maxW:600});
signature();
