// size: 2560x1440
// out: videos/channel-banner.png
// kit: tools/comic-kit.js
// Reader gets: this channel answers one data question in two minutes, with drawings.
// YouTube cuts this picture: a television shows all of it, a computer the middle 2560x423, a phone the middle 1546x423.
// Every word stays inside the middle 1235x338 (x 663 to 1897, y 551 to 889). Outside it there are shapes only.

// left, only on a computer (x under 507): rows go into the warehouse
[640,692,744].forEach(y=>{rect(24,y,230,52,{strokeWidth:3});line(100,y,100,y+52,{strokeWidth:2.4});line(178,y,178,y+52,{strokeWidth:2.4});});
arrow([[268,722],[298,711],[333,718]],{strokeWidth:3.4});
cyl(348,622,136,200,{strokeWidth:3.6});

// right, only on a computer (x over 2053): the answer to the question in the bubble, tasks joined by arrows that never loop back
[590,694,798].forEach(y=>rect(2072,y,100,62,{strokeWidth:3.4}));
rect(2268,694,100,62,{strokeWidth:3.4});rect(2448,694,88,62,{strokeWidth:3.4});
arrow([[2180,622],[2224,642],[2259,692]],{strokeWidth:3.4});
arrow([[2180,725],[2219,718],[2258,725]],{strokeWidth:3.4});
arrow([[2180,828],[2224,808],[2259,760]],{strokeWidth:3.4});
arrow([[2377,725],[2407,718],[2438,725]],{strokeWidth:4.4,stroke:BLUE});

// middle: the analyst asks, the channel answers
person(718,902,{s:0.46,pose:'think',mood:'unsure',look:1});
cBubble('what is\na DAG?',975,668,{to:[772,606],size:46,maxW:320});
highlight(1180,670,585,96);
text('data concepts',1180,638,100,'start');
text('in 2 minutes',1195,746,100,'start');
text('drawn by hand',1183,818,42,'start',GREY);
text('marklearndata.com',1183,884,58,'start');
