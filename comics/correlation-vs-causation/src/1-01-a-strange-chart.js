// size: 1500x2000
// out: comics/correlation-vs-causation/images/1-01-a-strange-chart.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: homes with four or more support tickets earned 63 million VND on average, homes with one to three earned 40 million. A chart can be right and still suggest a silly plan.
cCaption('we rent out 24 homes to guests.\nhomes with more tickets earn more.',150,{size:64,maxW:1400});
frame(130,320,1240,850,'editor','money from finished stays, average per home');
highlight(970,470,330,72);
line(220,1010,1280,1010,{strokeWidth:3.4});
[[350,4,'no ticket','3 homes'],[715,40,'1 to 3 tickets','15 homes'],[1130,63,'4 or more tickets','6 homes']].forEach(([x,m,a,b])=>{const h=m*7.4;
  rect(x-100,1010-h,200,h,{strokeWidth:3.2,fill:INK,fillStyle:'hachure',fillWeight:1.6,hachureGap:16});
  text(m+' million VND',x,985-h,46);text(a,x,1070,46);text(b,x,1130,42,'middle',GREY);});
text('support ticket: a guest asks for help, or complains',750,1230,42,'middle',GREY);
const gy=1800,s=0.62,head=gy-790*s;
person(230,gy,{s,look:1,mood:'happy'});person(1270,gy,{s,look:-1});
cBubble('so we need\nmore complaints?',640,1398,{to:[275,head+30],size:48,maxW:560});
cBubble('they go up together.\nlet me find out why.',860,1672,{to:[1208,head+75],size:50,maxW:620});
text('bao, sales',250,1868,46);text('an, analyst',1270,1868,46);
signature();
